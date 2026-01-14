import { useState } from "react";
import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

interface Notification {
  id: number;
  type: string;
  title: string;
  text: string;
  time: string;
  read: boolean;
  actionUrl?: string;
}

const allNotifications: Notification[] = [
  { id: 1, type: "booking", title: "تم تأكيد الحجز", text: "موعدك مع سارة الأحمد يوم الخميس 3:00 م", time: "منذ 5 دقائق", read: false, actionUrl: "/bookings" },
  { id: 2, type: "message", title: "رسالة جديدة", text: "سارة الأحمد: تمام، موعدك مؤكد يوم الخميس", time: "منذ 10 دقائق", read: false, actionUrl: "/chat/1" },
  { id: 3, type: "promo", title: "عرض خاص 🎉", text: "احصلي على خصم 20% على خدمات التجميل", time: "منذ ساعة", read: false },
  { id: 4, type: "reminder", title: "تذكير بالموعد", text: "لديك موعد غداً مع نورة العلي", time: "أمس", read: true, actionUrl: "/bookings" },
  { id: 5, type: "review", title: "قيّمي تجربتك", text: "كيف كانت تجربتك مع هند السالم؟", time: "منذ 3 أيام", read: true },
  { id: 6, type: "promo", title: "تخفيضات نهاية الأسبوع", text: "خصم 30% على جميع خدمات الشعر", time: "منذ 4 أيام", read: true },
  { id: 7, type: "update", title: "تحديث جديد", text: "تم إضافة ميزة الدفع الإلكتروني الجديدة", time: "منذ أسبوع", read: true },
  { id: 8, type: "booking", title: "إلغاء الحجز", text: "تم إلغاء موعدك مع ريم الخالد", time: "منذ أسبوع", read: true },
];

const filterTabs = [
  { id: "all", label: "الكل" },
  { id: "unread", label: "غير مقروءة" },
  { id: "booking", label: "الحجوزات" },
  { id: "promo", label: "العروض" },
  { id: "message", label: "الرسائل" },
];

const getIcon = (type: string) => {
  switch (type) {
    case "booking":
      return { bg: "#A8D5BA", icon: "📅" };
    case "message":
      return { bg: "#C8929B", icon: "💬" };
    case "promo":
      return { bg: "#F5D89A", icon: "🎁" };
    case "reminder":
      return { bg: "#A5C8E8", icon: "⏰" };
    case "review":
      return { bg: "#D4A8E8", icon: "⭐" };
    case "update":
      return { bg: "#98D8C8", icon: "🆕" };
    default:
      return { bg: "#E8DDD4", icon: "🔔" };
  }
};

export default function Notifications() {
  const [, setLocation] = useLocation();
  const [activeFilter, setActiveFilter] = useState("all");
  const [notifications, setNotifications] = useState(allNotifications);

  const filteredNotifications = notifications.filter((n) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "unread") return !n.read;
    return n.type === activeFilter;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const handleNotificationClick = (notification: Notification) => {
    setNotifications(
      notifications.map((n) =>
        n.id === notification.id ? { ...n, read: true } : n
      )
    );
    if (notification.actionUrl) {
      setLocation(notification.actionUrl);
    }
  };

  return (
    <div className="app-container" data-testid="notifications-screen">
      <div className="min-h-screen bg-[#F5F0EB] pb-24">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-[#5D4E4E]">الإشعارات</h1>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#C8929B] text-white text-xs font-medium">
                  {unreadCount} جديد
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button 
                onClick={handleMarkAllRead}
                className="text-[#C8929B] text-sm font-medium" 
                data-testid="button-mark-all"
              >
                قراءة الكل
              </button>
            )}
          </div>
          
          <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeFilter === tab.id
                    ? "bg-[#C8929B] text-white"
                    : "bg-[#F5F0EB] text-[#5D4E4E]"
                }`}
                data-testid={`filter-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4">
          {filteredNotifications.length > 0 ? (
            <div className="bg-white rounded-2xl overflow-hidden">
              {filteredNotifications.map((notification, index) => {
                const iconStyle = getIcon(notification.type);
                return (
                  <button
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`w-full flex items-start gap-4 p-4 text-right transition-colors hover:bg-[#F5E6E8] ${
                      notification.read ? "bg-white" : "bg-[#F5E6E8]"
                    } ${index < filteredNotifications.length - 1 ? "border-b border-[#E8DDD4]" : ""}`}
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
                      {notification.actionUrl && (
                        <span className="inline-flex items-center gap-1 mt-2 text-xs text-[#C8929B] font-medium">
                          عرض التفاصيل
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </span>
                      )}
                    </div>
                    {!notification.read && (
                      <div className="w-2 h-2 rounded-full bg-[#C8929B] flex-shrink-0 mt-2" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-[#F5E6E8] flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-[#C8929B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="font-bold text-[#5D4E4E] mb-2">
                {activeFilter === "unread" ? "لا توجد إشعارات غير مقروءة" : "لا توجد إشعارات"}
              </h3>
              <p className="text-sm text-[#8B7B7B]">
                {activeFilter === "unread" ? "لقد قرأتِ جميع الإشعارات" : "ستظهر إشعاراتك هنا"}
              </p>
            </div>
          )}
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
