"use client";
import React, { useState } from 'react';
import { X, Code2, Palette, Type, Layout, Sparkles, Layers, Sliders, Check } from 'lucide-react';

interface DesignTokensModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesignTokensModal: React.FC<DesignTokensModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'Colors' | 'Typography' | 'Spacing' | 'Motion' | 'Components'>('Colors');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl overflow-y-auto">
      <div className="relative w-full max-w-4xl my-8 rounded-3xl border border-[#E8B923]/50 bg-stone-950 p-6 sm:p-10 text-white shadow-2xl">
        
        {/* Header */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 rounded-full bg-stone-900 p-2 text-stone-400 hover:bg-stone-800 hover:text-white"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="mb-8">
          <div className="inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-950/30 px-3.5 py-1 text-xs font-semibold text-[#E8B923] uppercase tracking-widest mb-2">
            <Code2 className="h-3.5 w-3.5" />
            <span>Developer & Design System Handoff</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-amber-100">
            Design Tokens & Architecture Guidelines
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-stone-300 font-light">
            Specifications for implementation across Next.js, React, Tailwind CSS, Framer Motion, and Three.js.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-3 mb-6 no-scrollbar border-b border-white/10">
          {(['Colors', 'Typography', 'Spacing', 'Motion', 'Components'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === tab
                  ? 'bg-[#E8B923] text-black shadow-md'
                  : 'bg-stone-900 text-stone-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'Colors' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#E8B923] uppercase tracking-wider">Color System & Tokens</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-[#E8B923] text-black font-bold text-xs">
                <div>Royal Gold</div>
                <div className="font-mono text-[10px] mt-1">#E8B923</div>
                <div className="text-[9px] font-normal">Primary Accent</div>
              </div>
              <div className="p-4 rounded-xl bg-[#c2410c] text-white font-bold text-xs">
                <div>Terracotta</div>
                <div className="font-mono text-[10px] mt-1">#C2410C</div>
                <div className="text-[9px] font-normal">Warm Clay Token</div>
              </div>
              <div className="p-4 rounded-xl bg-[#451a03] text-amber-200 font-bold text-xs">
                <div>Mahogany</div>
                <div className="font-mono text-[10px] mt-1">#451A03</div>
                <div className="text-[9px] font-normal">Wood Structure</div>
              </div>
              <div className="p-4 rounded-xl bg-[#14532d] text-emerald-200 font-bold text-xs">
                <div>Forest Green</div>
                <div className="font-mono text-[10px] mt-1">#14532D</div>
                <div className="text-[9px] font-normal">Coal City Hills</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Typography' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#E8B923] uppercase tracking-wider">Typography Scale</h3>
            <div className="space-y-3 text-xs text-stone-300">
              <div className="p-3 rounded-xl bg-stone-900 border border-white/5 flex justify-between items-center">
                <span className="font-serif text-2xl text-amber-100 font-bold">Display Heading H1</span>
                <span className="font-mono text-stone-400">Cinzel / Playfair • 80px / 1.1</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-900 border border-white/5 flex justify-between items-center">
                <span className="font-serif text-xl text-amber-200 font-bold">Section Title H2</span>
                <span className="font-mono text-stone-400">Serif Bold • 48px / 1.2</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-900 border border-white/5 flex justify-between items-center">
                <span className="font-sans text-sm text-stone-200 font-normal">Body Text Regular</span>
                <span className="font-mono text-stone-400">Plus Jakarta Sans • 16px / 1.6</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Spacing' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#E8B923] uppercase tracking-wider">Spacing & Auto Layout Rules</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-300">
              <div className="p-4 rounded-xl bg-stone-900 border border-white/5">
                <div className="font-bold text-amber-200 mb-1">Container Inner Padding</div>
                <p className="text-stone-400">Minimum container padding is 16px. Outer container padding always exceeds inner padding.</p>
              </div>
              <div className="p-4 rounded-xl bg-stone-900 border border-white/5">
                <div className="font-bold text-amber-200 mb-1">Nested Border Radius Rule</div>
                <p className="text-stone-400">Inside Corner Radius = Outside Corner Radius - Padding distance.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Motion' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#E8B923] uppercase tracking-wider">Motion & Easing Curve Specs</h3>
            <div className="p-4 rounded-xl bg-stone-900 border border-white/5 space-y-2 text-xs text-stone-300">
              <div className="flex justify-between font-mono">
                <span>Parallax Scroll Curve:</span>
                <span className="text-[#E8B923]">cubic-bezier(0.16, 1, 0.3, 1)</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Card Hover Scale:</span>
                <span className="text-[#E8B923]">105% in 300ms</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Magnetic Button Snap:</span>
                <span className="text-[#E8B923]">0.3s ease-out</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Components' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#E8B923] uppercase tracking-wider">Component Manifest</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-stone-300">
              {['HeroCountdown', 'NavbarGlass', 'PillarCard', 'EventTimeline', 'ProverbCard', 'DelegateBadge', 'ParticleCanvas', 'AudioSynth', 'SponsorTile'].map((c) => (
                <div key={c} className="p-2.5 rounded-lg bg-stone-900 border border-white/5 flex items-center space-x-2">
                  <Sparkles className="h-3.5 w-3.5 text-[#E8B923]" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 pt-4 border-t border-white/10 text-center">
          <button
            onClick={onClose}
            className="rounded-full bg-[#E8B923] px-8 py-2.5 text-xs font-bold uppercase text-black"
          >
            Close Handoff Specs
          </button>
        </div>

      </div>
    </div>
  );
};
