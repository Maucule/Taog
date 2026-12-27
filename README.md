# Showcase

A grayscale urban streetwear showcase system built with Next.js App Router, TypeScript, Tailwind CSS, Supabase Auth, and local mock showcase data. The showcase content remains interface-only in this phase; authentication is real and protected by Supabase sessions.

## Run locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Fill `.env.local` with the URL and anon key from **Supabase Dashboard → Project Settings → API**:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Create an email/password user in **Supabase Dashboard → Authentication → Users**, then use that account at `/login`. The administrator routes call `auth.getUser()` server-side and redirect unauthenticated visitors to the login page. Sign out clears the Supabase session and returns to `/login`.

## Routes

- `/` — landing page
- `/login` — real Supabase email/password login
- `/admin/montras` — protected showcase management list
- `/admin/montras/nova` — protected create showcase form
- `/admin/montras/:id/editar` — protected edit showcase form
- `/m/:token` — public showcase template (try `/m/abc123`)

Mock showcase data lives in `lib/mock/showcases.ts` and is intentionally shaped so it can later be replaced with real data without changing UI components.
