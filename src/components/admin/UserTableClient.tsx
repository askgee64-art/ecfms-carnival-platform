"use client";

import React, { useState } from 'react';
import { Profile, Role } from '../../types/admin';
import { StatusBadge } from './StatusBadge';
import { RoleBadge } from './RoleBadge';
import { updateUserStatusAction } from '../../lib/admin-actions';
import { ShieldAlert, UserPlus, MoreVertical, Edit, Power, PowerOff } from 'lucide-react';

interface Props {
  title: string;
  users: Profile[];
  targetRole: Role;
  canCreate: boolean;
}

export function UserTableClient({ title, users, targetRole, canCreate }: Props) {
  const [userList, setUserList] = useState(users);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const toggleStatus = async (id: string, currentStatus: boolean, role: Role) => {
    setLoadingId(id);
    try {
      await updateUserStatusAction(id, role, !currentStatus);
      setUserList(prev => prev.map(u => u.id === id ? { ...u, is_active: !currentStatus } : u));
    } catch (e: any) {
      alert(e.message);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-serif text-3xl font-bold text-white">{title}</h2>
        {canCreate && (
          <button className="flex items-center gap-2 px-4 py-2 bg-[#E8B923] text-black rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-[#FDE047] transition-colors shadow-[0_0_15px_rgba(232,185,35,0.3)]">
            <UserPlus size={14} /> Add {targetRole.replace('_', ' ')}
          </button>
        )}
      </div>

      {userList.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-[#111] border border-[#27272a] rounded-xl text-center">
          <ShieldAlert size={48} className="text-[#E8B923]/50 mb-4" />
          <h3 className="font-serif text-xl font-bold text-white mb-2">No {title.toLowerCase()} found.</h3>
          <p className="text-white/50 text-sm font-sans">
            {canCreate ? `Create your first ${targetRole.replace('_', ' ').toLowerCase()} to begin managing the platform.` : 'You do not have permission to view or create these users.'}
          </p>
        </div>
      ) : (
        <div className="bg-[#111111] border border-[#27272a] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm font-sans text-white">
              <thead className="text-white/50 font-bold uppercase tracking-widest text-[10px] bg-[#0A0A0A]">
                <tr>
                  <th className="p-4 border-b border-[#27272a]">Username</th>
                  <th className="p-4 border-b border-[#27272a]">Full Name</th>
                  <th className="p-4 border-b border-[#27272a]">Role</th>
                  <th className="p-4 border-b border-[#27272a]">Status</th>
                  <th className="p-4 border-b border-[#27272a]">Created At</th>
                  <th className="p-4 border-b border-[#27272a] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272a]">
                {userList.map((u) => (
                  <tr key={u.id} className="hover:bg-[#18181b] transition-colors">
                    <td className="p-4 font-mono text-[#E8B923]">{u.username}</td>
                    <td className="p-4 font-medium">{u.full_name || '—'}</td>
                    <td className="p-4"><RoleBadge role={u.role} /></td>
                    <td className="p-4"><StatusBadge active={u.is_active} /></td>
                    <td className="p-4 text-white/50 text-xs">{new Date(u.created_at).toLocaleDateString()}</td>
                    <td className="p-4 flex justify-end gap-2">
                      <button className="p-2 text-white/50 hover:text-[#E8B923] transition-colors" title="Edit Permissions">
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => toggleStatus(u.id, u.is_active, u.role)}
                        disabled={loadingId === u.id}
                        className={`p-2 transition-colors ${u.is_active ? 'text-white/50 hover:text-red-400' : 'text-white/50 hover:text-green-400'} disabled:opacity-30`}
                        title={u.is_active ? "Deactivate" : "Activate"}
                      >
                        {u.is_active ? <PowerOff size={16} /> : <Power size={16} />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
