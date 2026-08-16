"use client";

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';

// Leaflet requires window, so we must dynamically import the components that use it
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false });

export default function InteractiveMap() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Fix leaflet marker icon issues in Next.js
    import('leaflet').then((L) => {
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      });
    });
  }, []);

  if (!isMounted) return <div className="w-full h-full bg-[#111] animate-pulse rounded-2xl"></div>;

  return (
    <MapContainer center={[6.4385, 7.5085]} zoom={15} style={{ height: '100%', width: '100%', borderRadius: '1rem', zIndex: 0 }}>
      {/* Dark mode map tiles via CartoDB Dark Matter */}
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      <Marker position={[6.4385, 7.5085]}>
        <Popup>
          <div className="bg-[#0A0A0A] text-white p-2 rounded border border-[#E8B923]/30">
            <h3 className="font-serif font-bold text-[#E8B923]">Okpara Square Main Stage</h3>
            <p className="text-xs">Opening Ceremony & Royal Parades</p>
          </div>
        </Popup>
      </Marker>
      <Marker position={[6.4400, 7.5100]}>
        <Popup>
          <div className="bg-[#0A0A0A] text-white p-2 rounded border border-[#E8B923]/30">
            <h3 className="font-serif font-bold text-[#E8B923]">Food Pavilion</h3>
            <p className="text-xs">Traditional Cuisine Vendors</p>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
