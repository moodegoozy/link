import { useState, useEffect } from "react";
import { useLocation } from "wouter";

interface Stats {
  usersCount: number;
  providersCount: number;
  bookingsCount: number;
  openReportsCount: number;
  totalRevenue: string;
  pendingProvidersCount: number;
}

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [stats, setStats] = useState<Stats | null>(null);
  const [admin, setAdmin] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const adminData = localStorage.getItem("adminData");
    if (adminData) {
      setAdmin(JSON.parse(adminData));
    }
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const sessionId = localStorage.getItem("adminSessionId");
    if (!sessionId) {
      setLocation("/admin/login");
      return;
    }

    try {
      const res = await fetch("/api/admin/stats", {
        headers: { Authorization: `Bearer ${sessionId}` },
      });

      if (res.status === 401) {
        localStorage.removeItem("adminSessionId");
        localStorage.removeItem("adminData");
        setLocation("/admin/login");
        return;
      }

      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    const sessionId = localStorage.getItem("adminSessionId");
    if (sessionId) {
      await fetch("/api/admin/auth/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${sessionId}` },
      });
    }
    localStorage.removeItem("adminSessionId");
    localStorage.removeItem("adminData");
    setLocation("/admin/login");
  };

  const getRoleLabel = (role: string) => {
    const roles: Record<string, string> = {
      super_admin: "المدير العام",
      financial: "المالية",
      support: "الدعم",
      reviewer: "المراجعة",
    };
    return roles[role] || role;
  };

  const menuItems = [
    { icon: "📊", label: "لوحة التحكم", path: "/admin/dashboard", active: true },
    { icon: "👥", label: "المستخدمون", path: "/admin/users" },
    { icon: "💼", label: "مقدمات الخدمة", path: "/admin/providers" },
    { icon: "📅", label: "الحجوزات", path: "/admin/bookings" },
    { icon: "💰", label: "المدفوعات", path: "/admin/payments" },
    { icon: "📁", label: "التصنيفات", path: "/admin/categories" },
    { icon: "🚨", label: "البلاغات", path: "/admin/reports" },
    { icon: "🔔", label: "الإشعارات", path: "/admin/notifications" },
    { icon: "👤", label: "المديرون", path: "/admin/admins" },
    { icon: "📋", label: "سجل النشاط", path: "/admin/activity" },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <div className="flex">
        <aside className="w-64 bg-[#1a1a2e] min-h-screen fixed right-0 top-0">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">👑</span>
              </div>
              <div>
                <h1 className="text-white font-bold">لينك</h1>
                <p className="text-gray-400 text-xs">لوحة التحكم</p>
              </div>
            </div>
          </div>

          <nav className="p-4 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => setLocation(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition text-right ${
                  item.active
                    ? "bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
                data-testid={`nav-${item.path.split("/").pop()}`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="absolute bottom-0 right-0 left-0 p-4 border-t border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
                <span className="text-white">👤</span>
              </div>
              <div>
                <p className="text-white text-sm font-medium">{admin?.name || "المدير"}</p>
                <p className="text-gray-400 text-xs">{admin ? getRoleLabel(admin.role) : ""}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full text-gray-400 hover:text-red-400 text-sm py-2 transition flex items-center justify-center gap-2"
              data-testid="button-logout"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              تسجيل الخروج
            </button>
          </div>
        </aside>

        <main className="flex-1 mr-64 p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-800">مرحباً {admin?.name || ""}!</h1>
            <p className="text-gray-500">نظرة عامة على أداء التطبيق</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin w-8 h-8 border-4 border-[#E8B4B8] border-t-transparent rounded-full"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="stat-users">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">👥</span>
                    </div>
                    <span className="text-green-500 text-sm">+12%</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-800">{stats?.usersCount || 0}</p>
                  <p className="text-gray-500 text-sm">إجمالي المستخدمين</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="stat-providers">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">💼</span>
                    </div>
                    <span className="text-green-500 text-sm">+8%</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-800">{stats?.providersCount || 0}</p>
                  <p className="text-gray-500 text-sm">مقدمات الخدمة</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="stat-bookings">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">📅</span>
                    </div>
                    <span className="text-green-500 text-sm">+24%</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-800">{stats?.bookingsCount || 0}</p>
                  <p className="text-gray-500 text-sm">إجمالي الحجوزات</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="stat-revenue">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">💰</span>
                    </div>
                    <span className="text-green-500 text-sm">+15%</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-800">
                    {Number(stats?.totalRevenue || 0).toLocaleString()} ر.س
                  </p>
                  <p className="text-gray-500 text-sm">إجمالي الإيرادات</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-800">طلبات انتظار الموافقة</h3>
                    <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm">
                      {stats?.pendingProvidersCount || 0}
                    </span>
                  </div>
                  <button
                    onClick={() => setLocation("/admin/providers?status=pending")}
                    className="w-full bg-orange-50 text-orange-600 py-3 rounded-xl text-sm font-medium hover:bg-orange-100 transition"
                  >
                    مراجعة الطلبات
                  </button>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-800">البلاغات المفتوحة</h3>
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                      {stats?.openReportsCount || 0}
                    </span>
                  </div>
                  <button
                    onClick={() => setLocation("/admin/reports")}
                    className="w-full bg-red-50 text-red-600 py-3 rounded-xl text-sm font-medium hover:bg-red-100 transition"
                  >
                    مراجعة البلاغات
                  </button>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-4">روابط سريعة</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setLocation("/admin/users")}
                      className="w-full bg-gray-50 text-gray-700 py-2 px-4 rounded-xl text-sm text-right hover:bg-gray-100 transition flex items-center gap-2"
                    >
                      <span>👥</span> إدارة المستخدمين
                    </button>
                    <button
                      onClick={() => setLocation("/admin/categories")}
                      className="w-full bg-gray-50 text-gray-700 py-2 px-4 rounded-xl text-sm text-right hover:bg-gray-100 transition flex items-center gap-2"
                    >
                      <span>📁</span> إدارة التصنيفات
                    </button>
                    <button
                      onClick={() => setLocation("/admin/payments")}
                      className="w-full bg-gray-50 text-gray-700 py-2 px-4 rounded-xl text-sm text-right hover:bg-gray-100 transition flex items-center gap-2"
                    >
                      <span>💳</span> التقارير المالية
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
