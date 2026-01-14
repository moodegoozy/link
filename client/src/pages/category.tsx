import { useLocation, useParams } from "wouter";
import BottomNav from "@/components/BottomNav";

const categoryData: Record<string, { name: string; icon: string }> = {
  "1": { name: "تجميل", icon: "💄" },
  "2": { name: "شعر", icon: "💇‍♀️" },
  "3": { name: "أظافر", icon: "💅" },
  "4": { name: "عناية", icon: "🧴" },
  "5": { name: "مساج", icon: "💆‍♀️" },
  "6": { name: "عرائس", icon: "👰" },
};

const providers = [
  { id: 1, name: "سارة الأحمد", rating: 4.9, reviews: 128, price: "150", services: ["مكياج يومي", "مكياج سهرات"] },
  { id: 2, name: "منى الراشد", rating: 4.8, reviews: 95, price: "180", services: ["مكياج عرايس", "مكياج خطوبة"] },
  { id: 3, name: "ريم العتيبي", rating: 4.7, reviews: 76, price: "120", services: ["مكياج طبيعي", "كونتور"] },
  { id: 4, name: "نورة السالم", rating: 4.9, reviews: 156, price: "200", services: ["مكياج سينمائي", "مكياج فني"] },
];

export default function Category() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const category = categoryData[params.id || "1"] || categoryData["1"];

  return (
    <div className="app-container" data-testid="category-screen">
      <div className="min-h-screen bg-[#F5F0EB] pb-24">
        <div className="bg-gradient-to-b from-[#F5E6E8] to-white px-4 pt-4 pb-6">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setLocation("/categories")}
              className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{category.icon}</span>
              <h1 className="text-xl font-bold text-[#5D4E4E]">{category.name}</h1>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {["الكل", "مكياج عرايس", "مكياج سهرات", "مكياج يومي", "مكياج طبيعي"].map((filter, i) => (
              <button
                key={i}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  i === 0 ? "bg-[#C8929B] text-white" : "bg-white text-[#8B7B7B]"
                }`}
                data-testid={`filter-${i}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4">
          <p className="text-sm text-[#8B7B7B] mb-4">{providers.length} مقدمات خدمة</p>
          
          <div className="space-y-4">
            {providers.map((provider) => (
              <button
                key={provider.id}
                onClick={() => setLocation(`/provider/${provider.id}`)}
                className="w-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all text-right"
                data-testid={`provider-${provider.id}`}
              >
                <div className="h-32 bg-gradient-to-br from-[#E8D0D5] to-[#C8929B] relative">
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur px-2 py-1 rounded-lg">
                    <span className="text-sm font-medium text-[#5D4E4E]">{provider.rating}</span>
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-xs text-[#8B7B7B]">({provider.reviews})</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-[#5D4E4E] mb-2">{provider.name}</h3>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {provider.services.map((service, i) => (
                      <span key={i} className="text-xs bg-[#F5E6E8] text-[#B5838D] px-2 py-1 rounded-md">
                        {service}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#C8929B] font-bold">من {provider.price} ر.س</span>
                    <span className="text-xs text-[#A99999]">احجزي الآن</span>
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
