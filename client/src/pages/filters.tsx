import { useState } from "react";
import { useLocation } from "wouter";

const categories = ["تجميل", "شعر", "أظافر", "عناية", "مساج", "عرائس"];
const sortOptions = ["الأقرب", "الأعلى تقييماً", "الأقل سعراً", "الأكثر حجوزات"];

export default function Filters() {
  const [, setLocation] = useLocation();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedSort, setSelectedSort] = useState("الأقرب");
  const [distance, setDistance] = useState(10);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  return (
    <div className="app-container" data-testid="filters-screen">
      <div className="min-h-screen bg-white flex flex-col">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setLocation("/search")}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">الفلاتر</h1>
            <button 
              onClick={() => { setSelectedCategories([]); setPriceRange([0, 500]); setDistance(10); }}
              className="text-[#E8B4B8] text-sm font-medium"
              data-testid="button-reset"
            >
              إعادة تعيين
            </button>
          </div>
        </div>

        <div className="flex-1 p-4 space-y-6">
          <div>
            <h3 className="font-bold text-[#5D4E4E] mb-3">الأقسام</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategories.includes(cat)
                      ? "bg-[#E8B4B8] text-white"
                      : "bg-[#F5F0EB] text-[#8B7B7B]"
                  }`}
                  data-testid={`filter-category-${cat}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[#5D4E4E] mb-3">نطاق السعر</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label className="text-xs text-[#8B7B7B] mb-1 block">من</label>
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  className="w-full px-3 py-2 border border-[#E8DDD4] rounded-xl text-center"
                  data-testid="input-price-min"
                />
              </div>
              <span className="text-[#A99999] mt-4">-</span>
              <div className="flex-1">
                <label className="text-xs text-[#8B7B7B] mb-1 block">إلى</label>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full px-3 py-2 border border-[#E8DDD4] rounded-xl text-center"
                  data-testid="input-price-max"
                />
              </div>
              <span className="text-[#8B7B7B] mt-4">ر.س</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-[#5D4E4E]">المسافة</h3>
              <span className="text-[#E8B4B8] font-medium">{distance} كم</span>
            </div>
            <input
              type="range"
              min="1"
              max="50"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full accent-[#E8B4B8]"
              data-testid="input-distance"
            />
            <div className="flex justify-between text-xs text-[#A99999] mt-1">
              <span>1 كم</span>
              <span>50 كم</span>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[#5D4E4E] mb-3">الترتيب حسب</h3>
            <div className="space-y-2">
              {sortOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setSelectedSort(option)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                    selectedSort === option
                      ? "bg-[#FDF2F4] border-2 border-[#E8B4B8]"
                      : "bg-[#F5F0EB] border-2 border-transparent"
                  }`}
                  data-testid={`sort-${option}`}
                >
                  <span className={selectedSort === option ? "text-[#5D4E4E] font-medium" : "text-[#8B7B7B]"}>
                    {option}
                  </span>
                  {selectedSort === option && (
                    <svg className="w-5 h-5 text-[#E8B4B8]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-[#E8DDD4]">
          <button
            onClick={() => setLocation("/search")}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white font-semibold text-lg shadow-lg"
            data-testid="button-apply"
          >
            تطبيق الفلاتر
          </button>
        </div>
      </div>
    </div>
  );
}
