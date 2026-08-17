"use server";

import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser, hasPermission } from './authorization';
import { canManageRole } from './roles';
import { Role, Permissions } from '../types/admin';

// Initialize Supabase Admin Client (Server-side ONLY)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
);

async function logAudit(actorId: string, action: string, targetId: string, targetType: string, metadata: any = {}) {
  await supabaseAdmin.from('admin_audit_logs').insert({
    actor_id: actorId,
    action,
    target_id: targetId,
    target_type: targetType,
    metadata
  });
}

export async function createUserAction(data: { email: string; password?: string; username: string; full_name: string; role: Role; permissions: Permissions; is_active: boolean }) {
  const actor = await getAuthenticatedUser();
  if (!actor) throw new Error("Unauthorized");

  // Verify actor hierarchy
  if (!canManageRole(actor.role, data.role)) {
    throw new Error(`Unauthorized: You cannot create a user with role ${data.role}`);
  }

  // Check specific permissions based on target role
  if (data.role === 'ADMIN' && !hasPermission(actor, 'manage_admins')) throw new Error("Missing permission: manage_admins");
  if (data.role === 'SUB_ADMIN' && !hasPermission(actor, 'manage_sub_admins')) throw new Error("Missing permission: manage_sub_admins");
  if (data.role === 'STAFF' && !hasPermission(actor, 'manage_staff')) throw new Error("Missing permission: manage_staff");
  if (data.role === 'VENDOR' && !hasPermission(actor, 'manage_vendors')) throw new Error("Missing permission: manage_vendors");

  // Create user in Auth
  const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
    email: data.email,
    password: data.password || Math.random().toString(36).slice(-10) + "A1!",
    email_confirm: true,
  });

  if (authError) throw new Error(authError.message);
  if (!authData.user) throw new Error("Failed to create user");

  // Create Profile
  const { error: profileError } = await supabaseAdmin.from('profiles').insert({
    id: authData.user.id,
    username: data.username,
    full_name: data.full_name,
    role: data.role,
    permissions: data.permissions,
    is_active: data.is_active
  });

  if (profileError) {
    // Rollback auth user if profile fails
    await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
    throw new Error(profileError.message);
  }

  await logAudit(actor.id, `${data.role}_CREATED`, authData.user.id, 'USER', { username: data.username });
  return { success: true, userId: authData.user.id };
}

export async function updateUserStatusAction(userId: string, targetRole: Role, isActive: boolean) {
  const actor = await getAuthenticatedUser();
  if (!actor) throw new Error("Unauthorized");
  if (!canManageRole(actor.role, targetRole)) throw new Error("Unauthorized hierarchy");

  const { error } = await supabaseAdmin.from('profiles').update({ is_active: isActive }).eq('id', userId);
  if (error) throw new Error(error.message);

  await logAudit(actor.id, isActive ? 'USER_ACTIVATED' : 'USER_DEACTIVATED', userId, 'USER', { targetRole });
  return { success: true };
}
