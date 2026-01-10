import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

import avatar1 from "@assets/stock_images/professional_woman_p_6e3db3c1.jpg";
import avatar2 from "@assets/stock_images/professional_woman_p_614c779d.jpg";
import avatar3 from "@assets/stock_images/professional_woman_p_66edbd60.jpg";

import catBeauty from "@assets/stock_images/makeup_beauty_cosmet_afe6516a.jpg";
import catHair from "@assets/stock_images/hair_styling_hairdre_b2a3f2bd.jpg";
import catNails from "@assets/stock_images/nail_art_manicure_be_d05c6eef.jpg";
import catSkincare from "@assets/stock_images/makeup_beauty_cosmet_2b7eb3ad.jpg";
import catBridal from "@assets/stock_images/makeup_beauty_cosmet_0d9f8a32.jpg";

const categories = [
  { id: 1, name: "تجميل", image: catBeauty },
  { id: 2, name: "شعر", image: catHair },
  { id: 3, name: "أظافر", image: catNails },
  { id: 4, name: "عناية", image: catSkincare },
  { id: 5, name: "عرائس", image: catBridal },
];

const providers = [
  {
    id: 1,
    name: "سارة الأحمد",
    specialty: "خبيرة تجميل",
    rating: 4.9,
    reviews: 128,
    price: "150",
    distance: "2.5 كم",
    services: ["مكياج", "عناية بالبشرة"],
    avatar: avatar1,
  },
  {
    id: 2,
    name: "نورة العلي",
    specialty: "مصففة شعر",
    rating: 4.8,
    reviews: 95,
    price: "120",
    distance: "3.2 كم",
    services: ["قص", "صبغة", "تصفيف"],
    avatar: avatar2,
  },
  {
    id: 3,
    name: "هند السالم",
    specialty: "أخصائية أظافر",
    rating: 4.7,
    reviews: 76,
    price: "80",
    distance: "1.8 كم",
    services: ["مناكير", "باديكير"],
    avatar: avatar3,
  },
];

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="home-screen">
      <div className="min-h-screen bg-[#F5F0EB] pb-24">
        <div className="bg-gradient-to-b from-[#FDF2F4] to-white px-4 pt-12 pb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-[#8B7B7B] text-sm mb-1">أهلاً بكِ</p>
              <h1 className="text-xl font-bold text-[#5D4E4E]">ماذا تبحثين اليوم؟</h1>
            </div>
            <button 
              onClick={() => setLocation("/notifications")}
              className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center relative"
              data-testid="button-notifications"
            >
              <svg className="w-6 h-6 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#E8B4B8] rounded-full text-white text-xs flex items-center justify-center font-medium">3</span>
            </button>
          </div>

          <button 
            onClick={() => setLocation("/search")}
            className="w-full flex items-center gap-3 bg-white rounded-2xl px-4 py-4 shadow-sm"
            data-testid="button-search"
          >
            <svg className="w-5 h-5 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-[#A99999]">ابحثي عن خدمة أو مقدمة خدمة...</span>
          </button>

          <div 
            className="mt-4 bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] rounded-2xl p-4 shadow-md"
            data-testid="promo-banner"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-white font-bold text-lg mb-1">اشتراك لأول 3 شهور مجاناً</p>
                <p className="text-white/80 text-sm">سجّلي الآن واستمتعي بالعرض</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#5D4E4E]">الأقسام</h2>
            <button 
              onClick={() => setLocation("/categories")}
              className="text-[#E8B4B8] text-sm font-medium"
              data-testid="link-all-categories"
            >
              عرض الكل
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setLocation(`/category/${cat.id}`)}
                className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                data-testid={`category-${cat.id}`}
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-sm font-medium text-[#5D4E4E]">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#5D4E4E]">القريبات منكِ</h2>
            <button 
              onClick={() => setLocation("/nearby")}
              className="text-[#E8B4B8] text-sm font-medium"
              data-testid="link-nearby"
            >
              عرض الكل
            </button>
          </div>

          <div className="space-y-4">
            {providers.map((provider) => (
              <button
                key={provider.id}
                onClick={() => setLocation(`/provider/${provider.id}`)}
                className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-right"
                data-testid={`provider-card-${provider.id}`}
              >
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                    <img src={provider.avatar} alt={provider.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-bold text-[#5D4E4E]">{provider.name}</h3>
                      <div className="flex items-center gap-1 bg-[#FDF2F4] px-2 py-1 rounded-lg">
                        <span className="text-sm font-medium text-[#5D4E4E]">{provider.rating}</span>
                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-sm text-[#8B7B7B] mb-2">{provider.specialty}</p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {provider.services.map((service, i) => (
                        <span key={i} className="text-xs bg-[#F5F0EB] text-[#8B7B7B] px-2 py-1 rounded-md">
                          {service}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#A99999] flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {provider.distance}
                      </span>
                      <span className="text-[#E8B4B8] font-bold">
                        من {provider.price} ر.س
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
