import { useState, useEffect } from "react";
import { useLocation, useSearch } from "wouter";

const categories = [
  { id: "makeup_artist", name: "ميكب آرتست", icon: "💄" },
  { id: "hair_style", name: "هير ستايل", icon: "💇‍♀️" },
  { id: "nails", name: "مناكير وبديكير", icon: "💅" },
  { id: "henna", name: "نقش حناء", icon: "🎨" },
  { id: "lashes", name: "رموش وحواجب", icon: "👁️" },
  { id: "skincare", name: "تنظيف وعناية بالبشرة", icon: "✨" },
  { id: "home_hairdresser", name: "كوافيرة منزلية", icon: "💇‍♀️" },
  { id: "event_assistant", name: "وصيفة للمناسبات", icon: "👰" },
  { id: "photographer", name: "مصورة نسائية", icon: "📷" },
  { id: "other", name: "خدمات تجميل أخرى", icon: "💎" },
];

const sortOptions = [
  { id: "rating", name: "الأعلى تقييماً", icon: "⭐" },
  { id: "price_low", name: "الأقل سعراً", icon: "💰" },
  { id: "price_high", name: "الأعلى سعراً", icon: "💎" },
  { id: "reviews", name: "الأكثر تقييمات", icon: "📝" },
];

export default function Filters() {
  const [, setLocation] = useLocation();
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    params.get("categories")?.split(",").filter(Boolean) || []
  );
  const [minPrice, setMinPrice] = useState<number>(
    params.get("minPrice") ? Number(params.get("minPrice")) : 0
  );
  const [maxPrice, setMaxPrice] = useState<number>(
    params.get("maxPrice") ? Number(params.get("maxPrice")) : 1000
  );
  const [selectedSort, setSelectedSort] = useState<string>(
    params.get("sortBy") || "rating"
  );
  const [searchQuery, setSearchQuery] = useState<string>(
    params.get("q") || ""
  );

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleApply = () => {
    const query = new URLSearchParams();
    if (searchQuery) query.set("q", searchQuery);
    if (selectedCategories.length > 0) query.set("categories", selectedCategories.join(","));
    if (minPrice > 0) query.set("minPrice", String(minPrice));
    if (maxPrice < 1000) query.set("maxPrice", String(maxPrice));
    if (selectedSort) query.set("sortBy", selectedSort);
    
    setLocation(`/search?${query.toString()}`);
  };

  const handleReset = () => {
    setSelectedCategories([]);
    setMinPrice(0);
    setMaxPrice(1000);
    setSelectedSort("rating");
    setSearchQuery("");
  };

  const activeFiltersCount = 
    selectedCategories.length + 
    (minPrice > 0 ? 1 : 0) + 
    (maxPrice < 1000 ? 1 : 0);

  return (
    <div className="app-container" data-testid="filters-screen">
      <div className="min-h-screen bg-white flex flex-col">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center justify-between">
            <button
              onClick={() => window.history.back()}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">
              الفلاتر
              {activeFiltersCount > 0 && (
                <span className="mr-2 px-2 py-0.5 bg-[#C8929B] text-white text-xs rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </h1>
            <button
              onClick={handleReset}
              className="text-[#C8929B] text-sm font-medium"
              data-testid="button-reset"
            >
              إعادة تعيين
            </button>
          </div>
        </div>

        <div className="flex-1 p-4 space-y-6 overflow-y-auto">
          <div>
            <h3 className="font-bold text-[#5D4E4E] mb-3">الأقسام</h3>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => toggleCategory(cat.id)}
                  className={`p-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                    selectedCategories.includes(cat.id)
                      ? "bg-[#C8929B] text-white"
                      : "bg-[#F5F0EB] text-[#8B7B7B]"
                  }`}
                  data-testid={`filter-category-${cat.id}`}
                >
                  <span className="text-lg">{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[#5D4E4E] mb-3">نطاق السعر (ريال سعودي)</h3>
            <div className="bg-[#F5F0EB] rounded-2xl p-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1">
                  <label className="text-xs text-[#8B7B7B] mb-1 block">من</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3 py-3 border-2 border-[#E8DDD4] rounded-xl text-center bg-white focus:border-[#C8929B] focus:outline-none"
                      min="0"
                      data-testid="input-price-min"
                    />
                  </div>
                </div>
                <span className="text-[#A99999] mt-4 text-xl">—</span>
                <div className="flex-1">
                  <label className="text-xs text-[#8B7B7B] mb-1 block">إلى</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Math.max(minPrice, Number(e.target.value)))}
                      className="w-full px-3 py-3 border-2 border-[#E8DDD4] rounded-xl text-center bg-white focus:border-[#C8929B] focus:outline-none"
                      min={minPrice}
                      data-testid="input-price-max"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2 flex-wrap">
                {[
                  { label: "أقل من 100", min: 0, max: 100 },
                  { label: "100 - 300", min: 100, max: 300 },
                  { label: "300 - 500", min: 300, max: 500 },
                  { label: "أكثر من 500", min: 500, max: 1000 },
                ].map((range) => (
                  <button
                    key={range.label}
                    onClick={() => {
                      setMinPrice(range.min);
                      setMaxPrice(range.max);
                    }}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      minPrice === range.min && maxPrice === range.max
                        ? "bg-[#C8929B] text-white"
                        : "bg-white text-[#8B7B7B] border border-[#E8DDD4]"
                    }`}
                    data-testid={`price-range-${range.min}-${range.max}`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[#5D4E4E] mb-3">الترتيب حسب</h3>
            <div className="space-y-2">
              {sortOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedSort(option.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                    selectedSort === option.id
                      ? "bg-[#F5E6E8] border-2 border-[#C8929B]"
                      : "bg-[#F5F0EB] border-2 border-transparent"
                  }`}
                  data-testid={`sort-${option.id}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{option.icon}</span>
                    <span
                      className={
                        selectedSort === option.id
                          ? "text-[#5D4E4E] font-medium"
                          : "text-[#8B7B7B]"
                      }
                    >
                      {option.name}
                    </span>
                  </div>
                  {selectedSort === option.id && (
                    <div className="w-6 h-6 rounded-full bg-[#C8929B] flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-[#E8DDD4] bg-white">
          <button
            onClick={handleApply}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#C8929B] to-[#B5838D] text-white font-semibold text-lg shadow-lg flex items-center justify-center gap-2"
            data-testid="button-apply"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            عرض النتائج
          </button>
        </div>
      </div>
    </div>
  );
}
