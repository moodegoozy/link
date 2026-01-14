import { useLocation } from "wouter";

interface AdminSidebarProps {
  activePath: string;
}

export default function AdminSidebar({ activePath }: AdminSidebarProps) {
  const [, setLocation] = useLocation();

  const menuItems = [
    { icon: "📊", label: "لوحة التحكم", path: "/admin/dashboard" },
    { icon: "👥", label: "المستخدمون", path: "/admin/users" },
    { icon: "💼", label: "مقدمات الخدمة", path: "/admin/providers" },
    { icon: "📅", label: "الحجوزات", path: "/admin/bookings" },
    { icon: "💰", label: "المدفوعات", path: "/admin/payments" },
    { icon: "📁", label: "التصنيفات", path: "/admin/categories" },
    { icon: "🚨", label: "البلاغات", path: "/admin/reports" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminSessionId");
    setLocation("/admin/login");
  };

  return (
    <aside className="w-64 bg-gradient-to-b from-[#F5F0EB] to-[#EDE8E3] min-h-screen fixed right-0 top-0 border-l border-[#E8B4B8]/20">
      <div className="p-6 border-b border-[#E8B4B8]/30">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl overflow-hidden shadow-md">
            <img
              src="/logo.png"
              alt="لينك"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-[#2C2C2C] font-bold text-lg">لينك</h1>
            <p className="text-[#7A7A7A] text-xs">لوحة التحكم</p>
          </div>
        </div>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = activePath === item.path;
          return (
            <button
              key={item.path}
              onClick={() => setLocation(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition text-right ${
                isActive
                  ? "bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white shadow-md"
                  : "text-[#5A5A5A] hover:bg-[#E8B4B8]/10 hover:text-[#2C2C2C]"
              }`}
              data-testid={`nav-${item.path.split("/").pop()}`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="absolute bottom-0 right-0 left-0 p-4 border-t border-[#E8B4B8]/30">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[#5A5A5A] hover:bg-red-50 hover:text-red-500 transition text-right"
          data-testid="nav-logout"
        >
          <span className="text-lg">🚪</span>
          <span className="text-sm font-medium">تسجيل الخروج</span>
        </button>
      </div>
    </aside>
  );
}
