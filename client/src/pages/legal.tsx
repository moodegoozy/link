import { useState } from "react";
import { useLocation } from "wouter";

const pages = [
  { id: "about", title: "من نحن", icon: "ℹ️" },
  { id: "terms", title: "الشروط والأحكام", icon: "📜" },
  { id: "privacy", title: "سياسة الخصوصية", icon: "🔒" },
  { id: "refund", title: "سياسة الإلغاء والاسترجاع", icon: "💰" },
];

const content: Record<string, { title: string; text: string }> = {
  about: {
    title: "من نحن",
    text: `لينك هو تطبيق سعودي مخصص للنساء فقط، يهدف إلى ربط العميلات بمقدمات الخدمات النسائية في مختلف المجالات.

نسعى في لينك إلى توفير تجربة سهلة وآمنة للبحث عن الخدمات النسائية وحجز المواعيد بكل يسر.

رؤيتنا: أن نكون المنصة الأولى للخدمات النسائية في المملكة العربية السعودية.

رسالتنا: تمكين المرأة السعودية من الوصول إلى أفضل الخدمات بأعلى جودة وأسهل طريقة.

تأسس لينك في عام 2024 بهدف سد الفجوة في سوق الخدمات النسائية وتوفير منصة موثوقة وآمنة للجميع.`
  },
  terms: {
    title: "الشروط والأحكام",
    text: `بموجب استخدامك لتطبيق لينك، فإنك توافقين على الالتزام بالشروط والأحكام التالية:

1. الأهلية
- يجب أن تكوني أنثى لاستخدام التطبيق
- يجب أن يكون عمرك 18 سنة أو أكثر
- يجب أن تكوني مقيمة داخل المملكة العربية السعودية

2. الحساب
- أنتِ مسؤولة عن الحفاظ على سرية معلومات حسابك
- يجب تقديم معلومات صحيحة ودقيقة عند التسجيل

3. الحجوزات
- الحجز ملزم بعد التأكيد
- يجب الالتزام بسياسة الإلغاء المحددة
- الأسعار المعروضة تشمل جميع الرسوم

4. السلوك
- يُمنع أي سلوك مسيء أو غير لائق
- يحق للتطبيق إيقاف الحسابات المخالفة

5. المسؤولية
- التطبيق وسيط بين العميلات ومقدمات الخدمة
- لا نتحمل مسؤولية جودة الخدمات المقدمة`
  },
  privacy: {
    title: "سياسة الخصوصية",
    text: `نحن في لينك نلتزم بحماية خصوصيتك. توضح هذه السياسة كيفية جمع واستخدام وحماية معلوماتك.

البيانات التي نجمعها:
- المعلومات الشخصية (الاسم، رقم الجوال، البريد الإلكتروني)
- الموقع الجغرافي (للعثور على مقدمات الخدمة القريبات)
- سجل الحجوزات والمعاملات

كيف نستخدم بياناتك:
- لتوفير خدماتنا وتحسينها
- للتواصل معك بشأن حجوزاتك
- لإرسال إشعارات وعروض (يمكنك إلغاء الاشتراك)

حماية البيانات:
- نستخدم تشفير SSL لحماية بياناتك
- لا نشارك معلوماتك مع أطراف ثالثة دون موافقتك
- يمكنك طلب حذف بياناتك في أي وقت

حقوقك:
- الوصول إلى بياناتك
- تصحيح المعلومات غير الدقيقة
- طلب حذف حسابك وبياناتك`
  },
  refund: {
    title: "سياسة الإلغاء والاسترجاع",
    text: `نسعى لتوفير تجربة عادلة للجميع. إليك سياسة الإلغاء والاسترجاع:

الإلغاء من قبل العميلة:
- إلغاء قبل 24 ساعة: استرجاع كامل المبلغ
- إلغاء قبل 12 ساعة: استرجاع 50% من المبلغ
- إلغاء أقل من 12 ساعة: لا يوجد استرجاع

الإلغاء من قبل مقدمة الخدمة:
- استرجاع كامل المبلغ للعميلة
- قد يتم تطبيق عقوبات على مقدمة الخدمة

إعادة الجدولة:
- يمكن إعادة الجدولة مرة واحدة مجاناً
- إعادة الجدولة الثانية تخضع لرسوم

الاسترجاع:
- يتم الاسترجاع خلال 5-7 أيام عمل
- يتم الاسترجاع بنفس طريقة الدفع الأصلية

للمساعدة:
تواصلي معنا عبر البريد: support@link-app.sa`
  },
};

export default function Legal() {
  const [selectedPage, setSelectedPage] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  if (selectedPage) {
    const page = content[selectedPage];
    return (
      <div className="app-container" data-testid="legal-content-screen">
        <div className="min-h-screen bg-white">
          <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedPage(null)}
                className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
                data-testid="button-back"
              >
                <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <h1 className="text-lg font-bold text-[#5D4E4E]">{page.title}</h1>
            </div>
          </div>

          <div className="p-4">
            <p className="text-[#8B7B7B] leading-relaxed whitespace-pre-line">{page.text}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container" data-testid="legal-screen">
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 bg-white border-b border-[#E8DDD4] px-4 py-4 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLocation("/account")}
              className="w-10 h-10 rounded-xl bg-[#F5F0EB] flex items-center justify-center"
              data-testid="button-back"
            >
              <svg className="w-5 h-5 text-[#5D4E4E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-[#5D4E4E]">الصفحات القانونية</h1>
          </div>
        </div>

        <div className="p-4">
          <div className="bg-[#F5F0EB] rounded-2xl overflow-hidden">
            {pages.map((page, i) => (
              <button
                key={page.id}
                onClick={() => setSelectedPage(page.id)}
                className={`w-full flex items-center gap-4 p-4 text-right hover:bg-[#E8D0D5]/30 transition-colors ${
                  i < pages.length - 1 ? "border-b border-[#E8DDD4]" : ""
                }`}
                data-testid={`legal-${page.id}`}
              >
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-lg">
                  {page.icon}
                </div>
                <span className="flex-1 font-medium text-[#5D4E4E]">{page.title}</span>
                <svg className="w-5 h-5 text-[#A99999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
