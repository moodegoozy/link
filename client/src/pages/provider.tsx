import { useState } from "react";
import { useLocation, useParams } from "wouter";

import avatar1 from "@assets/stock_images/professional_woman_p_6e3db3c1.jpg";
import gallery1 from "@assets/stock_images/makeup_beauty_cosmet_afe6516a.jpg";
import gallery2 from "@assets/stock_images/makeup_beauty_cosmet_2b7eb3ad.jpg";
import gallery3 from "@assets/stock_images/makeup_beauty_cosmet_0d9f8a32.jpg";
import gallery4 from "@assets/stock_images/makeup_beauty_cosmet_299f0fb6.jpg";
import gallery5 from "@assets/stock_images/makeup_beauty_cosmet_1b6a09d4.jpg";
import gallery6 from "@assets/stock_images/makeup_beauty_cosmet_700aeddb.jpg";

const provider = {
  id: 1,
  name: "سارة الأحمد",
  specialty: "خبيرة تجميل معتمدة",
  bio: "خبيرة تجميل بخبرة أكثر من 8 سنوات في مجال المكياج والعناية بالبشرة. حاصلة على شهادات معتمدة من أفضل الأكاديميات العالمية.",
  rating: 4.9,
  reviews: 128,
  completedBookings: 456,
  experience: "8 سنوات",
  location: "الرياض - حي النخيل",
  avatar: avatar1,
  services: [
    { id: 1, name: "مكياج عرايس", price: 500, duration: "2-3 ساعات" },
    { id: 2, name: "مكياج سهرات", price: 300, duration: "1-2 ساعة" },
    { id: 3, name: "مكياج يومي", price: 150, duration: "45 دقيقة" },
    { id: 4, name: "تنظيف بشرة", price: 200, duration: "1 ساعة" },
  ],
  gallery: [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6],
};

export default function Provider() {
  const [activeTab, setActiveTab] = useState("services");
  const [, setLocation] = useLocation();
  const params = useParams();

  const tabs = [
    { id: "services", label: "الخدمات" },
    { id: "gallery", label: "المعرض" },
    { id: "reviews", label: "التقييمات" },
    { id: "about", label: "نبذة" },
  ];

  return (
    <div className="app-container" data-testid="provider-screen">
      <div className="min-h-screen bg-white">
        <div className="relative">
          <div className="h-56 bg-gradient-to-br from-[#E8D0D5] to-[#C8929B]"></div>
          <div className="absolute top-4 right-4 left-4 flex justify-between">
            <button
              onClick={() => setLocation("/home")}
              className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center">
                <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
              <button className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center">
                <svg className="w-5 h-5 text-[#C8929B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>

          <div className="absolute -bottom-16 right-6">
            <div className="w-28 h-28 rounded-3xl border-4 border-white shadow-lg overflow-hidden">
              <img src={provider.avatar} alt={provider.name} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="pt-20 px-4 pb-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h1 className="text-xl font-bold text-[#5D4E4E]">{provider.name}</h1>
              <p className="text-sm text-[#8B7B7B]">{provider.specialty}</p>
            </div>
            <div className="flex items-center gap-1 bg-[#F5E6E8] px-3 py-1.5 rounded-xl">
              <span className="font-bold text-[#5D4E4E]">{provider.rating}</span>
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          </div>

          <div className="flex items-center gap-1 text-sm text-[#8B7B7B] mb-4">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            {provider.location}
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-[#F5F0EB] rounded-2xl p-3 text-center">
              <p className="text-lg font-bold text-[#5D4E4E]">{provider.completedBookings}</p>
              <p className="text-xs text-[#8B7B7B]">حجز مكتمل</p>
            </div>
            <div className="bg-[#F5F0EB] rounded-2xl p-3 text-center">
              <p className="text-lg font-bold text-[#5D4E4E]">{provider.reviews}</p>
              <p className="text-xs text-[#8B7B7B]">تقييم</p>
            </div>
            <div className="bg-[#F5F0EB] rounded-2xl p-3 text-center">
              <p className="text-lg font-bold text-[#5D4E4E]">{provider.experience}</p>
              <p className="text-xs text-[#8B7B7B]">خبرة</p>
            </div>
          </div>

          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setLocation(`/chat/${provider.id}`)}
              className="flex-1 py-3 rounded-xl bg-[#F5F0EB] text-[#5D4E4E] font-semibold flex items-center justify-center gap-2"
              data-testid="button-chat"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              محادثة
            </button>
            <button
              onClick={() => setLocation(`/booking/${provider.id}`)}
              className="flex-1 py-3 rounded-xl bg-gradient-to-l from-[#C8929B] to-[#B5838D] text-white font-semibold flex items-center justify-center gap-2"
              data-testid="button-book"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              احجزي الآن
            </button>
          </div>

          <div className="flex gap-1 mb-6 bg-[#F5F0EB] p-1 rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-white text-[#5D4E4E] shadow-sm"
                    : "text-[#8B7B7B]"
                }`}
                data-testid={`tab-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "services" && (
            <div className="space-y-3">
              {provider.services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setLocation(`/booking/${provider.id}?service=${service.id}`)}
                  className="w-full bg-[#F5F0EB] rounded-2xl p-4 text-right hover:bg-[#E8D0D5]/30 transition-colors"
                  data-testid={`service-${service.id}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-[#5D4E4E]">{service.name}</h3>
                    <span className="text-[#C8929B] font-bold">{service.price} ر.س</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#8B7B7B]">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {service.duration}
                  </div>
                </button>
              ))}
            </div>
          )}

          {activeTab === "gallery" && (
            <div className="grid grid-cols-3 gap-2">
              {provider.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setLocation(`/gallery/${provider.id}`)}
                  className="aspect-square rounded-2xl overflow-hidden"
                  data-testid={`gallery-${i}`}
                >
                  <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-[#F5F0EB] rounded-2xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8D0D5] to-[#C8929B]" />
                    <div>
                      <h4 className="font-medium text-[#5D4E4E]">عميلة {i}</h4>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, j) => (
                          <svg key={j} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-[#A99999] mr-auto">منذ أسبوع</span>
                  </div>
                  <p className="text-sm text-[#8B7B7B]">تجربة رائعة! خدمة ممتازة والنتيجة فاقت توقعاتي. أنصح بها بشدة.</p>
                </div>
              ))}
              <button
                onClick={() => setLocation(`/reviews/${provider.id}`)}
                className="w-full py-3 text-[#C8929B] font-medium"
                data-testid="button-all-reviews"
              >
                عرض جميع التقييمات
              </button>
            </div>
          )}

          {activeTab === "about" && (
            <div>
              <p className="text-[#8B7B7B] leading-relaxed mb-4">{provider.bio}</p>
              <button
                onClick={() => setLocation(`/calendar/${provider.id}`)}
                className="w-full bg-[#F5F0EB] rounded-2xl p-4 flex items-center gap-3"
                data-testid="button-calendar"
              >
                <div className="w-10 h-10 rounded-xl bg-[#C8929B] flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1 text-right">
                  <h4 className="font-medium text-[#5D4E4E]">المواعيد المتاحة</h4>
                  <p className="text-xs text-[#8B7B7B]">اطلعي على أوقات الحجز المتاحة</p>
                </div>
                <svg className="w-5 h-5 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
