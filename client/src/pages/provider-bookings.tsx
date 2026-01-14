import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { bookings as bookingsApi } from "@/lib/api";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

interface Booking {
  id: string;
  date: string;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  totalPrice: string;
  notes: string | null;
  client: { id: string; name: string; phone: string };
  service: { id: string; name: string; duration: number };
}

const statusLabels: Record<string, { label: string; color: string }> = {
  pending: { label: "بانتظار التأكيد", color: "bg-yellow-100 text-yellow-700" },
  confirmed: { label: "مؤكد", color: "bg-blue-100 text-blue-700" },
  completed: { label: "مكتمل", color: "bg-green-100 text-green-700" },
  cancelled: { label: "ملغي", color: "bg-red-100 text-red-700" },
};

export default function ProviderBookings() {
  const [, setLocation] = useLocation();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("pending");

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const data = await bookingsApi.getProviderBookings();
      setBookings(data);
    } catch (error) {
      console.error("Error loading bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (bookingId: string, newStatus: string) => {
    try {
      await bookingsApi.updateStatus(bookingId, newStatus);
      loadBookings();
    } catch (error) {
      console.error("Error updating booking:", error);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (activeTab === "all") return true;
    return b.status === activeTab;
  });

  const tabs = [
    { id: "pending", label: "جديدة", count: bookings.filter(b => b.status === "pending").length },
    { id: "confirmed", label: "مؤكدة", count: bookings.filter(b => b.status === "confirmed").length },
    { id: "completed", label: "مكتملة", count: bookings.filter(b => b.status === "completed").length },
    { id: "all", label: "الكل", count: bookings.length },
  ];

  return (
    <div className="app-container" data-testid="provider-bookings-screen">
      <div className="min-h-screen bg-[#F5F0EB]">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLocation("/provider-dashboard")}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">الحجوزات</h1>
          </div>
        </div>

        <div className="px-4 py-3 flex gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-2 transition-all ${
                activeTab === tab.id
                  ? "bg-[#C8929B] text-white"
                  : "bg-white text-[#8B7B7B]"
              }`}
              data-testid={`tab-${tab.id}`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id ? "bg-white/20" : "bg-[#F5F0EB]"
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-3 border-[#C8929B] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="text-center py-12 px-4">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">📅</span>
            </div>
            <h3 className="font-bold text-[#5D4E4E] mb-2">لا توجد حجوزات</h3>
            <p className="text-sm text-[#8B7B7B]">لا توجد حجوزات في هذا القسم حالياً</p>
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-2xl p-4 shadow-sm"
                data-testid={`booking-${booking.id}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-[#5D4E4E]">{booking.client.name}</h3>
                    <p className="text-sm text-[#8B7B7B]">{booking.service.name}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusLabels[booking.status]?.color}`}>
                    {statusLabels[booking.status]?.label}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-sm text-[#8B7B7B] mb-3">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{format(new Date(booking.date), "d MMMM yyyy", { locale: ar })}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{format(new Date(booking.date), "h:mm a", { locale: ar })}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E8DDD4]">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-lg text-xs ${
                      booking.paymentMethod === "card" ? "bg-blue-50 text-blue-600" : "bg-green-50 text-green-600"
                    }`}>
                      {booking.paymentMethod === "card" ? "بطاقة" : "نقداً"}
                    </span>
                    <span className="font-bold text-[#C8929B]">{booking.totalPrice} ر.س</span>
                  </div>

                  {booking.status === "pending" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleUpdateStatus(booking.id, "cancelled")}
                        className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-sm font-medium"
                        data-testid={`reject-${booking.id}`}
                      >
                        رفض
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(booking.id, "confirmed")}
                        className="px-3 py-1.5 rounded-lg bg-[#C8929B] text-white text-sm font-medium"
                        data-testid={`accept-${booking.id}`}
                      >
                        قبول
                      </button>
                    </div>
                  )}

                  {booking.status === "confirmed" && (
                    <button
                      onClick={() => handleUpdateStatus(booking.id, "completed")}
                      className="px-3 py-1.5 rounded-lg bg-green-500 text-white text-sm font-medium"
                      data-testid={`complete-${booking.id}`}
                    >
                      إتمام الخدمة
                    </button>
                  )}
                </div>

                <button
                  onClick={() => setLocation(`/chat/${booking.client.id}`)}
                  className="w-full mt-3 py-2 rounded-xl bg-[#F5F0EB] text-[#5D4E4E] text-sm font-medium flex items-center justify-center gap-2"
                  data-testid={`chat-${booking.id}`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  مراسلة العميلة
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
