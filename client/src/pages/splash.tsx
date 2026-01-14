import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { providers as providersApi } from "@/lib/api";

export default function Splash() {
  const [, setLocation] = useLocation();
  const { user, loading } = useAuth();

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (loading) return;
      
      if (user) {
        if (user.role === "provider") {
          try {
            await providersApi.getMyProfile();
            setLocation("/provider-dashboard");
          } catch {
            setLocation("/join-provider");
          }
        } else {
          setLocation("/home");
        }
      } else {
        setLocation("/welcome");
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [setLocation, user, loading]);

  return (
    <div className="app-container" data-testid="splash-screen">
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#FDF2F4] via-white to-[#F5F0EB]">
        <div className="flex flex-col items-center fade-in">
          <div className="w-32 h-32 rounded-[2rem] overflow-hidden shadow-xl shadow-[#E8B4B8]/30 mb-6 float">
            <img
              src="/logo.png"
              alt="لينك"
              className="w-full h-full object-cover"
            />
          </div>
          
          <h1 className="text-4xl font-bold text-[#5D4E4E] mb-2 tracking-wide">لينك</h1>
          <p className="text-[#8B7B7B] text-lg">خدماتك بين يديك</p>
          
          <div className="mt-12 flex gap-2">
            <div className="w-2 h-2 rounded-full bg-[#E8B4B8] pulse-soft" style={{ animationDelay: '0s' }}></div>
            <div className="w-2 h-2 rounded-full bg-[#E8B4B8] pulse-soft" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 rounded-full bg-[#E8B4B8] pulse-soft" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
