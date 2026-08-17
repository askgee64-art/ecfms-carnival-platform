import { Role } from '../types/admin';

export const ROLE_HIERARCHY: Record<Role, number> = {
  SUPER_ADMIN: 100,
  ADMIN: 80,
  SUB_ADMIN: 60,
  STAFF: 40,
  VENDOR: 20,
};

/**
 * Determines if the actor's role is strictly higher than the target's role.
 */
export function canManageRole(actorRole: Role, targetRole: Role): boolean {
  if (actorRole === 'SUPER_ADMIN') return true; // Super admin can manage anyone, including other super admins if needed (or restrict in UI)
  return ROLE_HIERARCHY[actorRole] > ROLE_HIERARCHY[targetRole];
}

/**
 * Determines what roles an actor can create.
 */
export function getCreatableRoles(actorRole: Role): Role[] {
  if (actorRole === 'SUPER_ADMIN') return ['ADMIN', 'SUB_ADMIN', 'STAFF', 'VENDOR'];
  if (actorRole === 'ADMIN') return ['SUB_ADMIN', 'STAFF', 'VENDOR'];
  if (actorRole === 'SUB_ADMIN') return ['STAFF', 'VENDOR'];
  return [];
}
