import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

import avatar1 from "@assets/stock_images/professional_woman_p_6e3db3c1.jpg";
import avatar2 from "@assets/stock_images/professional_woman_p_614c779d.jpg";
import avatar3 from "@assets/stock_images/professional_woman_p_66edbd60.jpg";
import avatar4 from "@assets/stock_images/professional_woman_p_ce4cba0b.jpg";
import avatar5 from "@assets/stock_images/professional_woman_p_32c302b0.jpg";
import avatar6 from "@assets/stock_images/professional_woman_p_f203e464.jpg";

const providers = [
  { id: 1, name: "سارة الأحمد", specialty: "خبيرة تجميل", rating: 4.9, price: "150", distance: "1.2 كم", avatar: avatar1 },
  { id: 2, name: "نورة العلي", specialty: "مصففة شعر", rating: 4.8, price: "120", distance: "1.8 كم", avatar: avatar2 },
  { id: 3, name: "هند السالم", specialty: "أخصائية أظافر", rating: 4.7, price: "80", distance: "2.1 كم", avatar: avatar3 },
  { id: 4, name: "ريم الخالد", specialty: "خبيرة عناية", rating: 4.9, price: "200", distance: "2.5 كم", avatar: avatar4 },
  { id: 5, name: "لمى العتيبي", specialty: "مصورة", rating: 4.6, price: "300", distance: "3.0 كم", avatar: avatar5 },
  { id: 6, name: "دانة السعيد", specialty: "فنانة حناء", rating: 4.8, price: "100", distance: "3.5 كم", avatar: avatar6 },
];

export default function Nearby() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="nearby-screen">
      <div className="min-h-screen bg-[#F5F0EB] pb-24">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLocation("/home")}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div className="flex-1">
              <h1 className="text-lg font-bold text-[#5D4E4E]">القريبات منكِ</h1>
              <p className="text-xs text-[#8B7B7B]">بناءً على موقعك الحالي</p>
            </div>
            <button className="w-10 h-10 rounded-xl bg-[#FDF2F4] flex items-center justify-center">
              <svg className="w-5 h-5 text-[#E8B4B8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="h-48 bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center">
          <div className="text-center text-white">
            <svg className="w-12 h-12 mx-auto mb-2 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <p className="text-sm opacity-90">خريطة الموقع</p>
          </div>
        </div>

        <div className="p-4">
          <p className="text-sm text-[#8B7B7B] mb-4">{providers.length} مقدمات خدمة بالقرب منكِ</p>
          
          <div className="space-y-4">
            {providers.map((provider) => (
              <button
                key={provider.id}
                onClick={() => setLocation(`/provider/${provider.id}`)}
                className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-right"
                data-testid={`provider-${provider.id}`}
              >
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                    <img src={provider.avatar} alt={provider.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-[#5D4E4E]">{provider.name}</h3>
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-medium text-[#5D4E4E]">{provider.rating}</span>
                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-sm text-[#8B7B7B] mb-2">{provider.specialty}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#A99999] flex items-center gap-1 bg-[#F5F0EB] px-2 py-1 rounded-lg">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        {provider.distance}
                      </span>
                      <span className="text-[#E8B4B8] font-bold">من {provider.price} ر.س</span>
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
