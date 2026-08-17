# ECFMS Administration & Role Management Module

A drop-in administrative subsystem for the ECFMS Carnival Platform that integrates directly with Supabase Auth and the existing `public.profiles` schema.

## Features
* Strict Hierarchical Role Management (`SUPER_ADMIN` > `ADMIN` > `SUB_ADMIN` > `STAFF` > `VENDOR`)
* Server-side Enforcement of Permissions & Roles.
* Complete Administrative Audit Logging.
* Reusable Tailwind UI matched to the ECFMS Black & Gold styling.

## Installation
1. Extract this ZIP file.
2. Copy the `src` folder into your existing ECFMS root directory (merging into your existing `src`).
3. Execute the SQL migrations located in the `database/` folder in your Supabase SQL Editor.
4. Follow the instructions in `INTEGRATION.md` to patch your existing `middleware.ts` and ensure environment variables are configured.

## Architecture & Security
* User creation uses the `SUPABASE_SERVICE_ROLE_KEY` purely server-side (`src/lib/admin-actions.ts`). 
* No secrets are exposed to the client.
* RLS prevents users from upgrading their own roles maliciously.
