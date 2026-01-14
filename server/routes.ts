import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { stripeStorage } from "./stripeStorage";
import { getUncachableStripeClient, getStripePublishableKey } from "./stripeClient";
import { insertUserSchema, insertProviderSchema, insertServiceSchema, insertBookingSchema, insertReviewSchema, insertFavoriteSchema, insertMessageSchema, categories, reports } from "@shared/schema";
import bcrypt from "bcryptjs";
import { WebSocketServer, WebSocket } from "ws";
import { db } from "./db";
import { eq, asc } from "drizzle-orm";

// Simple session middleware
const sessions = new Map<string, { userId: string; role: string }>();

function generateSessionId() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Authentication middleware
function requireAuth(req: any, res: any, next: any) {
  const sessionId = req.headers.authorization?.replace("Bearer ", "");
  const session = sessionId ? sessions.get(sessionId) : null;

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  req.userId = session.userId;
  req.userRole = session.role;
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // WebSocket setup for chat
  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });
  const clients = new Map<string, WebSocket>();

  wss.on("connection", (ws: WebSocket, req: any) => {
    const sessionId = new URL(req.url!, `http://${req.headers.host}`).searchParams.get("session");
    const session = sessionId ? sessions.get(sessionId) : null;

    if (!session) {
      ws.close();
      return;
    }

    clients.set(session.userId, ws);

    ws.on("close", () => {
      clients.delete(session.userId);
    });
  });

  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      
      const existing = await storage.getUserByPhone(data.phone);
      if (existing) {
        return res.status(400).json({ error: "رقم الهاتف مسجل مسبقاً" });
      }

      const hashedPassword = await bcrypt.hash(data.password, 10);
      const user = await storage.createUser({
        ...data,
        password: hashedPassword,
      });

      const sessionId = generateSessionId();
      sessions.set(sessionId, { userId: user.id, role: user.role });

      res.json({ 
        user: { id: user.id, name: user.name, phone: user.phone, role: user.role },
        sessionId 
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { phone, password } = req.body;
      
      const user = await storage.getUserByPhone(phone);
      if (!user) {
        return res.status(401).json({ error: "رقم الهاتف أو كلمة المرور غير صحيحة" });
      }

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return res.status(401).json({ error: "رقم الهاتف أو كلمة المرور غير صحيحة" });
      }

      const sessionId = generateSessionId();
      sessions.set(sessionId, { userId: user.id, role: user.role });

      res.json({ 
        user: { id: user.id, name: user.name, phone: user.phone, role: user.role },
        sessionId 
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/logout", requireAuth, (req: any, res) => {
    const sessionId = req.headers.authorization?.replace("Bearer ", "");
    if (sessionId) {
      sessions.delete(sessionId);
    }
    res.json({ success: true });
  });

  app.get("/api/auth/me", requireAuth, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json({ id: user.id, name: user.name, phone: user.phone, role: user.role });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Provider routes
  app.get("/api/providers", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const city = req.query.city as string | undefined;
      const providers = await storage.getProviders({ category, city });
      res.json(providers);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/providers/search", async (req, res) => {
    try {
      const query = req.query.q as string | undefined;
      const categories = req.query.categories ? (req.query.categories as string).split(',') : undefined;
      const minPrice = req.query.minPrice ? Number(req.query.minPrice) : undefined;
      const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : undefined;
      const city = req.query.city as string | undefined;
      const sortBy = req.query.sortBy as string | undefined;

      const providers = await storage.searchProviders({
        query,
        categories,
        minPrice,
        maxPrice,
        city,
        sortBy,
      });
      res.json(providers);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/providers/:id", async (req, res) => {
    try {
      const provider = await storage.getProvider(req.params.id);
      if (!provider) {
        return res.status(404).json({ error: "Provider not found" });
      }
      res.json(provider);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/providers", requireAuth, async (req: any, res) => {
    try {
      const data = insertProviderSchema.parse(req.body);
      const provider = await storage.createProvider({
        ...data,
        userId: req.userId,
      });
      
      res.json(provider);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/providers/me/profile", requireAuth, async (req: any, res) => {
    try {
      const provider = await storage.getProviderByUserId(req.userId);
      if (!provider) {
        return res.status(404).json({ error: "Provider profile not found" });
      }
      res.json(provider);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/providers/me", requireAuth, async (req: any, res) => {
    try {
      const provider = await storage.getProviderByUserId(req.userId);
      if (!provider) {
        return res.status(404).json({ error: "Provider profile not found" });
      }

      const updated = await storage.updateProvider(provider.id, req.body);
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/providers/:id", requireAuth, async (req: any, res) => {
    try {
      const provider = await storage.getProvider(req.params.id);
      if (!provider || provider.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      const updated = await storage.updateProvider(req.params.id, req.body);
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Service routes
  app.get("/api/providers/:providerId/services", async (req, res) => {
    try {
      const services = await storage.getServicesByProvider(req.params.providerId);
      res.json(services);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/services", requireAuth, async (req: any, res) => {
    try {
      const data = insertServiceSchema.parse(req.body);
      const provider = await storage.getProviderByUserId(req.userId);
      
      if (!provider) {
        return res.status(403).json({ error: "Only providers can create services" });
      }

      const service = await storage.createService({
        ...data,
        providerId: provider.id,
      });
      
      res.json(service);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/services/:id", requireAuth, async (req: any, res) => {
    try {
      const service = await storage.getService(req.params.id);
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }

      const provider = await storage.getProvider(service.providerId);
      if (!provider || provider.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      const updated = await storage.updateService(req.params.id, req.body);
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/services/:id", requireAuth, async (req: any, res) => {
    try {
      const service = await storage.getService(req.params.id);
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }

      const provider = await storage.getProvider(service.providerId);
      if (!provider || provider.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      await storage.deleteService(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Availability routes
  app.get("/api/providers/:providerId/availability", async (req, res) => {
    try {
      const availability = await storage.getAvailabilityByProvider(req.params.providerId);
      res.json(availability);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/availability/me", requireAuth, async (req: any, res) => {
    try {
      const provider = await storage.getProviderByUserId(req.userId);
      if (!provider) {
        return res.status(404).json({ error: "Provider profile not found" });
      }
      const availability = await storage.getAvailabilityByProvider(provider.id);
      res.json(availability);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/availability", requireAuth, async (req: any, res) => {
    try {
      const provider = await storage.getProviderByUserId(req.userId);
      if (!provider) {
        return res.status(403).json({ error: "Only providers can manage availability" });
      }
      const slot = await storage.createAvailability({
        ...req.body,
        providerId: provider.id,
      });
      res.json(slot);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/availability/:id", requireAuth, async (req: any, res) => {
    try {
      const slot = await storage.getAvailability(req.params.id);
      if (!slot) {
        return res.status(404).json({ error: "Availability slot not found" });
      }
      const provider = await storage.getProvider(slot.providerId);
      if (!provider || provider.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }
      const updated = await storage.updateAvailability(req.params.id, req.body);
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/availability/:id", requireAuth, async (req: any, res) => {
    try {
      const slot = await storage.getAvailability(req.params.id);
      if (!slot) {
        return res.status(404).json({ error: "Availability slot not found" });
      }
      const provider = await storage.getProvider(slot.providerId);
      if (!provider || provider.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }
      await storage.deleteAvailability(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Booking routes
  app.get("/api/bookings", requireAuth, async (req: any, res) => {
    try {
      const bookings = await storage.getBookingsByClient(req.userId);
      res.json(bookings);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/bookings/provider", requireAuth, async (req: any, res) => {
    try {
      const provider = await storage.getProviderByUserId(req.userId);
      if (!provider) {
        return res.status(404).json({ error: "Provider not found" });
      }
      const bookings = await storage.getBookingsByProviderWithDetails(provider.id);
      res.json(bookings);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/bookings", requireAuth, async (req: any, res) => {
    try {
      const data = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking({
        ...data,
        clientId: req.userId,
      });
      
      res.json(booking);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/bookings/:id/status", requireAuth, async (req: any, res) => {
    try {
      const { status } = req.body;
      const booking = await storage.getBooking(req.params.id);
      
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }

      const provider = await storage.getProvider(booking.providerId);
      if (req.userRole !== "provider" || provider?.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      const updated = await storage.updateBookingStatus(req.params.id, status);
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Review routes
  app.get("/api/providers/:providerId/reviews", async (req, res) => {
    try {
      const reviews = await storage.getReviewsByProvider(req.params.providerId);
      res.json(reviews);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/reviews", requireAuth, async (req: any, res) => {
    try {
      const data = insertReviewSchema.parse(req.body);
      const review = await storage.createReview({
        ...data,
        clientId: req.userId,
      });
      
      res.json(review);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Favorites routes
  app.get("/api/favorites", requireAuth, async (req: any, res) => {
    try {
      const favorites = await storage.getFavoritesByUser(req.userId);
      res.json(favorites);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/favorites", requireAuth, async (req: any, res) => {
    try {
      const data = insertFavoriteSchema.parse(req.body);
      const favorite = await storage.createFavorite({
        ...data,
        userId: req.userId,
      });
      
      res.json(favorite);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/favorites/:providerId", requireAuth, async (req: any, res) => {
    try {
      await storage.deleteFavorite(req.userId, req.params.providerId);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/favorites/:providerId/check", requireAuth, async (req: any, res) => {
    try {
      const isFavorite = await storage.isFavorite(req.userId, req.params.providerId);
      res.json({ isFavorite });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Chat routes
  app.get("/api/conversations", requireAuth, async (req: any, res) => {
    try {
      const conversations = await storage.getConversationsByUser(req.userId);
      res.json(conversations);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/conversations/:id/messages", requireAuth, async (req: any, res) => {
    try {
      const messages = await storage.getMessagesByConversation(req.params.id);
      await storage.markMessagesAsRead(req.params.id, req.userId);
      res.json(messages);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/conversations", requireAuth, async (req: any, res) => {
    try {
      const { providerId } = req.body;
      const conversation = await storage.getOrCreateConversation(req.userId, providerId);
      res.json(conversation);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/messages", requireAuth, async (req: any, res) => {
    try {
      const data = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage({
        ...data,
        senderId: req.userId,
      });

      // Send via WebSocket to recipient
      const conversation = await storage.getConversation(data.conversationId);
      if (conversation) {
        const recipientId = conversation.clientId === req.userId 
          ? conversation.providerId 
          : conversation.clientId;
        
        const recipientWs = clients.get(recipientId);
        if (recipientWs && recipientWs.readyState === WebSocket.OPEN) {
          recipientWs.send(JSON.stringify({ type: "message", data: message }));
        }
      }
      
      res.json(message);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Stripe API routes
  app.get("/api/stripe/publishable-key", async (req, res) => {
    try {
      const publishableKey = await getStripePublishableKey();
      res.json({ publishableKey });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to get Stripe publishable key" });
    }
  });

  app.get("/api/stripe/products", async (req, res) => {
    try {
      const products = await stripeStorage.listProducts();
      res.json({ data: products });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/stripe/provider-subscription-price", async (req, res) => {
    try {
      const products = await stripeStorage.listProductsWithPrices();
      const providerProduct = (products as any[]).find(
        (p: any) => p.product_metadata?.type === 'provider_subscription'
      );
      
      if (providerProduct) {
        res.json({
          productId: providerProduct.product_id,
          priceId: providerProduct.price_id,
          amount: providerProduct.unit_amount,
          currency: providerProduct.currency,
          trialDays: parseInt(providerProduct.product_metadata?.trial_days || '90'),
        });
      } else {
        res.json({
          priceId: 'provider_monthly',
          amount: 4900,
          currency: 'sar',
          trialDays: 90,
        });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/stripe/products-with-prices", async (req, res) => {
    try {
      const rows = await stripeStorage.listProductsWithPrices();

      const productsMap = new Map();
      for (const row of rows as any[]) {
        if (!productsMap.has(row.product_id)) {
          productsMap.set(row.product_id, {
            id: row.product_id,
            name: row.product_name,
            description: row.product_description,
            active: row.product_active,
            metadata: row.product_metadata,
            prices: []
          });
        }
        if (row.price_id) {
          productsMap.get(row.product_id).prices.push({
            id: row.price_id,
            unit_amount: row.unit_amount,
            currency: row.currency,
            recurring: row.recurring,
            active: row.price_active,
          });
        }
      }

      res.json({ data: Array.from(productsMap.values()) });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/stripe/checkout", requireAuth, async (req: any, res) => {
    try {
      const { priceId, serviceId, bookingId } = req.body;
      const stripe = await getUncachableStripeClient();

      const user = await storage.getUser(req.userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      let customerId = user.stripeCustomerId;
      if (!customerId) {
        const customer = await stripe.customers.create({
          phone: user.phone,
          name: user.name,
          metadata: { userId: user.id },
        });
        await storage.updateUserStripeInfo(user.id, { stripeCustomerId: customer.id });
        customerId = customer.id;
      }

      const replitDomains = process.env.REPLIT_DOMAINS;
      const baseUrl = replitDomains 
        ? `https://${replitDomains.split(',')[0]}`
        : `${req.protocol}://${req.get('host')}`;
      
      const session = await stripe.checkout.sessions.create({
        customer: customerId,
        payment_method_types: ['card'],
        line_items: [{ price: priceId, quantity: 1 }],
        mode: 'payment',
        success_url: `${baseUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/payment/cancel`,
        metadata: {
          userId: user.id,
          serviceId: serviceId || '',
          bookingId: bookingId || '',
        },
      });

      res.json({ url: session.url });
    } catch (error: any) {
      console.error('Checkout error:', error);
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/stripe/subscription-checkout", requireAuth, async (req: any, res) => {
    try {
      const { priceId, trialDays } = req.body;
      const stripe = await getUncachableStripeClient();

      const user = await storage.getUser(req.userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      let customerId = user.stripeCustomerId;
      if (!customerId) {
        const customer = await stripe.customers.create({
          phone: user.phone,
          name: user.name,
          metadata: { userId: user.id },
        });
        await storage.updateUserStripeInfo(user.id, { stripeCustomerId: customer.id });
        customerId = customer.id;
      }

      const replitDomains = process.env.REPLIT_DOMAINS;
      const baseUrl = replitDomains 
        ? `https://${replitDomains.split(',')[0]}`
        : `${req.protocol}://${req.get('host')}`;
      
      const sessionParams: any = {
        customer: customerId,
        payment_method_types: ['card'],
        line_items: [{ price: priceId, quantity: 1 }],
        mode: 'subscription',
        success_url: `${baseUrl}/provider-register-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/provider-subscription`,
        metadata: {
          userId: user.id,
          type: 'provider_subscription',
        },
      };

      if (trialDays && trialDays > 0) {
        sessionParams.subscription_data = {
          trial_period_days: trialDays,
        };
      }
      
      const session = await stripe.checkout.sessions.create(sessionParams);

      res.json({ url: session.url });
    } catch (error: any) {
      console.error('Subscription checkout error:', error);
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/stripe/subscription", requireAuth, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.userId);
      if (!user?.stripeSubscriptionId) {
        return res.json({ subscription: null });
      }

      const subscription = await stripeStorage.getSubscription(user.stripeSubscriptionId);
      res.json({ subscription });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/stripe/portal", requireAuth, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.userId);
      if (!user?.stripeCustomerId) {
        return res.status(400).json({ error: "No Stripe customer found" });
      }

      const stripe = await getUncachableStripeClient();
      const replitDomains = process.env.REPLIT_DOMAINS;
      const baseUrl = replitDomains 
        ? `https://${replitDomains.split(',')[0]}`
        : `${req.protocol}://${req.get('host')}`;
      
      const session = await stripe.billingPortal.sessions.create({
        customer: user.stripeCustomerId,
        return_url: `${baseUrl}/profile`,
      });

      res.json({ url: session.url });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Categories API - Connected to admin panel
  app.get("/api/categories", async (req, res) => {
    try {
      const allCategories = await db.select().from(categories)
        .where(eq(categories.isActive, true))
        .orderBy(asc(categories.sortOrder));
      res.json(allCategories);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Reports API - Submit reports from app to admin
  app.post("/api/reports", requireAuth, async (req: any, res) => {
    try {
      const { type, subject, description, reportedId, reportedProviderId } = req.body;
      
      const [report] = await db.insert(reports).values({
        reporterId: req.userId,
        type: type || "complaint",
        subject,
        description,
        reportedId,
        reportedProviderId,
      }).returning();

      res.json(report);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Get user's reports
  app.get("/api/reports", requireAuth, async (req: any, res) => {
    try {
      const userReports = await db.select().from(reports)
        .where(eq(reports.reporterId, req.userId));
      res.json(userReports);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  return httpServer;
}
