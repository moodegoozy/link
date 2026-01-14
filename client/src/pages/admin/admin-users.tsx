import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import AdminSidebar from "@/components/admin-sidebar";

interface User {
  id: string;
  name: string;
  phone: string;
  role: string;
  createdAt: string;
}

export default function AdminUsers() {
  const [, setLocation] = useLocation();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchUsers();
  }, [search, roleFilter, page]);

  const fetchUsers = async () => {
    const sessionId = localStorage.getItem("adminSessionId");
    if (!sessionId) {
      setLocation("/admin/login");
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "20",
      });
      if (search) params.append("search", search);
      if (roleFilter) params.append("role", roleFilter);

      const res = await fetch(`/api/admin/users?${params}`, {
        headers: { Authorization: `Bearer ${sessionId}` },
      });

      if (res.status === 401) {
        setLocation("/admin/login");
        return;
      }

      const data = await res.json();
      setUsers(data.users);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0EB]" dir="rtl">
      <div className="flex">
        <AdminSidebar activePath="/admin/users" />

        <main className="flex-1 mr-64 p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-[#2C2C2C]">إدارة المستخدمين</h1>
              <p className="text-[#7A7A7A]">إجمالي {total} مستخدم</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-[#C8929B]/10">
            <div className="flex gap-4 flex-wrap">
              <div className="flex-1 min-w-[200px]">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="البحث بالاسم أو رقم الهاتف..."
                  className="w-full px-4 py-3 rounded-xl border border-[#C8929B]/30 focus:border-[#C8929B] focus:ring-2 focus:ring-[#C8929B]/20 outline-none bg-[#F5F0EB]"
                  data-testid="input-search"
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-4 py-3 rounded-xl border border-[#C8929B]/30 focus:border-[#C8929B] outline-none min-w-[150px] bg-[#F5F0EB]"
                data-testid="select-role"
              >
                <option value="">جميع الأدوار</option>
                <option value="client">عميلات</option>
                <option value="provider">مقدمات خدمة</option>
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
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">الاسم</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">رقم الهاتف</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">نوع الحساب</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">تاريخ التسجيل</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C8929B]/10">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-[#F5F0EB]/50" data-testid={`user-row-${user.id}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#C8929B]/20 rounded-full flex items-center justify-center">
                            <span className="text-[#B5838D]">👤</span>
                          </div>
                          <span className="font-medium text-[#2C2C2C]">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#5A5A5A]">{user.phone}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.role === "provider"
                            ? "bg-[#C8929B]/20 text-[#B5838D]"
                            : "bg-[#F5F0EB] text-[#5A5A5A]"
                        }`}>
                          {user.role === "provider" ? "مقدمة خدمة" : "عميلة"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#7A7A7A] text-sm">
                        {new Date(user.createdAt).toLocaleDateString("ar-SA")}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          className="text-[#C8929B] hover:text-[#B5838D] text-sm font-medium"
                          data-testid={`view-user-${user.id}`}
                        >
                          عرض التفاصيل
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {!loading && users.length === 0 && (
              <div className="text-center py-12">
                <p className="text-[#7A7A7A]">لا يوجد مستخدمين</p>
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
