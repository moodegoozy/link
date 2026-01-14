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
          <div className="w-28 h-28 rounded-[2rem] bg-gradient-to-br from-[#E8B4B8] to-[#D4979C] flex items-center justify-center shadow-xl shadow-[#E8B4B8]/30 mb-6 float">
            <svg className="w-14 h-14 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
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
