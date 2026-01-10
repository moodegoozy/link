import { useState } from "react";
import { useLocation } from "wouter";

const recentSearches = ["مكياج عرايس", "صبغة شعر", "تنظيف بشرة", "مساج"];
const popularServices = ["مكياج", "تسريحات شعر", "مناكير", "حناء", "رموش"];

const searchResults = [
  { id: 1, name: "سارة الأحمد", specialty: "خبيرة تجميل", rating: 4.9, price: "150" },
  { id: 2, name: "نورة العلي", specialty: "مصففة شعر", rating: 4.8, price: "120" },
  { id: 3, name: "هند السالم", specialty: "أخصائية أظافر", rating: 4.7, price: "80" },
];

export default function Search() {
  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [, setLocation] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setShowResults(true);
    }
  };

  return (
    <div className="app-container" data-testid="search-screen">
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <form onSubmit={handleSearch} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLocation("/home")}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center flex-shrink-0"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div className="flex-1 flex items-center gap-2 bg-[#F5F0EB] rounded-xl px-4 py-3">
              <svg className="w-5 h-5 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحثي عن خدمة أو مقدمة خدمة..."
                className="flex-1 bg-transparent text-[#5D4E4E] placeholder:text-[#A99999] focus:outline-none"
                autoFocus
                data-testid="input-search"
              />
              {query && (
                <button 
                  type="button" 
                  onClick={() => { setQuery(""); setShowResults(false); }}
                  className="text-[#A99999]"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            <button
              onClick={() => setLocation("/filters")}
              className="w-10 h-10 rounded-xl bg-[#E8B4B8] flex items-center justify-center flex-shrink-0"
              data-testid="button-filters"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </button>
          </form>
        </div>

        {!showResults ? (
          <div className="p-4">
            {recentSearches.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-[#5D4E4E]">عمليات البحث الأخيرة</h3>
                  <button className="text-[#E8B4B8] text-sm" data-testid="button-clear-recent">مسح</button>
                </div>
                <div className="space-y-2">
                  {recentSearches.map((search, i) => (
                    <button
                      key={i}
                      onClick={() => { setQuery(search); setShowResults(true); }}
                      className="w-full flex items-center gap-3 py-3 text-[#8B7B7B] hover:text-[#5D4E4E] transition-colors"
                      data-testid={`recent-${i}`}
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="font-bold text-[#5D4E4E] mb-3">الخدمات الشائعة</h3>
              <div className="flex flex-wrap gap-2">
                {popularServices.map((service, i) => (
                  <button
                    key={i}
                    onClick={() => { setQuery(service); setShowResults(true); }}
                    className="px-4 py-2 bg-[#FDF2F4] text-[#D4979C] rounded-full text-sm font-medium hover:bg-[#FADDE1] transition-colors"
                    data-testid={`popular-${i}`}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4">
            <p className="text-sm text-[#8B7B7B] mb-4">نتائج البحث عن "{query}"</p>
            <div className="space-y-4">
              {searchResults.map((result) => (
                <button
                  key={result.id}
                  onClick={() => setLocation(`/provider/${result.id}`)}
                  className="w-full bg-white rounded-2xl p-4 border border-[#E8DDD4] hover:border-[#E8B4B8] transition-all text-right"
                  data-testid={`result-${result.id}`}
                >
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center flex-shrink-0">
                      <span className="text-xl font-bold text-white">{result.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold text-[#5D4E4E]">{result.name}</h3>
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-medium text-[#5D4E4E]">{result.rating}</span>
                          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                      </div>
                      <p className="text-sm text-[#8B7B7B] mb-2">{result.specialty}</p>
                      <span className="text-[#E8B4B8] font-bold">من {result.price} ر.س</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
