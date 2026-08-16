"use client";
import React, { useState } from 'react';
import { CULTURAL_PILLARS } from '../data/carnivalData';
import { CulturalPillar } from '../types';
import { Compass, BookOpen, Sparkles, ChevronRight, X, CheckCircle2 } from 'lucide-react';

export const CulturalPillars: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalPillar, setActiveModalPillar] = useState<CulturalPillar | null>(null);

  const categories = ['All', 'Tradition', 'Arts', 'Music', 'Fashion', 'Cuisine', 'Enterprise'];

  const filteredPillars =
    selectedCategory === 'All'
      ? CULTURAL_PILLARS
      : CULTURAL_PILLARS.filter((p) => p.category === selectedCategory);

  return (
    <section id="pillars" className="relative z-10 bg-black py-24 text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-950/30 px-4 py-1 text-xs font-semibold text-[#E8B923] uppercase tracking-widest mb-3">
              <Compass className="h-3.5 w-3.5" />
              <span>Cultural Exhibition Framework</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-100 tracking-tight">
              The Seven Pillars of <br />
              <span className="bg-gradient-to-r from-[#E8B923] via-amber-400 to-amber-600 bg-clip-text text-transparent">
                Igbo Heritage & Life
              </span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-stone-400 max-w-md font-light">
            Every facet of the carnival is structured around these core cultural pillars, preserving ancient customs while propelling modern creative expression.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#E8B923] text-black shadow-lg shadow-[#E8B923]/30 scale-105'
                  : 'bg-stone-900 border border-white/10 text-stone-300 hover:border-[#E8B923]/50 hover:text-[#E8B923]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Pillar Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/80 transition-all duration-300 hover:border-[#E8B923]/60 hover:shadow-2xl hover:shadow-[#E8B923]/10 hover:-translate-y-1"
            >
              <div>
                {/* Image & Badge */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/30 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-black/70 px-3 py-1 text-[10px] font-bold uppercase text-[#E8B923] backdrop-blur-md border border-[#E8B923]/30">
                    {pillar.category}
                  </span>
                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="font-serif text-sm font-semibold text-amber-300 italic">
                      "{pillar.igboName}"
                    </span>
                    <h3 className="font-serif text-xl font-bold text-white leading-snug">
                      {pillar.title}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6">
                  <p className="text-xs text-stone-300 font-light leading-relaxed mb-4">
                    {pillar.description}
                  </p>

                  <div className="space-y-1.5 mb-6">
                    <span className="text-[10px] uppercase font-bold text-[#E8B923] tracking-widest block">
                      Carnival Highlights:
                    </span>
                    {pillar.keyHighlights.slice(0, 3).map((hl, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-stone-400">
                        <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setActiveModalPillar(pillar)}
                  className="w-full flex items-center justify-center space-x-2 rounded-xl border border-amber-500/30 bg-amber-950/20 py-2.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-[#E8B923] hover:text-black"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Deep Lore & Details</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      {activeModalPillar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#E8B923]/40 bg-stone-950 p-6 sm:p-8 text-white shadow-2xl">
            <button
              onClick={() => setActiveModalPillar(null)}
              className="absolute top-4 right-4 rounded-full bg-stone-800 p-2 text-stone-400 hover:text-white hover:bg-stone-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6">
              <img
                src={activeModalPillar.image}
                alt={activeModalPillar.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="text-xs font-bold text-[#E8B923] uppercase tracking-wider block">
                  {activeModalPillar.igboName}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  {activeModalPillar.title}
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase text-amber-300 tracking-wider">
                {activeModalPillar.subtitle}
              </h4>

              <p className="text-sm text-stone-300 leading-relaxed font-light">
                {activeModalPillar.fullStory}
              </p>

              <div className="pt-4 border-t border-white/10">
                <h5 className="text-xs font-bold text-[#E8B923] uppercase tracking-wider mb-3">
                  All Pillar Highlights & Events:
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeModalPillar.keyHighlights.map((hl, idx) => (
                    <div
                      key={idx}
                      className="flex items-center space-x-2 rounded-lg bg-stone-900 p-2.5 text-xs text-amber-100 border border-white/5"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#E8B923]" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 text-center">
                <button
                  onClick={() => setActiveModalPillar(null)}
                  className="rounded-full bg-[#E8B923] px-6 py-2.5 text-xs font-bold uppercase text-black"
                >
                  Close Lore Reader
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
