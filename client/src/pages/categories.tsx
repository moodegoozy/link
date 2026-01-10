import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

const categories = [
  { id: 1, name: "تجميل", icon: "💄", count: 245, color: "#FDF2F4" },
  { id: 2, name: "شعر", icon: "💇‍♀️", count: 189, color: "#F5E6D3" },
  { id: 3, name: "أظافر", icon: "💅", count: 156, color: "#FADDE1" },
  { id: 4, name: "عناية بالبشرة", icon: "🧴", count: 134, color: "#E8DDD4" },
  { id: 5, name: "مساج واسترخاء", icon: "💆‍♀️", count: 98, color: "#FDF2F4" },
  { id: 6, name: "عرائس", icon: "👰", count: 167, color: "#F5E6D3" },
  { id: 7, name: "حناء", icon: "🎨", count: 87, color: "#FADDE1" },
  { id: 8, name: "رموش وحواجب", icon: "👁️", count: 112, color: "#E8DDD4" },
  { id: 9, name: "ميكب دائم", icon: "✨", count: 45, color: "#FDF2F4" },
  { id: 10, name: "تنظيف بشرة", icon: "🧖‍♀️", count: 78, color: "#F5E6D3" },
  { id: 11, name: "ليزر", icon: "⚡", count: 56, color: "#FADDE1" },
  { id: 12, name: "تصوير", icon: "📸", count: 89, color: "#E8DDD4" },
];

export default function Categories() {
  const [, setLocation] = useLocation();

  return (
    <div className="app-container" data-testid="categories-screen">
      <div className="min-h-screen bg-white pb-24">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLocation("/home")}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">جميع الأقسام</h1>
          </div>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setLocation(`/category/${cat.id}`)}
                className="flex flex-col items-center gap-3 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all"
                style={{ background: cat.color }}
                data-testid={`category-${cat.id}`}
              >
                <span className="text-4xl">{cat.icon}</span>
                <div className="text-center">
                  <h3 className="font-bold text-[#5D4E4E] mb-1">{cat.name}</h3>
                  <p className="text-xs text-[#8B7B7B]">{cat.count} مقدمة خدمة</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
