import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

const menuItems = [
  { id: "bookings", icon: "📅", label: "حجوزاتي", color: "#A8D5BA" },
  { id: "favorites", icon: "❤️", label: "المفضلة", color: "#E8B4B8" },
  { id: "wallet", icon: "💳", label: "المحفظة", color: "#F5D89A" },
  { id: "edit-profile", icon: "✏️", label: "تعديل الملف الشخصي", color: "#A5C8E8" },
  { id: "settings", icon: "⚙️", label: "الإعدادات", color: "#D4A8E8" },
  { id: "help", icon: "❓", label: "المساعدة والدعم", color: "#E8DDD4" },
  { id: "legal", icon: "📄", label: "الصفحات القانونية", color: "#F5E6D3" },
];

export default function Account() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="account-screen">
      <div className="min-h-screen bg-[#F5F0EB] pb-24">
        <div className="bg-gradient-to-b from-[#FDF2F4] to-white px-4 pt-12 pb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center shadow-lg">
              <span className="text-3xl font-bold text-white">ن</span>
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-[#5D4E4E] mb-1">نورة الأحمد</h1>
              <p className="text-sm text-[#8B7B7B]">+966 5XXXXXXXX</p>
            </div>
            <button
              onClick={() => setLocation("/edit-profile")}
              className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center"
              data-testid="button-edit"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-2xl p-3 text-center shadow-sm">
              <p className="text-lg font-bold text-[#5D4E4E]">12</p>
              <p className="text-xs text-[#8B7B7B]">حجز مكتمل</p>
            </div>
            <div className="bg-white rounded-2xl p-3 text-center shadow-sm">
              <p className="text-lg font-bold text-[#5D4E4E]">5</p>
              <p className="text-xs text-[#8B7B7B]">المفضلة</p>
            </div>
            <div className="bg-white rounded-2xl p-3 text-center shadow-sm">
              <p className="text-lg font-bold text-[#E8B4B8]">250 ر.س</p>
              <p className="text-xs text-[#8B7B7B]">المحفظة</p>
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            {menuItems.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setLocation(`/${item.id}`)}
                className={`w-full flex items-center gap-4 p-4 text-right hover:bg-[#FDF2F4] transition-colors ${
                  i < menuItems.length - 1 ? "border-b border-[#E8DDD4]" : ""
                }`}
                data-testid={`menu-${item.id}`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ backgroundColor: item.color + "30" }}
                >
                  {item.icon}
                </div>
                <span className="flex-1 font-medium text-[#5D4E4E]">{item.label}</span>
                <svg className="w-5 h-5 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            ))}
          </div>

          <button
            onClick={() => setLocation("/")}
            className="w-full mt-4 py-4 rounded-2xl border-2 border-[#E8B4B8] text-[#E8B4B8] font-semibold"
            data-testid="button-logout"
          >
            تسجيل الخروج
          </button>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
