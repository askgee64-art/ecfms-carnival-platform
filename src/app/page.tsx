"use client";

import React, { useState } from 'react';
import { ParticleCanvas } from '../ui_v2/components/ParticleCanvas';
import { Navbar } from '../ui_v2/components/Navbar';
import { Hero } from '../ui_v2/components/Hero';
import { HeritageOverview } from '../ui_v2/components/HeritageOverview';
import { CulturalPillars } from '../ui_v2/components/CulturalPillars';
import { ScheduleSection } from '../ui_v2/components/ScheduleSection';
import { InteractiveGallery } from '../ui_v2/components/InteractiveGallery';
import { ProverbsExplorer } from '../ui_v2/components/ProverbsExplorer';
import { DiasporaMap } from '../ui_v2/components/DiasporaMap';
import { SponsorsSection } from '../ui_v2/components/SponsorsSection';
import { Footer } from '../ui_v2/components/Footer';
import { RegistrationModal } from '../ui_v2/components/RegistrationModal';
import { DesignTokensModal } from '../ui_v2/components/DesignTokensModal';
import { NnekaAssistantModal } from '../ui_v2/components/NnekaAssistantModal';
import { Sparkles } from 'lucide-react';


export default function Home() {
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  
  const [assistantOpen, setAssistantOpen] = useState(false);

  const handleExploreClick = () => {
    const el = document.getElementById('heritage');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-black font-sans text-white selection:bg-[#E8B923] selection:text-black antialiased relative overflow-x-hidden">
      <ParticleCanvas />

      <Navbar
        onOpenRegister={() => setRegisterModalOpen(true)}
        
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <main>
        <Hero
          onOpenRegister={() => setRegisterModalOpen(true)}
          onExploreClick={handleExploreClick}
        />
        <HeritageOverview />
        <CulturalPillars />
        <ScheduleSection />
        <InteractiveGallery />
        <ProverbsExplorer />
        <DiasporaMap />
        <SponsorsSection />
      </main>

      <Footer
        onOpenRegister={() => setRegisterModalOpen(true)}
        
      />

      <button
        onClick={() => setAssistantOpen(true)}
        className="fixed bottom-6 right-6 z-40 group flex items-center space-x-2 rounded-full border-2 border-[#E8B923] bg-stone-950 px-4 py-3 text-white shadow-2xl shadow-[#E8B923]/40 transition-all duration-300 hover:scale-105 hover:bg-[#E8B923] hover:text-black active:scale-95"
        title="Open Nneka AI Cultural Guide"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8B923] text-black group-hover:bg-black group-hover:text-[#E8B923] transition-colors">
          <Sparkles className="h-4 w-4" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider">Ask Nneka AI</span>
      </button>

      <RegistrationModal isOpen={registerModalOpen} onClose={() => setRegisterModalOpen(false)} />
      
      <NnekaAssistantModal isOpen={assistantOpen} onClose={() => setAssistantOpen(false)} />
    </div>
  );
}