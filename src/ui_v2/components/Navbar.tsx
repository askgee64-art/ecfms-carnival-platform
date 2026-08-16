"use client";
import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';


interface NavbarProps {
  onOpenRegister: () => void;
  
  onOpenAssistant: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenRegister,  onOpenAssistant }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  

  const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#heritage' },
  { name: 'Culture', href: '#pillars' },
  { name: 'Programme', href: '#schedule' },
  { name: 'Explore', href: '/explore' },
  { name: 'Visitor Information', href: '#map' },
  { name: 'News', href: '#gallery' },
];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/80 backdrop-blur-md py-3 border-b border-[#E8B923]/20 shadow-2xl shadow-black/80'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#hero" className="group flex items-center space-x-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#E8B923] via-amber-600 to-amber-900 p-0.5 shadow-lg shadow-[#E8B923]/20 transition-transform duration-300 group-hover:scale-105">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-black">
                <span className="font-serif text-xl font-black text-[#E8B923]">N</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-tight text-amber-100 group-hover:text-[#E8B923] transition-colors">
                Ndi Igbo Carnival
              </span>
              <span className="text-[10px] tracking-widest uppercase text-amber-400/80">
                Enugu • Dec 2026
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-medium uppercase tracking-wider text-amber-100/80 transition-colors hover:text-[#E8B923]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Controls */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* AI Cultural Guide Trigger */}
            <button
              onClick={onOpenAssistant}
              className="flex items-center space-x-1.5 rounded-full border border-amber-400/50 bg-gradient-to-r from-amber-950/80 to-stone-900 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-all hover:border-[#E8B923] hover:text-[#E8B923] shadow-md"
              title="Ask Nneka AI about schedule, proverbs, and masquerades"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E8B923] animate-pulse" />
              <span>Ask Nneka AI</span>
            </button>

            

            

            {/* Register Primary CTA */}
            <button
              onClick={onOpenRegister}
              className="relative group overflow-hidden rounded-full bg-gradient-to-r from-[#E8B923] via-amber-500 to-amber-700 px-5 py-2 text-xs font-bold uppercase tracking-wider text-black shadow-lg shadow-[#E8B923]/25 transition-all duration-300 hover:scale-105 hover:shadow-[#E8B923]/40 active:scale-95"
            >
              <span className="relative z-10 flex items-center space-x-1">
                <span>Register Now</span>
              </span>
              <div className="absolute inset-0 bg-white/30 translate-y-full transition-transform group-hover:translate-y-0"></div>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center space-x-2 sm:hidden">
            <button
              onClick={() => {}}
              className="p-2 rounded-lg bg-white/5 text-[#E8B923]"
            >
              
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-amber-100 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6 text-[#E8B923]" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-black/95 backdrop-blur-xl border-b border-[#E8B923]/30 px-6 py-6 transition-all">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold uppercase tracking-wider text-amber-100 hover:text-[#E8B923]"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAssistant();
                }}
                className="w-full flex items-center justify-center space-x-2 rounded-xl border border-amber-500/50 bg-gradient-to-r from-amber-950 to-stone-900 py-2.5 text-xs font-semibold text-amber-200"
              >
                <Sparkles className="h-4 w-4 text-[#E8B923]" />
                <span>Ask Nneka AI Cultural Guide</span>
              </button>

              

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRegister();
                }}
                className="w-full rounded-xl bg-[#E8B923] py-3 text-center text-xs font-bold uppercase text-black shadow-lg shadow-[#E8B923]/30"
              >
                Register For Carnival
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
