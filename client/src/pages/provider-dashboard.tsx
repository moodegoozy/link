import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { providers as providersApi, bookings as bookingsApi } from "@/lib/api";

interface ProviderProfile {
  id: string;
  businessName: string;
  category: string;
  rating: string;
  reviewCount: number;
  imageUrl: string | null;
  status: string;
  verified: boolean;
}

interface BookingStat {
  pending: number;
  confirmed: number;
  completed: number;
  total: number;
}

const defaultProvider: ProviderProfile = {
  id: "demo",
  businessName: "صالون الجمال",
  category: "تجميل",
  rating: "4.8",
  reviewCount: 45,
  imageUrl: "https://images.pexels.com/photos/3992870/pexels-photo-3992870.jpeg",
  status: "approved",
  verified: true
};

export default function ProviderDashboard() {
  const [, setLocation] = useLocation();
  const [provider, setProvider] = useState<ProviderProfile>(defaultProvider);
  const [stats, setStats] = useState<BookingStat>({ pending: 3, confirmed: 5, completed: 12, total: 20 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const providerData = await providersApi.getMyProfile();
      setProvider(providerData);
      
      const bookingsData = await bookingsApi.getProviderBookings();
      const pending = bookingsData.filter((b: any) => b.status === "pending").length;
      const confirmed = bookingsData.filter((b: any) => b.status === "confirmed").length;
      const completed = bookingsData.filter((b: any) => b.status === "completed").length;
      setStats({ pending, confirmed, completed, total: bookingsData.length });
    } catch (error) {
      // Use default demo data if API fails
      console.log("Using demo provider data");
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { id: "bookings", icon: "📅", label: "الحجوزات", count: stats.pending, route: "/provider-bookings" },
    { id: "chats", icon: "💬", label: "المحادثات", count: 2, route: "/provider-chats" },
    { id: "services", icon: "💅", label: "خدماتي", route: "/provider-services" },
    { id: "reviews", icon: "⭐", label: "التقييمات", count: provider?.reviewCount, route: "/provider-reviews" },
    { id: "earnings", icon: "💰", label: "الأرباح", route: "/provider-earnings" },
    { id: "schedule", icon: "🕐", label: "المواعيد", route: "/provider-schedule" },
    { id: "profile", icon: "👤", label: "الملف الشخصي", route: "/provider-profile" },
  ];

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
    <div className="app-container" data-testid="provider-dashboard-screen">
      <div className="min-h-screen bg-[#F5F0EB]">
        <div className="bg-gradient-to-bl from-[#E8B4B8] to-[#D4979C] px-4 pt-12 pb-8 rounded-b-3xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/20">
                <img src="/logo.png" alt="لينك" className="w-full h-full object-cover" />
              </div>
              <h1 className="text-xl font-bold text-white">لوحة التحكم</h1>
            </div>
            <button
              onClick={() => setLocation("/notifications")}
              className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"
              data-testid="button-notifications"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center overflow-hidden">
              {provider?.imageUrl ? (
                <img src={provider.imageUrl} alt={provider.businessName} className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl font-bold text-white">{provider?.businessName?.charAt(0)}</span>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">{provider?.businessName}</h2>
                {provider?.verified && (
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-white font-medium">{provider?.rating}</span>
                </div>
                <span className="text-white/70 text-sm">({provider?.reviewCount} تقييم)</span>
              </div>
              <span className={`mt-2 inline-block px-3 py-1 rounded-full text-xs font-medium ${
                provider?.status === "approved" ? "bg-green-400/20 text-white" : "bg-yellow-400/20 text-white"
              }`}>
                {provider?.status === "approved" ? "مفعل" : "قيد المراجعة"}
              </span>
            </div>
          </div>
        </div>

        <div className="px-4 -mt-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#E8B4B8]">{stats.pending}</p>
              <p className="text-xs text-[#8B7B7B]">بانتظار التأكيد</p>
            </div>
            <div className="text-center border-x border-[#E8DDD4]">
              <p className="text-2xl font-bold text-[#5D4E4E]">{stats.confirmed}</p>
              <p className="text-xs text-[#8B7B7B]">مؤكدة</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-500">{stats.completed}</p>
              <p className="text-xs text-[#8B7B7B]">مكتملة</p>
            </div>
          </div>
        </div>

        <div className="p-4 mt-4">
          <h3 className="font-bold text-[#5D4E4E] mb-4">القائمة الرئيسية</h3>
          <div className="grid grid-cols-2 gap-3">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setLocation(item.route)}
                className="bg-white rounded-2xl p-4 text-right relative hover:shadow-md transition-shadow"
                data-testid={`menu-${item.id}`}
              >
                <span className="text-3xl block mb-2">{item.icon}</span>
                <span className="font-medium text-[#5D4E4E]">{item.label}</span>
                {item.count !== undefined && item.count > 0 && (
                  <span className="absolute top-3 left-3 w-6 h-6 bg-[#E8B4B8] text-white text-xs rounded-full flex items-center justify-center">
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4">
          <button
            onClick={() => setLocation("/provider-subscription")}
            className="w-full bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] rounded-2xl p-4 flex items-center justify-between"
            data-testid="button-subscription"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">👑</span>
              <div className="text-right">
                <p className="font-bold text-white">الاشتراك المميز</p>
                <p className="text-white/80 text-sm">احصلي على مزايا إضافية</p>
              </div>
            </div>
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E8DDD4] px-6 py-3 flex justify-around max-w-md mx-auto">
          <button className="flex flex-col items-center text-[#E8B4B8]" data-testid="nav-home">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
            <span className="text-xs mt-1">الرئيسية</span>
          </button>
          <button onClick={() => setLocation("/provider-bookings")} className="flex flex-col items-center text-[#A99999]" data-testid="nav-bookings">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs mt-1">الحجوزات</span>
          </button>
          <button onClick={() => setLocation("/provider-chats")} className="flex flex-col items-center text-[#A99999]" data-testid="nav-chats">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="text-xs mt-1">المحادثات</span>
          </button>
          <button onClick={() => setLocation("/provider-profile")} className="flex flex-col items-center text-[#A99999]" data-testid="nav-profile">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs mt-1">حسابي</span>
          </button>
        </div>

        <div className="h-20"></div>
      </div>
    </div>
  );
}
