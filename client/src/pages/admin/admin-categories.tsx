import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import AdminSidebar from "@/components/admin-sidebar";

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

  return (
    <div className="min-h-screen bg-[#F5F0EB]" dir="rtl">
      <div className="flex">
        <AdminSidebar activePath="/admin/categories" />

        <main className="flex-1 mr-64 p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-[#2C2C2C]">إدارة التصنيفات</h1>
              <p className="text-[#7A7A7A]">إجمالي {categories.length} تصنيف</p>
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

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-[#E8B4B8]/10">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin w-8 h-8 border-4 border-[#E8B4B8] border-t-transparent rounded-full"></div>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-[#F5F0EB]">
                  <tr>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">الترتيب</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">الأيقونة</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">الاسم (عربي)</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">الاسم (إنجليزي)</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">اللون</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">الحالة</th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-[#5A5A5A]">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8B4B8]/10">
                  {categories.map((category) => (
                    <tr key={category.id} className="hover:bg-[#F5F0EB]/50" data-testid={`category-row-${category.id}`}>
                      <td className="px-6 py-4 text-[#5A5A5A]">{category.sortOrder}</td>
                      <td className="px-6 py-4 text-2xl">{category.icon || "📁"}</td>
                      <td className="px-6 py-4 font-medium text-[#2C2C2C]">{category.nameAr}</td>
                      <td className="px-6 py-4 text-[#5A5A5A]">{category.name}</td>
                      <td className="px-6 py-4">
                        <div
                          className="w-6 h-6 rounded-full border border-[#E8B4B8]/30"
                          style={{ backgroundColor: category.color || "#E8B4B8" }}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleCategoryStatus(category.id, category.isActive)}
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            category.isActive
                              ? "bg-green-100 text-green-600"
                              : "bg-[#F5F0EB] text-[#7A7A7A]"
                          }`}
                          data-testid={`toggle-status-${category.id}`}
                        >
                          {category.isActive ? "مفعل" : "معطل"}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openEditModal(category)}
                            className="text-[#E8B4B8] hover:text-[#D4979C] text-sm"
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
                <p className="text-[#7A7A7A]">لا يوجد تصنيفات</p>
              </div>
            )}
          </div>
        </main>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-bold text-[#2C2C2C] mb-6">
              {editingCategory ? "تعديل التصنيف" : "إضافة تصنيف جديد"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#5A5A5A] mb-2">
                  الاسم (عربي)
                </label>
                <input
                  type="text"
                  value={formData.nameAr}
                  onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8B4B8]/30 focus:border-[#E8B4B8] outline-none bg-[#F5F0EB]"
                  required
                  data-testid="input-nameAr"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5A5A5A] mb-2">
                  الاسم (إنجليزي)
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8B4B8]/30 focus:border-[#E8B4B8] outline-none bg-[#F5F0EB]"
                  required
                  data-testid="input-name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5A5A5A] mb-2">
                  الأيقونة (emoji)
                </label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8B4B8]/30 focus:border-[#E8B4B8] outline-none bg-[#F5F0EB]"
                  placeholder="💅"
                  data-testid="input-icon"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5A5A5A] mb-2">
                  اللون
                </label>
                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="w-full h-12 rounded-xl border border-[#E8B4B8]/30 cursor-pointer"
                  data-testid="input-color"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5A5A5A] mb-2">
                  الترتيب
                </label>
                <input
                  type="number"
                  value={formData.sortOrder}
                  onChange={(e) => setFormData({ ...formData, sortOrder: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8B4B8]/30 focus:border-[#E8B4B8] outline-none bg-[#F5F0EB]"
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
                  className="flex-1 bg-[#F5F0EB] text-[#5A5A5A] py-3 rounded-xl font-medium hover:bg-[#E8B4B8]/20 transition"
                  data-testid="button-cancel"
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
