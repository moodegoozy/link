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

        <div className="w-full bg-[#F5F0EB] rounded-2xl p-4 mb-8">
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
            <div className="flex items-center justify-between py-2">
              <span className="text-[#8B7B7B]">المبلغ</span>
              <span className="font-bold text-[#E8B4B8]">300 ر.س</span>
            </div>
          </div>
        </div>

        <div className="w-full space-y-3">
          <button
            onClick={() => setLocation("/payment")}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white font-semibold text-lg shadow-lg"
            data-testid="button-pay"
          >
            ادفعي الآن
          </button>
          <button
            onClick={() => setLocation("/home")}
            className="w-full py-4 rounded-2xl border-2 border-[#E8DDD4] text-[#5D4E4E] font-semibold"
            data-testid="button-home"
          >
            العودة للرئيسية
          </button>
        </div>
      </div>
    </div>
  );
}
