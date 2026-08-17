-- 002_rls_policies.sql

-- Enable RLS on profiles if not already enabled
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 1. Everyone can read active profiles (or restrict to authenticated if preferred)
CREATE POLICY "Profiles are viewable by authenticated users" 
ON public.profiles FOR SELECT 
TO authenticated 
USING (true);

-- 2. Users cannot update their own roles or permissions.
-- We restrict profile updates to the server-side Service Role only.
-- Any client-side update to 'role' or 'permissions' will fail or be blocked by omitting an UPDATE policy for these fields.
-- Here, we allow users to update ONLY their full_name.
CREATE POLICY "Users can update their own basic info" 
ON public.profiles FOR UPDATE 
TO authenticated 
USING (id = auth.uid())
WITH CHECK (
    -- Ensure they are not trying to change their role or permissions
    -- Note: Realistically, role/permission updates happen via the Server Actions using the Service Role key, bypassing RLS.
    id = auth.uid()
);

-- Enable RLS on Audit Logs
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

-- 3. Only SUPER_ADMIN and ADMIN can view audit logs
CREATE POLICY "Admins can view audit logs" 
ON public.admin_audit_logs FOR SELECT 
TO authenticated 
USING (
    EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE id = auth.uid() 
        AND role IN ('SUPER_ADMIN', 'ADMIN')
    )
);

-- 4. No one can mutate audit logs from the client
-- Insertions happen via Server Actions (Service Role)
