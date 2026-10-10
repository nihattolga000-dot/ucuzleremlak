'use client';

import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet marker icons not showing in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapPickerProps {
  onLocationSelect: (lat: number, lng: number, address?: string) => void;
  initialLat?: number;
  initialLng?: number;
  searchQuery?: string;
}

function LocationMarker({ position, setPosition, onLocationSelect, setBoundary, ignoreSearchRef }: any) {
  useMapEvents({
    click(e) {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;
      setPosition(e.latlng);
      if (setBoundary) setBoundary(null); // Manuel tıklamada sınır çizgisini kaldır
      
      // Ters coğrafi kodlama (Reverse Geocoding)
      fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.display_name) {
            // "Türkiye" yazısını veya posta kodunu çıkararak daha temiz bir adres elde edebiliriz
            // Ancak en detaylısı display_name'dir. (Bina, Sokak, Mahalle, İlçe, İl)
            let fullAddress = data.display_name;
            const parts = fullAddress.split(', ');
            // Genelde son parça ülke ("Türkiye"), sondan bir önceki posta kodu olabilir.
            if (parts[parts.length - 1] === 'Türkiye') {
               parts.pop(); // ülkeyi çıkar
            }
            // Posta kodunu da çıkaralım (5 haneli rakamsa)
            if (parts.length > 0 && /^\d{5}$/.test(parts[parts.length - 1])) {
               parts.pop();
            }
            
            const finalStr = parts.join(', ');
            if (ignoreSearchRef) ignoreSearchRef.current = finalStr;
            onLocationSelect(lat, lng, finalStr);
          } else {
            onLocationSelect(lat, lng);
          }
        })
        .catch(err => {
          console.error('Reverse geocoding error:', err);
          onLocationSelect(lat, lng);
        });
    },
  });

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

function MapUpdater({ searchQuery, setPosition, onLocationSelect, setBoundary, ignoreSearchRef }: any) {
  const map = useMap();
  
  useEffect(() => {
    if (!searchQuery || searchQuery.length < 3) return;
    
    // Eğer metin, kullanıcının az önce haritaya tıklayarak seçtiği metinse arama yapma
    if (ignoreSearchRef && ignoreSearchRef.current === searchQuery) return;
    
    const delayDebounceFn = setTimeout(() => {
      fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&polygon_geojson=1`)
        .then(res => res.json())
        .then(data => {
          if (data && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lng = parseFloat(data[0].lon);
            map.flyTo([lat, lng], 15);
            setPosition({ lat, lng });
            onLocationSelect(lat, lng);
            if (data[0].geojson) {
              setBoundary(data[0].geojson);
            } else {
              setBoundary(null);
            }
          }
        })
        .catch(err => console.error("Geocoding error:", err));
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, map, setPosition, onLocationSelect, setBoundary]);

  return null;
}

export default function MapPicker({ onLocationSelect, initialLat, initialLng, searchQuery }: MapPickerProps) {
  const [position, setPosition] = useState<{lat: number, lng: number} | null>(
    initialLat && initialLng ? { lat: initialLat, lng: initialLng } : null
  );
  const [boundary, setBoundary] = useState<any>(null);
  const ignoreSearchRef = useRef<string | null>(null);
  
  // Default to Ankara/Turkey if no initial location
  const center: [number, number] = initialLat && initialLng ? [initialLat, initialLng] : [39.92077, 32.85411];

  return (
    <div className="h-[300px] w-full rounded-lg overflow-hidden border border-zinc-700 relative z-0">
      <MapContainer center={center} zoom={6} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; Google Maps'
          url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
          maxZoom={20}
        />
        {boundary && (
          <GeoJSON 
            key={JSON.stringify(boundary)} 
            data={boundary} 
            style={{ color: '#e11d48', weight: 3, fillOpacity: 0.15 }} 
          />
        )}
        <MapUpdater searchQuery={searchQuery} setPosition={setPosition} onLocationSelect={onLocationSelect} setBoundary={setBoundary} ignoreSearchRef={ignoreSearchRef} />
        <LocationMarker position={position} setPosition={setPosition} onLocationSelect={onLocationSelect} setBoundary={setBoundary} ignoreSearchRef={ignoreSearchRef} />
      </MapContainer>
    </div>
  );
}
