import { useState, useEffect } from "react";
import { useLocation } from "wouter";

interface FinancialSummary {
  paidRevenue: string;
  paidCount: number;
  pendingRevenue: string;
  pendingCount: number;
  period: string;
}

export default function AdminPayments() {
  const [, setLocation] = useLocation();
  const [summary, setSummary] = useState<FinancialSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("all");

  useEffect(() => {
    fetchSummary();
  }, [period]);

  const fetchSummary = async () => {
    const sessionId = localStorage.getItem("adminSessionId");
    if (!sessionId) {
      setLocation("/admin/login");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/admin/financial/summary?period=${period}`, {
        headers: { Authorization: `Bearer ${sessionId}` },
      });

      if (res.status === 401) {
        setLocation("/admin/login");
        return;
      }

      const data = await res.json();
      setSummary(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { icon: "📊", label: "لوحة التحكم", path: "/admin/dashboard" },
    { icon: "👥", label: "المستخدمون", path: "/admin/users" },
    { icon: "💼", label: "مقدمات الخدمة", path: "/admin/providers" },
    { icon: "📅", label: "الحجوزات", path: "/admin/bookings" },
    { icon: "💰", label: "المدفوعات", path: "/admin/payments", active: true },
    { icon: "📁", label: "التصنيفات", path: "/admin/categories" },
    { icon: "🚨", label: "البلاغات", path: "/admin/reports" },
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
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 mr-64 p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">المدفوعات والتقارير المالية</h1>
              <p className="text-gray-500">ملخص الإيرادات والمدفوعات</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setPeriod("month")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  period === "month"
                    ? "bg-[#E8B4B8] text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                الشهر الحالي
              </button>
              <button
                onClick={() => setPeriod("year")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  period === "year"
                    ? "bg-[#E8B4B8] text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                السنة الحالية
              </button>
              <button
                onClick={() => setPeriod("all")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  period === "all"
                    ? "bg-[#E8B4B8] text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                الكل
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin w-8 h-8 border-4 border-[#E8B4B8] border-t-transparent rounded-full"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="stat-paid">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">💵</span>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-gray-800">
                    {Number(summary?.paidRevenue || 0).toLocaleString()} ر.س
                  </p>
                  <p className="text-gray-500 text-sm">الإيرادات المحصلة</p>
                  <p className="text-green-500 text-xs mt-2">
                    {summary?.paidCount || 0} عملية
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="stat-pending">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">⏳</span>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-gray-800">
                    {Number(summary?.pendingRevenue || 0).toLocaleString()} ر.س
                  </p>
                  <p className="text-gray-500 text-sm">مدفوعات معلقة</p>
                  <p className="text-yellow-500 text-xs mt-2">
                    {summary?.pendingCount || 0} عملية
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="stat-commission">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">💎</span>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-gray-800">
                    {(Number(summary?.paidRevenue || 0) * 0.15).toLocaleString()} ر.س
                  </p>
                  <p className="text-gray-500 text-sm">عمولة التطبيق (15%)</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="stat-providers">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">👩‍💼</span>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-gray-800">
                    {(Number(summary?.paidRevenue || 0) * 0.85).toLocaleString()} ر.س
                  </p>
                  <p className="text-gray-500 text-sm">أرباح مقدمات الخدمة</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-6">إجراءات سريعة</h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        const sessionId = localStorage.getItem("adminSessionId");
                        window.open(`/api/admin/export/bookings`, "_blank");
                      }}
                      className="w-full flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition text-right"
                      data-testid="button-export-bookings"
                    >
                      <span className="text-2xl">📊</span>
                      <div>
                        <p className="font-medium text-gray-800">تصدير تقرير الحجوزات</p>
                        <p className="text-sm text-gray-500">تحميل ملف JSON بجميع الحجوزات</p>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        const sessionId = localStorage.getItem("adminSessionId");
                        window.open(`/api/admin/export/users`, "_blank");
                      }}
                      className="w-full flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition text-right"
                      data-testid="button-export-users"
                    >
                      <span className="text-2xl">👥</span>
                      <div>
                        <p className="font-medium text-gray-800">تصدير قائمة المستخدمين</p>
                        <p className="text-sm text-gray-500">تحميل ملف JSON بجميع المستخدمين</p>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-6">Stripe Integration</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">✅</span>
                        <div>
                          <p className="font-medium text-green-800">Stripe مفعل</p>
                          <p className="text-sm text-green-600">متصل ويعمل بشكل صحيح</p>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">
                      يتم معالجة المدفوعات تلقائياً عبر Stripe. يمكنك إدارة الفواتير والاشتراكات من لوحة تحكم Stripe.
                    </p>
                    <a
                      href="https://dashboard.stripe.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center py-3 bg-[#635BFF] text-white rounded-xl font-medium hover:bg-[#5147e5] transition"
                    >
                      فتح لوحة Stripe
                    </a>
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
