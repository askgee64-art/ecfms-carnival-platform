# ECFMS Module Integration Guide

## 1. Environment Variables
Ensure your existing `.env.local` contains:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```
**CRITICAL:** `SUPABASE_SERVICE_ROLE_KEY` must never be prefixed with `NEXT_PUBLIC_`.

## 2. Dependencies
This module uses your existing dependencies:
* `@supabase/supabase-js`
* `@supabase/ssr`
* `lucide-react`
* `tailwindcss`

No new `npm install` is required.

## 3. Middleware Patch (`src/middleware.ts`)
To protect these new routes, apply this logic to your existing `middleware.ts` inside the `/admin` protection block:

```typescript
// Replace or merge with your existing admin block
const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');

if (isAdminRoute) {
  if (!user) return NextResponse.redirect(new URL('/login', request.url));
  
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  
  if (!profile) return NextResponse.redirect(new URL('/login?error=UnauthorizedAccess', request.url));

  // Determine allowed roles for generic /admin
  const allowedAdminRoles = ['SUPER_ADMIN', 'ADMIN', 'SUB_ADMIN', 'STAFF'];
  
  if (!allowedAdminRoles.includes(profile.role)) {
     return NextResponse.redirect(new URL('/login?error=UnauthorizedRole', request.url));
  }
}
```

## 4. Login Logic (`src/app/login/actions.ts` or similar)
Ensure that your successful login redirect handles the new roles:
```typescript
if (['SUPER_ADMIN', 'ADMIN', 'SUB_ADMIN', 'STAFF'].includes(profile.role)) {
  redirect('/admin');
} else if (profile.role === 'VENDOR') {
  redirect('/vendor');
}
```

## 5. Dashboard Sidebar Update
Update your `src/components/admin/Sidebar.tsx` (or `layout.tsx`) to link to the new routes:
* `/admin/admins`
* `/admin/sub-admins`
* `/admin/staff`
* `/admin/vendors`
* `/admin/audit-logs`
