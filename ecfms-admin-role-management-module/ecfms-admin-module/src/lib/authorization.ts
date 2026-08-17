import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { Profile, Role, Permissions } from '../types/admin';

export async function getAuthenticatedUser(): Promise<Profile | null> {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { get(name: string) { return cookieStore.get(name)?.value; }, set() {}, remove() {} } }
  );

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return profile as Profile | null;
}

export function hasPermission(profile: Profile, permissionKey: keyof Permissions): boolean {
  if (profile.role === 'SUPER_ADMIN' || profile.permissions?.all) return true;
  return !!profile.permissions?.[permissionKey];
}
