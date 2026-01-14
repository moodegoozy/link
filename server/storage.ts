import {
  users,
  providers,
  services,
  availability,
  bookings,
  reviews,
  favorites,
  conversations,
  messages,
  type User,
  type InsertUser,
  type Provider,
  type InsertProvider,
  type Service,
  type InsertService,
  type Availability,
  type InsertAvailability,
  type Booking,
  type InsertBooking,
  type Review,
  type InsertReview,
  type Favorite,
  type InsertFavorite,
  type Conversation,
  type InsertConversation,
  type Message,
  type InsertMessage,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByPhone(phone: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserStripeInfo(userId: string, stripeInfo: { stripeCustomerId?: string; stripeSubscriptionId?: string }): Promise<User | undefined>;

  // Providers
  getProvider(id: string): Promise<Provider | undefined>;
  getProviderByUserId(userId: string): Promise<Provider | undefined>;
  getProviders(filters?: { category?: string; city?: string }): Promise<Provider[]>;
  createProvider(provider: InsertProvider): Promise<Provider>;
  updateProvider(id: string, updates: Partial<InsertProvider>): Promise<Provider | undefined>;

  // Services
  getService(id: string): Promise<Service | undefined>;
  getServicesByProvider(providerId: string): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, updates: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: string): Promise<void>;

  // Availability
  getAvailabilityByProvider(providerId: string): Promise<Availability[]>;
  createAvailability(availability: InsertAvailability): Promise<Availability>;
  deleteAvailability(id: string): Promise<void>;

  // Bookings
  getBooking(id: string): Promise<Booking | undefined>;
  getBookingsByClient(clientId: string): Promise<Booking[]>;
  getBookingsByProvider(providerId: string): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: string, status: "pending" | "confirmed" | "completed" | "cancelled"): Promise<Booking | undefined>;

  // Reviews
  getReviewsByProvider(providerId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;

  // Favorites
  getFavoritesByUser(userId: string): Promise<Favorite[]>;
  createFavorite(favorite: InsertFavorite): Promise<Favorite>;
  deleteFavorite(userId: string, providerId: string): Promise<void>;
  isFavorite(userId: string, providerId: string): Promise<boolean>;

  // Conversations
  getConversation(id: string): Promise<Conversation | undefined>;
  getConversationsByUser(userId: string): Promise<Conversation[]>;
  getOrCreateConversation(clientId: string, providerId: string): Promise<Conversation>;

  // Messages
  getMessagesByConversation(conversationId: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessagesAsRead(conversationId: string, userId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByPhone(phone: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.phone, phone));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUserStripeInfo(
    userId: string,
    stripeInfo: { stripeCustomerId?: string; stripeSubscriptionId?: string }
  ): Promise<User | undefined> {
    const [updated] = await db
      .update(users)
      .set(stripeInfo)
      .where(eq(users.id, userId))
      .returning();
    return updated || undefined;
  }

  // Providers
  async getProvider(id: string): Promise<Provider | undefined> {
    const [provider] = await db.select().from(providers).where(eq(providers.id, id));
    return provider || undefined;
  }

  async getProviderByUserId(userId: string): Promise<Provider | undefined> {
    const [provider] = await db.select().from(providers).where(eq(providers.userId, userId));
    return provider || undefined;
  }

  async getProviders(filters?: { category?: string; city?: string }): Promise<Provider[]> {
    const conditions = [eq(providers.status, "approved")];
    
    if (filters?.category) {
      conditions.push(eq(providers.category, filters.category));
    }
    if (filters?.city) {
      conditions.push(eq(providers.city, filters.city));
    }
    
    return await db.select().from(providers).where(and(...conditions));
  }

  async searchProviders(filters: {
    query?: string;
    categories?: string[];
    minPrice?: number;
    maxPrice?: number;
    city?: string;
    sortBy?: string;
  }): Promise<any[]> {
    const categoryMap: Record<string, string[]> = {
      beauty: ["beauty", "تجميل", "مكياج"],
      hair: ["hair", "شعر", "تسريحات"],
      nails: ["nails", "أظافر", "مناكير"],
      skincare: ["skincare", "عناية بالبشرة", "عناية"],
      bridal: ["bridal", "عرائس", "عروس"],
      henna: ["henna", "حناء"],
      massage: ["massage", "مساج"],
      lashes: ["lashes", "رموش"],
    };

    const expandCategories = (cats: string[]): string[] => {
      const expanded: string[] = [];
      for (const cat of cats) {
        if (categoryMap[cat]) {
          expanded.push(...categoryMap[cat]);
        } else {
          expanded.push(cat);
        }
      }
      return expanded;
    };

    const results = await db
      .select({
        provider: providers,
        minServicePrice: sql<number>`MIN(CAST(${services.price} AS DECIMAL))`.as('min_price'),
        maxServicePrice: sql<number>`MAX(CAST(${services.price} AS DECIMAL))`.as('max_price'),
      })
      .from(providers)
      .leftJoin(services, eq(providers.id, services.providerId))
      .where(eq(providers.status, "approved"))
      .groupBy(providers.id);

    const expandedCategories = filters.categories ? expandCategories(filters.categories) : null;

    let filtered = results.filter((r) => {
      if (expandedCategories && expandedCategories.length > 0) {
        const providerCatLower = r.provider.category.toLowerCase();
        const match = expandedCategories.some(c => providerCatLower.includes(c.toLowerCase()));
        if (!match) return false;
      }
      if (filters.query) {
        const searchLower = filters.query.toLowerCase();
        const nameMatch = r.provider.businessName.toLowerCase().includes(searchLower);
        const categoryMatch = r.provider.category.toLowerCase().includes(searchLower);
        const bioMatch = r.provider.bio?.toLowerCase().includes(searchLower);
        if (!nameMatch && !categoryMatch && !bioMatch) return false;
      }
      if (filters.city && r.provider.city !== filters.city) return false;
      
      const minSvcPrice = r.minServicePrice !== null ? Number(r.minServicePrice) : null;
      const maxSvcPrice = r.maxServicePrice !== null ? Number(r.maxServicePrice) : null;
      
      if (filters.minPrice !== undefined && minSvcPrice !== null) {
        if (maxSvcPrice !== null && maxSvcPrice < filters.minPrice) return false;
      }
      if (filters.maxPrice !== undefined && minSvcPrice !== null) {
        if (minSvcPrice > filters.maxPrice) return false;
      }
      return true;
    });

    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'rating':
          filtered.sort((a, b) => Number(b.provider.rating || 0) - Number(a.provider.rating || 0));
          break;
        case 'price_low':
          filtered.sort((a, b) => Number(a.minServicePrice || 9999) - Number(b.minServicePrice || 9999));
          break;
        case 'price_high':
          filtered.sort((a, b) => Number(b.minServicePrice || 0) - Number(a.minServicePrice || 0));
          break;
        case 'reviews':
          filtered.sort((a, b) => (b.provider.reviewCount || 0) - (a.provider.reviewCount || 0));
          break;
      }
    } else {
      filtered.sort((a, b) => Number(b.provider.rating || 0) - Number(a.provider.rating || 0));
    }

    return filtered.map((r) => ({
      ...r.provider,
      minPrice: r.minServicePrice !== null ? Number(r.minServicePrice) : null,
      maxPrice: r.maxServicePrice !== null ? Number(r.maxServicePrice) : null,
    }));
  }

  async createProvider(provider: InsertProvider): Promise<Provider> {
    const [newProvider] = await db.insert(providers).values(provider).returning();
    return newProvider;
  }

  async updateProvider(id: string, updates: Partial<InsertProvider>): Promise<Provider | undefined> {
    const [updated] = await db
      .update(providers)
      .set(updates)
      .where(eq(providers.id, id))
      .returning();
    return updated || undefined;
  }

  // Services
  async getService(id: string): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service || undefined;
  }

  async getServicesByProvider(providerId: string): Promise<Service[]> {
    return await db.select().from(services).where(eq(services.providerId, providerId));
  }

  async createService(service: InsertService): Promise<Service> {
    const [newService] = await db.insert(services).values(service).returning();
    return newService;
  }

  async updateService(id: string, updates: Partial<InsertService>): Promise<Service | undefined> {
    const [updated] = await db
      .update(services)
      .set(updates)
      .where(eq(services.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteService(id: string): Promise<void> {
    await db.delete(services).where(eq(services.id, id));
  }

  // Availability
  async getAvailability(id: string): Promise<Availability | undefined> {
    const [slot] = await db.select().from(availability).where(eq(availability.id, id));
    return slot || undefined;
  }

  async getAvailabilityByProvider(providerId: string): Promise<Availability[]> {
    return await db.select().from(availability).where(eq(availability.providerId, providerId));
  }

  async createAvailability(avail: InsertAvailability): Promise<Availability> {
    const [newAvail] = await db.insert(availability).values(avail).returning();
    return newAvail;
  }

  async updateAvailability(id: string, updates: Partial<InsertAvailability>): Promise<Availability | undefined> {
    const [updated] = await db
      .update(availability)
      .set(updates)
      .where(eq(availability.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteAvailability(id: string): Promise<void> {
    await db.delete(availability).where(eq(availability.id, id));
  }

  // Bookings
  async getBooking(id: string): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking || undefined;
  }

  async getBookingsByClient(clientId: string): Promise<Booking[]> {
    return await db
      .select()
      .from(bookings)
      .where(eq(bookings.clientId, clientId))
      .orderBy(desc(bookings.date));
  }

  async getBookingsByProvider(providerId: string): Promise<Booking[]> {
    return await db
      .select()
      .from(bookings)
      .where(eq(bookings.providerId, providerId))
      .orderBy(desc(bookings.date));
  }

  async getBookingsByProviderWithDetails(providerId: string): Promise<any[]> {
    const bookingsList = await db
      .select()
      .from(bookings)
      .where(eq(bookings.providerId, providerId))
      .orderBy(desc(bookings.date));

    const results = await Promise.all(
      bookingsList.map(async (booking) => {
        const [client] = await db.select().from(users).where(eq(users.id, booking.clientId));
        const [service] = await db.select().from(services).where(eq(services.id, booking.serviceId));
        return {
          ...booking,
          client: client ? { id: client.id, name: client.name, phone: client.phone } : null,
          service: service ? { id: service.id, name: service.name, duration: service.duration } : null,
        };
      })
    );
    return results;
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db.insert(bookings).values(booking).returning();
    return newBooking;
  }

  async updateBookingStatus(
    id: string,
    status: "pending" | "confirmed" | "completed" | "cancelled"
  ): Promise<Booking | undefined> {
    const [updated] = await db
      .update(bookings)
      .set({ status })
      .where(eq(bookings.id, id))
      .returning();
    return updated || undefined;
  }

  // Reviews
  async getReviewsByProvider(providerId: string): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.providerId, providerId))
      .orderBy(desc(reviews.createdAt));
  }

  async createReview(review: InsertReview): Promise<Review> {
    const [newReview] = await db.insert(reviews).values(review).returning();
    
    // Update provider rating
    const providerReviews = await this.getReviewsByProvider(review.providerId);
    const avgRating = providerReviews.reduce((sum, r) => sum + r.rating, 0) / providerReviews.length;
    
    await db
      .update(providers)
      .set({
        rating: avgRating.toFixed(1),
        reviewCount: providerReviews.length,
      })
      .where(eq(providers.id, review.providerId));
    
    return newReview;
  }

  // Favorites
  async getFavoritesByUser(userId: string): Promise<Favorite[]> {
    return await db.select().from(favorites).where(eq(favorites.userId, userId));
  }

  async createFavorite(favorite: InsertFavorite): Promise<Favorite> {
    const [newFavorite] = await db.insert(favorites).values(favorite).returning();
    return newFavorite;
  }

  async deleteFavorite(userId: string, providerId: string): Promise<void> {
    await db
      .delete(favorites)
      .where(and(eq(favorites.userId, userId), eq(favorites.providerId, providerId)));
  }

  async isFavorite(userId: string, providerId: string): Promise<boolean> {
    const [fav] = await db
      .select()
      .from(favorites)
      .where(and(eq(favorites.userId, userId), eq(favorites.providerId, providerId)));
    return !!fav;
  }

  // Conversations
  async getConversation(id: string): Promise<Conversation | undefined> {
    const [conversation] = await db.select().from(conversations).where(eq(conversations.id, id));
    return conversation || undefined;
  }

  async getConversationsByUser(userId: string): Promise<Conversation[]> {
    return await db
      .select()
      .from(conversations)
      .where(sql`${conversations.clientId} = ${userId} OR ${conversations.providerId} = ${userId}`)
      .orderBy(desc(conversations.lastMessageAt));
  }

  async getOrCreateConversation(clientId: string, providerId: string): Promise<Conversation> {
    const [existing] = await db
      .select()
      .from(conversations)
      .where(
        and(
          eq(conversations.clientId, clientId),
          eq(conversations.providerId, providerId)
        )
      );

    if (existing) return existing;

    const [newConversation] = await db
      .insert(conversations)
      .values({ clientId, providerId })
      .returning();
    return newConversation;
  }

  // Messages
  async getMessagesByConversation(conversationId: string): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(eq(messages.conversationId, conversationId))
      .orderBy(messages.createdAt);
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    
    // Update conversation last message time
    await db
      .update(conversations)
      .set({ lastMessageAt: new Date() })
      .where(eq(conversations.id, message.conversationId));
    
    return newMessage;
  }

  async markMessagesAsRead(conversationId: string, userId: string): Promise<void> {
    await db
      .update(messages)
      .set({ read: true })
      .where(
        and(
          eq(messages.conversationId, conversationId),
          sql`${messages.senderId} != ${userId}`
        )
      );
  }
}

export const storage = new DatabaseStorage();
