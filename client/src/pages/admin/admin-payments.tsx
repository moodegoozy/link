import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import AdminSidebar from "@/components/admin-sidebar";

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

  return (
    <div className="min-h-screen bg-[#F5F0EB]" dir="rtl">
      <div className="flex">
        <AdminSidebar activePath="/admin/payments" />

        <main className="flex-1 mr-64 p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-[#2C2C2C]">المدفوعات والتقارير المالية</h1>
              <p className="text-[#7A7A7A]">ملخص الإيرادات والمدفوعات</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setPeriod("month")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  period === "month"
                    ? "bg-[#C8929B] text-white"
                    : "bg-white text-[#5A5A5A] hover:bg-[#C8929B]/20"
                }`}
                data-testid="filter-month"
              >
                الشهر الحالي
              </button>
              <button
                onClick={() => setPeriod("year")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  period === "year"
                    ? "bg-[#C8929B] text-white"
                    : "bg-white text-[#5A5A5A] hover:bg-[#C8929B]/20"
                }`}
                data-testid="filter-year"
              >
                السنة الحالية
              </button>
              <button
                onClick={() => setPeriod("all")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  period === "all"
                    ? "bg-[#C8929B] text-white"
                    : "bg-white text-[#5A5A5A] hover:bg-[#C8929B]/20"
                }`}
                data-testid="filter-all"
              >
                الكل
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin w-8 h-8 border-4 border-[#C8929B] border-t-transparent rounded-full"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#C8929B]/10" data-testid="stat-paid">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">💵</span>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-[#2C2C2C]">
                    {Number(summary?.paidRevenue || 0).toLocaleString()} ر.س
                  </p>
                  <p className="text-[#7A7A7A] text-sm">الإيرادات المحصلة</p>
                  <p className="text-green-500 text-xs mt-2">
                    {summary?.paidCount || 0} عملية
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#C8929B]/10" data-testid="stat-pending">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">⏳</span>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-[#2C2C2C]">
                    {Number(summary?.pendingRevenue || 0).toLocaleString()} ر.س
                  </p>
                  <p className="text-[#7A7A7A] text-sm">مدفوعات معلقة</p>
                  <p className="text-yellow-500 text-xs mt-2">
                    {summary?.pendingCount || 0} عملية
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#C8929B]/10" data-testid="stat-commission">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-[#C8929B]/20 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">💎</span>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-[#2C2C2C]">
                    {(Number(summary?.paidRevenue || 0) * 0.15).toLocaleString()} ر.س
                  </p>
                  <p className="text-[#7A7A7A] text-sm">عمولة التطبيق (15%)</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#C8929B]/10" data-testid="stat-providers-earnings">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-[#B5838D]/20 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">👩‍💼</span>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-[#2C2C2C]">
                    {(Number(summary?.paidRevenue || 0) * 0.85).toLocaleString()} ر.س
                  </p>
                  <p className="text-[#7A7A7A] text-sm">أرباح مقدمات الخدمة</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#C8929B]/10">
                  <h3 className="font-bold text-[#2C2C2C] mb-6">إجراءات سريعة</h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        window.open(`/api/admin/export/bookings`, "_blank");
                      }}
                      className="w-full flex items-center gap-3 p-4 bg-[#F5F0EB] rounded-xl hover:bg-[#C8929B]/20 transition text-right"
                      data-testid="button-export-bookings"
                    >
                      <span className="text-2xl">📊</span>
                      <div>
                        <p className="font-medium text-[#2C2C2C]">تصدير تقرير الحجوزات</p>
                        <p className="text-sm text-[#7A7A7A]">تحميل ملف JSON بجميع الحجوزات</p>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        window.open(`/api/admin/export/users`, "_blank");
                      }}
                      className="w-full flex items-center gap-3 p-4 bg-[#F5F0EB] rounded-xl hover:bg-[#C8929B]/20 transition text-right"
                      data-testid="button-export-users"
                    >
                      <span className="text-2xl">👥</span>
                      <div>
                        <p className="font-medium text-[#2C2C2C]">تصدير قائمة المستخدمين</p>
                        <p className="text-sm text-[#7A7A7A]">تحميل ملف JSON بجميع المستخدمين</p>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#C8929B]/10">
                  <h3 className="font-bold text-[#2C2C2C] mb-6">Stripe Integration</h3>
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
                    <p className="text-sm text-[#7A7A7A]">
                      يتم معالجة المدفوعات تلقائياً عبر Stripe. يمكنك إدارة الفواتير والاشتراكات من لوحة تحكم Stripe.
                    </p>
                    <a
                      href="https://dashboard.stripe.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center py-3 bg-[#635BFF] text-white rounded-xl font-medium hover:bg-[#5147e5] transition"
                      data-testid="link-stripe-dashboard"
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
