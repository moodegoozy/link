import { useState, useEffect } from "react";
import { useLocation } from "wouter";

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

  const menuItems = [
    { icon: "📊", label: "لوحة التحكم", path: "/admin/dashboard" },
    { icon: "👥", label: "المستخدمون", path: "/admin/users", active: true },
    { icon: "💼", label: "مقدمات الخدمة", path: "/admin/providers" },
    { icon: "📅", label: "الحجوزات", path: "/admin/bookings" },
    { icon: "💰", label: "المدفوعات", path: "/admin/payments" },
    { icon: "📁", label: "التصنيفات", path: "/admin/categories" },
    { icon: "🚨", label: "البلاغات", path: "/admin/reports" },
    { icon: "🔔", label: "الإشعارات", path: "/admin/notifications" },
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
              <h1 className="text-2xl font-bold text-gray-800">إدارة المستخدمين</h1>
              <p className="text-gray-500">إجمالي {total} مستخدم</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex gap-4 flex-wrap">
              <div className="flex-1 min-w-[200px]">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="البحث بالاسم أو رقم الهاتف..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] focus:ring-2 focus:ring-[#E8B4B8]/20 outline-none"
                  data-testid="input-search"
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] outline-none min-w-[150px]"
                data-testid="select-role"
              >
                <option value="">جميع الأدوار</option>
                <option value="client">عميلات</option>
                <option value="provider">مقدمات خدمة</option>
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
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">الاسم</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">رقم الهاتف</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">نوع الحساب</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">تاريخ التسجيل</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50" data-testid={`user-row-${user.id}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                            <span className="text-gray-500">👤</span>
                          </div>
                          <span className="font-medium text-gray-800">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{user.phone}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.role === "provider"
                            ? "bg-pink-100 text-pink-600"
                            : "bg-blue-100 text-blue-600"
                        }`}>
                          {user.role === "provider" ? "مقدمة خدمة" : "عميلة"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 text-sm">
                        {new Date(user.createdAt).toLocaleDateString("ar-SA")}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          className="text-[#E8B4B8] hover:text-[#D4979C] text-sm font-medium"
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
                <p className="text-gray-500">لا يوجد مستخدمين</p>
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
