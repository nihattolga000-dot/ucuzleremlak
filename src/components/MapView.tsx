'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface Props {
  lat?: number;
  lng?: number;
  searchQuery?: string;
}

function FlyTo({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], 15);
  }, [lat, lng, map]);
  return null;
}

function SearchAndFly({ query, setPos, setBoundary }: any) {
  const map = useMap();
  useEffect(() => {
    if (!query) return;
    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&polygon_geojson=1`)
      .then(r => r.json())
      .then(data => {
        if (data?.[0]) {
          const lat = parseFloat(data[0].lat);
          const lng = parseFloat(data[0].lon);
          map.flyTo([lat, lng], 15);
          setPos({ lat, lng });
          if (data[0].geojson) setBoundary(data[0].geojson);
        }
      });
  }, [query, map, setPos, setBoundary]);
  return null;
}

export default function MapView({ lat, lng, searchQuery }: Props) {
  const [pos, setPos] = useState<{ lat: number; lng: number } | null>(
    lat && lng ? { lat, lng } : null
  );
  const [boundary, setBoundary] = useState<any>(null);
  const center: [number, number] = pos ? [pos.lat, pos.lng] : [39.92077, 32.85411];

  return (
    <div className="h-[420px] w-full rounded-lg overflow-hidden border border-zinc-200 relative z-0">
      <MapContainer center={center} zoom={lat && lng ? 15 : 6} scrollWheelZoom style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution="&copy; Google Maps"
          url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
          maxZoom={20}
        />
        {boundary && (
          <GeoJSON
            key={JSON.stringify(boundary)}
            data={boundary}
            style={{ color: '#0059ab', weight: 3, fillOpacity: 0.1 }}
          />
        )}
        {pos && <Marker position={[pos.lat, pos.lng]} />}
        {pos && <FlyTo lat={pos.lat} lng={pos.lng} />}
        {!pos && searchQuery && <SearchAndFly query={searchQuery} setPos={setPos} setBoundary={setBoundary} />}
      </MapContainer>
    </div>
  );
}
