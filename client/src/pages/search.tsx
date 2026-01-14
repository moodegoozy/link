import { useState, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { providers as providersApi } from "@/lib/api";

const recentSearches = ["ميكب عرايس", "تسريحات شعر", "مناكير", "نقش حناء"];
const popularServices = [
  { name: "ميكب آرتست", category: "makeup_artist" },
  { name: "هير ستايل", category: "hair_style" },
  { name: "مناكير وبديكير", category: "nails" },
  { name: "نقش حناء", category: "henna" },
  { name: "رموش وحواجب", category: "lashes" },
];

interface ProviderResult {
  id: string;
  businessName: string;
  category: string;
  rating: string;
  minPrice: number | null;
  maxPrice: number | null;
  imageUrl: string | null;
  city: string;
}

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProviderResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [, setLocation] = useLocation();
  const searchString = useSearch();

  useEffect(() => {
    const params = new URLSearchParams(searchString);
    const q = params.get("q") || "";
    const categories = params.get("categories");
    const minPrice = params.get("minPrice");
    const maxPrice = params.get("maxPrice");
    const sortBy = params.get("sortBy");

    if (q || categories || minPrice || maxPrice) {
      setQuery(q);
      performSearch({
        q,
        categories: categories?.split(",").filter(Boolean),
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        sortBy: sortBy || undefined,
      });
    }
  }, [searchString]);

  const performSearch = async (params: {
    q?: string;
    categories?: string[];
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
  }) => {
    setLoading(true);
    setHasSearched(true);
    try {
      const data = await providersApi.search(params);
      setResults(data);
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      const params = new URLSearchParams(searchString);
      params.set("q", query);
      setLocation(`/search?${params.toString()}`);
      performSearch({ q: query });
    }
  };

  const handleQuickSearch = (searchTerm: string, category?: string) => {
    setQuery(searchTerm);
    const params: any = { q: searchTerm };
    if (category) params.categories = [category];
    performSearch(params);
    setLocation(`/search?q=${encodeURIComponent(searchTerm)}${category ? `&categories=${category}` : ""}`);
  };

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      makeup_artist: "ميكب آرتست",
      hair_style: "هير ستايل",
      nails: "مناكير وبديكير",
      henna: "نقش حناء",
      lashes: "رموش وحواجب",
      skincare: "تنظيف وعناية بالبشرة",
      home_hairdresser: "كوافيرة منزلية",
      event_assistant: "وصيفة للمناسبات",
      photographer: "مصورة نسائية",
      other: "خدمات تجميل أخرى",
    };
    return labels[category] || category;
  };

  const activeFiltersCount = () => {
    const params = new URLSearchParams(searchString);
    let count = 0;
    if (params.get("categories")) count++;
    if (params.get("minPrice")) count++;
    if (params.get("maxPrice")) count++;
    return count;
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
                  onClick={() => {
                    setQuery("");
                    setHasSearched(false);
                    setResults([]);
                    setLocation("/search");
                  }}
                  className="text-[#A99999]"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setLocation(`/filters?${searchString}`)}
              className="w-10 h-10 rounded-xl bg-[#C8929B] flex items-center justify-center flex-shrink-0 relative"
              data-testid="button-filters"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              {activeFiltersCount() > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#5D4E4E] text-white text-xs rounded-full flex items-center justify-center">
                  {activeFiltersCount()}
                </span>
              )}
            </button>
          </form>
        </div>

        {!hasSearched ? (
          <div className="p-4">
            {recentSearches.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-[#5D4E4E]">عمليات البحث الأخيرة</h3>
                  <button className="text-[#C8929B] text-sm" data-testid="button-clear-recent">
                    مسح
                  </button>
                </div>
                <div className="space-y-2">
                  {recentSearches.map((search, i) => (
                    <button
                      key={i}
                      onClick={() => handleQuickSearch(search)}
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
                    onClick={() => handleQuickSearch(service.name, service.category)}
                    className="px-4 py-2 bg-[#F5E6E8] text-[#B5838D] rounded-full text-sm font-medium hover:bg-[#E8D0D5] transition-colors"
                    data-testid={`popular-${i}`}
                  >
                    {service.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-3 border-[#C8929B] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : results.length > 0 ? (
              <>
                <p className="text-sm text-[#8B7B7B] mb-4">
                  {results.length} نتيجة {query && `للبحث عن "${query}"`}
                </p>
                <div className="space-y-4">
                  {results.map((result) => (
                    <button
                      key={result.id}
                      onClick={() => setLocation(`/provider/${result.id}`)}
                      className="w-full bg-white rounded-2xl p-4 border border-[#E8DDD4] hover:border-[#C8929B] transition-all text-right"
                      data-testid={`result-${result.id}`}
                    >
                      <div className="flex gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E8D0D5] to-[#C8929B] flex items-center justify-center flex-shrink-0 overflow-hidden">
                          {result.imageUrl ? (
                            <img
                              src={result.imageUrl}
                              alt={result.businessName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-xl font-bold text-white">
                              {result.businessName.charAt(0)}
                            </span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-bold text-[#5D4E4E] truncate">{result.businessName}</h3>
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <span className="text-sm font-medium text-[#5D4E4E]">{result.rating}</span>
                              <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs px-2 py-1 bg-[#F5F0EB] text-[#8B7B7B] rounded-full">
                              {getCategoryLabel(result.category)}
                            </span>
                            <span className="text-xs text-[#A99999]">{result.city}</span>
                          </div>
                          {result.minPrice !== null && (
                            <span className="text-[#C8929B] font-bold">
                              {result.minPrice === result.maxPrice
                                ? `${result.minPrice} ر.س`
                                : `من ${result.minPrice} إلى ${result.maxPrice} ر.س`}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-[#F5F0EB] flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-[#5D4E4E] mb-2">لا توجد نتائج</h3>
                <p className="text-sm text-[#8B7B7B]">جربي تغيير الفلاتر أو البحث بكلمات مختلفة</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
