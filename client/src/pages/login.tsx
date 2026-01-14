import { useState } from "react";
import { useLocation } from "wouter";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 9) {
      setLocation("/otp");
    }
  };

  return (
    <div className="app-container" data-testid="login-screen">
      <div className="min-h-screen flex flex-col bg-white">
        <div className="p-4 flex justify-between items-center">
          <button
            onClick={() => setLocation("/welcome")}
            className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center hover:bg-[#E8DDD4] transition-colors"
            data-testid="button-back"
          >
            <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <div className="w-10 h-10 rounded-lg overflow-hidden">
            <img src="/logo.png" alt="لينك" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="flex-1 px-6 pt-8">
          <div className="mb-8">
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg shadow-[#C8929B]/20 mb-6">
              <img src="/logo.png" alt="لينك" className="w-full h-full object-cover" />
            </div>
            
            <h1 className="text-2xl font-bold text-[#5D4E4E] mb-2">تسجيل الدخول</h1>
            <p className="text-[#8B7B7B]">أدخلي رقم جوالك للمتابعة</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-[#5D4E4E] mb-2">رقم الجوال</label>
              <div className="flex gap-3">
                <div className="w-24 h-14 rounded-xl bg-[#F5F0EB] flex items-center justify-center gap-2 text-[#5D4E4E] font-medium">
                  <span>+966</span>
                  <img src="https://flagcdn.com/w40/sa.png" alt="SA" className="w-6 h-4 rounded" />
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 9))}
                  placeholder="5XXXXXXXX"
                  className="flex-1 h-14 px-4 rounded-xl border-2 border-[#E8DDD4] bg-white text-[#5D4E4E] text-lg font-medium placeholder:text-[#A99999] focus:outline-none focus:border-[#C8929B] transition-colors"
                  dir="ltr"
                  data-testid="input-phone"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={phone.length < 9}
              className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#C8929B] to-[#B5838D] text-white font-semibold text-lg shadow-lg shadow-[#C8929B]/30 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
              data-testid="button-submit"
            >
              إرسال رمز التحقق
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#8B7B7B]">
            بالمتابعة، أنتِ توافقين على{" "}
            <button className="text-[#C8929B] font-medium" data-testid="link-terms">شروط الاستخدام</button>
            {" "}و{" "}
            <button className="text-[#C8929B] font-medium" data-testid="link-privacy">سياسة الخصوصية</button>
          </p>
        </div>

        <div className="p-6 text-center">
          <p className="text-[#A99999] text-sm">تطبيق مخصص للنساء فقط داخل السعودية 🇸🇦</p>
        </div>
      </div>
    </div>
  );
}
