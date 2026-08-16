"use client";
import React, { useState } from 'react';
import { CARNIVAL_METADATA } from '../data/carnivalData';
import { ArrowUp, Crown, Globe, Mail, MapPin, Sparkles, Phone, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenRegister: () => void;
  
}

export const Footer: React.FC<FooterProps> = ({ onOpenRegister }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-black text-white pt-20 pb-12 border-t border-[#E8B923]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Blessing Banner */}
        <div className="rounded-3xl border border-[#E8B923]/40 bg-gradient-to-r from-stone-900 via-amber-950/40 to-black p-8 sm:p-12 mb-16 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8B923]/20 text-[#E8B923] border border-[#E8B923] mb-4">
            <Crown className="h-6 w-6" />
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-amber-100">
            "Igbo Kwezuenu! Ya Gba Okwute, Ya Diri Unu Nma."
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-stone-300 font-light max-w-2xl mx-auto">
            May peace, abundance, wisdom, and long life follow all sons, daughters, and friends of Igbo land across the seven seas.
          </p>

          <div className="mt-6 flex justify-center">
            <button
              onClick={onOpenRegister}
              className="rounded-full bg-[#E8B923] px-8 py-3 text-xs font-bold uppercase tracking-wider text-black shadow-lg shadow-[#E8B923]/30 hover:scale-105 transition-transform"
            >
              Claim Your Festival Pass
            </button>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8B923] text-black font-serif font-black text-xl">
                N
              </div>
              <div>
                <div className="font-serif font-bold text-amber-100 text-base">Ndi Igbo Carnival</div>
                <div className="text-[10px] text-amber-400 uppercase tracking-widest">Enugu • Dec 2026</div>
              </div>
            </div>

            <p className="text-xs text-stone-400 font-light leading-relaxed">
              The official digital platform for the Ndi Igbo Worldwide Cultural Carnival. Celebrating heritage, innovation, and global unity.
            </p>

            <div className="text-xs text-stone-300 space-y-1">
              <div className="flex items-center space-x-2">
                <MapPin className="h-3.5 w-3.5 text-[#E8B923]" />
                <span>Michael Okpara Square, Enugu, Nigeria</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-3.5 w-3.5 text-[#E8B923]" />
                <span>info@ndiigbocarnival.org</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#E8B923] mb-4">
              Carnival Navigation
            </h3>
            <ul className="space-y-2 text-xs text-stone-300">
              <li><a href="#hero" className="hover:text-[#E8B923]">Hero & Countdown</a></li>
              <li><a href="#heritage" className="hover:text-[#E8B923]">The Igbo Spirit & Stats</a></li>
              <li><a href="#pillars" className="hover:text-[#E8B923]">The 7 Cultural Pillars</a></li>
              <li><a href="#schedule" className="hover:text-[#E8B923]">3-Day Festival Schedule</a></li>
              <li><a href="#gallery" className="hover:text-[#E8B923]">Museum Visual Gallery</a></li>
              <li><a href="#proverbs" className="hover:text-[#E8B923]">Ilu Igbo Wisdom Cards</a></li>
              <li><a href="#map" className="hover:text-[#E8B923]">Global Chapter Map</a></li>
            </ul>
          </div>

          {/* Col 3: Design & Tech Specs */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#E8B923] mb-4">
              Developer & Design
            </h3>
            <p className="text-xs text-stone-400 mb-4 font-light">
              Built with Next.js, React 19, Tailwind CSS v4, Motion, and Web Audio API synth.
            </p>
            <button
              onClick={() => {}}
              className="inline-flex items-center space-x-2 rounded-xl border border-amber-500/30 bg-amber-950/40 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-900/60 transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E8B923]" />
              <span>Inspect Design Tokens</span>
            </button>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#E8B923] mb-4">
              Royal Gazette Newsletter
            </h3>
            <p className="text-xs text-stone-400 mb-3 font-light">
              Receive exclusive announcements on royal attendance, charter flights, and schedule updates.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-stone-900 px-3 py-2 text-xs text-white placeholder-stone-500 focus:border-[#E8B923] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#E8B923] py-2 text-xs font-bold uppercase text-black"
              >
                Subscribe To Updates
              </button>
              {subscribed && (
                <div className="text-[11px] text-emerald-400 font-semibold text-center">
                  ✨ Thank you for subscribing!
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <div>
            © 2026 Ndi Igbo Worldwide Cultural Carnival. All rights reserved. Enugu, Nigeria.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 rounded-full border border-amber-500/30 bg-stone-900 px-4 py-2 text-xs font-semibold text-amber-200 hover:border-[#E8B923] hover:text-[#E8B923] transition-colors"
          >
            <span>Back To Top</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
