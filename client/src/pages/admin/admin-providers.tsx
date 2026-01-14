import { useState, useEffect } from "react";
import { useLocation } from "wouter";

interface Provider {
  id: string;
  businessName: string;
  category: string;
  city: string;
  status: string;
  verified: boolean;
  rating: string;
  reviewCount: number;
  createdAt: string;
}

export default function AdminProviders() {
  const [, setLocation] = useLocation();
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchProviders();
  }, [search, statusFilter, page]);

  const fetchProviders = async () => {
    const sessionId = localStorage.getItem("adminSessionId");
    if (!sessionId) {
      setLocation("/admin/login");
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      if (search) params.append("search", search);
      if (statusFilter) params.append("status", statusFilter);

      const res = await fetch(`/api/admin/providers?${params}`, {
        headers: { Authorization: `Bearer ${sessionId}` },
      });

      if (res.status === 401) {
        setLocation("/admin/login");
        return;
      }

      const data = await res.json();
      setProviders(data.providers);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateProviderStatus = async (id: string, status: string, verified?: boolean) => {
    const sessionId = localStorage.getItem("adminSessionId");
    try {
      await fetch(`/api/admin/providers/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionId}`,
        },
        body: JSON.stringify({ status, verified }),
      });
      fetchProviders();
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: "bg-orange-100 text-orange-600",
      approved: "bg-green-100 text-green-600",
      rejected: "bg-red-100 text-red-600",
    };
    const labels: Record<string, string> = {
      pending: "قيد المراجعة",
      approved: "معتمد",
      rejected: "مرفوض",
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status] || ""}`}>
        {labels[status] || status}
      </span>
    );
  };

  const menuItems = [
    { icon: "📊", label: "لوحة التحكم", path: "/admin/dashboard" },
    { icon: "👥", label: "المستخدمون", path: "/admin/users" },
    { icon: "💼", label: "مقدمات الخدمة", path: "/admin/providers", active: true },
    { icon: "📅", label: "الحجوزات", path: "/admin/bookings" },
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
              <h1 className="text-2xl font-bold text-gray-800">إدارة مقدمات الخدمة</h1>
              <p className="text-gray-500">إجمالي {total} مقدمة خدمة</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex gap-4 flex-wrap">
              <div className="flex-1 min-w-[200px]">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="البحث بالاسم أو المدينة..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] outline-none"
                  data-testid="input-search"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] outline-none min-w-[150px]"
                data-testid="select-status"
              >
                <option value="">جميع الحالات</option>
                <option value="pending">قيد المراجعة</option>
                <option value="approved">معتمد</option>
                <option value="rejected">مرفوض</option>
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
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">اسم النشاط</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">التصنيف</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">المدينة</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">التقييم</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">الحالة</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">التوثيق</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {providers.map((provider) => (
                    <tr key={provider.id} className="hover:bg-gray-50" data-testid={`provider-row-${provider.id}`}>
                      <td className="px-6 py-4">
                        <span className="font-medium text-gray-800">{provider.businessName}</span>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{provider.category}</td>
                      <td className="px-6 py-4 text-gray-600">{provider.city}</td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-1">
                          <span className="text-yellow-500">⭐</span>
                          <span className="text-gray-600">{provider.rating}</span>
                          <span className="text-gray-400 text-sm">({provider.reviewCount})</span>
                        </span>
                      </td>
                      <td className="px-6 py-4">{getStatusBadge(provider.status)}</td>
                      <td className="px-6 py-4">
                        {provider.verified ? (
                          <span className="text-green-500">✓ موثق</span>
                        ) : (
                          <span className="text-gray-400">غير موثق</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {provider.status === "pending" && (
                            <>
                              <button
                                onClick={() => updateProviderStatus(provider.id, "approved", true)}
                                className="px-3 py-1 bg-green-100 text-green-600 rounded-lg text-sm hover:bg-green-200"
                                data-testid={`approve-${provider.id}`}
                              >
                                قبول
                              </button>
                              <button
                                onClick={() => updateProviderStatus(provider.id, "rejected")}
                                className="px-3 py-1 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200"
                                data-testid={`reject-${provider.id}`}
                              >
                                رفض
                              </button>
                            </>
                          )}
                          {provider.status === "approved" && !provider.verified && (
                            <button
                              onClick={() => updateProviderStatus(provider.id, "approved", true)}
                              className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg text-sm hover:bg-blue-200"
                            >
                              توثيق
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {!loading && providers.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">لا يوجد مقدمات خدمة</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
