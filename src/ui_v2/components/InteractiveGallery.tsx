"use client";
import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/carnivalData';
import { GalleryItem } from '../types';
import { Camera, MapPin, Maximize2, X, Sparkles } from 'lucide-react';

export const InteractiveGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  const tabs = ['All', 'Masquerades', 'Music & Dance', 'Fashion', 'Culinary', 'Heritage Sites'];

  const filteredItems =
    activeTab === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="gallery" className="relative z-10 bg-black py-24 text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-950/30 px-4 py-1 text-xs font-semibold text-[#E8B923] uppercase tracking-widest mb-3">
            <Camera className="h-3.5 w-3.5" />
            <span>Museum-Grade Visual Archives</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-100 tracking-tight">
            The Living Cultural <br />
            <span className="bg-gradient-to-r from-[#E8B923] via-amber-400 to-amber-600 bg-clip-text text-transparent">
              Visual Gallery
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-stone-400 font-light">
            Capturing the regal splendor of Igbo masquerades, highlife dance rhythms, woven textiles, and majestic Coal City vistas.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center space-x-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-[#E8B923] text-black shadow-lg shadow-[#E8B923]/30 scale-105'
                  : 'bg-stone-900 border border-white/10 text-stone-300 hover:border-[#E8B923]/50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative h-80 w-full overflow-hidden rounded-2xl border border-stone-800 bg-stone-900 cursor-pointer transition-all duration-500 hover:border-[#E8B923]/80 hover:shadow-2xl hover:shadow-[#E8B923]/20"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute top-4 right-4 rounded-full bg-black/60 p-2 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                <Maximize2 className="h-4 w-4 text-[#E8B923]" />
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-bold text-[#E8B923] uppercase tracking-wider block mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-200 transition-colors">
                  {item.title}
                </h3>
                <div className="mt-1 flex items-center space-x-1 text-xs text-stone-300">
                  <MapPin className="h-3 w-3 text-[#E8B923]" />
                  <span>{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#E8B923]/50 bg-stone-950 p-6 text-white shadow-2xl">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 rounded-full bg-stone-900 p-2 text-stone-300 hover:text-white"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="relative h-[60vh] w-full overflow-hidden rounded-2xl mb-6">
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain bg-black"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="rounded-full bg-[#E8B923]/20 px-3 py-1 text-xs font-bold text-[#E8B923]">
                  {lightboxImage.category}
                </span>
                <span className="text-xs text-stone-400 flex items-center space-x-1">
                  <MapPin className="h-3.5 w-3.5 text-[#E8B923]" />
                  <span>{lightboxImage.location}</span>
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-amber-100">
                {lightboxImage.title}
              </h3>
              <p className="text-sm text-stone-300 font-light leading-relaxed">
                {lightboxImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
