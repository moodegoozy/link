import { useState } from "react";
import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";
import MapView from "@/components/MapView";
import { useProviders } from "@/hooks/useProviders";

import avatar1 from "@assets/stock_images/professional_woman_p_6e3db3c1.jpg";
import avatar2 from "@assets/stock_images/professional_woman_p_614c779d.jpg";
import avatar3 from "@assets/stock_images/professional_woman_p_66edbd60.jpg";
import avatar4 from "@assets/stock_images/professional_woman_p_ce4cba0b.jpg";
import avatar5 from "@assets/stock_images/professional_woman_p_32c302b0.jpg";
import avatar6 from "@assets/stock_images/professional_woman_p_f203e464.jpg";

const defaultAvatars = [avatar1, avatar2, avatar3, avatar4, avatar5, avatar6];

const mockProviderLocations = [
  { lat: 24.7136, lng: 46.6753 },
  { lat: 24.7200, lng: 46.6800 },
  { lat: 24.7050, lng: 46.6700 },
  { lat: 24.7180, lng: 46.6650 },
  { lat: 24.7080, lng: 46.6850 },
  { lat: 24.7250, lng: 46.6780 },
];

export default function Nearby() {
  const [, setLocation] = useLocation();
  const [showMap, setShowMap] = useState(true);
  const { data: providersData, isLoading } = useProviders();

  const mapProviders = providersData?.map((p: any, i: number) => ({
    id: p.id,
    name: p.businessName,
    specialty: p.category,
    lat: mockProviderLocations[i % mockProviderLocations.length].lat,
    lng: mockProviderLocations[i % mockProviderLocations.length].lng,
  })) || [];

  return (
    <div className="app-container" data-testid="nearby-screen">
      <div className="min-h-screen bg-[#F5F0EB] pb-24">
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
            <div className="flex-1">
              <h1 className="text-lg font-bold text-[#5D4E4E]">القريبات منكِ</h1>
              <p className="text-xs text-[#8B7B7B]">بناءً على موقعك الحالي</p>
            </div>
            <button 
              onClick={() => setShowMap(!showMap)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                showMap ? "bg-[#C8929B] text-white" : "bg-[#F5E6E8] text-[#C8929B]"
              }`}
              data-testid="button-toggle-map"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </button>
          </div>
        </div>

        {showMap && (
          <div className="p-4">
            <MapView
              providers={mapProviders}
              height="250px"
              onProviderClick={(id) => setLocation(`/provider/${id}`)}
            />
          </div>
        )}

        <div className="p-4">
          <p className="text-sm text-[#8B7B7B] mb-4">
            {isLoading ? "جاري البحث..." : `${providersData?.length || 0} مقدمات خدمة بالقرب منكِ`}
          </p>
          
          <div className="space-y-4">
            {isLoading ? (
              <div className="text-center py-8 text-[#8B7B7B]">جاري التحميل...</div>
            ) : providersData && providersData.length > 0 ? (
              providersData.map((provider: any, index: number) => (
                <button
                  key={provider.id}
                  onClick={() => setLocation(`/provider/${provider.id}`)}
                  className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-right"
                  data-testid={`provider-${provider.id}`}
                >
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-[#C8929B] to-[#B5838D]">
                      {provider.imageUrl ? (
                        <img src={provider.imageUrl} alt={provider.businessName} className="w-full h-full object-cover" />
                      ) : (
                        <img src={defaultAvatars[index % defaultAvatars.length]} alt={provider.businessName} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold text-[#5D4E4E]">{provider.businessName}</h3>
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-medium text-[#5D4E4E]">{provider.rating}</span>
                          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                      </div>
                      <p className="text-sm text-[#8B7B7B] mb-2">{provider.category}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#A99999] flex items-center gap-1 bg-[#F5F0EB] px-2 py-1 rounded-lg">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          {provider.city}
                        </span>
                        <span className="text-[#C8929B] font-bold text-sm">{provider.reviewCount} تقييم</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center py-8 text-[#8B7B7B]">لا توجد مقدمات خدمة</div>
            )}
          </div>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
