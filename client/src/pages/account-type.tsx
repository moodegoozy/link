import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";
import { providers as providersApi } from "@/lib/api";

export default function AccountType() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      if (user.role === "provider") {
        checkProviderProfile();
      } else {
        setLocation("/home");
      }
    }
  }, [user]);

  const checkProviderProfile = async () => {
    try {
      await providersApi.getMyProfile();
      setLocation("/provider-dashboard");
    } catch (error) {
      setLocation("/join-provider");
    }
  };

  const handleSelectClient = () => {
    setLocation("/home");
  };

  const handleSelectProvider = () => {
    setLocation("/join-provider");
  };

  return (
    <div className="app-container" data-testid="account-type-screen">
      <div className="min-h-screen flex flex-col bg-white">
        <div className="p-4">
          <button
            onClick={() => setLocation("/otp")}
            className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center hover:bg-[#E8DDD4] transition-colors"
            data-testid="button-back"
          >
            <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="flex-1 px-6 pt-8">
          <div className="text-center mb-10">
            <h1 className="text-2xl font-bold text-[#5D4E4E] mb-2">اختاري نوع حسابك</h1>
            <p className="text-[#8B7B7B]">حددي كيف ترغبين في استخدام لينك</p>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleSelectClient}
              className="w-full p-6 rounded-2xl border-2 border-[#E8DDD4] bg-white hover:border-[#E8B4B8] hover:bg-[#FDF2F4] transition-all group text-right"
              data-testid="button-client"
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FDF2F4] to-[#FADDE1] flex items-center justify-center group-hover:from-[#E8B4B8] group-hover:to-[#D4979C] transition-all">
                  <svg className="w-8 h-8 text-[#E8B4B8] group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#5D4E4E] mb-1">عميلة</h3>
                  <p className="text-[#8B7B7B] text-sm leading-relaxed">
                    ابحثي عن خدمات نسائية واحجزي مواعيدك بسهولة
                  </p>
                </div>
                <svg className="w-5 h-5 text-[#A99999] group-hover:text-[#E8B4B8] transition-colors mt-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
            </button>

            <button
              onClick={handleSelectProvider}
              className="w-full p-6 rounded-2xl border-2 border-[#E8DDD4] bg-white hover:border-[#E8B4B8] hover:bg-[#FDF2F4] transition-all group text-right"
              data-testid="button-provider"
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FDF2F4] to-[#FADDE1] flex items-center justify-center group-hover:from-[#E8B4B8] group-hover:to-[#D4979C] transition-all">
                  <svg className="w-8 h-8 text-[#E8B4B8] group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#5D4E4E] mb-1">مقدمة خدمة</h3>
                  <p className="text-[#8B7B7B] text-sm leading-relaxed">
                    قدمي خدماتك واستقبلي حجوزات العميلات
                  </p>
                </div>
                <svg className="w-5 h-5 text-[#A99999] group-hover:text-[#E8B4B8] transition-colors mt-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
            </button>
          </div>
        </div>

        <div className="p-6 text-center">
          <p className="text-[#A99999] text-sm">يمكنك تغيير نوع الحساب لاحقاً من الإعدادات</p>
        </div>
      </div>
    </div>
  );
}
