import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import AdminSidebar from "@/components/admin-sidebar";

interface Booking {
  id: string;
  clientId: string;
  providerId: string;
  serviceId: string;
  date: string;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  totalPrice: string;
  createdAt: string;
}

export default function AdminBookings() {
  const [, setLocation] = useLocation();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchBookings();
  }, [statusFilter, page]);

  const fetchBookings = async () => {
    const sessionId = localStorage.getItem("adminSessionId");
    if (!sessionId) {
      setLocation("/admin/login");
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      if (statusFilter) params.append("status", statusFilter);

      const res = await fetch(`/api/admin/bookings?${params}`, {
        headers: { Authorization: `Bearer ${sessionId}` },
      });

      if (res.status === 401) {
        setLocation("/admin/login");
        return;
      }

      const data = await res.json();
      setBookings(data.bookings);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: "bg-orange-100 text-orange-600",
      confirmed: "bg-blue-100 text-blue-600",
      completed: "bg-green-100 text-green-600",
      cancelled: "bg-red-100 text-red-600",
    };
    const labels: Record<string, string> = {
      pending: "قيد الانتظار",
      confirmed: "مؤكد",
      completed: "مكتمل",
      cancelled: "ملغي",
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status] || ""}`}>
        {labels[status] || status}
      </span>
    );
  };

  const getPaymentBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-600",
      paid: "bg-green-100 text-green-600",
      refunded: "bg-gray-100 text-gray-600",
    };
    const labels: Record<string, string> = {
      pending: "غير مدفوع",
      paid: "مدفوع",
      refunded: "مسترد",
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status] || ""}`}>
        {labels[status] || status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F0EB]" dir="rtl">
      <div className="flex">
        <AdminSidebar activePath="/admin/bookings" />

        <main className="flex-1 mr-64 p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-[#2C2C2C]">إدارة الحجوزات</h1>
              <p className="text-[#7A7A7A]">إجمالي {total} حجز</p>
            </div>
            <button
              onClick={() => {
                const sessionId = localStorage.getItem("adminSessionId");
                window.open(`/api/admin/export/bookings?token=${sessionId}`, "_blank");
              }}
              className="px-4 py-2 bg-[#C8929B] text-white rounded-xl text-sm font-medium hover:bg-[#B5838D] transition"
              data-testid="button-export"
            >
              تصدير التقرير
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-[#C8929B]/10">
            <div className="flex gap-4 flex-wrap">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 rounded-xl border border-[#C8929B]/30 focus:border-[#C8929B] outline-none min-w-[150px] bg-[#F5F0EB]"
                data-testid="select-status"
              >
                <option value="">جميع الحالات</option>
                <option value="pending">قيد الانتظار</option>
                <option value="confirmed">مؤكد</option>
                <option value="completed">مكتمل</option>
                <option value="cancelled">ملغي</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-[#C8929B]/10">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin w-8 h-8 border-4 border-[#C8929B] border-t-transparent rounded-full"></div>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-[#F5F0EB]">
                  <tr>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">رقم الحجز</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">التاريخ</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">المبلغ</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">طريقة الدفع</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">حالة الدفع</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">حالة الحجز</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C8929B]/10">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-[#F5F0EB]/50" data-testid={`booking-row-${booking.id}`}>
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-[#5A5A5A]">
                          {booking.id.substring(0, 8)}...
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#5A5A5A]">
                        {new Date(booking.date).toLocaleDateString("ar-SA")}
                      </td>
                      <td className="px-6 py-4 font-medium text-[#2C2C2C]">
                        {Number(booking.totalPrice).toLocaleString()} ر.س
                      </td>
                      <td className="px-6 py-4 text-[#5A5A5A]">
                        {booking.paymentMethod === "card" ? "بطاقة" : "نقدي"}
                      </td>
                      <td className="px-6 py-4">{getPaymentBadge(booking.paymentStatus)}</td>
                      <td className="px-6 py-4">{getStatusBadge(booking.status)}</td>
                      <td className="px-6 py-4">
                        <button
                          className="text-[#C8929B] hover:text-[#B5838D] text-sm font-medium"
                          data-testid={`view-booking-${booking.id}`}
                        >
                          التفاصيل
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {!loading && bookings.length === 0 && (
              <div className="text-center py-12">
                <p className="text-[#7A7A7A]">لا يوجد حجوزات</p>
              </div>
            )}

            {total > 20 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-[#C8929B]/10">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 text-sm text-[#5A5A5A] hover:text-[#2C2C2C] disabled:opacity-50"
                  data-testid="button-prev"
                >
                  السابق
                </button>
                <span className="text-sm text-[#7A7A7A]">صفحة {page}</span>
                <button
                  onClick={() => setPage(p => p + 1)}
                  disabled={page * 20 >= total}
                  className="px-4 py-2 text-sm text-[#5A5A5A] hover:text-[#2C2C2C] disabled:opacity-50"
                  data-testid="button-next"
                >
                  التالي
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
