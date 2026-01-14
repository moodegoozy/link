import { useState, useEffect } from "react";
import { useLocation } from "wouter";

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

  const menuItems = [
    { icon: "📊", label: "لوحة التحكم", path: "/admin/dashboard" },
    { icon: "👥", label: "المستخدمون", path: "/admin/users" },
    { icon: "💼", label: "مقدمات الخدمة", path: "/admin/providers" },
    { icon: "📅", label: "الحجوزات", path: "/admin/bookings", active: true },
    { icon: "💰", label: "المدفوعات", path: "/admin/payments" },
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
              <h1 className="text-2xl font-bold text-gray-800">إدارة الحجوزات</h1>
              <p className="text-gray-500">إجمالي {total} حجز</p>
            </div>
            <button
              onClick={() => {
                const sessionId = localStorage.getItem("adminSessionId");
                window.open(`/api/admin/export/bookings?token=${sessionId}`, "_blank");
              }}
              className="px-4 py-2 bg-[#E8B4B8] text-white rounded-xl text-sm font-medium hover:bg-[#D4979C] transition"
              data-testid="button-export"
            >
              تصدير التقرير
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex gap-4 flex-wrap">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] outline-none min-w-[150px]"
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

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin w-8 h-8 border-4 border-[#E8B4B8] border-t-transparent rounded-full"></div>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">رقم الحجز</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">التاريخ</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">المبلغ</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">طريقة الدفع</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">حالة الدفع</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">حالة الحجز</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50" data-testid={`booking-row-${booking.id}`}>
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-gray-600">
                          {booking.id.substring(0, 8)}...
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {new Date(booking.date).toLocaleDateString("ar-SA")}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-800">
                        {Number(booking.totalPrice).toLocaleString()} ر.س
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {booking.paymentMethod === "card" ? "بطاقة" : "نقدي"}
                      </td>
                      <td className="px-6 py-4">{getPaymentBadge(booking.paymentStatus)}</td>
                      <td className="px-6 py-4">{getStatusBadge(booking.status)}</td>
                      <td className="px-6 py-4">
                        <button
                          className="text-[#E8B4B8] hover:text-[#D4979C] text-sm font-medium"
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
                <p className="text-gray-500">لا يوجد حجوزات</p>
              </div>
            )}

            {total > 20 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 disabled:opacity-50"
                >
                  السابق
                </button>
                <span className="text-sm text-gray-500">صفحة {page}</span>
                <button
                  onClick={() => setPage(p => p + 1)}
                  disabled={page * 20 >= total}
                  className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 disabled:opacity-50"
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
