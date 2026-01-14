import { useState } from "react";
import { useLocation, useRoute } from "wouter";

import avatar1 from "@assets/stock_images/professional_woman_p_6e3db3c1.jpg";

const clientMessages = [
  { id: 1, sender: "client", text: "مرحباً! متى موعدي القادم؟", time: "2:30 م" },
  { id: 2, sender: "provider", text: "أهلاً نورة! موعدك يوم الخميس الساعة 3 مساءً", time: "2:31 م" },
  { id: 3, sender: "client", text: "هل يمكنني تغيير الموعد إلى يوم السبت؟", time: "2:32 م" },
  { id: 4, sender: "provider", text: "بالتأكيد! أي وقت يناسبك يوم السبت؟", time: "2:33 م" },
  { id: 5, sender: "client", text: "الساعة 4 مساءً إذا ممكن", time: "2:35 م" },
  { id: 6, sender: "provider", text: "تم تأكيد الموعد يوم السبت الساعة 4 مساءً", time: "2:36 م" },
];

export default function ProviderChat() {
  const [message, setMessage] = useState("");
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/provider-chat/:id");

  const handleSend = () => {
    if (message.trim()) {
      setMessage("");
    }
  };

  return (
    <div className="app-container" data-testid="provider-chat-screen">
      <div className="min-h-screen bg-[#F5F0EB] flex flex-col">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-3 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLocation("/provider-chats")}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img src={avatar1} alt="نورة الأحمد" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-[#5D4E4E]">نورة الأحمد</h3>
              <p className="text-xs text-[#A8D5BA]">متصلة الآن</p>
            </div>
            <div className="flex gap-2">
              <button
                className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
                data-testid="button-call"
              >
                <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </button>
              <button
                className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
                data-testid="button-info"
              >
                <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="bg-[#FDF2F4] px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#5D4E4E]">الحجز القادم:</span>
            <span className="text-sm font-medium text-[#E8B4B8]">السبت 4:00 م - مكياج سهرة</span>
          </div>
          <button className="text-xs text-[#E8B4B8] font-medium">
            تفاصيل
          </button>
        </div>

        <div className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-4">
            {clientMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "provider" ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                    msg.sender === "provider"
                      ? "bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white rounded-br-sm"
                      : "bg-white text-[#5D4E4E] rounded-bl-sm shadow-sm"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  <p className={`text-xs mt-1 ${msg.sender === "provider" ? "text-white/70" : "text-[#A99999]"}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border-t border-[#E8DDD4] p-3">
          <div className="flex gap-2 mb-3 overflow-x-auto scrollbar-hide">
            <button className="px-3 py-1.5 rounded-full bg-[#F5F0EB] text-[#5D4E4E] text-xs whitespace-nowrap">
              تأكيد الموعد ✅
            </button>
            <button className="px-3 py-1.5 rounded-full bg-[#F5F0EB] text-[#5D4E4E] text-xs whitespace-nowrap">
              إلغاء الموعد ❌
            </button>
            <button className="px-3 py-1.5 rounded-full bg-[#F5F0EB] text-[#5D4E4E] text-xs whitespace-nowrap">
              إرسال الموقع 📍
            </button>
            <button className="px-3 py-1.5 rounded-full bg-[#F5F0EB] text-[#5D4E4E] text-xs whitespace-nowrap">
              إرسال الأسعار 💰
            </button>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[#8B7B7B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="اكتبي ردك للعميلة..."
              className="flex-1 px-4 py-3 rounded-2xl bg-[#F5F0EB] text-[#5D4E4E] placeholder:text-[#A99999] focus:outline-none"
              data-testid="input-message"
            />
            <button
              onClick={handleSend}
              disabled={!message.trim()}
              className="w-10 h-10 rounded-xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] flex items-center justify-center flex-shrink-0 disabled:opacity-50"
              data-testid="button-send"
            >
              <svg className="w-5 h-5 text-white rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
