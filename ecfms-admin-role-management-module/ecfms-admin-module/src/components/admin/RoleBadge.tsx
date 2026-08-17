import React from 'react';
import { Role } from '../../types/admin';

const ROLE_COLORS: Record<Role, string> = {
  SUPER_ADMIN: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  ADMIN: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  SUB_ADMIN: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  STAFF: 'bg-stone-500/20 text-stone-400 border-stone-500/30',
  VENDOR: 'bg-[#E8B923]/20 text-[#E8B923] border-[#E8B923]/30',
};

export function RoleBadge({ role }: { role: Role }) {
  return (
    <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full border ${ROLE_COLORS[role]}`}>
      {role.replace('_', ' ')}
    </span>
  );
}
