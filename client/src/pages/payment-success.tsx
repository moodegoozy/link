import { useLocation } from "wouter";

export default function PaymentSuccess() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="payment-success-screen">
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#A8D5BA] to-[#7BC490] flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-[#5D4E4E] mb-2">تم الدفع بنجاح!</h1>
        <p className="text-[#8B7B7B] text-center mb-8">شكراً لك، تم إتمام عملية الدفع بنجاح.</p>

        <div className="w-full bg-[#F5F0EB] rounded-2xl p-6 mb-8 text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-white">س</span>
          </div>
          <h3 className="font-bold text-[#5D4E4E] mb-1">موعدك مع سارة الأحمد</h3>
          <p className="text-sm text-[#8B7B7B] mb-4">مكياج سهرات</p>
          
          <div className="flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-[#8B7B7B]">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              15 يناير 2026
            </div>
            <div className="flex items-center gap-2 text-[#8B7B7B]">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              3:00 م
            </div>
          </div>
        </div>

        <div className="w-full space-y-3">
          <button
            onClick={() => setLocation("/chats")}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white font-semibold text-lg shadow-lg flex items-center justify-center gap-2"
            data-testid="button-chat"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            تواصلي مع مقدمة الخدمة
          </button>
          <button
            onClick={() => setLocation("/home")}
            className="w-full py-4 rounded-2xl border-2 border-[#E8DDD4] text-[#5D4E4E] font-semibold"
            data-testid="button-home"
          >
            العودة للرئيسية
          </button>
        </div>

        <p className="mt-8 text-sm text-[#A99999] text-center">
          سيتم إرسال تفاصيل الحجز إلى جوالك ✨
        </p>
      </div>
    </div>
  );
}
