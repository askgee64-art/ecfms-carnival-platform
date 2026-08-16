"use client";
import React, { useState } from 'react';
import { IGBO_PROVERBS } from '../data/carnivalData';
import { IgboProverb } from '../types';
import { BookMarked, Sparkles, Volume2, RefreshCw, Quote } from 'lucide-react';
import { igboAudio } from '../utils/audioSynth';

export const ProverbsExplorer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeProverb: IgboProverb = IGBO_PROVERBS[currentIndex];

  const handleNextProverb = () => {
    igboAudio.playEkwe(320);
    setCurrentIndex((prev) => (prev + 1) % IGBO_PROVERBS.length);
  };

  const handlePlayAudio = () => {
    igboAudio.playOjaCall();
  };

  return (
    <section id="proverbs" className="relative z-10 bg-stone-950 py-24 text-white border-t border-[#E8B923]/20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Section Header */}
        <div className="inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-950/30 px-4 py-1 text-xs font-semibold text-[#E8B923] uppercase tracking-widest mb-3">
          <BookMarked className="h-3.5 w-3.5" />
          <span>Oral Philosophy & Philosophy</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-100 tracking-tight mb-4">
          Ilu Igbo: <span className="bg-gradient-to-r from-[#E8B923] via-amber-400 to-amber-600 bg-clip-text text-transparent">Wisdom of the Forefathers</span>
        </h2>
        <p className="text-xs sm:text-sm text-stone-300 font-light max-w-2xl mx-auto mb-12">
          "Amanwulu" — In Igbo traditions, proverbs are the palm oil with which words are eaten. Explore timeless philosophical epigrams guiding community governance, labor, and hospitality.
        </p>

        {/* Proverb Card Container */}
        <div className="relative mx-auto rounded-3xl border border-[#E8B923]/40 bg-gradient-to-b from-stone-900 via-stone-950 to-black p-8 sm:p-12 shadow-2xl shadow-[#E8B923]/10">
          
          <div className="absolute top-6 left-6 text-amber-500/20">
            <Quote className="h-16 w-16 rotate-180" />
          </div>

          <div className="relative z-10 space-y-6">
            
            <div className="inline-block rounded-full bg-[#E8B923]/20 px-4 py-1 text-xs font-bold text-[#E8B923]">
              Topic: {activeProverb.topic}
            </div>

            {/* Proverb Igbo */}
            <h3 className="font-serif text-2xl sm:text-4xl font-extrabold text-amber-100 leading-snug drop-shadow-md">
              "{activeProverb.igbo}"
            </h3>

            {/* English Translation */}
            <div className="p-4 rounded-xl bg-black/60 border border-white/5 max-w-2xl mx-auto">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#E8B923] block mb-1">
                Literal English Translation:
              </span>
              <p className="text-sm sm:text-base text-stone-200 font-light italic">
                {activeProverb.englishTranslation}
              </p>
            </div>

            {/* Cultural Context */}
            <p className="text-xs sm:text-sm text-amber-200/80 font-light max-w-xl mx-auto leading-relaxed">
              💡 <span className="font-semibold text-white">Cultural Insight:</span> {activeProverb.culturalMeaning}
            </p>

            {/* Controls */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-4 border-t border-white/10">
              <button
                onClick={handlePlayAudio}
                className="flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-950/40 px-5 py-2.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-900/60"
              >
                <Volume2 className="h-4 w-4 text-[#E8B923]" />
                <span>Hear Oja Cultural Chime</span>
              </button>

              <button
                onClick={handleNextProverb}
                className="flex items-center space-x-2 rounded-full bg-[#E8B923] px-6 py-2.5 text-xs font-bold uppercase text-black shadow-lg shadow-[#E8B923]/30 transition-transform active:scale-95 hover:scale-105"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Draw Next Wisdom Card ({currentIndex + 1}/{IGBO_PROVERBS.length})</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
