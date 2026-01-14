import { useState } from "react";
import { useLocation } from "wouter";

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "فشل تسجيل الدخول");
        return;
      }

      localStorage.setItem("adminSessionId", data.sessionId);
      localStorage.setItem("adminData", JSON.stringify(data.admin));
      setLocation("/admin/dashboard");
    } catch (err) {
      setError("حدث خطأ في الاتصال");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0EB] to-[#EDE8E3] flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-[#C8929B]/20">
          <div className="text-center mb-8">
            <div className="w-24 h-24 rounded-2xl overflow-hidden mx-auto mb-4 shadow-lg">
              <img
                src="/logo.png"
                alt="لينك"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-2xl font-bold text-[#2C2C2C]">لينك - لوحة التحكم</h1>
            <p className="text-[#7A7A7A] mt-2">تسجيل دخول المدير</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm text-center">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-[#5A5A5A] mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#C8929B]/30 focus:border-[#C8929B] focus:ring-2 focus:ring-[#C8929B]/20 outline-none transition bg-[#F5F0EB]"
                placeholder="admin@link.sa"
                required
                data-testid="input-email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#5A5A5A] mb-2">
                كلمة المرور
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#C8929B]/30 focus:border-[#C8929B] focus:ring-2 focus:ring-[#C8929B]/20 outline-none transition bg-[#F5F0EB]"
                placeholder="••••••••"
                required
                data-testid="input-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-l from-[#C8929B] to-[#B5838D] text-white py-3 rounded-xl font-medium hover:opacity-90 transition disabled:opacity-50 shadow-md"
              data-testid="button-login"
            >
              {loading ? "جاري الدخول..." : "تسجيل الدخول"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setLocation("/")}
              className="text-sm text-[#7A7A7A] hover:text-[#C8929B] transition"
              data-testid="button-back"
            >
              العودة للتطبيق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
