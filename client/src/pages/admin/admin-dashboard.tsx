import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import AdminSidebar from "@/components/admin-sidebar";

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

  const getRoleLabel = (role: string) => {
    const roles: Record<string, string> = {
      super_admin: "المدير العام",
      financial: "المالية",
      support: "الدعم",
      reviewer: "المراجعة",
    };
    return roles[role] || role;
  };

  return (
    <div className="min-h-screen bg-[#F5F0EB]" dir="rtl">
      <div className="flex">
        <AdminSidebar activePath="/admin/dashboard" />

        <main className="flex-1 mr-64 p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#2C2C2C]">مرحباً {admin?.name || ""}!</h1>
            <p className="text-[#7A7A7A]">نظرة عامة على أداء التطبيق</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin w-8 h-8 border-4 border-[#E8B4B8] border-t-transparent rounded-full"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8B4B8]/10" data-testid="stat-users">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-[#E8B4B8]/20 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">👥</span>
                    </div>
                    <span className="text-[#E8B4B8] text-sm">+12%</span>
                  </div>
                  <p className="text-3xl font-bold text-[#2C2C2C]">{stats?.usersCount || 0}</p>
                  <p className="text-[#7A7A7A] text-sm">إجمالي المستخدمين</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8B4B8]/10" data-testid="stat-providers">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-[#D4979C]/20 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">💼</span>
                    </div>
                    <span className="text-[#E8B4B8] text-sm">+8%</span>
                  </div>
                  <p className="text-3xl font-bold text-[#2C2C2C]">{stats?.providersCount || 0}</p>
                  <p className="text-[#7A7A7A] text-sm">مقدمات الخدمة</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8B4B8]/10" data-testid="stat-bookings">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-[#C88A8E]/20 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">📅</span>
                    </div>
                    <span className="text-[#E8B4B8] text-sm">+24%</span>
                  </div>
                  <p className="text-3xl font-bold text-[#2C2C2C]">{stats?.bookingsCount || 0}</p>
                  <p className="text-[#7A7A7A] text-sm">إجمالي الحجوزات</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8B4B8]/10" data-testid="stat-revenue">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-[#B97A7E]/20 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">💰</span>
                    </div>
                    <span className="text-[#E8B4B8] text-sm">+15%</span>
                  </div>
                  <p className="text-3xl font-bold text-[#2C2C2C]">
                    {Number(stats?.totalRevenue || 0).toLocaleString()} ر.س
                  </p>
                  <p className="text-[#7A7A7A] text-sm">إجمالي الإيرادات</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8B4B8]/10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-[#2C2C2C]">طلبات انتظار الموافقة</h3>
                    <span className="bg-[#E8B4B8]/20 text-[#D4979C] px-3 py-1 rounded-full text-sm">
                      {stats?.pendingProvidersCount || 0}
                    </span>
                  </div>
                  <button
                    onClick={() => setLocation("/admin/providers?status=pending")}
                    className="w-full bg-[#F5F0EB] text-[#D4979C] py-3 rounded-xl text-sm font-medium hover:bg-[#E8B4B8]/20 transition"
                    data-testid="action-review-providers"
                  >
                    مراجعة الطلبات
                  </button>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8B4B8]/10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-[#2C2C2C]">البلاغات المفتوحة</h3>
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                      {stats?.openReportsCount || 0}
                    </span>
                  </div>
                  <button
                    onClick={() => setLocation("/admin/reports")}
                    className="w-full bg-red-50 text-red-600 py-3 rounded-xl text-sm font-medium hover:bg-red-100 transition"
                    data-testid="action-review-reports"
                  >
                    مراجعة البلاغات
                  </button>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8B4B8]/10">
                  <h3 className="font-bold text-[#2C2C2C] mb-4">روابط سريعة</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setLocation("/admin/users")}
                      className="w-full bg-[#F5F0EB] text-[#5A5A5A] py-2 px-4 rounded-xl text-sm text-right hover:bg-[#E8B4B8]/20 transition flex items-center gap-2"
                      data-testid="action-users"
                    >
                      <span>👥</span> إدارة المستخدمين
                    </button>
                    <button
                      onClick={() => setLocation("/admin/categories")}
                      className="w-full bg-[#F5F0EB] text-[#5A5A5A] py-2 px-4 rounded-xl text-sm text-right hover:bg-[#E8B4B8]/20 transition flex items-center gap-2"
                      data-testid="action-categories"
                    >
                      <span>📁</span> إدارة التصنيفات
                    </button>
                    <button
                      onClick={() => setLocation("/admin/payments")}
                      className="w-full bg-[#F5F0EB] text-[#5A5A5A] py-2 px-4 rounded-xl text-sm text-right hover:bg-[#E8B4B8]/20 transition flex items-center gap-2"
                      data-testid="action-payments"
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
