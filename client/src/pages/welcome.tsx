import { useState } from "react";
import { useLocation } from "wouter";

const slides = [
  {
    icon: (
      <svg className="w-20 h-20 text-[#E8B4B8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: "اكتشفي الخدمات",
    description: "تصفحي آلاف الخدمات المقدمة من نساء محترفات في مختلف المجالات"
  },
  {
    icon: (
      <svg className="w-20 h-20 text-[#E8B4B8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "احجزي موعدك",
    description: "اختاري الوقت المناسب لك واحجزي موعدك بكل سهولة"
  },
  {
    icon: (
      <svg className="w-20 h-20 text-[#E8B4B8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "استمتعي بالتجربة",
    description: "احصلي على أفضل الخدمات النسائية بجودة عالية وأسعار مناسبة"
  }
];

export default function Welcome() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [, setLocation] = useLocation();

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setLocation("/login");
    }
  };

  const skipToLogin = () => {
    setLocation("/login");
  };

  return (
    <div className="app-container" data-testid="welcome-screen">
      <div className="min-h-screen flex flex-col bg-white">
        <div className="p-4 flex justify-between items-center">
          <button
            onClick={skipToLogin}
            className="text-[#8B7B7B] text-sm font-medium hover:text-[#E8B4B8] transition-colors"
            data-testid="button-skip"
          >
            تخطي
          </button>
          <div className="w-10 h-10 rounded-lg overflow-hidden">
            <img src="/logo.png" alt="لينك" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className="w-40 h-40 rounded-full bg-[#FDF2F4] flex items-center justify-center mb-8 fade-in">
            {slides[currentSlide].icon}
          </div>

          <h2 className="text-2xl font-bold text-[#5D4E4E] mb-4 text-center slide-up">
            {slides[currentSlide].title}
          </h2>
          
          <p className="text-[#8B7B7B] text-center leading-relaxed max-w-xs slide-up">
            {slides[currentSlide].description}
          </p>
        </div>

        <div className="p-6">
          <div className="flex justify-center gap-2 mb-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "w-8 bg-[#E8B4B8]"
                    : "w-2 bg-[#E8DDD4]"
                }`}
                data-testid={`indicator-${index}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white font-semibold text-lg shadow-lg shadow-[#E8B4B8]/30 hover:shadow-xl hover:shadow-[#E8B4B8]/40 transition-all active:scale-[0.98]"
            data-testid="button-next"
          >
            {currentSlide < slides.length - 1 ? "التالي" : "ابدئي الآن"}
          </button>
        </div>
      </div>
    </div>
  );
}
