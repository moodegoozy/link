import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const pinkIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const userIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface Provider {
  id: string;
  name: string;
  specialty: string;
  lat: number;
  lng: number;
}

interface MapViewProps {
  providers?: Provider[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  onProviderClick?: (id: string) => void;
}

function LocationMarker() {
  const [position, setPosition] = useState<[number, number] | null>(null);
  const map = useMap();

  useEffect(() => {
    map.locate().on("locationfound", function (e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
      map.flyTo(e.latlng, map.getZoom());
    });
  }, [map]);

  return position === null ? null : (
    <Marker position={position} icon={userIcon}>
      <Popup>
        <div className="text-center font-tajawal">
          <span className="text-[#5D4E4E] font-medium">موقعك الحالي</span>
        </div>
      </Popup>
    </Marker>
  );
}

export default function MapView({
  providers = [],
  center = [24.7136, 46.6753],
  zoom = 12,
  height = "300px",
  onProviderClick,
}: MapViewProps) {
  return (
    <div style={{ height, width: "100%" }} className="rounded-2xl overflow-hidden shadow-md">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker />
        {providers.map((provider) => (
          <Marker
            key={provider.id}
            position={[provider.lat, provider.lng]}
            icon={pinkIcon}
            eventHandlers={{
              click: () => onProviderClick?.(provider.id),
            }}
          >
            <Popup>
              <div className="text-right font-tajawal p-1 min-w-[120px]">
                <h3 className="font-bold text-[#5D4E4E] text-sm">{provider.name}</h3>
                <p className="text-xs text-[#8B7B7B]">{provider.specialty}</p>
                <button
                  onClick={() => onProviderClick?.(provider.id)}
                  className="mt-2 w-full py-1 px-2 rounded-lg bg-[#E8B4B8] text-white text-xs font-medium"
                >
                  عرض الملف
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
