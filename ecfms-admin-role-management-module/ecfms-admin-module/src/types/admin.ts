export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'SUB_ADMIN' | 'STAFF' | 'VENDOR';

export interface Permissions {
  all?: boolean;
  manage_admins?: boolean;
  manage_sub_admins?: boolean;
  manage_staff?: boolean;
  manage_vendors?: boolean;
  manage_tickets?: boolean;
  manage_payments?: boolean;
  view_reports?: boolean;
  system_settings?: boolean;
  [key: string]: boolean | undefined;
}

export interface Profile {
  id: string;
  username: string;
  full_name: string | null;
  role: Role;
  permissions: Permissions;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: string;
  actor_id: string | null;
  action: string;
  target_id: string | null;
  target_type: string;
  metadata: any;
  created_at: string;
  profiles?: { username: string; full_name: string; role: string }; // Joined actor profile
}
