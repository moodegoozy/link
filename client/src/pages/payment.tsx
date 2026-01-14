import { useState } from "react";
import { useLocation } from "wouter";

const paymentMethods = [
  { id: "card", name: "بطاقة ائتمانية", icon: "💳", description: "Visa, Mastercard" },
  { id: "apple", name: "Apple Pay", icon: "🍎", description: "الدفع بأبل" },
  { id: "mada", name: "مدى", icon: "🏦", description: "بطاقات مدى المحلية" },
];

export default function Payment() {
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [, setLocation] = useLocation();

  const handlePayment = () => {
    setLocation("/payment-success");
  };

  return (
    <div className="app-container" data-testid="payment-screen">
      <div className="min-h-screen bg-white flex flex-col">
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
            <h1 className="text-lg font-bold text-[#5D4E4E]">الدفع</h1>
          </div>
        </div>

        <div className="flex-1 p-4">
          <div className="bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] rounded-2xl p-4 mb-6 text-white">
            <p className="text-sm opacity-80 mb-1">المبلغ المطلوب</p>
            <p className="text-3xl font-bold">300.00 ر.س</p>
          </div>

          <h2 className="font-bold text-[#5D4E4E] mb-4">طريقة الدفع</h2>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  selectedMethod === method.id
                    ? "border-[#E8B4B8] bg-[#FDF2F4]"
                    : "border-[#E8DDD4] bg-white"
                }`}
                data-testid={`payment-${method.id}`}
              >
                <span className="text-2xl mb-2 block">{method.icon}</span>
                <span className="text-sm font-medium text-[#5D4E4E]">{method.name}</span>
              </button>
            ))}
          </div>

          {selectedMethod === "card" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">رقم البطاقة</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                  placeholder="0000 0000 0000 0000"
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E8DDD4] text-[#5D4E4E] placeholder:text-[#A99999] focus:outline-none focus:border-[#E8B4B8]"
                  dir="ltr"
                  data-testid="input-card"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">تاريخ الانتهاء</label>
                  <input
                    type="text"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    placeholder="MM/YY"
                    className="w-full px-4 py-3 rounded-xl border-2 border-[#E8DDD4] text-[#5D4E4E] placeholder:text-[#A99999] focus:outline-none focus:border-[#E8B4B8]"
                    dir="ltr"
                    data-testid="input-expiry"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">CVV</label>
                  <input
                    type="text"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    placeholder="***"
                    className="w-full px-4 py-3 rounded-xl border-2 border-[#E8DDD4] text-[#5D4E4E] placeholder:text-[#A99999] focus:outline-none focus:border-[#E8B4B8]"
                    dir="ltr"
                    data-testid="input-cvv"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-[#E8DDD4]">
          <button
            onClick={handlePayment}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white font-semibold text-lg shadow-lg"
            data-testid="button-pay"
          >
            ادفعي 300.00 ر.س
          </button>
          <p className="text-center text-xs text-[#A99999] mt-3">
            🔒 جميع المعاملات آمنة ومشفرة
          </p>
        </div>
      </div>
    </div>
  );
}
