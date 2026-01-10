import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

const notifications = [
  { id: 1, type: "booking", title: "تم تأكيد الحجز", text: "موعدك مع سارة الأحمد يوم الخميس 3:00 م", time: "منذ 5 دقائق", read: false },
  { id: 2, type: "message", title: "رسالة جديدة", text: "سارة الأحمد: تمام، موعدك مؤكد يوم الخميس", time: "منذ 10 دقائق", read: false },
  { id: 3, type: "promo", title: "عرض خاص 🎉", text: "احصلي على خصم 20% على خدمات التجميل", time: "منذ ساعة", read: false },
  { id: 4, type: "reminder", title: "تذكير بالموعد", text: "لديك موعد غداً مع نورة العلي", time: "أمس", read: true },
  { id: 5, type: "review", title: "قيّمي تجربتك", text: "كيف كانت تجربتك مع هند السالم؟", time: "منذ 3 أيام", read: true },
];

const getIcon = (type: string) => {
  switch (type) {
    case "booking":
      return { bg: "#A8D5BA", icon: "📅" };
    case "message":
      return { bg: "#E8B4B8", icon: "💬" };
    case "promo":
      return { bg: "#F5D89A", icon: "🎁" };
    case "reminder":
      return { bg: "#A5C8E8", icon: "⏰" };
    case "review":
      return { bg: "#D4A8E8", icon: "⭐" };
    default:
      return { bg: "#E8DDD4", icon: "🔔" };
  }
};

export default function Notifications() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="notifications-screen">
      <div className="min-h-screen bg-white pb-24">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-[#5D4E4E]">الإشعارات</h1>
            <button className="text-[#E8B4B8] text-sm font-medium" data-testid="button-mark-all">
              قراءة الكل
            </button>
          </div>
        </div>

        {notifications.length > 0 ? (
          <div className="divide-y divide-[#E8DDD4]">
            {notifications.map((notification) => {
              const iconStyle = getIcon(notification.type);
              return (
                <button
                  key={notification.id}
                  className={`w-full flex items-start gap-4 p-4 text-right transition-colors ${
                    notification.read ? "bg-white" : "bg-[#FDF2F4]"
                  }`}
                  data-testid={`notification-${notification.id}`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-xl"
                    style={{ backgroundColor: iconStyle.bg + "30" }}
                  >
                    {iconStyle.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className={`font-bold ${notification.read ? "text-[#8B7B7B]" : "text-[#5D4E4E]"}`}>
                        {notification.title}
                      </h3>
                      <span className="text-xs text-[#A99999] flex-shrink-0 mr-2">{notification.time}</span>
                    </div>
                    <p className="text-sm text-[#8B7B7B] line-clamp-2">{notification.text}</p>
                  </div>
                  {!notification.read && (
                    <div className="w-2 h-2 rounded-full bg-[#E8B4B8] flex-shrink-0 mt-2" />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-full bg-[#FDF2F4] flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-[#E8B4B8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <h3 className="font-bold text-[#5D4E4E] mb-2">لا توجد إشعارات</h3>
            <p className="text-sm text-[#8B7B7B]">ستظهر إشعاراتك هنا</p>
          </div>
        )}

        <BottomNav />
      </div>
    </div>
  );
}
