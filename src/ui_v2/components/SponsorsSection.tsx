"use client";
import React from 'react';
import { SPONSORS_PARTNERS } from '../data/carnivalData';
import { Shield, Award, Building2, Crown, Sparkles } from 'lucide-react';

export const SponsorsSection: React.FC = () => {
  return (
    <section id="sponsors" className="relative z-10 bg-stone-950 py-24 text-white border-t border-[#E8B923]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-950/30 px-4 py-1 text-xs font-semibold text-[#E8B923] uppercase tracking-widest mb-3">
            <Award className="h-3.5 w-3.5" />
            <span>Sponsors & Royal Patrons</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-100 tracking-tight">
            Institutional Support & <br />
            <span className="bg-gradient-to-r from-[#E8B923] via-amber-400 to-amber-600 bg-clip-text text-transparent">
              Carnival Partners
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-stone-400 font-light">
            Supported by governments, international corporate leaders, and diaspora associations committed to celebrating Igbo excellence.
          </p>
        </div>

        {/* Sponsor Cards Grid */}
<div className="grid grid-cols-2 gap-5 md:grid-cols-4 mb-16">
  {SPONSORS_PARTNERS.map((partner) => (
    <div
      key={partner.name}
      className="group relative flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-stone-800 bg-stone-900/80 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#E8B923]/60 hover:shadow-xl hover:shadow-[#E8B923]/10"
    >
      {/* Partner Logo */}
      <div className="mb-5 flex h-24 w-full items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <img
          src={partner.logo}
          alt={`${partner.name} logo`}
          className="max-h-20 max-w-[170px] object-contain"
        />
      </div>

      {/* Partner Name */}
      <h3 className="font-serif text-sm font-bold leading-tight text-amber-100 transition-colors group-hover:text-[#E8B923]">
        {partner.name}
      </h3>

      {/* Partner Category */}
      <span className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-stone-400">
        {partner.category}
      </span>
    </div>
  ))}
</div>
        {/* Governor / Patron Endorsement Box */}
        <div className="relative overflow-hidden rounded-3xl border border-[#E8B923]/40 bg-gradient-to-r from-stone-900 via-stone-950 to-black p-8 sm:p-12 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#E8B923] uppercase tracking-wider">
                <Crown className="h-4 w-4" />
                <span>Executive Host Endorsement</span>
              </div>
              <blockquote className="font-serif text-xl sm:text-2xl font-bold text-amber-100 italic leading-snug">
                "Enugu State is proud to throw open its doors to our brothers, sisters, and friends from every corner of the world. Coal City is ready to showcase the pinnacle of Igbo culture, safety, hospitality, and investment."
              </blockquote>
              <div className="text-xs text-stone-400">
                — <span className="font-semibold text-white">Executive Governor of Enugu State</span> • Chief Patron, Carnival Board
              </div>
            </div>

            <div className="shrink-0 text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8B923]/20 text-[#E8B923] border border-[#E8B923] mb-3">
                <Building2 className="h-8 w-8" />
              </div>
              <div className="text-xs font-bold text-amber-200">Enugu State Government</div>
              <div className="text-[10px] text-stone-400">Official Host Partner</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
