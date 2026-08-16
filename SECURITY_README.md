# Enterprise Security & Admin Initialization

## The Philosophy
In accordance with enterprise security standards (OWASP), **we absolutely do not hardcode passwords, master keys, or "admin@admin.com" credentials anywhere in the source code**. Hardcoded credentials are the number one cause of enterprise breaches.

Instead, we rely on **Supabase Auth** (which handles secure bcrypt hashing, salting, and JWT issuance) backed by **Next.js Server Actions** and **HttpOnly secure cookies**.

## How to Initialize Your First Super Admin

Because we do not have a hardcoded backdoor, you must initialize the first `SUPER_ADMIN` securely through your environment:

### Step 1: Sign up normally
1. Go to your deployed website's login page (`/login`).
2. Click "Use Passwordless Magic Link".
3. Enter your official board email (e.g., `director@ndiigbo.com`) and log in.

### Step 2: Escalate privileges via Supabase
Right now, you are a standard user. To give yourself `SUPER_ADMIN` privileges:
1. Log into your Supabase Dashboard at `app.supabase.com`.
2. Go to the **Table Editor** > `profiles` table.
3. Find your email/record.
4. Double-click the `role` column and change it from `VISITOR` to `SUPER_ADMIN`.
5. Click Save.

### Step 3: Enterprise Access
1. Refresh the application.
2. The Next.js Edge Middleware (`src/middleware.ts`) will securely decode your JWT, read your elevated `SUPER_ADMIN` role from the database, and grant you access to `/admin`.
3. From the Admin Dashboard, you can now securely invite other board members, finance officers, and ticketing agents without ever touching the database again.

## Security Features Implemented
* **Edge Middleware Interception:** Every request to `/admin/*` is intercepted at the edge. If the JWT is invalid or the user lacks the `SUPER_ADMIN`, `BOARD_MEMBER`, `FINANCE`, or `TICKET_OFFICER` role, they are instantly bounced back to `/login`.
* **HttpOnly Cookies:** We use `@supabase/ssr`. Authentication tokens are never exposed to `localStorage` or client-side JavaScript, neutralizing Cross-Site Scripting (XSS) token theft.
* **Server Actions:** Form submissions (like login) happen securely on the server (`src/app/login/actions.ts`), neutralizing Cross-Site Request Forgery (CSRF).
* **Row Level Security (RLS):** Even if an attacker bypassed the UI, the PostgreSQL database inherently rejects any query attempting to read or write sensitive data unless the database token proves they are an admin.
