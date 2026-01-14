import { useLocation } from "wouter";

export default function BookingConfirmation() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="booking-confirmation-screen">
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#A8D5BA] to-[#7BC490] flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-[#5D4E4E] mb-2">تم تأكيد الحجز!</h1>
        <p className="text-[#8B7B7B] text-center mb-8">تم حجز موعدك بنجاح. ستصلك رسالة تأكيد قريباً.</p>

        <div className="w-full bg-[#F5F0EB] rounded-2xl p-4 mb-4">
          <div className="text-center mb-4">
            <p className="text-sm text-[#8B7B7B]">رقم الحجز</p>
            <p className="text-xl font-bold text-[#5D4E4E]">#LNK-2026-0123</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-[#E8DDD4]">
              <span className="text-[#8B7B7B]">مقدمة الخدمة</span>
              <span className="font-medium text-[#5D4E4E]">سارة الأحمد</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#E8DDD4]">
              <span className="text-[#8B7B7B]">الخدمة</span>
              <span className="font-medium text-[#5D4E4E]">مكياج سهرات</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#E8DDD4]">
              <span className="text-[#8B7B7B]">التاريخ والوقت</span>
              <span className="font-medium text-[#5D4E4E]">15 يناير، 3:00 م</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#E8DDD4]">
              <span className="text-[#8B7B7B]">طريقة الدفع</span>
              <span className="font-medium text-[#5D4E4E] flex items-center gap-2">
                <span>💵</span>
                الدفع عند الخدمة
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-[#8B7B7B]">المبلغ المطلوب</span>
              <span className="font-bold text-[#C8929B] text-lg">300 ر.س</span>
            </div>
          </div>
        </div>

        <div className="w-full bg-[#FDF8E8] border border-[#F5E6B3] rounded-2xl p-4 mb-8">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <p className="font-medium text-[#8B7B3D] mb-1">تذكير بالدفع</p>
              <p className="text-sm text-[#A99A5D]">يرجى تجهيز المبلغ نقداً عند وصول مقدمة الخدمة. يمكنك أيضاً الدفع عبر التحويل البنكي.</p>
            </div>
          </div>
        </div>

        <div className="w-full space-y-3">
          <button
            onClick={() => setLocation("/chats")}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#C8929B] to-[#B5838D] text-white font-semibold text-lg shadow-lg flex items-center justify-center gap-2"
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
