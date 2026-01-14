import { useState } from "react";
import { useLocation } from "wouter";

import avatar1 from "@assets/stock_images/professional_woman_p_6e3db3c1.jpg";

const serviceCategories = [
  "تجميل", "شعر", "أظافر", "عناية بالبشرة", "عرائس", "حناء", "رموش وحواجب", "ميكب دائم", "تنظيف بشرة", "ليزر", "تصوير", "قسم آخر"
];

const cities = ["الرياض", "جدة", "مكة", "المدينة", "الدمام", "الخبر", "الظهران", "الأحساء", "القطيف", "تبوك", "أخرى"];

const workDays = ["السبت", "الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];

export default function ProviderRegister() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    profileImage: null as string | null,
    serviceType: "",
    specialty: "",
    bio: "",
    experience: "",
    serviceCities: [] as string[],
    canTravel: false,
    services: [{ name: "", price: "", duration: "" }],
    packages: "",
    city: "",
    neighborhood: "",
    workingDays: [] as string[],
    workStart: "09:00",
    workEnd: "21:00",
    closedDays: "",
    bookingType: "instant",
    galleryImages: [] as string[],
    agreedToTerms: false,
  });

  const totalSteps = 7;

  const isStepValid = (stepNum: number): boolean => {
    switch (stepNum) {
      case 1:
        return formData.fullName.trim().length >= 3 && formData.phone.length >= 9;
      case 2:
        return formData.serviceType !== "" && formData.experience !== "";
      case 3:
        return formData.services.some(s => s.name.trim() !== "" && s.price.trim() !== "");
      case 4:
        return formData.city !== "";
      case 5:
        return formData.workingDays.length > 0;
      case 6:
        return true;
      case 7:
        return formData.agreedToTerms;
      default:
        return true;
    }
  };

  const getStepErrors = (stepNum: number): string[] => {
    const errors: string[] = [];
    switch (stepNum) {
      case 1:
        if (formData.fullName.trim().length < 3) errors.push("الاسم الكامل مطلوب (3 أحرف على الأقل)");
        if (formData.phone.length < 9) errors.push("رقم الجوال مطلوب (9 أرقام)");
        break;
      case 2:
        if (!formData.serviceType) errors.push("نوع الخدمة مطلوب");
        if (!formData.experience) errors.push("سنوات الخبرة مطلوبة");
        break;
      case 3:
        if (!formData.services.some(s => s.name.trim() && s.price.trim())) errors.push("أضيفي خدمة واحدة على الأقل مع السعر");
        break;
      case 4:
        if (!formData.city) errors.push("المدينة مطلوبة");
        break;
      case 5:
        if (formData.workingDays.length === 0) errors.push("اختاري أيام العمل");
        break;
    }
    return errors;
  };

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: string, item: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev as any)[field].includes(item)
        ? (prev as any)[field].filter((i: string) => i !== item)
        : [...(prev as any)[field], item]
    }));
  };

  const addService = () => {
    setFormData(prev => ({
      ...prev,
      services: [...prev.services, { name: "", price: "", duration: "" }]
    }));
  };

  const updateService = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.map((s, i) => i === index ? { ...s, [field]: value } : s)
    }));
  };

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    setLocation("/provider-register-success");
  };

  return (
    <div className="app-container" data-testid="provider-register-screen">
      <div className="min-h-screen bg-white flex flex-col">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => step > 1 ? prevStep() : setLocation("/join-provider")}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div className="flex-1">
              <h1 className="text-lg font-bold text-[#5D4E4E]">تسجيل مقدمة خدمة</h1>
              <p className="text-xs text-[#8B7B7B]">الخطوة {step} من {totalSteps}</p>
            </div>
          </div>
          
          <div className="flex gap-1">
            {[...Array(totalSteps)].map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-1.5 rounded-full transition-all ${
                  i < step ? "bg-[#E8B4B8]" : "bg-[#E8DDD4]"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 p-4 overflow-y-auto">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-[#5D4E4E]">معلومات الحساب</h2>
                <p className="text-sm text-[#8B7B7B]">أدخلي بياناتك الشخصية</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">الاسم الكامل *</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="أدخلي اسمك الكامل"
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none"
                  data-testid="input-fullname"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">رقم الجوال *</label>
                <div className="flex gap-2">
                  <div className="px-4 py-3 rounded-xl bg-[#F5F0EB] text-[#5D4E4E] font-medium">+966</div>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="5XXXXXXXX"
                    className="flex-1 px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none"
                    data-testid="input-phone"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">البريد الإلكتروني (اختياري)</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="example@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none"
                  data-testid="input-email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">صورة العرض *</label>
                <button 
                  className="w-full border-2 border-dashed border-[#E8DDD4] rounded-2xl p-6 flex flex-col items-center gap-3 hover:border-[#E8B4B8] transition-colors"
                  data-testid="button-upload-photo"
                >
                  {formData.profileImage ? (
                    <img src={avatar1} alt="Profile" className="w-24 h-24 rounded-full object-cover" />
                  ) : (
                    <>
                      <div className="w-16 h-16 rounded-full bg-[#F5F0EB] flex items-center justify-center">
                        <svg className="w-8 h-8 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </div>
                      <span className="text-sm text-[#8B7B7B]">اضغطي لرفع صورتك</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-[#5D4E4E]">معلومات المهنة</h2>
                <p className="text-sm text-[#8B7B7B]">حددي تخصصك وخبرتك</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">نوع الخدمة *</label>
                <div className="flex flex-wrap gap-2">
                  {serviceCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => updateField("serviceType", cat)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        formData.serviceType === cat
                          ? "bg-[#E8B4B8] text-white"
                          : "bg-[#F5F0EB] text-[#8B7B7B]"
                      }`}
                      data-testid={`service-type-${cat}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">التخصص داخل القسم</label>
                <input
                  type="text"
                  value={formData.specialty}
                  onChange={(e) => updateField("specialty", e.target.value)}
                  placeholder="مثال: مكياج عرائس، صبغات شعر..."
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none"
                  data-testid="input-specialty"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">نبذة تعريفية *</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => updateField("bio", e.target.value)}
                  placeholder="اكتبي نبذة عن خبراتك ومؤهلاتك..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none resize-none"
                  data-testid="input-bio"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">سنوات الخبرة *</label>
                <select
                  value={formData.experience}
                  onChange={(e) => updateField("experience", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none bg-white"
                  data-testid="select-experience"
                >
                  <option value="">اختاري</option>
                  <option value="أقل من سنة">أقل من سنة</option>
                  <option value="1-3 سنوات">1-3 سنوات</option>
                  <option value="3-5 سنوات">3-5 سنوات</option>
                  <option value="5-10 سنوات">5-10 سنوات</option>
                  <option value="أكثر من 10 سنوات">أكثر من 10 سنوات</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">المدن التي تخدمينها *</label>
                <div className="flex flex-wrap gap-2">
                  {cities.map((city) => (
                    <button
                      key={city}
                      onClick={() => toggleArrayItem("serviceCities", city)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        formData.serviceCities.includes(city)
                          ? "bg-[#E8B4B8] text-white"
                          : "bg-[#F5F0EB] text-[#8B7B7B]"
                      }`}
                      data-testid={`city-${city}`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">إمكانية الانتقال</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => updateField("canTravel", true)}
                    className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                      formData.canTravel ? "bg-[#E8B4B8] text-white" : "bg-[#F5F0EB] text-[#8B7B7B]"
                    }`}
                    data-testid="travel-yes"
                  >
                    أنتقل للعميلة
                  </button>
                  <button
                    onClick={() => updateField("canTravel", false)}
                    className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                      !formData.canTravel ? "bg-[#E8B4B8] text-white" : "bg-[#F5F0EB] text-[#8B7B7B]"
                    }`}
                    data-testid="travel-no"
                  >
                    في منزلي/مقري
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-[#5D4E4E]">الأسعار والخدمات</h2>
                <p className="text-sm text-[#8B7B7B]">أضيفي خدماتك وأسعارها</p>
              </div>

              <div className="space-y-4">
                {formData.services.map((service, index) => (
                  <div key={index} className="bg-[#F5F0EB] rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[#5D4E4E]">خدمة {index + 1}</span>
                      {index > 0 && (
                        <button
                          onClick={() => setFormData(prev => ({
                            ...prev,
                            services: prev.services.filter((_, i) => i !== index)
                          }))}
                          className="text-red-400 text-sm"
                        >
                          حذف
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={service.name}
                      onChange={(e) => updateService(index, "name", e.target.value)}
                      placeholder="اسم الخدمة"
                      className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none bg-white"
                      data-testid={`service-name-${index}`}
                    />
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <input
                          type="number"
                          value={service.price}
                          onChange={(e) => updateService(index, "price", e.target.value)}
                          placeholder="السعر (ر.س)"
                          className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none bg-white"
                          data-testid={`service-price-${index}`}
                        />
                      </div>
                      <div className="flex-1">
                        <input
                          type="text"
                          value={service.duration}
                          onChange={(e) => updateService(index, "duration", e.target.value)}
                          placeholder="المدة (دقيقة)"
                          className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none bg-white"
                          data-testid={`service-duration-${index}`}
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  onClick={addService}
                  className="w-full py-3 rounded-xl border-2 border-dashed border-[#E8B4B8] text-[#E8B4B8] font-medium flex items-center justify-center gap-2"
                  data-testid="button-add-service"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  إضافة خدمة أخرى
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">عروض أو باقات (اختياري)</label>
                <textarea
                  value={formData.packages}
                  onChange={(e) => updateField("packages", e.target.value)}
                  placeholder="اكتبي تفاصيل العروض أو الباقات إن وجدت..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none resize-none"
                  data-testid="input-packages"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-[#5D4E4E]">الموقع الجغرافي</h2>
                <p className="text-sm text-[#8B7B7B]">حددي موقعك</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">المدينة *</label>
                <select
                  value={formData.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none bg-white"
                  data-testid="select-city"
                >
                  <option value="">اختاري المدينة</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">الحي *</label>
                <input
                  type="text"
                  value={formData.neighborhood}
                  onChange={(e) => updateField("neighborhood", e.target.value)}
                  placeholder="أدخلي اسم الحي"
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none"
                  data-testid="input-neighborhood"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">تحديد الموقع على الخريطة</label>
                <button 
                  className="w-full h-48 bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] rounded-2xl flex flex-col items-center justify-center gap-3"
                  data-testid="button-map"
                >
                  <svg className="w-12 h-12 text-white opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <span className="text-white font-medium">اضغطي لتحديد موقعك</span>
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-[#5D4E4E]">المواعيد والتقويم</h2>
                <p className="text-sm text-[#8B7B7B]">حددي أوقات عملك</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">أيام العمل *</label>
                <div className="flex flex-wrap gap-2">
                  {workDays.map((day) => (
                    <button
                      key={day}
                      onClick={() => toggleArrayItem("workingDays", day)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        formData.workingDays.includes(day)
                          ? "bg-[#E8B4B8] text-white"
                          : "bg-[#F5F0EB] text-[#8B7B7B]"
                      }`}
                      data-testid={`day-${day}`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">من الساعة</label>
                  <input
                    type="time"
                    value={formData.workStart}
                    onChange={(e) => updateField("workStart", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none"
                    data-testid="input-work-start"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-[#5D4E4E] mb-2">إلى الساعة</label>
                  <input
                    type="time"
                    value={formData.workEnd}
                    onChange={(e) => updateField("workEnd", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none"
                    data-testid="input-work-end"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">الأيام المغلقة (اختياري)</label>
                <input
                  type="text"
                  value={formData.closedDays}
                  onChange={(e) => updateField("closedDays", e.target.value)}
                  placeholder="مثال: أيام العيد، إجازات..."
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:border-[#E8B4B8] focus:outline-none"
                  data-testid="input-closed-days"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">طريقة استقبال الحجوزات</label>
                <div className="space-y-3">
                  <button
                    onClick={() => updateField("bookingType", "instant")}
                    className={`w-full p-4 rounded-xl text-right transition-all ${
                      formData.bookingType === "instant"
                        ? "bg-[#FDF2F4] border-2 border-[#E8B4B8]"
                        : "bg-[#F5F0EB] border-2 border-transparent"
                    }`}
                    data-testid="booking-instant"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-[#5D4E4E]">حجز فوري</h4>
                        <p className="text-sm text-[#8B7B7B]">العميلات تحجز مباشرة</p>
                      </div>
                      {formData.bookingType === "instant" && (
                        <svg className="w-5 h-5 text-[#E8B4B8]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </button>
                  <button
                    onClick={() => updateField("bookingType", "agreement")}
                    className={`w-full p-4 rounded-xl text-right transition-all ${
                      formData.bookingType === "agreement"
                        ? "bg-[#FDF2F4] border-2 border-[#E8B4B8]"
                        : "bg-[#F5F0EB] border-2 border-transparent"
                    }`}
                    data-testid="booking-agreement"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-[#5D4E4E]">حسب الاتفاق</h4>
                        <p className="text-sm text-[#8B7B7B]">التنسيق مع العميلة أولاً</p>
                      </div>
                      {formData.bookingType === "agreement" && (
                        <svg className="w-5 h-5 text-[#E8B4B8]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-[#5D4E4E]">معرض الصور</h2>
                <p className="text-sm text-[#8B7B7B]">أضيفي صور أعمالك السابقة</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">صور الأعمال السابقة *</label>
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <button
                      key={i}
                      className="aspect-square rounded-2xl border-2 border-dashed border-[#E8DDD4] flex items-center justify-center hover:border-[#E8B4B8] transition-colors"
                      data-testid={`gallery-upload-${i}`}
                    >
                      <svg className="w-8 h-8 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-[#A99999] mt-2 text-center">يمكنك رفع حتى 20 صورة</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">صور قبل وبعد (اختياري)</label>
                <button 
                  className="w-full border-2 border-dashed border-[#E8DDD4] rounded-2xl p-6 flex flex-col items-center gap-3 hover:border-[#E8B4B8] transition-colors"
                  data-testid="button-before-after"
                >
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-xl bg-[#F5F0EB] flex items-center justify-center">
                      <span className="text-xs text-[#8B7B7B]">قبل</span>
                    </div>
                    <svg className="w-6 h-6 text-[#A99999] self-center" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                    <div className="w-16 h-16 rounded-xl bg-[#F5F0EB] flex items-center justify-center">
                      <span className="text-xs text-[#8B7B7B]">بعد</span>
                    </div>
                  </div>
                  <span className="text-sm text-[#8B7B7B]">اضغطي لإضافة صور قبل وبعد</span>
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#5D4E4E] mb-2">صور المقر (اختياري)</label>
                <button 
                  className="w-full border-2 border-dashed border-[#E8DDD4] rounded-2xl p-6 flex flex-col items-center gap-3 hover:border-[#E8B4B8] transition-colors"
                  data-testid="button-location-photos"
                >
                  <svg className="w-10 h-10 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span className="text-sm text-[#8B7B7B]">أضيفي صور مقر العمل إن وجد</span>
                </button>
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-[#5D4E4E]">التحقق والتوثيق</h2>
                <p className="text-sm text-[#8B7B7B]">الخطوة الأخيرة</p>
              </div>

              <div className="bg-[#F5F0EB] rounded-2xl p-4">
                <h3 className="font-bold text-[#5D4E4E] mb-3">ملخص التسجيل</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#8B7B7B]">الاسم:</span>
                    <span className="text-[#5D4E4E]">{formData.fullName || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B7B7B]">نوع الخدمة:</span>
                    <span className="text-[#5D4E4E]">{formData.serviceType || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B7B7B]">المدينة:</span>
                    <span className="text-[#5D4E4E]">{formData.city || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B7B7B]">عدد الخدمات:</span>
                    <span className="text-[#5D4E4E]">{formData.services.filter(s => s.name).length}</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#FDF2F4] rounded-2xl p-4">
                <h3 className="font-bold text-[#5D4E4E] mb-2">الشروط والأحكام</h3>
                <p className="text-sm text-[#8B7B7B] leading-relaxed mb-4">
                  بالتسجيل في تطبيق لينك كمقدمة خدمة، أوافق على الالتزام بشروط وأحكام التطبيق وسياسة الخصوصية، وأتعهد بتقديم خدمات احترافية وعالية الجودة للعميلات.
                </p>
                <button
                  onClick={() => updateField("agreedToTerms", !formData.agreedToTerms)}
                  className="flex items-center gap-3"
                  data-testid="checkbox-terms"
                >
                  <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                    formData.agreedToTerms ? "bg-[#E8B4B8] border-[#E8B4B8]" : "border-[#A99999]"
                  }`}>
                    {formData.agreedToTerms && (
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-[#5D4E4E]">أوافق على الشروط والأحكام</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-[#E8DDD4]">
          {!isStepValid(step) && getStepErrors(step).length > 0 && (
            <div className="mb-3 p-3 bg-red-50 rounded-xl border border-red-200">
              <p className="text-sm text-red-600 font-medium mb-1">يرجى إكمال الحقول المطلوبة:</p>
              <ul className="text-xs text-red-500 space-y-1">
                {getStepErrors(step).map((err, i) => (
                  <li key={i}>• {err}</li>
                ))}
              </ul>
            </div>
          )}
          {step < totalSteps ? (
            <button
              onClick={nextStep}
              disabled={!isStepValid(step)}
              className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white font-semibold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
              data-testid="button-next"
            >
              التالي
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!formData.agreedToTerms}
              className="w-full py-4 rounded-2xl bg-gradient-to-l from-[#E8B4B8] to-[#D4979C] text-white font-semibold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
              data-testid="button-submit"
            >
              إرسال الطلب
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
