"use client";

import { Edit, Trash2, Plus, Database } from "lucide-react";

export default function AdminCMSPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="font-serif text-3xl font-bold">Content Management System</h2>
          <p className="text-theme-textMuted text-sm mt-1">Manage database records without touching code.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-theme-gold text-black rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-theme-goldLight transition-colors shadow-glow">
          <Plus size={14} /> New Record
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b border-[#27272a]">
        {["Programs", "Ticket Tiers", "Cultural Artifacts", "Locations", "Announcements"].map((tab, i) => (
          <button key={i} className={`pb-3 text-sm font-bold uppercase tracking-widest px-2 ${i === 0 ? 'text-theme-gold border-b-2 border-theme-gold' : 'text-theme-textMuted hover:text-white'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Dynamic Data Table */}
      <div className="bg-[#111111] border border-[#27272a] rounded-xl overflow-hidden">
        <div className="p-4 border-b border-[#27272a] bg-[#18181b] flex items-center gap-3">
          <Database size={16} className="text-theme-gold" />
          <span className="font-mono text-xs text-white/70">SELECT * FROM public.programs</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-white/50 font-bold uppercase tracking-widest text-[10px] bg-[#0A0A0A]">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Start Time</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <div className="divide-y divide-[#27272a] contents">
              {[
                { id: "prg-1", title: "Opening Ceremony", cat: "Ceremony", time: "Dec 18, 2026", status: "Published" },
                { id: "prg-2", title: "Atilogwu Dance Competition", cat: "Dance", time: "Dec 19, 2026", status: "Published" },
                { id: "prg-3", title: "Tech Summit", cat: "Business", time: "Dec 20, 2026", status: "Draft" },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-[#18181b] transition-colors">
                  <td className="p-4 font-mono text-white/30 text-xs">{row.id}</td>
                  <td className="p-4 font-bold">{row.title}</td>
                  <td className="p-4"><span className="border border-[#27272a] bg-[#050505] px-2 py-1 rounded text-xs">{row.cat}</span></td>
                  <td className="p-4 text-white/70">{row.time}</td>
                  <td className="p-4">
                    <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded ${row.status === 'Published' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="p-4 flex justify-end gap-3">
                    <button className="text-theme-textMuted hover:text-white"><Edit size={16}/></button>
                    <button className="text-theme-textMuted hover:text-red-500"><Trash2 size={16}/></button>
                  </td>
                </tr>
              ))}
            </div>
          </table>
        </div>
      </div>
    </div>
  );
}

