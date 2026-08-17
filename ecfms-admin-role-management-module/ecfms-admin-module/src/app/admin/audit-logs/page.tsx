import React from 'react';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { getAuthenticatedUser } from '../../../lib/authorization';
import { AuditLog } from '../../../types/admin';
import { ShieldAlert, Activity } from 'lucide-react';

export default async function AuditLogsPage() {
  const actor = await getAuthenticatedUser();
  if (!actor || !['SUPER_ADMIN', 'ADMIN'].includes(actor.role)) {
    return <div className="p-8 text-red-500 font-bold">Unauthorized. Super Admin or Admin access required.</div>;
  }

  const cookieStore = await cookies();
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: { get(name: string) { return cookieStore.get(name)?.value; }, set(name: string, value: string, options: any){}, remove(name: string, options: any){} }
  });

  const { data } = await supabase
    .from('admin_audit_logs')
    .select('*, profiles(username, full_name, role)')
    .order('created_at', { ascending: false })
    .limit(100);

  const logs = (data || []) as AuditLog[];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto w-full">
      <div className="flex items-center gap-3 mb-8">
        <Activity className="text-[#E8B923]" size={32} />
        <h2 className="font-serif text-3xl font-bold text-white">System Audit Logs</h2>
      </div>

      {logs.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-[#111] border border-[#27272a] rounded-xl text-center">
          <ShieldAlert size={48} className="text-[#E8B923]/50 mb-4" />
          <h3 className="font-serif text-xl font-bold text-white mb-2">No logs found.</h3>
        </div>
      ) : (
        <div className="bg-[#111111] border border-[#27272a] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm font-sans text-white">
              <thead className="text-white/50 font-bold uppercase tracking-widest text-[10px] bg-[#0A0A0A]">
                <tr>
                  <th className="p-4 border-b border-[#27272a]">Timestamp</th>
                  <th className="p-4 border-b border-[#27272a]">Actor</th>
                  <th className="p-4 border-b border-[#27272a]">Action</th>
                  <th className="p-4 border-b border-[#27272a]">Target Type</th>
                  <th className="p-4 border-b border-[#27272a]">Metadata</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272a]">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#18181b] transition-colors">
                    <td className="p-4 text-white/50 text-xs whitespace-nowrap">{new Date(log.created_at).toLocaleString()}</td>
                    <td className="p-4">
                      <span className="font-mono text-[#E8B923]">{log.profiles?.username || 'System'}</span>
                      <span className="block text-[10px] text-white/40">{log.profiles?.role}</span>
                    </td>
                    <td className="p-4 font-bold text-white/80">{log.action}</td>
                    <td className="p-4"><span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono">{log.target_type}</span></td>
                    <td className="p-4 text-xs font-mono text-white/40 max-w-xs truncate">{JSON.stringify(log.metadata)}</td>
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



