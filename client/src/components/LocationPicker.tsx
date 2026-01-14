import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import L from "leaflet";

const pinkIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface LocationPickerProps {
  value?: { lat: number; lng: number } | null;
  onChange: (location: { lat: number; lng: number }) => void;
  height?: string;
}

function LocationMarker({ position, setPosition }: { 
  position: { lat: number; lng: number } | null;
  setPosition: (pos: { lat: number; lng: number }) => void;
}) {
  const map = useMapEvents({
    click(e) {
      setPosition({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });

  return position ? <Marker position={[position.lat, position.lng]} icon={pinkIcon} /> : null;
}

function LocateButton({ onLocate }: { onLocate: (pos: { lat: number; lng: number }) => void }) {
  const map = useMap();
  const [locating, setLocating] = useState(false);

  const handleLocate = () => {
    setLocating(true);
    map.locate().on("locationfound", function (e) {
      const pos = { lat: e.latlng.lat, lng: e.latlng.lng };
      onLocate(pos);
      map.flyTo(e.latlng, 15);
      setLocating(false);
    }).on("locationerror", function () {
      setLocating(false);
      alert("تعذر تحديد موقعك. تأكدي من تفعيل خدمة الموقع.");
    });
  };

  return (
    <button
      onClick={handleLocate}
      disabled={locating}
      className="absolute top-3 left-3 z-[1000] bg-white px-3 py-2 rounded-xl shadow-md flex items-center gap-2 text-sm font-medium text-[#5D4E4E] hover:bg-[#F5F0EB] transition-colors disabled:opacity-50"
      type="button"
    >
      {locating ? (
        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
        </svg>
      ) : (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )}
      {locating ? "جاري التحديد..." : "موقعي الحالي"}
    </button>
  );
}

export default function LocationPicker({ value, onChange, height = "250px" }: LocationPickerProps) {
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(value || null);
  const defaultCenter: [number, number] = [24.7136, 46.6753];

  useEffect(() => {
    if (position) {
      onChange(position);
    }
  }, [position]);

  return (
    <div className="relative">
      <div style={{ height }} className="rounded-2xl overflow-hidden shadow-md border-2 border-[#E8DDD4]">
        <MapContainer
          center={position ? [position.lat, position.lng] : defaultCenter}
          zoom={position ? 15 : 10}
          style={{ height: "100%", width: "100%" }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker position={position} setPosition={setPosition} />
          <LocateButton onLocate={setPosition} />
        </MapContainer>
      </div>
      
      <p className="text-xs text-[#8B7B7B] mt-2 text-center">
        {position 
          ? `الموقع المحدد: ${position.lat.toFixed(5)}, ${position.lng.toFixed(5)}`
          : "اضغطي على الخريطة لتحديد موقعك أو استخدمي زر \"موقعي الحالي\""
        }
      </p>
    </div>
  );
}
