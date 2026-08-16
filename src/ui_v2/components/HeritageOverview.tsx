"use client";
import React from 'react';
import { CARNIVAL_STATS, masqueradeImg, danceImg } from '../data/carnivalData';
import { ShieldCheck, Flame, Crown, Globe, Users, Award } from 'lucide-react';

export const HeritageOverview: React.FC = () => {
  return (
    <section id="heritage" className="relative z-10 bg-stone-950 py-24 text-stone-100 border-t border-[#E8B923]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-950/30 px-4 py-1 text-xs font-semibold text-[#E8B923] uppercase tracking-widest mb-3">
            <Crown className="h-3.5 w-3.5" />
            <span>The Igbo Cultural Realm</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-100 tracking-tight">
            A Living Tribute To <br />
            <span className="bg-gradient-to-r from-[#E8B923] via-amber-400 to-amber-600 bg-clip-text text-transparent">
              Royalty, Wisdom & Resilience
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-amber-100/70 font-light leading-relaxed">
            The Igbo people of Southeastern Nigeria possess a civilization rooted in republican democracy, profound moral philosophy, agrarian mastery, vibrant artistic expression, and global entrepreneurial vigor.
          </p>
        </div>

        {/* Feature Grid: Heritage Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          
          <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-b from-stone-900/90 to-black p-8 transition-all duration-300 hover:border-[#E8B923]/50 hover:-translate-y-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8B923]/10 text-[#E8B923] mb-6 group-hover:bg-[#E8B923] group-hover:text-black transition-colors">
              <Crown className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-amber-100 mb-2">Igbo Royalty & Title Nobility</h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Honor sacred traditional titles: Nze na Ozo, Ichie, Lolo, and Eze. Experience the reverence, coral bead regalia, and ceremonial staffs of authority handed down through generations.
            </p>
          </div>

          <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-b from-stone-900/90 to-black p-8 transition-all duration-300 hover:border-[#E8B923]/50 hover:-translate-y-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8B923]/10 text-[#E8B923] mb-6 group-hover:bg-[#E8B923] group-hover:text-black transition-colors">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-amber-100 mb-2">Igwebuike: Strength in Unity</h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Bringing together 36 Igbo kingdoms across Abia, Anambra, Ebonyi, Enugu, Imo, Delta, and Rivers, alongside 120 global town unions and diaspora chapters.
            </p>
          </div>

          <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-b from-stone-900/90 to-black p-8 transition-all duration-300 hover:border-[#E8B923]/50 hover:-translate-y-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8B923]/10 text-[#E8B923] mb-6 group-hover:bg-[#E8B923] group-hover:text-black transition-colors">
              <Flame className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-amber-100 mb-2">Oganiru & Innovation</h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              From the historic Igba Boyi informal apprenticeship model to modern tech startups, industrial hubs, and global academic achievements—celebrating the relentless Igbo drive.
            </p>
          </div>

        </div>

        {/* Visual Showcase Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-[#E8B923]/30 bg-stone-900">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <span className="text-xs font-semibold text-[#E8B923] uppercase tracking-widest mb-2">
                A Monumental Cultural World
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl font-extrabold text-amber-100 mb-4">
                "Onye kwe, Chi ya ekwe"
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-6 font-light">
                When a person says yes, their personal guardian spirit (Chi) consents. The Ndi Igbo Worldwide Cultural Carnival is a global beacon reaffirming identity, language preservation, cultural diplomacy, and intergenerational transmission.
              </p>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                {CARNIVAL_STATS.slice(0, 2).map((st) => (
                  <div key={st.label}>
                    <div className="font-serif text-2xl sm:text-3xl font-extrabold text-[#E8B923]">
                      {st.value}
                    </div>
                    <div className="text-xs text-stone-400 font-medium">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-64 lg:h-auto min-h-[300px]">
              <img
                src={masqueradeImg}
                alt="Ijele Masquerade"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-transparent to-transparent lg:bg-gradient-to-t" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-black/70 p-3 backdrop-blur-md border border-white/10 text-xs text-amber-200">
                 Sacred Ijele Masquerade—Standing over 12 feet tall, carrying the symbols of creation.
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {CARNIVAL_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-amber-500/20 bg-stone-900/60 p-6 text-center backdrop-blur-sm"
            >
              <div className="font-serif text-3xl sm:text-4xl font-black text-[#E8B923] drop-shadow-md">
                {stat.value}
              </div>
              <div className="mt-2 text-xs sm:text-sm font-semibold text-amber-100">
                {stat.label}
              </div>
              <div className="mt-1 text-[11px] text-stone-400 italic">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
