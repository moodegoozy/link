import { useLocation } from "wouter";

import avatar1 from "@assets/stock_images/professional_woman_p_6e3db3c1.jpg";
import avatar2 from "@assets/stock_images/professional_woman_p_614c779d.jpg";
import avatar3 from "@assets/stock_images/professional_woman_p_66edbd60.jpg";
import avatar4 from "@assets/stock_images/professional_woman_p_ce4cba0b.jpg";

const clientChats = [
  { id: 1, name: "نورة الأحمد", lastMessage: "متى موعدي القادم؟", time: "منذ 5 دقائق", unread: 2, avatar: avatar1, service: "مكياج سهرة" },
  { id: 2, name: "سارة العلي", lastMessage: "شكراً لك على الخدمة الرائعة", time: "منذ ساعة", unread: 0, avatar: avatar2, service: "تنظيف بشرة" },
  { id: 3, name: "هند السالم", lastMessage: "هل يمكن تغيير الموعد؟", time: "أمس", unread: 1, avatar: avatar3, service: "صبغة شعر" },
  { id: 4, name: "ريم الخالد", lastMessage: "سأكون هناك في الموعد", time: "منذ 3 أيام", unread: 0, avatar: avatar4, service: "قص شعر" },
];

export default function ProviderChats() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="provider-chats-screen">
      <div className="min-h-screen bg-[#F5F0EB]">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLocation("/provider-dashboard")}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">محادثات العميلات</h1>
          </div>
        </div>

        <div className="p-4">
          <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide">
            <button className="px-4 py-2 rounded-full bg-[#E8B4B8] text-white text-sm font-medium whitespace-nowrap">
              الكل
            </button>
            <button className="px-4 py-2 rounded-full bg-white text-[#5D4E4E] text-sm font-medium whitespace-nowrap">
              غير مقروءة
            </button>
            <button className="px-4 py-2 rounded-full bg-white text-[#5D4E4E] text-sm font-medium whitespace-nowrap">
              حجوزات قادمة
            </button>
          </div>

          {clientChats.length > 0 ? (
            <div className="bg-white rounded-2xl overflow-hidden">
              {clientChats.map((chat, index) => (
                <button
                  key={chat.id}
                  onClick={() => setLocation(`/provider-chat/${chat.id}`)}
                  className={`w-full flex items-center gap-4 p-4 hover:bg-[#FDF2F4] transition-colors text-right ${
                    index < clientChats.length - 1 ? "border-b border-[#E8DDD4]" : ""
                  }`}
                  data-testid={`chat-${chat.id}`}
                >
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                      <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" />
                    </div>
                    {chat.unread > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E8B4B8] text-white text-xs flex items-center justify-center">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-[#5D4E4E]">{chat.name}</h3>
                      <span className="text-xs text-[#A99999]">{chat.time}</span>
                    </div>
                    <p className="text-sm text-[#8B7B7B] truncate mb-1">{chat.lastMessage}</p>
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#FDF2F4] text-[#E8B4B8] text-xs">
                      {chat.service}
                    </span>
                  </div>
                  <svg className="w-5 h-5 text-[#A99999] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-[#FDF2F4] flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-[#E8B4B8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#5D4E4E] mb-2">لا توجد محادثات</h3>
              <p className="text-sm text-[#8B7B7B]">ستظهر هنا محادثاتك مع العميلات</p>
            </div>
          )}
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E8DDD4] px-6 py-3 flex justify-around max-w-md mx-auto">
          <button onClick={() => setLocation("/provider-dashboard")} className="flex flex-col items-center text-[#A99999]" data-testid="nav-home">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-xs mt-1">الرئيسية</span>
          </button>
          <button onClick={() => setLocation("/provider-bookings")} className="flex flex-col items-center text-[#A99999]" data-testid="nav-bookings">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs mt-1">الحجوزات</span>
          </button>
          <button className="flex flex-col items-center text-[#E8B4B8]" data-testid="nav-chats">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="text-xs mt-1">المحادثات</span>
          </button>
          <button onClick={() => setLocation("/provider-profile")} className="flex flex-col items-center text-[#A99999]" data-testid="nav-profile">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs mt-1">حسابي</span>
          </button>
        </div>

        <div className="h-20"></div>
      </div>
    </div>
  );
}
