import React from 'react';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { getAuthenticatedUser, hasPermission } from '../../../lib/authorization';
import { UserTableClient } from '../../../components/admin/UserTableClient';
import { Profile } from '../../../types/admin';
import { canManageRole } from '../../../lib/roles';

export default async function SubAdminsPage() {
  const actor = await getAuthenticatedUser();
  if (!actor || (!hasPermission(actor, 'manage_sub_admins') && actor.role !== 'SUPER_ADMIN')) {
    return <div className="p-8 text-red-500 font-bold">Unauthorized to view Sub-Administrators.</div>;
  }

  const cookieStore = await cookies();
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: { get(name: string) { return cookieStore.get(name)?.value; }, set(name: string, value: string, options: any){}, remove(name: string, options: any){} }
  });

  const { data } = await supabase.from('profiles').select('*').eq('role', 'SUB_ADMIN').order('created_at', { ascending: false });
  const users = (data || []) as Profile[];

  const canCreate = canManageRole(actor.role, 'SUB_ADMIN') && hasPermission(actor, 'manage_sub_admins');

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <UserTableClient title="Sub-Administrators" users={users} targetRole="SUB_ADMIN" canCreate={canCreate} />
    </div>
  );
}



