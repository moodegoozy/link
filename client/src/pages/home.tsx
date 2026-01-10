import { useState } from "react";
import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

const categories = [
  { id: 1, name: "تجميل", icon: "💄", color: "#FDF2F4" },
  { id: 2, name: "شعر", icon: "💇‍♀️", color: "#F5E6D3" },
  { id: 3, name: "أظافر", icon: "💅", color: "#FADDE1" },
  { id: 4, name: "عناية", icon: "🧴", color: "#E8DDD4" },
  { id: 5, name: "مساج", icon: "💆‍♀️", color: "#FDF2F4" },
  { id: 6, name: "عرائس", icon: "👰", color: "#F5E6D3" },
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
              <p className="text-[#8B7B7B] text-sm mb-1">أهلاً بكِ 👋</p>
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
                className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow"
                style={{ background: cat.color }}
                data-testid={`category-${cat.id}`}
              >
                <span className="text-3xl">{cat.icon}</span>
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
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-white">{provider.name.charAt(0)}</span>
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
