import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";

export default function OTP() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [, setLocation] = useLocation();

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.every(digit => digit !== "")) {
      setTimeout(() => setLocation("/account-type"), 500);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="app-container" data-testid="otp-screen">
      <div className="min-h-screen flex flex-col bg-white">
        <div className="p-4">
          <button
            onClick={() => setLocation("/login")}
            className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center hover:bg-[#E8DDD4] transition-colors"
            data-testid="button-back"
          >
            <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="flex-1 px-6 pt-8">
          <div className="mb-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E8B4B8] to-[#D4979C] flex items-center justify-center shadow-lg shadow-[#E8B4B8]/20 mb-6">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            
            <h1 className="text-2xl font-bold text-[#5D4E4E] mb-2">رمز التحقق</h1>
            <p className="text-[#8B7B7B]">
              أدخلي الرمز المرسل إلى <span className="font-medium text-[#5D4E4E]" dir="ltr">+966 5XXXXXXXX</span>
            </p>
          </div>

          <div className="flex justify-center gap-4 mb-8" dir="ltr">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => { inputRefs.current[index] = el; }}
                type="text"
                inputMode="numeric"
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className={`w-16 h-16 rounded-2xl border-2 text-center text-2xl font-bold text-[#5D4E4E] transition-all focus:outline-none ${
                  digit ? "border-[#E8B4B8] bg-[#FDF2F4]" : "border-[#E8DDD4] bg-white"
                } focus:border-[#E8B4B8] focus:shadow-lg focus:shadow-[#E8B4B8]/20`}
                data-testid={`input-otp-${index}`}
              />
            ))}
          </div>

          <div className="text-center mb-8">
            {timer > 0 ? (
              <p className="text-[#8B7B7B]">
                إعادة الإرسال بعد <span className="font-bold text-[#E8B4B8]">{timer}</span> ثانية
              </p>
            ) : (
              <button
                onClick={() => setTimer(60)}
                className="text-[#E8B4B8] font-semibold hover:underline"
                data-testid="button-resend"
              >
                إعادة إرسال الرمز
              </button>
            )}
          </div>

          <button
            disabled={otp.some(digit => !digit)}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white font-semibold text-lg shadow-lg shadow-[#E8B4B8]/30 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            data-testid="button-verify"
          >
            تحقق
          </button>
        </div>
      </div>
    </div>
  );
}
