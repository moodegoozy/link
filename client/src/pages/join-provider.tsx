import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

export default function JoinProvider() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="join-provider-screen">
      <div className="min-h-screen bg-[#F5F0EB] pb-24">
        <div className="bg-gradient-to-b from-[#F5E6E8] to-white px-4 pt-12 pb-8">
          <h1 className="text-2xl font-bold text-[#5D4E4E] text-center mb-2">انضمي كمقدمة خدمة</h1>
          <p className="text-[#8B7B7B] text-center">ابدأي رحلتك معنا واكسبي دخلاً إضافياً</p>
        </div>

        <div className="px-4 -mt-4">
          <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E8D0D5] to-[#C8929B] flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-[#5D4E4E]">دخل إضافي</h3>
                <p className="text-sm text-[#8B7B7B]">اكسبي المال من مهاراتك</p>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E8D0D5] to-[#C8929B] flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-[#5D4E4E]">مرونة في الوقت</h3>
                <p className="text-sm text-[#8B7B7B]">حددي مواعيدك بنفسك</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E8D0D5] to-[#C8929B] flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-[#5D4E4E]">عملاء جدد</h3>
                <p className="text-sm text-[#8B7B7B]">وصول لآلاف العميلات</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
            <h3 className="font-bold text-[#5D4E4E] mb-4">كيف تبدأين؟</h3>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#C8929B] text-white flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
                <div>
                  <h4 className="font-medium text-[#5D4E4E]">سجّلي حسابك</h4>
                  <p className="text-sm text-[#8B7B7B]">أنشئي حساب مقدمة خدمة</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#C8929B] text-white flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
                <div>
                  <h4 className="font-medium text-[#5D4E4E]">أضيفي خدماتك</h4>
                  <p className="text-sm text-[#8B7B7B]">حددي الخدمات والأسعار</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#C8929B] text-white flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
                <div>
                  <h4 className="font-medium text-[#5D4E4E]">ابدأي استقبال الحجوزات</h4>
                  <p className="text-sm text-[#8B7B7B]">استقبلي طلبات العميلات</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setLocation("/provider-register")}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#C8929B] to-[#B5838D] text-white font-semibold text-lg shadow-lg mb-4"
            data-testid="button-register"
          >
            سجّلي الآن
          </button>

          <p className="text-center text-sm text-[#8B7B7B]">
            الاشتراك مجاني لأول 3 شهور
          </p>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
