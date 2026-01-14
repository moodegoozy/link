import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { services as servicesApi, providers as providersApi } from "@/lib/api";

interface Service {
  id: string;
  name: string;
  description: string | null;
  price: string;
  duration: number;
  category: string;
}

export default function ProviderServices() {
  const [, setLocation] = useLocation();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    duration: "60",
    category: "تجميل",
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const provider = await providersApi.getMyProfile();
      const data = await servicesApi.getByProvider(provider.id);
      setServices(data);
    } catch (error) {
      console.error("Error loading services:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      const serviceData = {
        name: formData.name,
        description: formData.description || null,
        price: formData.price,
        duration: Number(formData.duration),
        category: formData.category,
      };
      
      if (editingService) {
        await servicesApi.update(editingService.id, serviceData);
      } else {
        await servicesApi.create(serviceData);
      }
      setShowAddModal(false);
      setEditingService(null);
      setFormData({ name: "", description: "", price: "", duration: "60", category: "تجميل" });
      loadServices();
    } catch (error) {
      console.error("Error saving service:", error);
    }
  };

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setFormData({
      name: service.name,
      description: service.description || "",
      price: service.price,
      duration: String(service.duration),
      category: service.category,
    });
    setShowAddModal(true);
  };

  const handleDelete = async (serviceId: string) => {
    if (!confirm("هل أنتِ متأكدة من حذف هذه الخدمة؟")) return;
    try {
      await servicesApi.delete(serviceId);
      loadServices();
    } catch (error) {
      console.error("Error deleting service:", error);
    }
  };

  const categories = ["تجميل", "شعر", "أظافر", "عناية بالبشرة", "عرائس", "حناء", "مساج", "رموش"];

  return (
    <div className="app-container" data-testid="provider-services-screen">
      <div className="min-h-screen bg-[#F5F0EB]">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center justify-between">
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
              <h1 className="text-lg font-bold text-[#5D4E4E]">خدماتي</h1>
            </div>
            <button
              onClick={() => {
                setEditingService(null);
                setFormData({ name: "", description: "", price: "", duration: "60", category: "تجميل" });
                setShowAddModal(true);
              }}
              className="w-10 h-10 rounded-xl bg-[#E8B4B8] flex items-center justify-center"
              data-testid="button-add"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-3 border-[#E8B4B8] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-12 px-4">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">💅</span>
            </div>
            <h3 className="font-bold text-[#5D4E4E] mb-2">لا توجد خدمات</h3>
            <p className="text-sm text-[#8B7B7B] mb-4">ابدئي بإضافة خدماتك للعملاء</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 bg-[#E8B4B8] text-white rounded-xl font-medium"
              data-testid="button-add-first"
            >
              إضافة خدمة جديدة
            </button>
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-4"
                data-testid={`service-${service.id}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-[#5D4E4E]">{service.name}</h3>
                    <span className="text-xs px-2 py-1 bg-[#F5F0EB] text-[#8B7B7B] rounded-full">
                      {service.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(service)}
                      className="w-8 h-8 rounded-lg bg-[#F5F0EB] flex items-center justify-center"
                      data-testid={`edit-${service.id}`}
                    >
                      <svg className="w-4 h-4 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(service.id)}
                      className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center"
                      data-testid={`delete-${service.id}`}
                    >
                      <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
                {service.description && (
                  <p className="text-sm text-[#8B7B7B] mb-3">{service.description}</p>
                )}
                <div className="flex items-center justify-between pt-3 border-t border-[#E8DDD4]">
                  <div className="flex items-center gap-1 text-[#8B7B7B] text-sm">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{service.duration} دقيقة</span>
                  </div>
                  <span className="font-bold text-[#E8B4B8]">{service.price} ر.س</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {showAddModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
            <div className="w-full max-w-md mx-auto bg-white rounded-t-3xl p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-[#5D4E4E]">
                  {editingService ? "تعديل الخدمة" : "إضافة خدمة جديدة"}
                </h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="w-8 h-8 rounded-full bg-[#F5F0EB] flex items-center justify-center"
                >
                  <svg className="w-4 h-4 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">اسم الخدمة</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none"
                    placeholder="مثال: مكياج عروس"
                    data-testid="input-name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">الوصف</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none resize-none"
                    rows={3}
                    placeholder="وصف مختصر للخدمة"
                    data-testid="input-description"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">القسم</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none"
                    data-testid="select-category"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#5D4E4E] mb-2">السعر (ر.س)</label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none"
                      placeholder="0"
                      data-testid="input-price"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#5D4E4E] mb-2">المدة (دقيقة)</label>
                    <input
                      type="number"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none"
                      placeholder="60"
                      data-testid="input-duration"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!formData.name || !formData.price}
                  className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white font-semibold disabled:opacity-50"
                  data-testid="button-submit"
                >
                  {editingService ? "حفظ التعديلات" : "إضافة الخدمة"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
