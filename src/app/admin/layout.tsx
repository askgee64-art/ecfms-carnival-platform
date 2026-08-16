import Link from "next/link";
import { LayoutDashboard, Ticket, Users, FileText, Settings, Calendar, Menu, Archive, BookOpen, Globe2, Heart, Video } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col md:flex-row font-sans text-white">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#111111] border-r border-[#27272a] flex flex-col hidden md:flex h-screen overflow-y-auto">
        <div className="p-6 border-b border-[#27272a]">
          <h1 className="font-serif font-black text-xl text-theme-gold leading-tight">NDI IGBO<br/>ECOSYSTEM</h1>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <div className="text-[10px] font-display font-bold uppercase tracking-widest text-theme-textMuted mb-2 px-4 mt-2">Core</div>
          <Link href="/admin" className="flex items-center gap-3 px-4 py-2.5 bg-[#1E1E1E] rounded-lg text-theme-gold font-medium text-sm">
            <LayoutDashboard size={16} /> Dashboard
          </Link>
          <Link href="/admin/users" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#1E1E1E] rounded-lg text-theme-textMuted hover:text-white transition-colors text-sm">
            <Users size={16} /> Users & Roles
          </Link>
          
          <div className="text-[10px] font-display font-bold uppercase tracking-widest text-theme-textMuted mb-2 px-4 mt-6">Carnival & Commerce</div>
          <Link href="/admin/programs" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#1E1E1E] rounded-lg text-theme-textMuted hover:text-white transition-colors text-sm">
            <Calendar size={16} /> Programs & Events
          </Link>
          <Link href="/admin/tickets" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#1E1E1E] rounded-lg text-theme-textMuted hover:text-white transition-colors text-sm">
            <Ticket size={16} /> Ticketing
          </Link>
          <Link href="/admin/donations" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#1E1E1E] rounded-lg text-theme-textMuted hover:text-white transition-colors text-sm">
            <Heart size={16} /> Donations & Sponsors
          </Link>

          <div className="text-[10px] font-display font-bold uppercase tracking-widest text-theme-textMuted mb-2 px-4 mt-6">Cultural Ecosystem</div>
          <Link href="/admin/museum" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#1E1E1E] rounded-lg text-theme-textMuted hover:text-white transition-colors text-sm">
            <Archive size={16} /> Digital Museum
          </Link>
          <Link href="/admin/learning" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#1E1E1E] rounded-lg text-theme-textMuted hover:text-white transition-colors text-sm">
            <BookOpen size={16} /> Learning Hub
          </Link>
          <Link href="/admin/diaspora" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#1E1E1E] rounded-lg text-theme-textMuted hover:text-white transition-colors text-sm">
            <Globe2 size={16} /> Diaspora Hub
          </Link>
          <Link href="/admin/media" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#1E1E1E] rounded-lg text-theme-textMuted hover:text-white transition-colors text-sm">
            <Video size={16} /> Media & Streaming
          </Link>
          <Link href="/admin/content" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#1E1E1E] rounded-lg text-theme-textMuted hover:text-white transition-colors text-sm">
            <FileText size={16} /> CMS / General
          </Link>
        </nav>
        <div className="p-4 border-t border-[#27272a]">
          <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 hover:bg-[#1E1E1E] rounded-lg text-theme-textMuted hover:text-white transition-colors text-sm">
            <Settings size={16} /> Site Settings
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        {/* Top Header (Mobile) */}
        <header className="md:hidden flex items-center justify-between p-4 bg-[#111111] border-b border-[#27272a]">
            <h1 className="font-serif font-black text-lg text-theme-gold">NDI IGBO ADMIN</h1>
            <Menu size={24} className="text-white" />
        </header>
        <div className="p-6 md:p-10 flex-1 bg-[#0A0A0A]">
          {children}
        </div>
      </main>
    </div>
  );
}