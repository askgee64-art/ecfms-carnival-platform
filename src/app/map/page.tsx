"use client";

import InteractiveMap from "@/components/map/InteractiveMap";
import { ArrowLeft, MapPin } from "lucide-react";
import Link from "next/link";

export default function FestivalMapPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans">
      <nav className="p-6 border-b border-[#27272a] bg-[#0A0A0A] flex justify-between items-center z-10">
        <Link href="/" className="flex items-center gap-2 text-white hover:text-[#E8B923] transition-colors font-bold uppercase tracking-widest text-xs">
          <ArrowLeft size={16} /> Back to Hub
        </Link>
        <h1 className="font-serif text-2xl font-bold text-[#E8B923]">FESTIVAL GROUNDS</h1>
      </nav>

      <main className="flex-1 flex flex-col lg:flex-row relative z-0">
        {/* Sidebar directory */}
        <div className="w-full lg:w-96 bg-[#0A0A0A] border-r border-[#27272a] p-6 overflow-y-auto">
          <h2 className="font-serif text-xl font-bold mb-6">Directory</h2>
          <div className="space-y-4">
            {[
              { title: "Okpara Square Main Stage", category: "Performances", status: "Live" },
              { title: "Nnamdi Azikiwe Stadium", category: "Sports & Competitions", status: "Upcoming" },
              { title: "Polo Park Food Pavilion", category: "Vendors & Dining", status: "Open" },
              { title: "Ikenga Exhibition Hall", category: "Digital Museum", status: "Open" },
              { title: "Medical Center A", category: "Emergency Services", status: "Available" }
            ].map((loc, i) => (
              <div key={i} className="bg-[#111] border border-[#27272a] p-4 rounded-xl hover:border-[#E8B923]/50 cursor-pointer transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-sm text-[#E8B923]">{loc.title}</h3>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${loc.status === 'Live' ? 'bg-red-500/20 text-red-500' : 'bg-[#E8B923]/20 text-[#E8B923]'}`}>
                    {loc.status}
                  </span>
                </div>
                <p className="text-xs text-white/50 flex items-center gap-1"><MapPin size={12}/> {loc.category}</p>
              </div>
            ))}
          </div>
        </div>

        {/* The Interactive Map */}
        <div className="flex-1 h-[60vh] lg:h-auto p-4 bg-black">
          <InteractiveMap />
        </div>
      </main>
    </div>
  );
}
