import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { stripe } from "@/lib/api";

export default function ProviderSubscription() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!user) {
      setLocation("/login");
      return;
    }

    setLoading(true);
    try {
      const response = await stripe.createSubscriptionCheckout({
        priceId: "provider_monthly",
        trialDays: 90,
      });
      
      if (response.url) {
        window.location.href = response.url;
      }
    } catch (error) {
      console.error("Subscription error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container" data-testid="provider-subscription-screen">
      <div className="min-h-screen bg-white flex flex-col">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => window.history.back()}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">اشتراك مقدمة الخدمة</h1>
          </div>
        </div>

        <div className="flex-1 p-4">
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#E8D0D5] to-[#C8929B] flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#5D4E4E] mb-2">انضمي كمقدمة خدمة</h2>
            <p className="text-[#8B7B7B]">ابدأي رحلتك في تقديم خدماتك للعميلات</p>
          </div>

          <div className="bg-gradient-to-br from-[#F5E6E8] to-[#E8D0D5] rounded-3xl p-6 mb-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 bg-[#A8D5BA] text-white text-xs font-bold px-4 py-2 rounded-br-2xl">
              3 أشهر مجاناً
            </div>
            
            <div className="pt-6">
              <div className="text-center mb-6">
                <p className="text-[#8B7B7B] text-sm mb-1">الاشتراك الشهري</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-[#5D4E4E]">49</span>
                  <span className="text-lg text-[#8B7B7B]">ر.س/شهر</span>
                </div>
                <p className="text-sm text-[#A8D5BA] font-medium mt-2">بعد انتهاء الفترة التجريبية</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[#5D4E4E]">
                  <div className="w-6 h-6 rounded-full bg-[#A8D5BA] flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>عرض خدماتك لآلاف العميلات</span>
                </div>
                <div className="flex items-center gap-3 text-[#5D4E4E]">
                  <div className="w-6 h-6 rounded-full bg-[#A8D5BA] flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>إدارة حجوزاتك بسهولة</span>
                </div>
                <div className="flex items-center gap-3 text-[#5D4E4E]">
                  <div className="w-6 h-6 rounded-full bg-[#A8D5BA] flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>تواصل مباشر مع العميلات</span>
                </div>
                <div className="flex items-center gap-3 text-[#5D4E4E]">
                  <div className="w-6 h-6 rounded-full bg-[#A8D5BA] flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>تقييمات ومراجعات من العميلات</span>
                </div>
                <div className="flex items-center gap-3 text-[#5D4E4E]">
                  <div className="w-6 h-6 rounded-full bg-[#A8D5BA] flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>دعم فني على مدار الساعة</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#F5F0EB] rounded-2xl p-4 mb-6">
            <h3 className="font-bold text-[#5D4E4E] mb-3 flex items-center gap-2">
              <span>💡</span>
              كيف تعمل الفترة التجريبية؟
            </h3>
            <ul className="space-y-2 text-sm text-[#8B7B7B]">
              <li className="flex items-start gap-2">
                <span className="text-[#C8929B] font-bold">1.</span>
                سجّلي الآن واستمتعي بـ 3 أشهر مجاناً
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#C8929B] font-bold">2.</span>
                لن يتم خصم أي مبلغ خلال الفترة التجريبية
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#C8929B] font-bold">3.</span>
                بعد 3 أشهر، يبدأ الاشتراك الشهري بـ 49 ر.س
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#C8929B] font-bold">4.</span>
                يمكنك الإلغاء في أي وقت
              </li>
            </ul>
          </div>
        </div>

        <div className="p-4 border-t border-[#E8DDD4]">
          <button
            onClick={handleSubscribe}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#C8929B] to-[#B5838D] text-white font-semibold text-lg shadow-lg disabled:opacity-50"
            data-testid="button-subscribe"
          >
            {loading ? "جاري التحميل..." : "ابدأي الآن - 3 أشهر مجاناً"}
          </button>
          <p className="text-center text-xs text-[#A99999] mt-3">
            بالنقر على "ابدأي الآن" أنتِ توافقين على شروط الاستخدام وسياسة الخصوصية
          </p>
        </div>
      </div>
    </div>
  );
}
