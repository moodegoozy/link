import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { reviews as reviewsApi, providers as providersApi } from "@/lib/api";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

interface Review {
  id: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  client: { id: string; name: string };
  service: { id: string; name: string };
}

interface ProviderProfile {
  id: string;
  rating: string;
  reviewCount: number;
}

export default function ProviderReviews() {
  const [, setLocation] = useLocation();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [provider, setProvider] = useState<ProviderProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [filterRating, setFilterRating] = useState<number | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const providerData = await providersApi.getMyProfile();
      setProvider(providerData);
      
      const reviewsData = await reviewsApi.getProviderReviews(providerData.id);
      setReviews(reviewsData);
    } catch (error) {
      console.error("Error loading reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredReviews = filterRating
    ? reviews.filter((r) => r.rating === filterRating)
    : reviews;

  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => r.rating === rating).length,
    percentage: reviews.length > 0
      ? (reviews.filter((r) => r.rating === rating).length / reviews.length) * 100
      : 0,
  }));

  return (
    <div className="app-container" data-testid="provider-reviews-screen">
      <div className="min-h-screen bg-[#F5F0EB]">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLocation("/provider-dashboard")}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">التقييمات</h1>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-3 border-[#E8B4B8] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <>
            <div className="bg-white mx-4 mt-4 rounded-2xl p-4">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-[#5D4E4E]">{provider?.rating}</p>
                  <div className="flex items-center justify-center gap-0.5 my-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`w-4 h-4 ${
                          star <= Math.round(Number(provider?.rating || 0))
                            ? "text-yellow-400"
                            : "text-gray-200"
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-[#8B7B7B]">{provider?.reviewCount} تقييم</p>
                </div>

                <div className="flex-1 space-y-2">
                  {ratingCounts.map((item) => (
                    <button
                      key={item.rating}
                      onClick={() => setFilterRating(filterRating === item.rating ? null : item.rating)}
                      className={`w-full flex items-center gap-2 ${
                        filterRating === item.rating ? "opacity-100" : "opacity-70"
                      }`}
                      data-testid={`filter-rating-${item.rating}`}
                    >
                      <span className="text-xs text-[#8B7B7B] w-3">{item.rating}</span>
                      <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <div className="flex-1 h-2 bg-[#F5F0EB] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#E8B4B8] rounded-full"
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-[#8B7B7B] w-6">{item.count}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filterRating && (
              <div className="px-4 mt-4">
                <button
                  onClick={() => setFilterRating(null)}
                  className="flex items-center gap-2 text-sm text-[#E8B4B8]"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  إزالة الفلتر ({filterRating} نجوم)
                </button>
              </div>
            )}

            {filteredReviews.length === 0 ? (
              <div className="text-center py-12 px-4">
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">⭐</span>
                </div>
                <h3 className="font-bold text-[#5D4E4E] mb-2">لا توجد تقييمات</h3>
                <p className="text-sm text-[#8B7B7B]">لم تحصلي على أي تقييمات بعد</p>
              </div>
            ) : (
              <div className="p-4 space-y-4">
                {filteredReviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-white rounded-2xl p-4"
                    data-testid={`review-${review.id}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center">
                        <span className="text-white font-bold">{review.client.name.charAt(0)}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-[#5D4E4E]">{review.client.name}</h4>
                          <span className="text-xs text-[#A99999]">
                            {format(new Date(review.createdAt), "d MMM yyyy", { locale: ar })}
                          </span>
                        </div>
                        <p className="text-xs text-[#8B7B7B] mb-2">{review.service.name}</p>
                        <div className="flex items-center gap-0.5 mb-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <svg
                              key={star}
                              className={`w-4 h-4 ${
                                star <= review.rating ? "text-yellow-400" : "text-gray-200"
                              }`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        {review.comment && (
                          <p className="text-sm text-[#5D4E4E]">{review.comment}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
