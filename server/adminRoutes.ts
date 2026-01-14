import type { Express, Request, Response, NextFunction } from "express";
import { db } from "./db";
import { admins, users, providers, bookings, services, reviews, reports, categories, adminActivityLog, adminNotifications, commissions } from "@shared/schema";
import { eq, sql, desc, asc, count, sum, and, gte, lte, like, or } from "drizzle-orm";
import bcrypt from "bcryptjs";

const adminSessions = new Map<string, { adminId: string; role: string }>();

function generateAdminSessionId() {
  return "admin_" + Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function requireAdmin(req: any, res: Response, next: NextFunction) {
  const sessionId = req.headers.authorization?.replace("Bearer ", "");
  const session = sessionId ? adminSessions.get(sessionId) : null;

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  req.adminId = session.adminId;
  req.adminRole = session.role;
  next();
}

function requireSuperAdmin(req: any, res: Response, next: NextFunction) {
  if (req.adminRole !== "super_admin") {
    return res.status(403).json({ error: "Forbidden: Super admin access required" });
  }
  next();
}

async function logActivity(adminId: string, action: string, targetType?: string, targetId?: string, details?: string, ipAddress?: string) {
  await db.insert(adminActivityLog).values({
    adminId,
    action,
    targetType,
    targetId,
    details,
    ipAddress,
  });
}

export function registerAdminRoutes(app: Express) {
  
  // Admin Auth
  app.post("/api/admin/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const [admin] = await db.select().from(admins).where(eq(admins.email, email)).limit(1);
      if (!admin || !admin.isActive) {
        return res.status(401).json({ error: "بيانات الدخول غير صحيحة" });
      }

      const valid = await bcrypt.compare(password, admin.password);
      if (!valid) {
        return res.status(401).json({ error: "بيانات الدخول غير صحيحة" });
      }

      await db.update(admins).set({ lastLoginAt: new Date() }).where(eq(admins.id, admin.id));

      const sessionId = generateAdminSessionId();
      adminSessions.set(sessionId, { adminId: admin.id, role: admin.role });

      await logActivity(admin.id, "login", "admin", admin.id, "Admin logged in", req.ip);

      res.json({ 
        admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
        sessionId 
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/admin/auth/logout", requireAdmin, async (req: any, res) => {
    const sessionId = req.headers.authorization?.replace("Bearer ", "");
    if (sessionId) {
      await logActivity(req.adminId, "logout", "admin", req.adminId, "Admin logged out", req.ip);
      adminSessions.delete(sessionId);
    }
    res.json({ success: true });
  });

  app.get("/api/admin/auth/me", requireAdmin, async (req: any, res) => {
    try {
      const [admin] = await db.select().from(admins).where(eq(admins.id, req.adminId)).limit(1);
      if (!admin) {
        return res.status(404).json({ error: "Admin not found" });
      }
      res.json({ id: admin.id, name: admin.name, email: admin.email, role: admin.role });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Dashboard Statistics
  app.get("/api/admin/stats", requireAdmin, async (req: any, res) => {
    try {
      const [usersCount] = await db.select({ count: count() }).from(users);
      const [providersCount] = await db.select({ count: count() }).from(providers);
      const [bookingsCount] = await db.select({ count: count() }).from(bookings);
      const [reportsCount] = await db.select({ count: count() }).from(reports).where(eq(reports.status, "open"));
      
      const [totalRevenue] = await db.select({ 
        total: sum(bookings.totalPrice) 
      }).from(bookings).where(eq(bookings.paymentStatus, "paid"));

      const [pendingProviders] = await db.select({ count: count() }).from(providers).where(eq(providers.status, "pending"));
      
      const recentBookings = await db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(5);
      
      res.json({
        usersCount: usersCount?.count || 0,
        providersCount: providersCount?.count || 0,
        bookingsCount: bookingsCount?.count || 0,
        openReportsCount: reportsCount?.count || 0,
        totalRevenue: totalRevenue?.total || 0,
        pendingProvidersCount: pendingProviders?.count || 0,
        recentBookings,
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Users Management
  app.get("/api/admin/users", requireAdmin, async (req: any, res) => {
    try {
      const { search, role, page = 1, limit = 20 } = req.query;
      const offset = (Number(page) - 1) * Number(limit);

      let query = db.select().from(users);
      
      if (role) {
        query = query.where(eq(users.role, role as any)) as any;
      }

      if (search) {
        query = query.where(
          or(
            like(users.name, `%${search}%`),
            like(users.phone, `%${search}%`)
          )
        ) as any;
      }

      const allUsers = await query.orderBy(desc(users.createdAt)).limit(Number(limit)).offset(offset);
      const [totalCount] = await db.select({ count: count() }).from(users);

      res.json({
        users: allUsers.map(u => ({ ...u, password: undefined })),
        total: totalCount?.count || 0,
        page: Number(page),
        limit: Number(limit),
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/admin/users/:id/toggle-status", requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { role } = req.body;

      const [user] = await db.select().from(users).where(eq(users.id, id)).limit(1);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const [updated] = await db.update(users).set({ role }).where(eq(users.id, id)).returning();
      
      await logActivity(req.adminId, "update_user_role", "user", id, `Changed role to ${role}`, req.ip);

      res.json({ ...updated, password: undefined });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Providers Management
  app.get("/api/admin/providers", requireAdmin, async (req: any, res) => {
    try {
      const { status, search, page = 1, limit = 20 } = req.query;
      const offset = (Number(page) - 1) * Number(limit);

      let conditions = [];
      if (status) {
        conditions.push(eq(providers.status, status as any));
      }
      if (search) {
        conditions.push(
          or(
            like(providers.businessName, `%${search}%`),
            like(providers.city, `%${search}%`)
          ) as any
        );
      }

      const allProviders = await db.select()
        .from(providers)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(providers.createdAt))
        .limit(Number(limit))
        .offset(offset);

      const [totalCount] = await db.select({ count: count() }).from(providers);

      res.json({
        providers: allProviders,
        total: totalCount?.count || 0,
        page: Number(page),
        limit: Number(limit),
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/admin/providers/:id/status", requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { status, verified } = req.body;

      const updateData: any = {};
      if (status) updateData.status = status;
      if (typeof verified === "boolean") updateData.verified = verified;

      const [updated] = await db.update(providers).set(updateData).where(eq(providers.id, id)).returning();
      
      await logActivity(req.adminId, "update_provider_status", "provider", id, `Status: ${status}, Verified: ${verified}`, req.ip);

      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Bookings Management
  app.get("/api/admin/bookings", requireAdmin, async (req: any, res) => {
    try {
      const { status, dateFrom, dateTo, page = 1, limit = 20 } = req.query;
      const offset = (Number(page) - 1) * Number(limit);

      let conditions = [];
      if (status) {
        conditions.push(eq(bookings.status, status as any));
      }
      if (dateFrom) {
        conditions.push(gte(bookings.date, new Date(dateFrom as string)));
      }
      if (dateTo) {
        conditions.push(lte(bookings.date, new Date(dateTo as string)));
      }

      const allBookings = await db.select()
        .from(bookings)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(bookings.createdAt))
        .limit(Number(limit))
        .offset(offset);

      const [totalCount] = await db.select({ count: count() }).from(bookings);

      res.json({
        bookings: allBookings,
        total: totalCount?.count || 0,
        page: Number(page),
        limit: Number(limit),
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/admin/bookings/:id", requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { status, paymentStatus } = req.body;

      const updateData: any = {};
      if (status) updateData.status = status;
      if (paymentStatus) updateData.paymentStatus = paymentStatus;

      const [updated] = await db.update(bookings).set(updateData).where(eq(bookings.id, id)).returning();
      
      await logActivity(req.adminId, "update_booking", "booking", id, JSON.stringify(updateData), req.ip);

      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Categories Management
  app.get("/api/admin/categories", requireAdmin, async (req: any, res) => {
    try {
      const allCategories = await db.select().from(categories).orderBy(asc(categories.sortOrder));
      res.json(allCategories);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/admin/categories", requireAdmin, async (req: any, res) => {
    try {
      const { name, nameAr, icon, color, sortOrder } = req.body;
      
      const [category] = await db.insert(categories).values({
        name,
        nameAr,
        icon,
        color,
        sortOrder: sortOrder || 0,
      }).returning();

      await logActivity(req.adminId, "create_category", "category", category.id, `Created category: ${nameAr}`, req.ip);

      res.json(category);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/admin/categories/:id", requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { name, nameAr, icon, color, sortOrder, isActive } = req.body;

      const [updated] = await db.update(categories).set({
        name, nameAr, icon, color, sortOrder, isActive
      }).where(eq(categories.id, id)).returning();

      await logActivity(req.adminId, "update_category", "category", id, `Updated category`, req.ip);

      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/admin/categories/:id", requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      await db.delete(categories).where(eq(categories.id, id));
      
      await logActivity(req.adminId, "delete_category", "category", id, `Deleted category`, req.ip);

      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Reports/Complaints Management
  app.get("/api/admin/reports", requireAdmin, async (req: any, res) => {
    try {
      const { status, type, page = 1, limit = 20 } = req.query;
      const offset = (Number(page) - 1) * Number(limit);

      let conditions = [];
      if (status) {
        conditions.push(eq(reports.status, status as any));
      }
      if (type) {
        conditions.push(eq(reports.type, type as any));
      }

      const allReports = await db.select()
        .from(reports)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(reports.createdAt))
        .limit(Number(limit))
        .offset(offset);

      const [totalCount] = await db.select({ count: count() }).from(reports);

      res.json({
        reports: allReports,
        total: totalCount?.count || 0,
        page: Number(page),
        limit: Number(limit),
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/admin/reports/:id", requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { status, adminResponse } = req.body;

      const updateData: any = {
        status,
        adminResponse,
        assignedAdminId: req.adminId,
      };

      if (status === "closed") {
        updateData.resolvedAt = new Date();
      }

      const [updated] = await db.update(reports).set(updateData).where(eq(reports.id, id)).returning();

      await logActivity(req.adminId, "update_report", "report", id, `Status: ${status}`, req.ip);

      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Admin Notifications
  app.get("/api/admin/notifications", requireAdmin, async (req: any, res) => {
    try {
      const notifications = await db.select()
        .from(adminNotifications)
        .where(
          or(
            eq(adminNotifications.adminId, req.adminId),
            sql`${adminNotifications.adminId} IS NULL`
          )
        )
        .orderBy(desc(adminNotifications.createdAt))
        .limit(50);

      res.json(notifications);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/admin/notifications/:id/read", requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const [updated] = await db.update(adminNotifications).set({ read: true }).where(eq(adminNotifications.id, id)).returning();
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Send notifications to users
  app.post("/api/admin/notifications/send", requireAdmin, async (req: any, res) => {
    try {
      const { title, message, type, targetUserIds } = req.body;

      await logActivity(req.adminId, "send_notification", "notification", undefined, `Title: ${title}`, req.ip);

      res.json({ success: true, sentTo: targetUserIds?.length || "all" });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Activity Log
  app.get("/api/admin/activity-log", requireAdmin, requireSuperAdmin, async (req: any, res) => {
    try {
      const { adminId, action, page = 1, limit = 50 } = req.query;
      const offset = (Number(page) - 1) * Number(limit);

      let conditions = [];
      if (adminId) {
        conditions.push(eq(adminActivityLog.adminId, adminId as string));
      }
      if (action) {
        conditions.push(like(adminActivityLog.action, `%${action}%`));
      }

      const logs = await db.select()
        .from(adminActivityLog)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(adminActivityLog.createdAt))
        .limit(Number(limit))
        .offset(offset);

      res.json(logs);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Admin Management (Super Admin only)
  app.get("/api/admin/admins", requireAdmin, requireSuperAdmin, async (req: any, res) => {
    try {
      const allAdmins = await db.select().from(admins).orderBy(desc(admins.createdAt));
      res.json(allAdmins.map(a => ({ ...a, password: undefined })));
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/admin/admins", requireAdmin, requireSuperAdmin, async (req: any, res) => {
    try {
      const { email, password, name, role } = req.body;
      
      const hashedPassword = await bcrypt.hash(password, 10);
      const [admin] = await db.insert(admins).values({
        email,
        password: hashedPassword,
        name,
        role,
      }).returning();

      await logActivity(req.adminId, "create_admin", "admin", admin.id, `Created admin: ${email}`, req.ip);

      res.json({ ...admin, password: undefined });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/admin/admins/:id", requireAdmin, requireSuperAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { name, role, isActive, password } = req.body;

      const updateData: any = { name, role, isActive };
      if (password) {
        updateData.password = await bcrypt.hash(password, 10);
      }

      const [updated] = await db.update(admins).set(updateData).where(eq(admins.id, id)).returning();

      await logActivity(req.adminId, "update_admin", "admin", id, `Updated admin`, req.ip);

      res.json({ ...updated, password: undefined });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Financial Reports
  app.get("/api/admin/financial/summary", requireAdmin, async (req: any, res) => {
    try {
      const { period } = req.query;
      let dateCondition;

      const now = new Date();
      if (period === "month") {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        dateCondition = gte(bookings.createdAt, startOfMonth);
      } else if (period === "year") {
        const startOfYear = new Date(now.getFullYear(), 0, 1);
        dateCondition = gte(bookings.createdAt, startOfYear);
      }

      const [revenue] = await db.select({
        total: sum(bookings.totalPrice),
        count: count(),
      }).from(bookings)
        .where(dateCondition ? and(eq(bookings.paymentStatus, "paid"), dateCondition) : eq(bookings.paymentStatus, "paid"));

      const [pending] = await db.select({
        total: sum(bookings.totalPrice),
        count: count(),
      }).from(bookings)
        .where(dateCondition ? and(eq(bookings.paymentStatus, "pending"), dateCondition) : eq(bookings.paymentStatus, "pending"));

      res.json({
        paidRevenue: revenue?.total || 0,
        paidCount: revenue?.count || 0,
        pendingRevenue: pending?.total || 0,
        pendingCount: pending?.count || 0,
        period: period || "all",
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Export data (simple JSON export, can be converted to Excel/PDF on frontend)
  app.get("/api/admin/export/bookings", requireAdmin, async (req: any, res) => {
    try {
      const { dateFrom, dateTo } = req.query;
      
      let conditions = [];
      if (dateFrom) {
        conditions.push(gte(bookings.date, new Date(dateFrom as string)));
      }
      if (dateTo) {
        conditions.push(lte(bookings.date, new Date(dateTo as string)));
      }

      const data = await db.select()
        .from(bookings)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(bookings.createdAt));

      await logActivity(req.adminId, "export_bookings", "export", undefined, `Exported ${data.length} bookings`, req.ip);

      res.json(data);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/admin/export/users", requireAdmin, async (req: any, res) => {
    try {
      const data = await db.select({
        id: users.id,
        name: users.name,
        phone: users.phone,
        role: users.role,
        createdAt: users.createdAt,
      }).from(users).orderBy(desc(users.createdAt));

      await logActivity(req.adminId, "export_users", "export", undefined, `Exported ${data.length} users`, req.ip);

      res.json(data);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Create initial super admin (only works if no admins exist)
  app.post("/api/admin/setup", async (req, res) => {
    try {
      const [existingAdmin] = await db.select().from(admins).limit(1);
      if (existingAdmin) {
        return res.status(400).json({ error: "Admin already exists" });
      }

      const { email, password, name } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);
      
      const [admin] = await db.insert(admins).values({
        email,
        password: hashedPassword,
        name,
        role: "super_admin",
      }).returning();

      res.json({ message: "Super admin created successfully", email: admin.email });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });
}
