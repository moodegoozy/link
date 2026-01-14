import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import { availability } from "@/lib/api";

const daysArabic = ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
const monthsArabic = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

interface AvailabilitySlot {
  id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

function generateTimeSlots(startTime: string, endTime: string): string[] {
  const slots: string[] = [];
  const [startHour] = startTime.split(":").map(Number);
  const [endHour] = endTime.split(":").map(Number);
  
  for (let hour = startHour; hour < endHour; hour++) {
    const period = hour >= 12 ? "م" : "ص";
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    slots.push(`${displayHour}:00 ${period}`);
  }
  
  return slots;
}

function generateCalendarDates(startDate: Date, days: number, availableDays: number[]) {
  const dates = [];
  for (let i = 0; i < days; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    const dayOfWeek = date.getDay();
    dates.push({
      date: date.getDate(),
      month: date.getMonth(),
      year: date.getFullYear(),
      dayOfWeek,
      dayName: daysArabic[dayOfWeek],
      fullDate: date,
      available: availableDays.includes(dayOfWeek),
    });
  }
  return dates;
}

export default function Calendar() {
  const [, params] = useRoute("/calendar/:id");
  const providerId = params?.id;
  const [, setLocation] = useLocation();
  
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [providerAvailability, setProviderAvailability] = useState<AvailabilitySlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);

  useEffect(() => {
    loadAvailability();
  }, [providerId]);

  const loadAvailability = async () => {
    if (!providerId) return;
    try {
      const data = await availability.listByProvider(providerId);
      setProviderAvailability(data);
    } catch (error) {
      console.log("Using demo availability");
      setProviderAvailability([
        { id: "1", dayOfWeek: 0, startTime: "09:00", endTime: "17:00" },
        { id: "2", dayOfWeek: 1, startTime: "09:00", endTime: "17:00" },
        { id: "3", dayOfWeek: 2, startTime: "10:00", endTime: "18:00" },
        { id: "4", dayOfWeek: 3, startTime: "09:00", endTime: "15:00" },
        { id: "5", dayOfWeek: 4, startTime: "09:00", endTime: "17:00" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const availableDays = providerAvailability.map(a => a.dayOfWeek);
  const calendarDates = generateCalendarDates(new Date(), 30, availableDays);

  useEffect(() => {
    if (selectedDate) {
      const dayOfWeek = selectedDate.getDay();
      const slot = providerAvailability.find(a => a.dayOfWeek === dayOfWeek);
      if (slot) {
        setAvailableSlots(generateTimeSlots(slot.startTime, slot.endTime));
      } else {
        setAvailableSlots([]);
      }
    }
  }, [selectedDate, providerAvailability]);

  const handleDateSelect = (item: typeof calendarDates[0]) => {
    if (item.available) {
      setSelectedDate(item.fullDate);
    }
  };

  const handleNextMonth = () => {
    const next = new Date(currentMonth);
    next.setMonth(next.getMonth() + 1);
    setCurrentMonth(next);
  };

  const handlePrevMonth = () => {
    const prev = new Date(currentMonth);
    prev.setMonth(prev.getMonth() - 1);
    setCurrentMonth(prev);
  };

  if (loading) {
    return (
      <div className="app-container">
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="w-10 h-10 border-3 border-[#C8929B] border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  const isDateSelected = (item: typeof calendarDates[0]) => {
    return selectedDate && 
      selectedDate.getDate() === item.date && 
      selectedDate.getMonth() === item.month;
  };

  return (
    <div className="app-container" data-testid="calendar-screen">
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => window.history.back()}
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
            <button 
              onClick={handlePrevMonth}
              className="w-8 h-8 rounded-lg bg-[#F5F0EB] flex items-center justify-center"
            >
              <svg className="w-4 h-4 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h2 className="font-bold text-[#5D4E4E]">
              {monthsArabic[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h2>
            <button 
              onClick={handleNextMonth}
              className="w-8 h-8 rounded-lg bg-[#F5F0EB] flex items-center justify-center"
            >
              <svg className="w-4 h-4 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          <div className="mb-4 p-3 bg-[#F5E6E8] rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-4 h-4 rounded bg-gradient-to-b from-[#C8929B] to-[#B5838D]"></div>
              <span className="text-sm text-[#5D4E4E]">اليوم المحدد</span>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-4 h-4 rounded bg-[#F5F0EB] border border-[#5D4E4E]"></div>
              <span className="text-sm text-[#5D4E4E]">متاح للحجز</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded bg-[#F5F0EB] opacity-50"></div>
              <span className="text-sm text-[#A99999]">غير متاح</span>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4 mb-6">
            {calendarDates.map((item, index) => (
              <button
                key={`${item.date}-${item.month}-${index}`}
                onClick={() => handleDateSelect(item)}
                disabled={!item.available}
                className={`flex-shrink-0 w-16 py-3 rounded-2xl text-center transition-all ${
                  isDateSelected(item)
                    ? "bg-gradient-to-b from-[#C8929B] to-[#B5838D] text-white shadow-lg"
                    : item.available
                    ? "bg-[#F5F0EB] text-[#5D4E4E] hover:bg-[#E8D0D5] border-2 border-transparent hover:border-[#C8929B]"
                    : "bg-[#F5F0EB] text-[#A99999] opacity-50"
                }`}
                data-testid={`date-${item.date}`}
              >
                <p className="text-xs mb-1">{item.dayName}</p>
                <p className="text-lg font-bold">{item.date}</p>
              </button>
            ))}
          </div>

          <div>
            <h3 className="font-bold text-[#5D4E4E] mb-4">الأوقات المتاحة</h3>
            {selectedDate ? (
              availableSlots.length > 0 ? (
                <div className="grid grid-cols-3 gap-3">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setLocation(`/booking/${providerId}`)}
                      className="py-3 rounded-xl border-2 border-[#E8DDD4] text-[#5D4E4E] text-sm font-medium hover:border-[#C8929B] hover:bg-[#F5E6E8] transition-all"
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
              )
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[#F5E6E8] flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#C8929B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-[#8B7B7B]">اختاري يوماً من التقويم لعرض المواعيد المتاحة</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
