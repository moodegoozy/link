import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { bookings as bookingsApi } from "@/lib/api";
import { format, startOfMonth, endOfMonth, subMonths } from "date-fns";
import { ar } from "date-fns/locale";

interface Earning {
  date: string;
  amount: number;
  serviceName: string;
  clientName: string;
  paymentMethod: string;
}

export default function ProviderEarnings() {
  const [, setLocation] = useLocation();
  const [earnings, setEarnings] = useState<Earning[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<string>("thisMonth");

  useEffect(() => {
    loadEarnings();
  }, []);

  const loadEarnings = async () => {
    try {
      const bookingsData = await bookingsApi.getProviderBookings();
      const completedBookings = bookingsData
        .filter((b: any) => b.status === "completed")
        .map((b: any) => ({
          date: b.date,
          amount: parseFloat(b.totalPrice),
          serviceName: b.service?.name || "خدمة",
          clientName: b.client?.name || "عميلة",
          paymentMethod: b.paymentMethod,
        }));
      setEarnings(completedBookings);
    } catch (error) {
      console.error("Error loading earnings:", error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredEarnings = () => {
    const now = new Date();
    switch (selectedPeriod) {
      case "thisMonth":
        return earnings.filter((e) => {
          const date = new Date(e.date);
          return date >= startOfMonth(now) && date <= endOfMonth(now);
        });
      case "lastMonth":
        const lastMonth = subMonths(now, 1);
        return earnings.filter((e) => {
          const date = new Date(e.date);
          return date >= startOfMonth(lastMonth) && date <= endOfMonth(lastMonth);
        });
      case "all":
        return earnings;
      default:
        return earnings;
    }
  };

  const filteredEarnings = getFilteredEarnings();
  const totalEarnings = filteredEarnings.reduce((sum, e) => sum + e.amount, 0);
  const cashEarnings = filteredEarnings
    .filter((e) => e.paymentMethod === "cash")
    .reduce((sum, e) => sum + e.amount, 0);
  const cardEarnings = filteredEarnings
    .filter((e) => e.paymentMethod === "card")
    .reduce((sum, e) => sum + e.amount, 0);

  const periods = [
    { id: "thisMonth", label: "هذا الشهر" },
    { id: "lastMonth", label: "الشهر الماضي" },
    { id: "all", label: "الكل" },
  ];

  return (
    <div className="app-container" data-testid="provider-earnings-screen">
      <div className="min-h-screen bg-[#F5F0EB]">
        <div className="bg-gradient-to-bl from-[#C8929B] to-[#B5838D] px-4 pt-12 pb-8 rounded-b-3xl">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setLocation("/provider-dashboard")}
              className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h1 className="text-xl font-bold text-white">الأرباح</h1>
          </div>

          <div className="text-center">
            <p className="text-white/70 text-sm mb-1">إجمالي الأرباح</p>
            <p className="text-4xl font-bold text-white">{totalEarnings.toFixed(0)} <span className="text-lg">ر.س</span></p>
          </div>

          <div className="flex gap-4 mt-6">
            <div className="flex-1 bg-white/20 rounded-2xl p-4 text-center">
              <p className="text-white/70 text-xs mb-1">نقداً</p>
              <p className="text-xl font-bold text-white">{cashEarnings.toFixed(0)} ر.س</p>
            </div>
            <div className="flex-1 bg-white/20 rounded-2xl p-4 text-center">
              <p className="text-white/70 text-xs mb-1">بطاقة</p>
              <p className="text-xl font-bold text-white">{cardEarnings.toFixed(0)} ر.س</p>
            </div>
          </div>
        </div>

        <div className="px-4 py-3 flex gap-2 overflow-x-auto -mt-4">
          {periods.map((period) => (
            <button
              key={period.id}
              onClick={() => setSelectedPeriod(period.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedPeriod === period.id
                  ? "bg-white text-[#C8929B] shadow-sm"
                  : "bg-white/50 text-[#8B7B7B]"
              }`}
              data-testid={`period-${period.id}`}
            >
              {period.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-3 border-[#C8929B] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredEarnings.length === 0 ? (
          <div className="text-center py-12 px-4">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">💰</span>
            </div>
            <h3 className="font-bold text-[#5D4E4E] mb-2">لا توجد أرباح</h3>
            <p className="text-sm text-[#8B7B7B]">لم تحققي أي أرباح في هذه الفترة</p>
          </div>
        ) : (
          <div className="p-4">
            <h3 className="font-bold text-[#5D4E4E] mb-4">سجل المعاملات ({filteredEarnings.length})</h3>
            <div className="space-y-3">
              {filteredEarnings.map((earning, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-4 flex items-center gap-4"
                  data-testid={`earning-${index}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    earning.paymentMethod === "card" ? "bg-blue-50" : "bg-green-50"
                  }`}>
                    {earning.paymentMethod === "card" ? (
                      <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                    ) : (
                      <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-[#5D4E4E]">{earning.serviceName}</h4>
                    <p className="text-sm text-[#8B7B7B]">{earning.clientName}</p>
                    <p className="text-xs text-[#A99999]">
                      {format(new Date(earning.date), "d MMMM yyyy", { locale: ar })}
                    </p>
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-green-500">+{earning.amount} ر.س</p>
                    <p className="text-xs text-[#8B7B7B]">
                      {earning.paymentMethod === "card" ? "بطاقة" : "نقداً"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
