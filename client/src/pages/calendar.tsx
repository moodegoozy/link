import { useState } from "react";
import { useLocation } from "wouter";

const days = ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
const timeSlots = ["9:00 ص", "10:00 ص", "11:00 ص", "12:00 م", "1:00 م", "2:00 م", "3:00 م", "4:00 م", "5:00 م", "6:00 م", "7:00 م", "8:00 م"];

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState(15);
  const [, setLocation] = useLocation();

  const dates = Array.from({ length: 14 }, (_, i) => ({
    day: ((i + 5) % 7),
    date: 10 + i,
    available: Math.random() > 0.3,
  }));

  const availableSlots = timeSlots.filter(() => Math.random() > 0.4);

  return (
    <div className="app-container" data-testid="calendar-screen">
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLocation(-1 as any)}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">المواعيد المتاحة</h1>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <button className="w-8 h-8 rounded-lg bg-[#F5F0EB] flex items-center justify-center">
              <svg className="w-4 h-4 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h2 className="font-bold text-[#5D4E4E]">يناير 2026</h2>
            <button className="w-8 h-8 rounded-lg bg-[#F5F0EB] flex items-center justify-center">
              <svg className="w-4 h-4 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4 mb-6">
            {dates.map((item) => (
              <button
                key={item.date}
                onClick={() => item.available && setSelectedDate(item.date)}
                disabled={!item.available}
                className={`flex-shrink-0 w-16 py-3 rounded-2xl text-center transition-all ${
                  selectedDate === item.date
                    ? "bg-gradient-to-b from-[#E8B4B8] to-[#D4979C] text-white"
                    : item.available
                    ? "bg-[#F5F0EB] text-[#5D4E4E] hover:bg-[#FADDE1]"
                    : "bg-[#F5F0EB] text-[#A99999] opacity-50"
                }`}
                data-testid={`date-${item.date}`}
              >
                <p className="text-xs mb-1">{days[item.day]}</p>
                <p className="text-lg font-bold">{item.date}</p>
              </button>
            ))}
          </div>

          <div>
            <h3 className="font-bold text-[#5D4E4E] mb-4">الأوقات المتاحة</h3>
            {availableSlots.length > 0 ? (
              <div className="grid grid-cols-3 gap-3">
                {availableSlots.map((slot) => (
                  <button
                    key={slot}
                    className="py-3 rounded-xl border-2 border-[#E8DDD4] text-[#5D4E4E] text-sm font-medium hover:border-[#E8B4B8] hover:bg-[#FDF2F4] transition-all"
                    data-testid={`slot-${slot}`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[#F5F0EB] flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-[#8B7B7B]">لا توجد مواعيد متاحة في هذا اليوم</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
