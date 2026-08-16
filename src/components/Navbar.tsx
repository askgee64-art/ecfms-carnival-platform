"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Heart, Globe } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav py-4">
      <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="hidden lg:flex items-center space-x-6 text-[10px] xl:text-[11px] font-display font-bold tracking-widest uppercase">
              <Link href="/explore" className="text-white hover:text-theme-gold transition-colors">Explore Igboland</Link>
              <Link href="/museum" className="text-white hover:text-theme-gold transition-colors">Digital Museum</Link>
              <Link href="/learning" className="text-white hover:text-theme-gold transition-colors">Learning Hub</Link>
              <Link href="/diaspora" className="text-white hover:text-theme-gold transition-colors">Diaspora</Link>
              <Link href="/tourism" className="text-white hover:text-theme-gold transition-colors">Tourism</Link>
          </div>
          <div className="flex items-center space-x-3 md:space-x-4">
              
              {/* Language Selector */}
              <div className="hidden md:flex items-center gap-1.5 text-xs font-sans text-theme-textMuted hover:text-white cursor-pointer transition-colors">
                  <Globe size={14} /> EN
              </div>

              {/* Donate Button */}
              <div className="hidden md:flex items-center gap-1.5 text-xs font-display font-bold tracking-widest uppercase border border-theme-gold text-theme-gold rounded-full px-4 py-2 hover:bg-theme-gold hover:text-black transition-colors cursor-pointer shadow-[0_0_15px_rgba(253,224,71,0.15)]">
                  <Heart size={14} />
                  Donate
              </div>
          </div>
      </div>
    </nav>
  );
}
