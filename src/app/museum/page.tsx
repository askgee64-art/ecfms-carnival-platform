"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Search, MapPin, PlayCircle } from "lucide-react";

export default function DigitalMuseumPage() {
  const artifacts = [
    { title: "Igwù Bronze Head", category: "Bronze Works", location: "Igbo-Ukwu", image: "https://images.unsplash.com/photo-1544253995-1f9e201b1a77?q=80&w=800&auto=format&fit=crop" },
    { title: "Ofo Sacred Staff", category: "Royal Regalia", location: "Nri Kingdom", image: "https://images.unsplash.com/photo-1614088921852-530960ea5121?q=80&w=800&auto=format&fit=crop" },
    { title: "Ancient Nsibidi Stones", category: "Artifacts", location: "Cross River Border", image: "https://images.unsplash.com/photo-1599939571322-792a326cbda1?q=80&w=800&auto=format&fit=crop" },
    { title: "Udu Musical Pot", category: "Instruments", location: "Enugu", image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=800&auto=format&fit=crop" },
    { title: "Ozo Title Anklets", category: "Regalia", location: "Awka", image: "https://images.unsplash.com/photo-1606041011872-59659ceb7eba?q=80&w=800&auto=format&fit=crop" },
    { title: "Ikenga Shrine Figure", category: "Artifacts", location: "Asaba", image: "https://images.unsplash.com/photo-1582736148386-b4528dafcb4b?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <main className="min-h-screen bg-[#0A0A0A] pt-24 pb-20">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="text-theme-gold font-display text-sm font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-theme-gold"></span> Archive & Heritage
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-black text-white leading-tight">Digital Museum</h1>
            <p className="text-theme-textMuted font-sans text-lg mt-4 max-w-2xl">
              Explore thousands of curated ancient artifacts, royal regalia, and historical documents preserving the legacy of Ndi Igbo.
            </p>
          </motion.div>
          
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="w-full md:w-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-theme-textMuted" size={20} />
            <input 
              type="text" 
              placeholder="Search collections..." 
              className="w-full md:w-80 bg-[#18181b] border border-[#27272a] rounded-full py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-theme-gold transition-colors"
            />
          </motion.div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto gap-3 pb-4 mb-8 no-scrollbar scroll-smooth">
          {["All Collections", "Bronze Works", "Royal Regalia", "Instruments", "Artifacts", "Masks", "Historical Documents"].map((cat, i) => (
            <button key={i} className={`whitespace-nowrap px-6 py-2 rounded-full font-display text-xs font-bold uppercase tracking-widest transition-colors ${i === 0 ? 'bg-theme-gold text-black' : 'bg-[#18181b] text-theme-textMuted border border-[#27272a] hover:border-theme-gold/50'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artifacts.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-[#18181b] mb-4 border border-[#27272a] group-hover:border-theme-gold/50 transition-colors">
                <img src={item.image} alt={item.title} className="object-cover w-full h-full filter grayscale-[20%] transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80"></div>
                
                {/* Overlay actions */}
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle size={20} className="text-theme-gold" />
                </div>
                
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-display font-bold uppercase tracking-widest text-theme-gold bg-black/50 backdrop-blur-md px-3 py-1 rounded-full">{item.category}</span>
                  </div>
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mb-1 group-hover:text-theme-gold transition-colors">{item.title}</h3>
              <p className="flex items-center gap-1.5 text-sm text-theme-textMuted font-sans">
                <MapPin size={14} /> {item.location}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </main>
  );
}