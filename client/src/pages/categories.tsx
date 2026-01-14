import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

import catMakeup from "@assets/stock_images/makeup_beauty_cosmet_afe6516a.jpg";
import catHair from "@assets/stock_images/hair_styling_hairdre_b2a3f2bd.jpg";
import catNails from "@assets/stock_images/nail_art_manicure_be_d05c6eef.jpg";
import catHenna from "@assets/stock_images/nail_art_manicure_be_9cc12442.jpg";
import catLashes from "@assets/stock_images/makeup_beauty_cosmet_299f0fb6.jpg";
import catSkincare from "@assets/stock_images/makeup_beauty_cosmet_2b7eb3ad.jpg";
import catPhoto from "@assets/stock_images/professional_woman_p_ce4cba0b.jpg";

const categories = [
  { id: 1, name: "ميكب آرتست", slug: "makeup_artist", image: catMakeup },
  { id: 2, name: "هير ستايل", slug: "hair_style", image: catHair },
  { id: 3, name: "مناكير وبديكير", slug: "nails", image: catNails },
  { id: 4, name: "نقش حناء", slug: "henna", image: catHenna },
  { id: 5, name: "رموش وحواجب", slug: "lashes", image: catLashes },
  { id: 6, name: "تنظيف وعناية بالبشرة", slug: "skincare", image: catSkincare },
  { id: 7, name: "كوافيرة منزلية", slug: "home_hairdresser", image: catHair },
  { id: 8, name: "وصيفة للمناسبات", slug: "event_assistant", image: catMakeup },
  { id: 9, name: "مصورة نسائية", slug: "photographer", image: catPhoto },
  { id: 10, name: "خدمات تجميل أخرى", slug: "other", image: catMakeup },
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
                onClick={() => setLocation(`/category/${cat.slug}`)}
                className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white shadow-sm hover:shadow-md transition-all border border-[#E8DDD4] overflow-hidden"
                data-testid={`category-${cat.id}`}
              >
                <div className="w-20 h-20 rounded-2xl overflow-hidden">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-[#5D4E4E]">{cat.name}</h3>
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
