import { useState } from "react";
import { useLocation } from "wouter";

export default function EditProfile() {
  const [name, setName] = useState("نورة الأحمد");
  const [email, setEmail] = useState("noura@example.com");
  const [phone] = useState("+966 5XXXXXXXX");
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="edit-profile-screen">
      <div className="min-h-screen bg-white flex flex-col">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLocation("/account")}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">تعديل الملف الشخصي</h1>
          </div>
        </div>

        <div className="flex-1 p-4">
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center">
                <span className="text-3xl font-bold text-white">ن</span>
              </div>
              <button className="absolute -bottom-2 -left-2 w-8 h-8 rounded-full bg-[#E8B4B8] flex items-center justify-center shadow-lg">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
            <p className="text-sm text-[#8B7B7B]">انقري لتغيير الصورة</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#5D4E4E] mb-2">الاسم</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E8DDD4] text-[#5D4E4E] focus:outline-none focus:border-[#E8B4B8]"
                data-testid="input-name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#5D4E4E] mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E8DDD4] text-[#5D4E4E] focus:outline-none focus:border-[#E8B4B8]"
                dir="ltr"
                data-testid="input-email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#5D4E4E] mb-2">رقم الجوال</label>
              <input
                type="tel"
                value={phone}
                disabled
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E8DDD4] text-[#A99999] bg-[#F5F0EB]"
                dir="ltr"
              />
              <p className="text-xs text-[#A99999] mt-1">لا يمكن تغيير رقم الجوال</p>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-[#E8DDD4]">
          <button
            onClick={() => setLocation("/account")}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white font-semibold text-lg shadow-lg"
            data-testid="button-save"
          >
            حفظ التغييرات
          </button>
        </div>
      </div>
    </div>
  );
}
