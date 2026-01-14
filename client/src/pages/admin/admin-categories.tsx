import { useState, useEffect } from "react";
import { useLocation } from "wouter";

interface Category {
  id: string;
  name: string;
  nameAr: string;
  icon: string;
  color: string;
  sortOrder: number;
  isActive: boolean;
}

export default function AdminCategories() {
  const [, setLocation] = useLocation();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    nameAr: "",
    icon: "",
    color: "#E8B4B8",
    sortOrder: 0,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const sessionId = localStorage.getItem("adminSessionId");
    if (!sessionId) {
      setLocation("/admin/login");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/categories", {
        headers: { Authorization: `Bearer ${sessionId}` },
      });

      if (res.status === 401) {
        setLocation("/admin/login");
        return;
      }

      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sessionId = localStorage.getItem("adminSessionId");

    try {
      const url = editingCategory
        ? `/api/admin/categories/${editingCategory.id}`
        : "/api/admin/categories";
      const method = editingCategory ? "PATCH" : "POST";

      await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionId}`,
        },
        body: JSON.stringify(formData),
      });

      setShowModal(false);
      setEditingCategory(null);
      setFormData({ name: "", nameAr: "", icon: "", color: "#E8B4B8", sortOrder: 0 });
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleCategoryStatus = async (id: string, isActive: boolean) => {
    const sessionId = localStorage.getItem("adminSessionId");
    try {
      await fetch(`/api/admin/categories/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionId}`,
        },
        body: JSON.stringify({ isActive: !isActive }),
      });
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteCategory = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا التصنيف؟")) return;

    const sessionId = localStorage.getItem("adminSessionId");
    try {
      await fetch(`/api/admin/categories/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${sessionId}` },
      });
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  const openEditModal = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      nameAr: category.nameAr,
      icon: category.icon || "",
      color: category.color || "#E8B4B8",
      sortOrder: category.sortOrder,
    });
    setShowModal(true);
  };

  const menuItems = [
    { icon: "📊", label: "لوحة التحكم", path: "/admin/dashboard" },
    { icon: "👥", label: "المستخدمون", path: "/admin/users" },
    { icon: "💼", label: "مقدمات الخدمة", path: "/admin/providers" },
    { icon: "📅", label: "الحجوزات", path: "/admin/bookings" },
    { icon: "💰", label: "المدفوعات", path: "/admin/payments" },
    { icon: "📁", label: "التصنيفات", path: "/admin/categories", active: true },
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
              <h1 className="text-2xl font-bold text-gray-800">إدارة التصنيفات</h1>
              <p className="text-gray-500">إجمالي {categories.length} تصنيف</p>
            </div>
            <button
              onClick={() => {
                setEditingCategory(null);
                setFormData({ name: "", nameAr: "", icon: "", color: "#E8B4B8", sortOrder: 0 });
                setShowModal(true);
              }}
              className="px-4 py-2 bg-[#E8B4B8] text-white rounded-xl text-sm font-medium hover:bg-[#D4979C] transition flex items-center gap-2"
              data-testid="button-add"
            >
              <span>+</span> إضافة تصنيف
            </button>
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
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">الترتيب</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">الأيقونة</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">الاسم (عربي)</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">الاسم (إنجليزي)</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">اللون</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">الحالة</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {categories.map((category) => (
                    <tr key={category.id} className="hover:bg-gray-50" data-testid={`category-row-${category.id}`}>
                      <td className="px-6 py-4 text-gray-600">{category.sortOrder}</td>
                      <td className="px-6 py-4 text-2xl">{category.icon || "📁"}</td>
                      <td className="px-6 py-4 font-medium text-gray-800">{category.nameAr}</td>
                      <td className="px-6 py-4 text-gray-600">{category.name}</td>
                      <td className="px-6 py-4">
                        <div
                          className="w-6 h-6 rounded-full border border-gray-200"
                          style={{ backgroundColor: category.color || "#E8B4B8" }}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleCategoryStatus(category.id, category.isActive)}
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            category.isActive
                              ? "bg-green-100 text-green-600"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {category.isActive ? "مفعل" : "معطل"}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openEditModal(category)}
                            className="text-blue-500 hover:text-blue-600 text-sm"
                            data-testid={`edit-${category.id}`}
                          >
                            تعديل
                          </button>
                          <button
                            onClick={() => deleteCategory(category.id)}
                            className="text-red-500 hover:text-red-600 text-sm"
                            data-testid={`delete-${category.id}`}
                          >
                            حذف
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {!loading && categories.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">لا يوجد تصنيفات</p>
              </div>
            )}
          </div>
        </main>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              {editingCategory ? "تعديل التصنيف" : "إضافة تصنيف جديد"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الاسم (عربي)
                </label>
                <input
                  type="text"
                  value={formData.nameAr}
                  onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] outline-none"
                  required
                  data-testid="input-nameAr"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الاسم (إنجليزي)
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] outline-none"
                  required
                  data-testid="input-name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الأيقونة (emoji)
                </label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] outline-none"
                  placeholder="💅"
                  data-testid="input-icon"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  اللون
                </label>
                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="w-full h-12 rounded-xl border border-gray-200 cursor-pointer"
                  data-testid="input-color"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الترتيب
                </label>
                <input
                  type="number"
                  value={formData.sortOrder}
                  onChange={(e) => setFormData({ ...formData, sortOrder: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8B4B8] outline-none"
                  data-testid="input-sortOrder"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-[#E8B4B8] text-white py-3 rounded-xl font-medium hover:bg-[#D4979C] transition"
                  data-testid="button-save"
                >
                  حفظ
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-medium hover:bg-gray-200 transition"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
