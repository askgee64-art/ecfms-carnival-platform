"use client";

import React, { useState, useEffect } from "react";
import { QrCode, Search, CheckCircle, XCircle, User, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export default function ScannerPage() {
  const [pin, setPin] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [ticketData, setTicketData] = useState<any>(null);

  // Mock scan validation
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length > 4) {
      setStatus("success");
      setTicketData({
        name: "Chukwuemeka Okonkwo",
        type: "Ichie VIP Pass",
        id: "IGBO-2026-X79P",
        timestamp: new Date().toLocaleTimeString(),
      });
    } else {
      setStatus("error");
      setTicketData(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans">
      <header className="p-6 border-b border-[#27272a] bg-[#0A0A0A] flex justify-between items-center">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#E8B923]">GATE SCANNER</h1>
          <p className="text-xs text-white/50 tracking-widest uppercase">Michael Okpara Square</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-bold text-green-500 uppercase tracking-widest">System Online</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row">
        {/* Camera Section */}
        <div className="flex-1 p-6 md:p-12 flex flex-col items-center justify-center border-r border-[#27272a] relative">
          <div className="w-full max-w-md aspect-square border-2 border-dashed border-[#E8B923]/50 rounded-3xl relative overflow-hidden flex items-center justify-center bg-[#111] shadow-[0_0_50px_rgba(232,185,35,0.05)]">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            
            {/* Animated Scan Line */}
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute top-0 left-0 right-0 h-1 bg-[#E8B923] shadow-[0_0_20px_#E8B923] z-10"
            />
            
            <div className="text-center z-10 opacity-50">
              <QrCode size={64} className="mx-auto mb-4 text-[#E8B923]" />
              <p className="text-sm tracking-widest uppercase font-bold text-[#E8B923]">Aim Camera at Barcode</p>
              <p className="text-xs mt-2">Hardware access required</p>
            </div>
            
            {/* Corner Markers */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-[#E8B923]"></div>
            <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-[#E8B923]"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-[#E8B923]"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-[#E8B923]"></div>
          </div>
        </div>

        {/* Manual Entry & Results */}
        <div className="w-full md:w-96 bg-[#0A0A0A] p-6 md:p-12 flex flex-col">
          <h2 className="font-serif text-2xl font-bold mb-6">Manual Override</h2>
          <form onSubmit={handleVerify} className="mb-8">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#E8B923] mb-2 block">Enter Ticket PIN</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={pin}
                onChange={(e) => setPin(e.target.value.toUpperCase())}
                placeholder="IGBO-2026-XXXX"
                className="w-full bg-[#111] border border-[#27272a] rounded-lg px-4 py-3 text-white uppercase focus:outline-none focus:border-[#E8B923] transition-colors"
              />
              <button type="submit" className="bg-[#E8B923] text-black px-4 rounded-lg hover:bg-white transition-colors">
                <Search size={20} />
              </button>
            </div>
          </form>

          <div className="flex-1">
            {status === "idle" && (
              <div className="h-full flex flex-col items-center justify-center text-[#27272a]">
                <ShieldAlert size={48} className="mb-4" />
                <p className="text-sm font-bold uppercase tracking-widest">Awaiting Scan</p>
              </div>
            )}

            {status === "success" && ticketData && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6">
                <CheckCircle size={48} className="text-green-500 mb-4" />
                <h3 className="font-serif text-2xl font-bold text-white mb-1">Access Granted</h3>
                <p className="text-xs text-green-500 uppercase tracking-widest font-bold mb-6">Valid Ticket</p>
                
                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-white/50 block text-[10px] uppercase">Attendee Name</span>
                    <span className="font-bold flex items-center gap-2"><User size={14}/> {ticketData.name}</span>
                  </div>
                  <div>
                    <span className="text-white/50 block text-[10px] uppercase">Ticket Type</span>
                    <span className="font-bold text-[#E8B923]">{ticketData.type}</span>
                  </div>
                  <div>
                    <span className="text-white/50 block text-[10px] uppercase">Ticket ID</span>
                    <span className="font-mono">{ticketData.id}</span>
                  </div>
                </div>
              </motion.div>
            )}

            {status === "error" && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6">
                <XCircle size={48} className="text-red-500 mb-4" />
                <h3 className="font-serif text-2xl font-bold text-white mb-1">Access Denied</h3>
                <p className="text-xs text-red-500 uppercase tracking-widest font-bold">Invalid or Used PIN</p>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
