"use client";

import React from "react";
import { Store, Package, TrendingUp, DollarSign, Settings, Download } from "lucide-react";

export default function VendorDashboard() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#0A0A0A] border-r border-[#27272a] flex flex-col">
        <div className="p-6 border-b border-[#27272a]">
          <h1 className="font-serif font-black text-xl text-[#E8B923]">VENDOR HQ</h1>
          <p className="text-xs text-white/50 tracking-widest mt-1">Udi Craft Works</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-[#111] rounded-lg text-[#E8B923] font-medium border border-[#E8B923]/20">
            <TrendingUp size={18} /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#111] rounded-lg text-white/60 hover:text-white transition-colors">
            <Package size={18} /> My Products
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-[#111] rounded-lg text-white/60 hover:text-white transition-colors">
            <Store size={18} /> Booth Details
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-serif text-3xl font-bold">Overview</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#111] border border-[#27272a] rounded-lg text-xs font-bold uppercase tracking-widest hover:border-[#E8B923] transition-colors">
            <Download size={14} /> Export Report
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-[#0A0A0A] border border-[#27272a] rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8B923]/10 rounded-full blur-2xl"></div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-white/60 text-sm font-bold uppercase tracking-widest">Total Sales</span>
              <DollarSign size={20} className="text-[#E8B923]" />
            </div>
            <p className="text-3xl font-serif font-bold">₦450,000</p>
          </div>
          <div className="bg-[#0A0A0A] border border-[#27272a] rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8B923]/10 rounded-full blur-2xl"></div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-white/60 text-sm font-bold uppercase tracking-widest">Profile Views</span>
              <Store size={20} className="text-[#E8B923]" />
            </div>
            <p className="text-3xl font-serif font-bold">1,204</p>
          </div>
          <div className="bg-[#0A0A0A] border border-[#27272a] rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8B923]/10 rounded-full blur-2xl"></div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-white/60 text-sm font-bold uppercase tracking-widest">Booth Status</span>
              <Package size={20} className="text-[#E8B923]" />
            </div>
            <p className="text-xl font-serif font-bold text-green-500">Confirmed (B-42)</p>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-[#0A0A0A] border border-[#27272a] rounded-xl p-6">
          <h3 className="font-serif text-xl font-bold mb-6">Recent Marketplace Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-white/50 font-bold uppercase tracking-widest text-[10px] border-b border-[#27272a]">
                <tr>
                  <th className="pb-3">Order ID</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Product</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272a]">
                <tr>
                  <td className="py-4 font-mono text-[#E8B923]">ORD-001</td>
                  <td className="py-4">Nnamdi Eze</td>
                  <td className="py-4">Handwoven Akwete Cloth</td>
                  <td className="py-4">₦45,000</td>
                  <td className="py-4"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">Paid</span></td>
                </tr>
                <tr>
                  <td className="py-4 font-mono text-[#E8B923]">ORD-002</td>
                  <td className="py-4">Chika Obi</td>
                  <td className="py-4">Bronze Ikenga Replica</td>
                  <td className="py-4">₦120,000</td>
                  <td className="py-4"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">Paid</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
