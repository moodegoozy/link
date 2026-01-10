import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Instagram, Twitter, Youtube, Github, Linkedin, Globe, Mail, 
  Music, ShoppingBag, BookOpen, Camera, Palette, Code, Coffee,
  Heart, Star, Sparkles, Zap, ArrowRight, ExternalLink, Play,
  MessageCircle, Send, Phone, MapPin, Calendar, Gift, Headphones,
  Gamepad2, Briefcase, GraduationCap, Plane, Utensils, Dumbbell,
  X, ChevronLeft, ChevronRight
} from "lucide-react";

const mockLinks = [
  { icon: Instagram, label: "انستقرام", url: "#" },
  { icon: Twitter, label: "تويتر", url: "#" },
  { icon: Youtube, label: "يوتيوب", url: "#" },
  { icon: Github, label: "جيتهب", url: "#" },
  { icon: Linkedin, label: "لينكد إن", url: "#" },
  { icon: Globe, label: "الموقع", url: "#" },
];

// Design 1: Minimal Clean
const Design1 = () => (
  <div className="min-h-full bg-white flex flex-col items-center justify-center p-6" style={{ fontFamily: 'Inter, sans-serif' }}>
    <div className="w-20 h-20 rounded-full bg-gray-100 mb-4" />
    <h2 className="text-xl font-medium text-gray-900 mb-1">أحمد محمد</h2>
    <p className="text-sm text-gray-500 mb-6">مطور ومصمم</p>
    <div className="w-full max-w-xs space-y-3">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-3 px-4 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium">
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 2: Gradient Glow
const Design2 = () => (
  <div className="min-h-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex flex-col items-center justify-center p-6">
    <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/40 mb-4 animate-pulse-slow" />
    <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Cairo, sans-serif' }}>سارة أحمد</h2>
    <p className="text-white/80 text-sm mb-6">مؤثرة | مصممة</p>
    <div className="w-full max-w-xs space-y-3">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-3.5 px-4 bg-white/20 backdrop-blur-sm rounded-xl text-white hover:bg-white/30 transition-all border border-white/20 font-medium flex items-center justify-center gap-2">
          <link.icon size={18} />
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 3: Dark Neon
const Design3 = () => (
  <div className="min-h-full bg-gray-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,0,255,0.15),transparent_50%)]" />
    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 mb-4 shadow-[0_0_40px_rgba(0,255,255,0.5)]" />
    <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>OMAR_DEV</h2>
    <p className="text-cyan-400 text-sm mb-6">Developer & Creator</p>
    <div className="w-full max-w-xs space-y-3 relative z-10">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-3 px-4 bg-transparent border border-cyan-500/50 rounded-lg text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all font-medium">
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 4: Soft Pastel
const Design4 = () => (
  <div className="min-h-full bg-gradient-to-b from-pink-100 via-purple-50 to-blue-100 flex flex-col items-center justify-center p-6">
    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-pink-200 to-purple-200 mb-4 rotate-3" />
    <h2 className="text-xl font-semibold text-purple-900 mb-1" style={{ fontFamily: 'Tajawal, sans-serif' }}>نورة الخالد</h2>
    <p className="text-purple-600/70 text-sm mb-6">فنانة ورسامة ✨</p>
    <div className="w-full max-w-xs space-y-3">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-3.5 px-4 bg-white/70 backdrop-blur-sm rounded-2xl text-purple-700 hover:bg-white transition-all shadow-sm hover:shadow-md font-medium">
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 5: Glassmorphism
const Design5 = () => (
  <div className="min-h-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-6 relative">
    <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl opacity-40" />
    <div className="absolute bottom-10 right-10 w-40 h-40 bg-cyan-400 rounded-full blur-3xl opacity-40" />
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 w-full max-w-xs">
      <div className="w-20 h-20 rounded-2xl bg-white/20 mx-auto mb-4" />
      <h2 className="text-xl font-bold text-white text-center mb-1">خالد العمري</h2>
      <p className="text-white/70 text-sm text-center mb-6">رائد أعمال</p>
      <div className="space-y-3">
        {mockLinks.slice(0, 4).map((link, i) => (
          <button key={i} className="w-full py-3 px-4 bg-white/10 backdrop-blur rounded-xl text-white hover:bg-white/20 transition-all border border-white/10 font-medium">
            {link.label}
          </button>
        ))}
      </div>
    </div>
  </div>
);

// Design 6: Brutalist
const Design6 = () => (
  <div className="min-h-full bg-yellow-300 flex flex-col items-center justify-center p-6">
    <div className="w-24 h-24 bg-black mb-4" />
    <h2 className="text-3xl font-black text-black mb-1 uppercase tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>FAISAL</h2>
    <p className="text-black/70 text-sm mb-6 font-mono">DESIGNER//MAKER</p>
    <div className="w-full max-w-xs space-y-2">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-4 px-4 bg-black text-yellow-300 hover:bg-gray-900 transition-all font-bold uppercase tracking-wide border-4 border-black hover:translate-x-1 hover:-translate-y-1 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 7: Retro Vintage
const Design7 = () => (
  <div className="min-h-full bg-amber-50 flex flex-col items-center justify-center p-6 relative" style={{ backgroundImage: 'radial-gradient(circle, #d4a574 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
    <div className="w-24 h-24 rounded-full border-4 border-amber-800 mb-4" />
    <h2 className="text-2xl font-serif text-amber-900 mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>مريم حسن</h2>
    <p className="text-amber-700 text-sm mb-6 italic">كاتبة و شاعرة</p>
    <div className="w-full max-w-xs space-y-3">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-3 px-4 bg-amber-100 border-2 border-amber-800 rounded text-amber-900 hover:bg-amber-200 transition-all font-serif">
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 8: Luxury Gold
const Design8 = () => (
  <div className="min-h-full bg-gray-950 flex flex-col items-center justify-center p-6 relative">
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(45deg, #d4af37 25%, transparent 25%), linear-gradient(-45deg, #d4af37 25%, transparent 25%)', backgroundSize: '4px 4px' }} />
    <div className="w-20 h-20 rounded-full border-2 border-amber-400 mb-4" style={{ background: 'linear-gradient(135deg, #d4af37, #f5e6a3, #d4af37)' }} />
    <h2 className="text-2xl font-light text-amber-100 mb-1 tracking-widest" style={{ fontFamily: 'Montserrat, sans-serif' }}>عبدالله</h2>
    <p className="text-amber-400/70 text-xs mb-6 uppercase tracking-[0.3em]">Luxury Brand</p>
    <div className="w-full max-w-xs space-y-3">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-3.5 px-4 bg-transparent border border-amber-400/50 text-amber-200 hover:bg-amber-400/10 hover:border-amber-400 transition-all uppercase tracking-wider text-sm">
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 9: Cyberpunk
const Design9 = () => (
  <div className="min-h-full bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
    <div className="absolute inset-0" style={{ background: 'repeating-linear-gradient(0deg, rgba(255,0,128,0.03) 0px, rgba(255,0,128,0.03) 1px, transparent 1px, transparent 2px)' }} />
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500" />
    <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-cyan-500 mb-4 clip-hexagon" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }} />
    <h2 className="text-xl font-bold text-white mb-1 glitch" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>CYBER_<span className="text-pink-500">PUNK</span></h2>
    <p className="text-cyan-400 text-xs mb-6 font-mono">// SYSTEM ONLINE</p>
    <div className="w-full max-w-xs space-y-2">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-3 px-4 bg-pink-500/10 border-l-4 border-pink-500 text-pink-400 hover:bg-pink-500/20 hover:text-white transition-all font-mono text-sm flex items-center gap-2">
          <span className="text-cyan-400">&gt;</span> {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 10: Nature Organic
const Design10 = () => (
  <div className="min-h-full bg-gradient-to-b from-green-50 to-emerald-100 flex flex-col items-center justify-center p-6">
    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-300 to-emerald-500 mb-4 shadow-lg" />
    <h2 className="text-xl font-medium text-emerald-900 mb-1" style={{ fontFamily: 'Cairo, sans-serif' }}>ليلى الطبيعة</h2>
    <p className="text-emerald-600 text-sm mb-6">🌿 محبة للطبيعة</p>
    <div className="w-full max-w-xs space-y-3">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-3.5 px-4 bg-white/80 rounded-full text-emerald-700 hover:bg-white hover:shadow-md transition-all font-medium border border-emerald-200">
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 11: 3D Cards
const Design11 = () => (
  <div className="min-h-full bg-slate-100 flex flex-col items-center justify-center p-6" style={{ perspective: '1000px' }}>
    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 mb-4 shadow-xl transform rotate-3" />
    <h2 className="text-xl font-bold text-slate-800 mb-1">محمد الشمري</h2>
    <p className="text-slate-500 text-sm mb-6">مصمم UI/UX</p>
    <div className="w-full max-w-xs space-y-3">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-3.5 px-4 bg-white rounded-xl text-slate-700 hover:translate-y-[-2px] hover:shadow-xl transition-all font-medium shadow-lg border border-slate-200/50 transform hover:rotate-1">
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 12: Newspaper Style
const Design12 = () => (
  <div className="min-h-full bg-stone-100 flex flex-col items-center justify-center p-6" style={{ fontFamily: 'Georgia, serif' }}>
    <div className="border-t-2 border-b-2 border-black py-2 px-8 mb-4">
      <h2 className="text-2xl font-bold text-black tracking-tight">الصحيفة اليومية</h2>
    </div>
    <div className="w-16 h-16 bg-gray-300 mb-4" />
    <p className="text-gray-600 text-xs mb-6 italic">تأسست 2024</p>
    <div className="w-full max-w-xs space-y-2">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-2.5 px-4 bg-transparent border border-black text-black hover:bg-black hover:text-white transition-all text-sm">
          → {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 13: Bento Grid
const Design13 = () => (
  <div className="min-h-full bg-gray-950 flex flex-col items-center justify-center p-4">
    <div className="w-full max-w-xs grid grid-cols-2 gap-2">
      <div className="col-span-2 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-4 flex items-center gap-4">
        <div className="w-14 h-14 rounded-xl bg-white/20" />
        <div>
          <h2 className="text-lg font-bold text-white">ياسر التقني</h2>
          <p className="text-white/70 text-xs">Full Stack Developer</p>
        </div>
      </div>
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="bg-gray-900 rounded-xl p-4 text-white hover:bg-gray-800 transition-all flex flex-col items-center gap-2">
          <link.icon size={20} className="text-violet-400" />
          <span className="text-xs">{link.label}</span>
        </button>
      ))}
    </div>
  </div>
);

// Design 14: Floating Islands
const Design14 = () => (
  <div className="min-h-full bg-gradient-to-b from-sky-400 to-blue-600 flex flex-col items-center justify-center p-6 relative overflow-hidden">
    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-900/50 to-transparent" />
    <div className="w-24 h-24 rounded-full bg-white shadow-2xl mb-4 animate-float" />
    <h2 className="text-xl font-bold text-white mb-1 drop-shadow-lg">فهد السماء</h2>
    <p className="text-white/80 text-sm mb-6">☁️ في الغيوم</p>
    <div className="w-full max-w-xs space-y-4">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-4 px-4 bg-white rounded-2xl text-blue-600 hover:shadow-2xl hover:-translate-y-1 transition-all font-medium shadow-xl" style={{ animationDelay: `${i * 0.2}s` }}>
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 15: Animated Gradient Border
const Design15 = () => (
  <div className="min-h-full bg-gray-900 flex flex-col items-center justify-center p-6">
    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 p-1 animate-gradient mb-4" style={{ backgroundSize: '200% 200%' }}>
      <div className="w-full h-full rounded-full bg-gray-900" />
    </div>
    <h2 className="text-xl font-bold text-white mb-1">ريم المبدعة</h2>
    <p className="text-gray-400 text-sm mb-6">Content Creator</p>
    <div className="w-full max-w-xs space-y-3">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-3.5 px-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-xl text-white font-medium animate-gradient hover:opacity-90 transition-opacity" style={{ backgroundSize: '200% 200%', animationDelay: `${i * 0.3}s` }}>
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 16: Monochrome
const Design16 = () => (
  <div className="min-h-full bg-white flex flex-col items-center justify-center p-6">
    <div className="w-20 h-20 rounded-full bg-black mb-4" />
    <h2 className="text-2xl font-light text-black mb-1 tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>منى</h2>
    <p className="text-gray-400 text-xs mb-6 uppercase tracking-[0.2em]">Minimalist</p>
    <div className="w-full max-w-xs space-y-2">
      {mockLinks.slice(0, 4).map((link, i) => (
        <button key={i} className="w-full py-3 px-4 bg-black text-white hover:bg-gray-800 transition-all text-sm tracking-wide">
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 17: Playful Fun
const Design17 = () => (
  <div className="min-h-full bg-gradient-to-br from-yellow-300 via-pink-300 to-purple-400 flex flex-col items-center justify-center p-6">
    <div className="w-24 h-24 rounded-3xl bg-white shadow-xl mb-4 rotate-6 flex items-center justify-center text-4xl">
      😎
    </div>
    <h2 className="text-2xl font-black text-white mb-1 drop-shadow-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>علي الكول</h2>
    <p className="text-white/90 text-sm mb-6">مرح دائماً! 🎉</p>
    <div className="w-full max-w-xs space-y-3">
      {[
        { label: 'انستقرام', emoji: '📸', color: 'from-pink-500 to-rose-500' },
        { label: 'تيك توك', emoji: '🎵', color: 'from-purple-500 to-indigo-500' },
        { label: 'يوتيوب', emoji: '🎬', color: 'from-red-500 to-orange-500' },
        { label: 'سناب شات', emoji: '👻', color: 'from-yellow-400 to-amber-500' },
      ].map((link, i) => (
        <button key={i} className={`w-full py-3.5 px-4 bg-gradient-to-r ${link.color} rounded-2xl text-white font-bold hover:scale-105 transition-transform shadow-lg flex items-center justify-center gap-2`}>
          <span>{link.emoji}</span> {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 18: Corporate
const Design18 = () => (
  <div className="min-h-full bg-slate-50 flex flex-col items-center justify-center p-6">
    <div className="w-20 h-20 rounded-lg bg-blue-600 mb-4 flex items-center justify-center">
      <Briefcase className="text-white" size={32} />
    </div>
    <h2 className="text-xl font-semibold text-slate-800 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>شركة التقدم</h2>
    <p className="text-slate-500 text-sm mb-6">حلول أعمال متكاملة</p>
    <div className="w-full max-w-xs space-y-2">
      {[
        { icon: Globe, label: 'الموقع الرسمي' },
        { icon: Mail, label: 'تواصل معنا' },
        { icon: Linkedin, label: 'لينكد إن' },
        { icon: Phone, label: 'اتصل بنا' },
      ].map((link, i) => (
        <button key={i} className="w-full py-3 px-4 bg-white border border-slate-200 rounded-lg text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-all font-medium flex items-center gap-3">
          <link.icon size={18} />
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 19: Artist Portfolio
const Design19 = () => (
  <div className="min-h-full bg-neutral-900 flex flex-col items-center justify-center p-6 relative">
    <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
    <div className="relative">
      <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/20 mb-4">
        <div className="w-full h-full bg-gradient-to-br from-rose-400 to-purple-600" />
      </div>
      <Sparkles className="absolute -top-1 -right-1 text-yellow-400" size={20} />
    </div>
    <h2 className="text-2xl font-light text-white mb-1 italic" style={{ fontFamily: 'Playfair Display, serif' }}>هند الفنانة</h2>
    <p className="text-neutral-400 text-sm mb-6">فن . تصوير . إبداع</p>
    <div className="w-full max-w-xs space-y-3">
      {[
        { icon: Palette, label: 'معرض الأعمال' },
        { icon: Camera, label: 'صوري' },
        { icon: ShoppingBag, label: 'المتجر' },
        { icon: Mail, label: 'للتواصل' },
      ].map((link, i) => (
        <button key={i} className="w-full py-3.5 px-4 bg-white/5 backdrop-blur border border-white/10 rounded-xl text-white hover:bg-white/10 hover:border-white/20 transition-all font-light flex items-center justify-center gap-3">
          <link.icon size={18} className="text-rose-400" />
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

// Design 20: Social Media Style
const Design20 = () => (
  <div className="min-h-full bg-gradient-to-b from-gray-900 to-black flex flex-col items-center justify-center p-6">
    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-1 mb-4">
      <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-3xl">
        👨‍💻
      </div>
    </div>
    <h2 className="text-xl font-bold text-white mb-0.5">@tech_omar</h2>
    <p className="text-gray-400 text-sm mb-1">100K+ متابع</p>
    <div className="flex gap-1 mb-6">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
      ))}
    </div>
    <div className="w-full max-w-xs space-y-2">
      {[
        { icon: Instagram, label: 'انستقرام', color: 'from-purple-500 to-pink-500' },
        { icon: Twitter, label: 'تويتر', color: 'from-blue-400 to-cyan-400' },
        { icon: Youtube, label: 'يوتيوب', color: 'from-red-500 to-red-600' },
        { icon: Send, label: 'تيليجرام', color: 'from-blue-500 to-blue-600' },
      ].map((link, i) => (
        <button key={i} className={`w-full py-3 px-4 bg-gradient-to-r ${link.color} rounded-xl text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2`}>
          <link.icon size={18} />
          {link.label}
        </button>
      ))}
    </div>
  </div>
);

const designs = [
  { id: 1, name: "بسيط ونظيف", component: Design1, category: "minimal" },
  { id: 2, name: "توهج متدرج", component: Design2, category: "gradient" },
  { id: 3, name: "نيون داكن", component: Design3, category: "dark" },
  { id: 4, name: "باستيل ناعم", component: Design4, category: "pastel" },
  { id: 5, name: "زجاجي", component: Design5, category: "glass" },
  { id: 6, name: "بروتاليست", component: Design6, category: "brutalist" },
  { id: 7, name: "كلاسيكي", component: Design7, category: "retro" },
  { id: 8, name: "ذهبي فاخر", component: Design8, category: "luxury" },
  { id: 9, name: "سايبربانك", component: Design9, category: "cyber" },
  { id: 10, name: "طبيعي", component: Design10, category: "nature" },
  { id: 11, name: "بطاقات 3D", component: Design11, category: "3d" },
  { id: 12, name: "صحفي", component: Design12, category: "editorial" },
  { id: 13, name: "شبكة بينتو", component: Design13, category: "bento" },
  { id: 14, name: "جزر عائمة", component: Design14, category: "floating" },
  { id: 15, name: "حدود متحركة", component: Design15, category: "animated" },
  { id: 16, name: "أحادي اللون", component: Design16, category: "mono" },
  { id: 17, name: "مرح وممتع", component: Design17, category: "fun" },
  { id: 18, name: "رسمي", component: Design18, category: "corporate" },
  { id: 19, name: "فني", component: Design19, category: "artist" },
  { id: 20, name: "سوشيال ميديا", component: Design20, category: "social" },
];

export default function Home() {
  const [selectedDesign, setSelectedDesign] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openPreview = (id: number) => {
    setSelectedDesign(id);
    setCurrentIndex(designs.findIndex(d => d.id === id));
  };

  const navigatePreview = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % designs.length 
      : (currentIndex - 1 + designs.length) % designs.length;
    setCurrentIndex(newIndex);
    setSelectedDesign(designs[newIndex].id);
  };

  const SelectedComponent = selectedDesign ? designs.find(d => d.id === selectedDesign)?.component : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(120,80,200,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(200,80,120,0.1),transparent_50%)]" />
      
      {/* Header */}
      <header className="relative z-10 py-12 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-pink-200 mb-4" style={{ fontFamily: 'Cairo, sans-serif' }}>
            لينك
          </h1>
          <p className="text-purple-200/70 text-lg md:text-xl max-w-xl mx-auto" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            20 تصميم مختلف لصفحة الروابط الشخصية
          </p>
        </motion.div>
      </header>

      {/* Designs Grid */}
      <main className="relative z-10 px-4 pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {designs.map((design, index) => {
            const DesignComponent = design.component;
            return (
              <motion.div
                key={design.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group cursor-pointer"
                onClick={() => openPreview(design.id)}
                data-testid={`card-design-${design.id}`}
              >
                <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1">
                  {/* Preview */}
                  <div className="aspect-[9/16] overflow-hidden">
                    <div className="w-full h-full transform scale-100 origin-top">
                      <DesignComponent />
                    </div>
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="text-white">
                      <div className="text-xs text-purple-300 mb-1">#{design.id}</div>
                      <div className="font-bold text-sm" style={{ fontFamily: 'Cairo, sans-serif' }}>{design.name}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* Modal Preview */}
      <AnimatePresence>
        {selectedDesign && SelectedComponent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedDesign(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedDesign(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-50"
              data-testid="button-close-preview"
            >
              <X size={32} />
            </button>

            {/* Navigation */}
            <button
              onClick={(e) => { e.stopPropagation(); navigatePreview('prev'); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors z-50 p-2"
              data-testid="button-prev-design"
            >
              <ChevronRight size={40} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); navigatePreview('next'); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors z-50 p-2"
              data-testid="button-next-design"
            >
              <ChevronLeft size={40} />
            </button>

            {/* Phone Frame */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative"
            >
              {/* Design Info */}
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
                <div className="text-purple-400 text-sm mb-1">تصميم #{selectedDesign}</div>
                <div className="text-white text-xl font-bold" style={{ fontFamily: 'Cairo, sans-serif' }}>
                  {designs.find(d => d.id === selectedDesign)?.name}
                </div>
              </div>

              {/* Phone */}
              <div className="w-[320px] h-[640px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl border-4 border-gray-800">
                <div className="w-full h-full rounded-[2.5rem] overflow-hidden bg-white relative">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-10" />
                  
                  {/* Content */}
                  <div className="w-full h-full overflow-auto scrollbar-hide">
                    <SelectedComponent />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
