import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { availability as availabilityApi } from "@/lib/api";

interface TimeSlot {
  id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

const daysOfWeek = [
  { id: 0, name: "الأحد" },
  { id: 1, name: "الاثنين" },
  { id: 2, name: "الثلاثاء" },
  { id: 3, name: "الأربعاء" },
  { id: 4, name: "الخميس" },
  { id: 5, name: "الجمعة" },
  { id: 6, name: "السبت" },
];

const timeOptions = [
  "08:00", "09:00", "10:00", "11:00", "12:00", "13:00",
  "14:00", "15:00", "16:00", "17:00", "18:00", "19:00",
  "20:00", "21:00", "22:00",
];

export default function ProviderSchedule() {
  const [, setLocation] = useLocation();
  const [schedule, setSchedule] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingDay, setEditingDay] = useState<number | null>(null);
  const [formData, setFormData] = useState({ startTime: "09:00", endTime: "17:00" });

  useEffect(() => {
    loadSchedule();
  }, []);

  const loadSchedule = async () => {
    try {
      const data = await availabilityApi.getMySchedule();
      setSchedule(data);
    } catch (error) {
      console.error("Error loading schedule:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDay = async () => {
    if (editingDay === null) return;
    try {
      const existing = schedule.find((s) => s.dayOfWeek === editingDay);
      if (existing) {
        await availabilityApi.update(existing.id, formData);
      } else {
        await availabilityApi.create({ dayOfWeek: editingDay, ...formData });
      }
      setEditingDay(null);
      loadSchedule();
    } catch (error) {
      console.error("Error saving schedule:", error);
    }
  };

  const handleRemoveDay = async (dayId: number) => {
    const slot = schedule.find((s) => s.dayOfWeek === dayId);
    if (!slot) return;
    try {
      await availabilityApi.delete(slot.id);
      loadSchedule();
    } catch (error) {
      console.error("Error removing schedule:", error);
    }
  };

  const getSlotForDay = (dayId: number) => schedule.find((s) => s.dayOfWeek === dayId);

  return (
    <div className="app-container" data-testid="provider-schedule-screen">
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
            <h1 className="text-lg font-bold text-[#5D4E4E]">جدول المواعيد</h1>
          </div>
        </div>

        <div className="p-4">
          <p className="text-sm text-[#8B7B7B] mb-4">حددي أوقات عملك لكل يوم من أيام الأسبوع</p>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-3 border-[#E8B4B8] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="space-y-3">
              {daysOfWeek.map((day) => {
                const slot = getSlotForDay(day.id);
                const isActive = !!slot;
                
                return (
                  <div
                    key={day.id}
                    className={`bg-white rounded-2xl p-4 ${isActive ? "border-2 border-[#E8B4B8]" : ""}`}
                    data-testid={`day-${day.id}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => {
                            if (isActive) {
                              handleRemoveDay(day.id);
                            } else {
                              setEditingDay(day.id);
                              setFormData({ startTime: "09:00", endTime: "17:00" });
                            }
                          }}
                          className={`w-12 h-6 rounded-full transition-colors ${
                            isActive ? "bg-[#E8B4B8]" : "bg-[#E8DDD4]"
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                              isActive ? "translate-x-1" : "translate-x-6"
                            }`}
                          ></div>
                        </button>
                        <span className={`font-medium ${isActive ? "text-[#5D4E4E]" : "text-[#A99999]"}`}>
                          {day.name}
                        </span>
                      </div>

                      {isActive && (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-[#5D4E4E]">
                            {slot.startTime} - {slot.endTime}
                          </span>
                          <button
                            onClick={() => {
                              setEditingDay(day.id);
                              setFormData({ startTime: slot.startTime, endTime: slot.endTime });
                            }}
                            className="w-8 h-8 rounded-lg bg-[#F5F0EB] flex items-center justify-center"
                            data-testid={`edit-day-${day.id}`}
                          >
                            <svg className="w-4 h-4 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {editingDay !== null && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
            <div className="w-full max-w-md mx-auto bg-white rounded-t-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-[#5D4E4E]">
                  تحديد أوقات العمل - {daysOfWeek.find(d => d.id === editingDay)?.name}
                </h2>
                <button
                  onClick={() => setEditingDay(null)}
                  className="w-8 h-8 rounded-full bg-[#F5F0EB] flex items-center justify-center"
                >
                  <svg className="w-4 h-4 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">من</label>
                  <select
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none"
                    data-testid="select-start-time"
                  >
                    {timeOptions.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">إلى</label>
                  <select
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8DDD4] rounded-xl focus:border-[#E8B4B8] focus:outline-none"
                    data-testid="select-end-time"
                  >
                    {timeOptions.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleSaveDay}
                className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white font-semibold"
                data-testid="button-save"
              >
                حفظ
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
