import { useState } from "react";
import { useLocation } from "wouter";

import gallery1 from "@assets/stock_images/makeup_beauty_cosmet_afe6516a.jpg";
import gallery2 from "@assets/stock_images/makeup_beauty_cosmet_2b7eb3ad.jpg";
import gallery3 from "@assets/stock_images/makeup_beauty_cosmet_0d9f8a32.jpg";
import gallery4 from "@assets/stock_images/makeup_beauty_cosmet_299f0fb6.jpg";
import gallery5 from "@assets/stock_images/makeup_beauty_cosmet_1b6a09d4.jpg";
import gallery6 from "@assets/stock_images/makeup_beauty_cosmet_700aeddb.jpg";
import gallery7 from "@assets/stock_images/nail_art_manicure_be_d05c6eef.jpg";
import gallery8 from "@assets/stock_images/nail_art_manicure_be_9cc12442.jpg";
import gallery9 from "@assets/stock_images/nail_art_manicure_be_d71c42cb.jpg";
import gallery10 from "@assets/stock_images/hair_styling_hairdre_b2a3f2bd.jpg";
import gallery11 from "@assets/stock_images/hair_styling_hairdre_532a6479.jpg";
import gallery12 from "@assets/stock_images/hair_styling_hairdre_be97750a.jpg";

const images = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7, gallery8, gallery9, gallery10, gallery11, gallery12];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [, setLocation] = useLocation();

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
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className="aspect-square rounded-2xl overflow-hidden hover:opacity-90 transition-opacity"
                data-testid={`image-${i}`}
              >
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {selectedImage !== null && (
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
            <div className="w-full max-w-sm aspect-square rounded-2xl overflow-hidden">
              <img src={images[selectedImage]} alt="Preview" className="w-full h-full object-cover" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
