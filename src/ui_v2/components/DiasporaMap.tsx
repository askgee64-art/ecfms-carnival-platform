"use client";
import React, { useState } from 'react';
import { Globe, MapPin, Plane, ShieldCheck, Sparkles, Navigation } from 'lucide-react';

interface Chapter {
  city: string;
  country: string;
  delegates: string;
  hub: string;
  coords: { x: number; y: number };
  description: string;
}

export const DiasporaMap: React.FC = () => {
  const chapters: Chapter[] = [
    { city: 'Enugu', country: 'Nigeria', delegates: '250,000+', hub: 'Host Headquarters', coords: { x: 52, y: 56 }, description: 'Central Carnival Arena & Cultural Capital' },
    { city: 'Lagos', country: 'Nigeria', delegates: '80,000+', hub: 'West Africa Hub', coords: { x: 49, y: 56 }, description: 'Business & Maritime Delegations' },
    { city: 'London', country: 'United Kingdom', delegates: '35,000+', hub: 'European HQ', coords: { x: 48, y: 32 }, description: 'UK Igbo Union & Royal Highlife Ensembles' },
    { city: 'Atlanta', country: 'United States', delegates: '28,000+', hub: 'Americas Hub', coords: { x: 26, y: 40 }, description: 'North American Igbo Congress Contingent' },
    { city: 'Houston', country: 'United States', delegates: '32,000+', hub: 'Texas Union', coords: { x: 23, y: 43 }, description: 'Medical & Energy Industry Leaders' },
    { city: 'Toronto', country: 'Canada', delegates: '18,000+', hub: 'Canadian Chapter', coords: { x: 26, y: 32 }, description: 'Youth Cultural Ambassadors' },
    { city: 'Johannesburg', country: 'South Africa', delegates: '22,000+', hub: 'Southern Africa Hub', coords: { x: 55, y: 78 }, description: 'Southern Africa Igbo Union' },
    { city: 'Beijing', country: 'China', delegates: '12,000+', hub: 'Asia Pacific Chapter', coords: { x: 80, y: 42 }, description: 'Trade & Manufacturing Guilds' },
  ];

  const [selectedChapter, setSelectedChapter] = useState<Chapter>(chapters[0]);

  return (
    <section id="map" className="relative z-10 bg-black py-24 text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-950/30 px-4 py-1 text-xs font-semibold text-[#E8B923] uppercase tracking-widest mb-3">
            <Globe className="h-3.5 w-3.5" />
            <span>50+ Countries • 7 Continents</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-100 tracking-tight">
            Global Diaspora <br />
            <span className="bg-gradient-to-r from-[#E8B923] via-amber-400 to-amber-600 bg-clip-text text-transparent">
              Carnival Chapter Map
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-stone-400 font-light">
            From Coal City to London, Atlanta, and Tokyo—Igbo communities worldwide are uniting for the December 2026 pilgrimage.
          </p>
        </div>

        {/* Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          
          {/* Interactive Visual World Canvas */}
          <div className="lg:col-span-2 relative h-96 sm:h-[450px] rounded-3xl border border-[#E8B923]/30 bg-stone-950 p-6 overflow-hidden flex items-center justify-center">
            {/* World Grid Texture */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#E8B923_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />

            {/* Glowing Connection Lines SVG */}
            <svg className="absolute inset-0 h-full w-full pointer-events-none">
              {chapters.map((ch, idx) => {
                if (idx === 0) return null;
                const hq = chapters[0];
                return (
                  <line
                    key={ch.city}
                    x1={`${hq.coords.x}%`}
                    y1={`${hq.coords.y}%`}
                    x2={`${ch.coords.x}%`}
                    y2={`${ch.coords.y}%`}
                    stroke="#E8B923"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    className="opacity-40 animate-pulse"
                  />
                );
              })}
            </svg>

            {/* Pins */}
            {chapters.map((ch) => {
              const isSelected = selectedChapter.city === ch.city;
              return (
                <button
                  key={ch.city}
                  onClick={() => setSelectedChapter(ch)}
                  style={{ top: `${ch.coords.y}%`, left: `${ch.coords.x}%` }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-20 focus:outline-none"
                >
                  <div className={`relative flex items-center justify-center transition-all ${
                    isSelected ? 'scale-125' : 'hover:scale-110'
                  }`}>
                    {isSelected && (
                      <span className="absolute h-8 w-8 animate-ping rounded-full bg-[#E8B923]/50" />
                    )}
                    <div className={`flex h-7 w-7 items-center justify-center rounded-full border shadow-lg ${
                      isSelected
                        ? 'bg-[#E8B923] text-black border-white'
                        : 'bg-black text-[#E8B923] border-[#E8B923]'
                    }`}>
                      <MapPin className="h-4 w-4" />
                    </div>
                  </div>
                  <span className={`mt-1 block text-[10px] font-bold tracking-wider uppercase whitespace-nowrap rounded-md px-1.5 py-0.5 backdrop-blur-md border ${
                    isSelected
                      ? 'bg-[#E8B923] text-black border-white'
                      : 'bg-black/80 text-amber-100 border-white/10'
                  }`}>
                    {ch.city}
                  </span>
                </button>
              );
            })}

            <div className="absolute bottom-4 left-4 text-xs text-amber-200/80 bg-black/60 px-3 py-1.5 rounded-xl border border-white/10 backdrop-blur-md">
               Direct flights arriving at Akanu Ibiam International Airport, Enugu (ENU)
            </div>
          </div>

          {/* Selected Chapter Details Panel */}
          <div className="rounded-3xl border border-[#E8B923]/40 bg-gradient-to-b from-stone-900 to-black p-8 text-white shadow-2xl">
            <div className="flex items-center space-x-2 text-xs font-bold text-[#E8B923] uppercase tracking-wider mb-2">
              <Navigation className="h-4 w-4" />
              <span>Delegation Information</span>
            </div>

            <h3 className="font-serif text-3xl font-extrabold text-amber-100 mb-1">
              {selectedChapter.city}
            </h3>
            <span className="text-sm font-semibold text-amber-400 block mb-4">
              {selectedChapter.country} • {selectedChapter.hub}
            </span>

            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed mb-6">
              {selectedChapter.description}
            </p>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-400">Registered Delegates:</span>
                <span className="font-serif font-bold text-[#E8B923]">{selectedChapter.delegates}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-400">Destination Airport:</span>
                <span className="font-semibold text-white">Akanu Ibiam Int. (ENU)</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-400">Official Charter Flights:</span>
                <span className="text-emerald-400 font-semibold">Available via Air Peace</span>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <button
                onClick={() => {
                  const el = document.getElementById('sponsors');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-[#E8B923] py-3 text-xs font-bold uppercase text-black shadow-lg shadow-[#E8B923]/25"
              >
                <Plane className="h-4 w-4" />
                <span>View Airport & Partner Info</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
