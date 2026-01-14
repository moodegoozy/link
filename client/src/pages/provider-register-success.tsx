import { useLocation } from "wouter";

export default function ProviderRegisterSuccess() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="provider-register-success-screen">
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#A8D5BA] to-[#7BC490] flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-[#5D4E4E] mb-3 text-center">تم إرسال طلبك بنجاح!</h1>
        <p className="text-[#8B7B7B] text-center mb-8 leading-relaxed">
          شكراً لتسجيلك معنا. سنراجع طلبك وسنتواصل معك خلال 24-48 ساعة
        </p>

        <div className="w-full bg-[#F5F0EB] rounded-2xl p-5 mb-8">
          <h3 className="font-bold text-[#5D4E4E] mb-3 text-center">ماذا بعد؟</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#C8929B] text-white flex items-center justify-center font-bold text-sm">1</div>
              <span className="text-sm text-[#8B7B7B]">مراجعة البيانات والصور</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#C8929B] text-white flex items-center justify-center font-bold text-sm">2</div>
              <span className="text-sm text-[#8B7B7B]">التواصل معك للتأكيد</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#C8929B] text-white flex items-center justify-center font-bold text-sm">3</div>
              <span className="text-sm text-[#8B7B7B]">تفعيل حسابك وبدء استقبال الحجوزات</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setLocation("/provider-dashboard")}
          className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#C8929B] to-[#B5838D] text-white font-semibold text-lg shadow-lg"
          data-testid="button-home"
        >
          الذهاب للوحة التحكم
        </button>
      </div>
    </div>
  );
}
