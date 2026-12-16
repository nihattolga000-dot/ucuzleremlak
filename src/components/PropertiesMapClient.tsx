'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import Link from 'next/link';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapProperty {
  id: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  status: string;
  type: string;
  bedrooms: string;
  area: number;
  coverImage: string;
  mapLocation: string;
}

export default function PropertiesMapClient({ properties }: { properties: MapProperty[] }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const propertiesWithCoords = properties
    .map((p) => {
      if (!p.mapLocation || !p.mapLocation.includes(',')) return null;
      const [latStr, lngStr] = p.mapLocation.split(',');
      const lat = parseFloat(latStr);
      const lng = parseFloat(lngStr);
      if (isNaN(lat) || isNaN(lng)) return null;
      return { ...p, lat, lng };
    })
    .filter(Boolean) as (MapProperty & { lat: number; lng: number })[];

  // Kayseri merkez varsayılan
  const defaultCenter: [number, number] =
    propertiesWithCoords.length > 0
      ? [propertiesWithCoords[0].lat, propertiesWithCoords[0].lng]
      : [38.7312, 35.4787];

  if (!mounted) {
    return (
      <div className="h-[600px] w-full bg-slate-100 animate-pulse rounded-2xl flex items-center justify-center text-slate-400">
        Harita yükleniyor...
      </div>
    );
  }

  return (
    <div className="h-[600px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative z-0">
      <MapContainer center={defaultCenter} zoom={12} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {propertiesWithCoords.map((p) => {
          const currencySymbol = p.currency === 'TRY' ? 'TL' : p.currency === 'USD' ? '$' : '€';
          return (
            <Marker key={p.id} position={[p.lat, p.lng]}>
              <Popup minWidth={240}>
                <div className="space-y-2 font-sans">
                  {p.coverImage && (
                    <img
                      src={p.coverImage}
                      alt={p.title}
                      className="w-full h-28 object-cover rounded-lg"
                    />
                  )}
                  <div className="text-xs font-bold text-[#b70011]">
                    {p.price.toLocaleString('tr-TR')} {currencySymbol}
                  </div>
                  <div className="font-bold text-slate-900 text-xs line-clamp-2">{p.title}</div>
                  <div className="text-[11px] text-slate-500">
                    {p.bedrooms} · {p.area} m² · {p.status}
                  </div>
                  <Link
                    href={`/properties/${p.id}`}
                    className="block text-center bg-[#b70011] text-white text-xs font-semibold py-1.5 rounded-lg hover:bg-rose-700 transition-colors"
                  >
                    İlanı İncele
                  </Link>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
