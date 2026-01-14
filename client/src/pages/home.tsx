import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import BottomNav from "@/components/BottomNav";
import { useProviders } from "@/hooks/useProviders";
import { categoriesApi } from "@/lib/api";

import catMakeup from "@assets/stock_images/makeup_beauty_cosmet_afe6516a.jpg";
import catHair from "@assets/stock_images/hair_styling_hairdre_b2a3f2bd.jpg";
import catNails from "@assets/stock_images/nail_art_manicure_be_d05c6eef.jpg";
import catHenna from "@assets/stock_images/nail_art_manicure_be_9cc12442.jpg";
import catLashes from "@assets/stock_images/makeup_beauty_cosmet_299f0fb6.jpg";
import catSkincare from "@assets/stock_images/makeup_beauty_cosmet_2b7eb3ad.jpg";
import catPhoto from "@assets/stock_images/professional_woman_p_ce4cba0b.jpg";

const defaultCategoryImages: Record<string, string> = {
  "ميكب آرتست": catMakeup,
  "هير ستايل": catHair,
  "مناكير وبديكير": catNails,
  "نقش حناء": catHenna,
  "رموش وحواجب": catLashes,
  "تنظيف وعناية بالبشرة": catSkincare,
  "كوافيرة منزلية": catHair,
  "وصيفة للمناسبات": catMakeup,
  "مصورة نسائية": catPhoto,
  "خدمات تجميل أخرى": catMakeup,
  "makeup_artist": catMakeup,
  "hair_style": catHair,
  "nails": catNails,
  "henna": catHenna,
  "lashes": catLashes,
  "skincare": catSkincare,
  "home_hairdresser": catHair,
  "event_assistant": catMakeup,
  "photographer": catPhoto,
  "other": catMakeup,
};

const fallbackCategories = [
  { id: "1", nameAr: "ميكب آرتست", name: "makeup_artist" },
  { id: "2", nameAr: "هير ستايل", name: "hair_style" },
  { id: "3", nameAr: "مناكير وبديكير", name: "nails" },
  { id: "4", nameAr: "نقش حناء", name: "henna" },
  { id: "5", nameAr: "رموش وحواجب", name: "lashes" },
  { id: "6", nameAr: "تنظيف وعناية بالبشرة", name: "skincare" },
  { id: "7", nameAr: "كوافيرة منزلية", name: "home_hairdresser" },
  { id: "8", nameAr: "وصيفة للمناسبات", name: "event_assistant" },
  { id: "9", nameAr: "مصورة نسائية", name: "photographer" },
  { id: "10", nameAr: "خدمات تجميل أخرى", name: "other" },
];

export default function Home() {
  const [, setLocation] = useLocation();
  const { data: providersData, isLoading } = useProviders();
  
  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => categoriesApi.list(),
  });
  
  const categories = categoriesData && categoriesData.length > 0 ? categoriesData : fallbackCategories;

  return (
    <div className="app-container" data-testid="home-screen">
      <div className="min-h-screen bg-[#F5F0EB] pb-24">
        <div className="bg-gradient-to-b from-[#F5E6E8] to-white px-4 pt-12 pb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm">
                <img src="/logo.png" alt="لينك" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-[#8B7B7B] text-sm mb-1">أهلاً بكِ</p>
                <h1 className="text-xl font-bold text-[#5D4E4E]">ماذا تبحثين اليوم؟</h1>
              </div>
            </div>
            <button 
              onClick={() => setLocation("/notifications")}
              className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center relative"
              data-testid="button-notifications"
            >
              <svg className="w-6 h-6 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#C8929B] rounded-full text-white text-xs flex items-center justify-center font-medium">3</span>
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
            className="mt-4 bg-gradient-to-l from-[#C8929B] to-[#B5838D] rounded-2xl p-4 shadow-md"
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
              className="text-[#C8929B] text-sm font-medium"
              data-testid="link-all-categories"
            >
              عرض الكل
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {categories.map((cat: any) => {
              const displayName = cat.nameAr || cat.name;
              const categoryImage = defaultCategoryImages[displayName] || defaultCategoryImages[cat.name] || catMakeup;
              return (
                <button
                  key={cat.id}
                  onClick={() => setLocation(`/category/${cat.name || cat.id}`)}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                  data-testid={`category-${cat.id}`}
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden">
                    <img src={categoryImage} alt={displayName} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-sm font-medium text-[#5D4E4E]">{displayName}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#5D4E4E]">القريبات منكِ</h2>
            <button 
              onClick={() => setLocation("/nearby")}
              className="text-[#C8929B] text-sm font-medium"
              data-testid="link-nearby"
            >
              عرض الكل
            </button>
          </div>

          <div className="space-y-4">
            {isLoading ? (
              <div className="text-center text-[#8B7B7B] py-8">جاري التحميل...</div>
            ) : providersData && providersData.length > 0 ? (
              providersData.map((provider: any) => (
                <button
                  key={provider.id}
                  onClick={() => setLocation(`/provider/${provider.id}`)}
                  className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-right"
                  data-testid={`provider-card-${provider.id}`}
                >
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-[#C8929B] to-[#B5838D]">
                      {provider.imageUrl && (
                        <img src={provider.imageUrl} alt={provider.businessName} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-bold text-[#5D4E4E]">{provider.businessName}</h3>
                        <div className="flex items-center gap-1 bg-[#F5E6E8] px-2 py-1 rounded-lg">
                          <span className="text-sm font-medium text-[#5D4E4E]">{provider.rating}</span>
                          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                      </div>
                      <p className="text-sm text-[#8B7B7B] mb-2">{provider.category}</p>
                      <div className="flex flex-wrap gap-1 mb-2">
                        <span className="text-xs bg-[#F5F0EB] text-[#8B7B7B] px-2 py-1 rounded-md">
                          {provider.experience} سنوات خبرة
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#A99999] flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {provider.city}
                        </span>
                        <span className="text-[#C8929B] font-bold text-sm">
                          {provider.reviewCount} تقييم
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center text-[#8B7B7B] py-8">لا توجد مقدمات خدمات متاحة</div>
            )}
          </div>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
