import { useState } from "react";
import { useLocation } from "wouter";

const paymentMethods = [
  { id: "cash", name: "الدفع عند الخدمة (كاش)", icon: "💵", description: "ادفعي نقداً عند مقدمة الخدمة" },
  { id: "card", name: "بطاقة ائتمانية", icon: "💳", description: "الدفع المسبق بالبطاقة" },
];

const services = [
  { id: 1, name: "مكياج عرايس", price: 500, duration: "2-3 ساعات" },
  { id: 2, name: "مكياج سهرات", price: 300, duration: "1-2 ساعة" },
  { id: 3, name: "مكياج يومي", price: 150, duration: "45 دقيقة" },
];

const days = ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
const timeSlots = ["10:00 ص", "11:00 ص", "2:00 م", "3:00 م", "5:00 م", "6:00 م"];

export default function Booking() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<string>("cash");
  const [, setLocation] = useLocation();

  const dates = Array.from({ length: 7 }, (_, i) => ({
    day: (i + 5) % 7,
    date: 15 + i,
  }));

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      if (selectedPayment === "card") {
        setLocation("/payment");
      } else {
        setLocation("/booking-confirmation");
      }
    }
  };

  const canProceed = () => {
    if (step === 1) return selectedService !== null;
    if (step === 2) return selectedDate !== null && selectedTime !== null;
    return true;
  };

  return (
    <div className="app-container" data-testid="booking-screen">
      <div className="min-h-screen bg-white flex flex-col">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => step > 1 ? setStep(step - 1) : setLocation(-1 as any)}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">حجز موعد</h1>
          </div>

          <div className="flex gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex-1 flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  s <= step ? "bg-[#C8929B] text-white" : "bg-[#F5F0EB] text-[#A99999]"
                }`}>
                  {s}
                </div>
                {s < 3 && (
                  <div className={`flex-1 h-1 rounded ${s < step ? "bg-[#C8929B]" : "bg-[#E8DDD4]"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 p-4">
          {step === 1 && (
            <div>
              <h2 className="font-bold text-[#5D4E4E] mb-4">اختاري الخدمة</h2>
              <div className="space-y-3">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className={`w-full p-4 rounded-2xl border-2 transition-all text-right ${
                      selectedService === service.id
                        ? "border-[#C8929B] bg-[#F5E6E8]"
                        : "border-[#E8DDD4] bg-white hover:border-[#E8D0D5]"
                    }`}
                    data-testid={`service-${service.id}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-[#5D4E4E]">{service.name}</h3>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedService === service.id ? "border-[#C8929B] bg-[#C8929B]" : "border-[#E8DDD4]"
                      }`}>
                        {selectedService === service.id && (
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#8B7B7B] flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {service.duration}
                      </span>
                      <span className="text-[#C8929B] font-bold">{service.price} ر.س</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-bold text-[#5D4E4E] mb-4">اختاري التاريخ</h2>
              <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4 mb-6">
                {dates.map((item) => (
                  <button
                    key={item.date}
                    onClick={() => setSelectedDate(item.date)}
                    className={`flex-shrink-0 w-16 py-3 rounded-2xl text-center transition-all ${
                      selectedDate === item.date
                        ? "bg-gradient-to-b from-[#C8929B] to-[#B5838D] text-white"
                        : "bg-[#F5F0EB] text-[#5D4E4E] hover:bg-[#E8D0D5]"
                    }`}
                    data-testid={`date-${item.date}`}
                  >
                    <p className="text-xs mb-1">{days[item.day]}</p>
                    <p className="text-lg font-bold">{item.date}</p>
                  </button>
                ))}
              </div>

              <h2 className="font-bold text-[#5D4E4E] mb-4">اختاري الوقت</h2>
              <div className="grid grid-cols-3 gap-3">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedTime(slot)}
                    className={`py-3 rounded-xl text-sm font-medium transition-all ${
                      selectedTime === slot
                        ? "bg-[#C8929B] text-white"
                        : "bg-[#F5F0EB] text-[#5D4E4E] hover:bg-[#E8D0D5]"
                    }`}
                    data-testid={`time-${slot}`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="font-bold text-[#5D4E4E] mb-4">تأكيد الحجز</h2>
              <div className="bg-[#F5E6E8] rounded-2xl p-4 mb-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E8D0D5] to-[#C8929B] flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">س</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#5D4E4E]">سارة الأحمد</h3>
                    <p className="text-sm text-[#8B7B7B]">خبيرة تجميل</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-[#E8DDD4]">
                    <span className="text-[#8B7B7B]">الخدمة</span>
                    <span className="font-medium text-[#5D4E4E]">
                      {services.find(s => s.id === selectedService)?.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-[#E8DDD4]">
                    <span className="text-[#8B7B7B]">التاريخ</span>
                    <span className="font-medium text-[#5D4E4E]">{selectedDate} يناير 2026</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-[#E8DDD4]">
                    <span className="text-[#8B7B7B]">الوقت</span>
                    <span className="font-medium text-[#5D4E4E]">{selectedTime}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-[#8B7B7B]">المبلغ</span>
                    <span className="font-bold text-[#C8929B] text-lg">
                      {services.find(s => s.id === selectedService)?.price} ر.س
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-[#F5F0EB] rounded-2xl p-4 mb-4">
                <h4 className="font-medium text-[#5D4E4E] mb-3">طريقة الدفع</h4>
                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`w-full p-4 rounded-xl border-2 transition-all text-right flex items-center gap-3 ${
                        selectedPayment === method.id
                          ? "border-[#C8929B] bg-white"
                          : "border-transparent bg-white/50"
                      }`}
                      data-testid={`payment-method-${method.id}`}
                    >
                      <span className="text-2xl">{method.icon}</span>
                      <div className="flex-1">
                        <p className="font-medium text-[#5D4E4E]">{method.name}</p>
                        <p className="text-xs text-[#8B7B7B]">{method.description}</p>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedPayment === method.id ? "border-[#C8929B] bg-[#C8929B]" : "border-[#E8DDD4]"
                      }`}>
                        {selectedPayment === method.id && (
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#F5F0EB] rounded-2xl p-4">
                <h4 className="font-medium text-[#5D4E4E] mb-2">ملاحظات إضافية</h4>
                <textarea
                  placeholder="أضيفي أي ملاحظات أو متطلبات خاصة..."
                  className="w-full p-3 rounded-xl border border-[#E8DDD4] bg-white resize-none h-24 text-sm placeholder:text-[#A99999] focus:outline-none focus:border-[#C8929B]"
                  data-testid="input-notes"
                />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-[#E8DDD4]">
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#C8929B] to-[#B5838D] text-white font-semibold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="button-continue"
          >
            {step === 3 ? (selectedPayment === "card" ? "الدفع الآن" : "تأكيد الحجز") : "التالي"}
          </button>
        </div>
      </div>
    </div>
  );
}
