import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import AdminSidebar from "@/components/admin-sidebar";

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

  return (
    <div className="min-h-screen bg-[#F5F0EB]" dir="rtl">
      <div className="flex">
        <AdminSidebar activePath="/admin/providers" />

        <main className="flex-1 mr-64 p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-[#2C2C2C]">إدارة مقدمات الخدمة</h1>
              <p className="text-[#7A7A7A]">إجمالي {total} مقدمة خدمة</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-[#C8929B]/10">
            <div className="flex gap-4 flex-wrap">
              <div className="flex-1 min-w-[200px]">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="البحث بالاسم أو المدينة..."
                  className="w-full px-4 py-3 rounded-xl border border-[#C8929B]/30 focus:border-[#C8929B] outline-none bg-[#F5F0EB]"
                  data-testid="input-search"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 rounded-xl border border-[#C8929B]/30 focus:border-[#C8929B] outline-none min-w-[150px] bg-[#F5F0EB]"
                data-testid="select-status"
              >
                <option value="">جميع الحالات</option>
                <option value="pending">قيد المراجعة</option>
                <option value="approved">معتمد</option>
                <option value="rejected">مرفوض</option>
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
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">اسم النشاط</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">التصنيف</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">المدينة</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">التقييم</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">الحالة</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">التوثيق</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C8929B]/10">
                  {providers.map((provider) => (
                    <tr key={provider.id} className="hover:bg-[#F5F0EB]/50" data-testid={`provider-row-${provider.id}`}>
                      <td className="px-6 py-4">
                        <span className="font-medium text-[#2C2C2C]">{provider.businessName}</span>
                      </td>
                      <td className="px-6 py-4 text-[#5A5A5A]">{provider.category}</td>
                      <td className="px-6 py-4 text-[#5A5A5A]">{provider.city}</td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-1">
                          <span className="text-yellow-500">⭐</span>
                          <span className="text-[#5A5A5A]">{provider.rating}</span>
                          <span className="text-[#7A7A7A] text-sm">({provider.reviewCount})</span>
                        </span>
                      </td>
                      <td className="px-6 py-4">{getStatusBadge(provider.status)}</td>
                      <td className="px-6 py-4">
                        {provider.verified ? (
                          <span className="text-green-500">✓ موثق</span>
                        ) : (
                          <span className="text-[#7A7A7A]">غير موثق</span>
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
                              className="px-3 py-1 bg-[#C8929B]/20 text-[#B5838D] rounded-lg text-sm hover:bg-[#C8929B]/30"
                              data-testid={`verify-${provider.id}`}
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
                <p className="text-[#7A7A7A]">لا يوجد مقدمات خدمة</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
