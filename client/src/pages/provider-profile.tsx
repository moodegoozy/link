import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { providers as providersApi } from "@/lib/api";

interface ProviderProfileData {
  id: string;
  businessName: string;
  category: string;
  bio: string | null;
  experience: number | null;
  location: string;
  city: string;
  imageUrl: string | null;
  rating: string;
  reviewCount: number;
  status: string;
  verified: boolean;
}

const defaultProvider: ProviderProfileData = {
  id: "demo",
  businessName: "صالون الجمال",
  category: "تجميل",
  bio: "خبرة في مجال التجميل والعناية بالبشرة",
  experience: 5,
  location: "حي النرجس",
  city: "الرياض",
  imageUrl: "https://images.pexels.com/photos/3992870/pexels-photo-3992870.jpeg",
  rating: "4.8",
  reviewCount: 45,
  status: "approved",
  verified: true
};

export default function ProviderProfile() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const [provider, setProvider] = useState<ProviderProfileData>(defaultProvider);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    businessName: defaultProvider.businessName,
    bio: defaultProvider.bio || "",
    experience: defaultProvider.experience?.toString() || "",
    location: defaultProvider.location,
    city: defaultProvider.city,
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await providersApi.getMyProfile();
      setProvider(data);
      setFormData({
        businessName: data.businessName,
        bio: data.bio || "",
        experience: data.experience?.toString() || "",
        location: data.location,
        city: data.city,
      });
    } catch (error) {
      console.log("Using demo provider profile");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await providersApi.update({
        businessName: formData.businessName,
        bio: formData.bio,
        experience: formData.experience ? parseInt(formData.experience) : null,
        location: formData.location,
        city: formData.city,
      });
      setEditing(false);
      loadProfile();
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  const handleLogout = async () => {
    await logout();
    setLocation("/welcome");
  };

  const menuItems = [
    { icon: "💳", label: "الاشتراك", route: "/provider-subscription" },
    { icon: "🔔", label: "الإشعارات", route: "/notifications" },
    { icon: "⚙️", label: "الإعدادات", route: "/settings" },
    { icon: "📜", label: "الشروط والأحكام", route: "/legal" },
  ];

  const handleSwitchToClient = () => {
    setLocation("/home");
  };

  const cities = ["الرياض", "جدة", "مكة المكرمة", "المدينة المنورة", "الدمام", "الخبر", "تبوك", "أبها"];

  if (loading) {
    return (
      <div className="app-container">
        <div className="min-h-screen bg-[#F5F0EB] flex items-center justify-center">
          <div className="w-10 h-10 border-3 border-[#E8B4B8] border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container" data-testid="provider-profile-screen">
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
              <h1 className="text-lg font-bold text-[#5D4E4E]">الملف الشخصي</h1>
            </div>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="text-[#E8B4B8] font-medium"
                data-testid="button-edit"
              >
                تعديل
              </button>
            )}
          </div>
        </div>

        <div className="p-4">
          <div className="bg-white rounded-2xl p-6 mb-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center overflow-hidden">
                {provider?.imageUrl ? (
                  <img src={provider.imageUrl} alt={provider.businessName} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl font-bold text-white">{provider?.businessName?.charAt(0)}</span>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-[#5D4E4E]">{provider?.businessName}</h2>
                  {provider?.verified && (
                    <svg className="w-5 h-5 text-[#E8B4B8]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <p className="text-sm text-[#8B7B7B]">{user?.phone}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm font-medium text-[#5D4E4E]">{provider?.rating}</span>
                  </div>
                  <span className="text-sm text-[#8B7B7B]">({provider?.reviewCount} تقييم)</span>
                </div>
              </div>
            </div>

            {editing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">اسم النشاط</label>
                  <input
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none"
                    data-testid="input-business-name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">نبذة عني</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none resize-none"
                    rows={3}
                    data-testid="input-bio"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">سنوات الخبرة</label>
                  <input
                    type="number"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none"
                    data-testid="input-experience"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">المدينة</label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none"
                    data-testid="select-city"
                  >
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">العنوان التفصيلي</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none"
                    data-testid="input-location"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setEditing(false)}
                    className="flex-1 py-3 rounded-xl border border-[#E8DDD4] text-[#5D4E4E] font-medium"
                    data-testid="button-cancel"
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex-1 py-3 rounded-xl bg-[#E8B4B8] text-white font-medium"
                    data-testid="button-save"
                  >
                    حفظ
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {provider?.bio && (
                  <div>
                    <label className="text-xs text-[#8B7B7B]">نبذة</label>
                    <p className="text-[#5D4E4E]">{provider.bio}</p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-[#8B7B7B]">القسم</label>
                    <p className="text-[#5D4E4E] font-medium">{provider?.category}</p>
                  </div>
                  <div>
                    <label className="text-xs text-[#8B7B7B]">الخبرة</label>
                    <p className="text-[#5D4E4E] font-medium">{provider?.experience} سنوات</p>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-[#8B7B7B]">الموقع</label>
                  <p className="text-[#5D4E4E]">{provider?.location}، {provider?.city}</p>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleSwitchToClient}
            className="w-full bg-gradient-to-l from-[#A8D5BA] to-[#7BC490] rounded-2xl p-4 flex items-center gap-4 mb-4 shadow-lg"
            data-testid="button-switch-to-client"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="flex-1 text-right">
              <p className="font-bold text-white">التبديل لحساب العميلة</p>
              <p className="text-white/80 text-sm">تصفحي واحجزي الخدمات</p>
            </div>
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="bg-white rounded-2xl overflow-hidden mb-4">
            {menuItems.map((item, index) => (
              <button
                key={item.label}
                onClick={() => setLocation(item.route)}
                className={`w-full flex items-center gap-4 p-4 text-right hover:bg-[#F5F0EB] transition-colors ${
                  index < menuItems.length - 1 ? "border-b border-[#E8DDD4]" : ""
                }`}
                data-testid={`menu-${item.label}`}
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="flex-1 font-medium text-[#5D4E4E]">{item.label}</span>
                <svg className="w-5 h-5 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            ))}
          </div>

          <button
            onClick={handleLogout}
            className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 text-red-500"
            data-testid="button-logout"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span className="font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </div>
    </div>
  );
}
