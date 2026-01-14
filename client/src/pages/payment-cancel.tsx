import { useLocation } from "wouter";

export default function PaymentCancel() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="payment-cancel-screen">
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#C8929B] to-[#B5838D] flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-[#5D4E4E] mb-2">تم إلغاء الدفع</h1>
        <p className="text-[#8B7B7B] text-center mb-8">لم يتم إكمال عملية الدفع. يمكنك المحاولة مرة أخرى.</p>

        <div className="w-full space-y-3">
          <button
            onClick={() => window.history.back()}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#C8929B] to-[#B5838D] text-white font-semibold text-lg shadow-lg"
            data-testid="button-retry"
          >
            حاولي مرة أخرى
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
          إذا واجهتِ مشكلة، يمكنك التواصل مع خدمة العملاء ✨
        </p>
      </div>
    </div>
  );
}
