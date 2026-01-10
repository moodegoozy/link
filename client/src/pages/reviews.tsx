import { useLocation } from "wouter";

const reviews = [
  { id: 1, name: "منى الخالد", rating: 5, date: "منذ يوم", text: "تجربة رائعة جداً! سارة محترفة ودقيقة في عملها. المكياج كان مثالي وثابت طوال السهرة." },
  { id: 2, name: "ريم السالم", rating: 5, date: "منذ 3 أيام", text: "أفضل خبيرة تجميل تعاملت معها. أنصح بها بشدة لمكياج العرائس." },
  { id: 3, name: "نورة العتيبي", rating: 4, date: "منذ أسبوع", text: "خدمة ممتازة ونتيجة جميلة. الموعد كان في الوقت المحدد." },
  { id: 4, name: "هند الراشد", rating: 5, date: "منذ أسبوعين", text: "مبدعة في عملها! النتيجة فاقت توقعاتي. شكراً سارة ❤️" },
  { id: 5, name: "لمى الحربي", rating: 5, date: "منذ شهر", text: "تجربتي الثالثة معها ودائماً النتيجة مذهلة. موهوبة جداً." },
];

const ratingBreakdown = [
  { stars: 5, count: 98, percentage: 77 },
  { stars: 4, count: 20, percentage: 16 },
  { stars: 3, count: 7, percentage: 5 },
  { stars: 2, count: 2, percentage: 1.5 },
  { stars: 1, count: 1, percentage: 0.5 },
];

export default function Reviews() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="reviews-screen">
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLocation(-1 as any)}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">التقييمات والمراجعات</h1>
          </div>
        </div>

        <div className="p-4">
          <div className="bg-[#FDF2F4] rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-[#5D4E4E]">4.9</p>
                <div className="flex gap-0.5 justify-center my-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-[#8B7B7B]">128 تقييم</p>
              </div>
              <div className="flex-1 space-y-2">
                {ratingBreakdown.map((item) => (
                  <div key={item.stars} className="flex items-center gap-2">
                    <span className="text-xs text-[#8B7B7B] w-3">{item.stars}</span>
                    <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <div className="flex-1 h-2 bg-[#E8DDD4] rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${item.percentage}%` }} />
                    </div>
                    <span className="text-xs text-[#8B7B7B] w-8">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="bg-[#F5F0EB] rounded-2xl p-4" data-testid={`review-${review.id}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center">
                    <span className="text-sm font-bold text-white">{review.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-[#5D4E4E]">{review.name}</h4>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-3 h-3 ${i < review.rating ? 'text-yellow-400' : 'text-[#E8DDD4]'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-[#A99999]">{review.date}</span>
                </div>
                <p className="text-sm text-[#8B7B7B] leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
