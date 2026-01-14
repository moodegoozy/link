import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

import avatar1 from "@assets/stock_images/professional_woman_p_6e3db3c1.jpg";
import avatar2 from "@assets/stock_images/professional_woman_p_614c779d.jpg";
import avatar3 from "@assets/stock_images/professional_woman_p_66edbd60.jpg";
import avatar4 from "@assets/stock_images/professional_woman_p_ce4cba0b.jpg";

const chats = [
  { id: 1, name: "سارة الأحمد", lastMessage: "تمام، موعدك مؤكد يوم الخميس", time: "منذ 5 دقائق", unread: 2, avatar: avatar1 },
  { id: 2, name: "نورة العلي", lastMessage: "شكراً لك على الحجز", time: "منذ ساعة", unread: 0, avatar: avatar2 },
  { id: 3, name: "هند السالم", lastMessage: "هل تفضلين ألوان معينة؟", time: "أمس", unread: 1, avatar: avatar3 },
  { id: 4, name: "ريم الخالد", lastMessage: "تم إرسال صور الخدمات", time: "منذ 3 أيام", unread: 0, avatar: avatar4 },
];

export default function Chats() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="chats-screen">
      <div className="min-h-screen bg-white pb-24">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <h1 className="text-xl font-bold text-[#5D4E4E]">المحادثات</h1>
        </div>

        {chats.length > 0 ? (
          <div className="divide-y divide-[#E8DDD4]">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setLocation(`/chat/${chat.id}`)}
                className="w-full flex items-center gap-4 p-4 hover:bg-[#F5E6E8] transition-colors text-right"
                data-testid={`chat-${chat.id}`}
              >
                <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                  <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-[#5D4E4E]">{chat.name}</h3>
                    <span className="text-xs text-[#A99999]">{chat.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#8B7B7B] truncate">{chat.lastMessage}</p>
                    {chat.unread > 0 && (
                      <span className="w-5 h-5 rounded-full bg-[#C8929B] text-white text-xs flex items-center justify-center flex-shrink-0">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-full bg-[#F5E6E8] flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-[#C8929B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="font-bold text-[#5D4E4E] mb-2">لا توجد محادثات</h3>
            <p className="text-sm text-[#8B7B7B] text-center">ابدأي محادثة مع مقدمات الخدمة</p>
          </div>
        )}

        <BottomNav />
      </div>
    </div>
  );
}
