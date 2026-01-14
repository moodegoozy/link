import { useState } from "react";
import { useLocation } from "wouter";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [language] = useState("العربية");
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="settings-screen">
      <div className="min-h-screen bg-white">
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
            <h1 className="text-lg font-bold text-[#5D4E4E]">الإعدادات</h1>
          </div>
        </div>

        <div className="p-4 space-y-6">
          <div>
            <h2 className="font-bold text-[#5D4E4E] mb-4">عام</h2>
            <div className="bg-[#F5F0EB] rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-[#E8DDD4]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#C8929B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  </div>
                  <span className="font-medium text-[#5D4E4E]">الإشعارات</span>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`w-12 h-7 rounded-full transition-colors ${
                    notifications ? "bg-[#C8929B]" : "bg-[#E8DDD4]"
                  }`}
                  data-testid="toggle-notifications"
                >
                  <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    notifications ? "translate-x-[-22px]" : "translate-x-[-4px]"
                  }`} />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 border-b border-[#E8DDD4]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#A5C8E8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </div>
                  <span className="font-medium text-[#5D4E4E]">خدمات الموقع</span>
                </div>
                <button
                  onClick={() => setLocationEnabled(!locationEnabled)}
                  className={`w-12 h-7 rounded-full transition-colors ${
                    locationEnabled ? "bg-[#C8929B]" : "bg-[#E8DDD4]"
                  }`}
                  data-testid="toggle-location"
                >
                  <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    locationEnabled ? "translate-x-[-22px]" : "translate-x-[-4px]"
                  }`} />
                </button>
              </div>

              <button className="w-full flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#A8D5BA]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                    </svg>
                  </div>
                  <span className="font-medium text-[#5D4E4E]">اللغة</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#8B7B7B]">{language}</span>
                  <svg className="w-5 h-5 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </div>
              </button>
            </div>
          </div>

          <div>
            <h2 className="font-bold text-[#5D4E4E] mb-4">الحساب</h2>
            <div className="bg-[#F5F0EB] rounded-2xl overflow-hidden">
              <button className="w-full flex items-center justify-between p-4 border-b border-[#E8DDD4]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#F5D89A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <span className="font-medium text-[#5D4E4E]">الخصوصية والأمان</span>
                </div>
                <svg className="w-5 h-5 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={() => setLocation("/")}
                className="w-full flex items-center gap-3 p-4 text-[#E8A5A5]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E8A5A5]/10 flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </div>
                <span className="font-medium">حذف الحساب</span>
              </button>
            </div>
          </div>

          <p className="text-center text-sm text-[#A99999]">
            لينك v1.0.0
          </p>
        </div>
      </div>
    </div>
  );
}
