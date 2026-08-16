# Enterprise Carnival Platform

An enterprise-grade ticketing, commerce, and content management platform built on Next.js 15, Supabase, and a modern payment/AI abstraction layer.

## Architecture

- **Frontend:** Next.js 15 (App Router), React, TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Next.js API Routes / Server Actions
- **Database & Auth:** Supabase PostgreSQL & Auth (RBAC implemented via Enum roles and RLS)
- **Payments:** Abstracted provider logic (Stripe, Paystack, Flutterwave)
- **AI Orchestration:** Dynamic LLM routing (OpenAI, Gemini, Anthropic) via Server Actions
- **Media & Storage:** Cloudinary or Supabase Storage

## Directory Structure

```
├── .github/workflows/    # CI/CD pipelines
├── src/
│   ├── app/              # Next.js App Router (Pages, Layouts, API Routes)
│   ├── components/       # Shared UI, Layouts, Forms
│   ├── lib/              # Core logic (Supabase, Auth, Utils)
│   ├── services/         # Providers (AI, Payments, Notifications)
│   └── types/            # TypeScript definitions
├── supabase/
│   └── migrations/       # Supabase SQL Schema Migrations
└── tests/                # Unit & Integration Tests (Jest/Playwright)
```

## Getting Started

1. **Clone & Install**
   ```bash
   git clone <repo>
   cd project
   npm install
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env.local` and populate your secrets.
   ```bash
   cp .env.example .env.local
   ```

3. **Supabase Local Development**
   Ensure Docker is running, then start the Supabase local stack:
   ```bash
   npx supabase start
   # This will automatically apply migrations from supabase/migrations
   ```

4. **Run the Application**
   ```bash
   npm run dev
   ```

## Development Guidelines

- **No Secrets in Source:** All credentials MUST live in `.env.local`.
- **UI Consistency:** The exact approved UI (from the provided design source) is non-negotiable. Only integrate data logic; do not modify the design tokens or layouts.
- **Role-Based Access:** Verify `user_role` in `middleware.ts` or Server Actions before executing mutations.

## Deployment

This platform is containerized and CI/CD-ready. It can be deployed to Vercel (preferred for Next.js) or any Docker-compatible hosting (AWS, DigitalOcean, Railway).
Ensure all environment variables from `.env.example` are securely injected into your production environment.
