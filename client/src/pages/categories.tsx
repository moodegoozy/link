import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

import catBeauty from "@assets/stock_images/makeup_beauty_cosmet_afe6516a.jpg";
import catHair from "@assets/stock_images/hair_styling_hairdre_b2a3f2bd.jpg";
import catNails from "@assets/stock_images/nail_art_manicure_be_d05c6eef.jpg";
import catSkincare from "@assets/stock_images/makeup_beauty_cosmet_2b7eb3ad.jpg";
import catBridal from "@assets/stock_images/makeup_beauty_cosmet_0d9f8a32.jpg";
import catHenna from "@assets/stock_images/nail_art_manicure_be_9cc12442.jpg";
import catLashes from "@assets/stock_images/makeup_beauty_cosmet_299f0fb6.jpg";
import catPermanent from "@assets/stock_images/makeup_beauty_cosmet_1b6a09d4.jpg";
import catFacial from "@assets/stock_images/makeup_beauty_cosmet_700aeddb.jpg";
import catLaser from "@assets/stock_images/hair_styling_hairdre_532a6479.jpg";
import catPhoto from "@assets/stock_images/professional_woman_p_ce4cba0b.jpg";

const categories = [
  { id: 1, name: "تجميل", count: 245, image: catBeauty },
  { id: 2, name: "شعر", count: 189, image: catHair },
  { id: 3, name: "أظافر", count: 156, image: catNails },
  { id: 4, name: "عناية بالبشرة", count: 134, image: catSkincare },
  { id: 5, name: "عرائس", count: 167, image: catBridal },
  { id: 6, name: "حناء", count: 87, image: catHenna },
  { id: 7, name: "رموش وحواجب", count: 112, image: catLashes },
  { id: 8, name: "ميكب دائم", count: 45, image: catPermanent },
  { id: 9, name: "تنظيف بشرة", count: 78, image: catFacial },
  { id: 10, name: "ليزر", count: 56, image: catLaser },
  { id: 11, name: "تصوير", count: 89, image: catPhoto },
];

export default function Categories() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="categories-screen">
      <div className="min-h-screen bg-white pb-24">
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
            <h1 className="text-lg font-bold text-[#5D4E4E]">جميع الأقسام</h1>
          </div>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setLocation(`/category/${cat.id}`)}
                className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white shadow-sm hover:shadow-md transition-all border border-[#E8DDD4] overflow-hidden"
                data-testid={`category-${cat.id}`}
              >
                <div className="w-20 h-20 rounded-2xl overflow-hidden">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-[#5D4E4E] mb-1">{cat.name}</h3>
                  <p className="text-xs text-[#8B7B7B]">{cat.count} مقدمة خدمة</p>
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
