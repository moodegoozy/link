import { useState } from "react";
import { useLocation } from "wouter";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [, setLocation] = useLocation();
  const images = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="app-container" data-testid="gallery-screen">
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
            <h1 className="text-lg font-bold text-[#5D4E4E]">معرض الصور</h1>
          </div>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-3 gap-2">
            {images.map((i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className="aspect-square rounded-2xl bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8] overflow-hidden hover:opacity-90 transition-opacity"
                data-testid={`image-${i}`}
              />
            ))}
          </div>
        </div>

        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
              data-testid="button-close-preview"
            >
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="w-full max-w-sm aspect-square rounded-2xl bg-gradient-to-br from-[#FADDE1] to-[#E8B4B8]" />
          </div>
        )}
      </div>
    </div>
  );
}
