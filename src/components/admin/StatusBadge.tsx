import React from 'react';

export function StatusBadge({ active }: { active: boolean }) {
  return (
    <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full ${
      active ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
    }`}>
      {active ? 'Active' : 'Inactive'}
    </span>
  );
}
