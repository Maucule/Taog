# Requirements

- Build only the interface for a streetwear showcase system; use local mock showcase data and do not implement a showcase-content backend or database in this phase.
- Use a grayscale-only palette with dark mode by default, condensed uppercase display typography, clean sans-serif body text, curved surfaces, and geometric pattern backgrounds.
- Provide reusable accessible UI primitives in `components/ui`: Button, Input, Textarea, Card, Badge, Modal, PatternBackground, Navbar, and Footer.
- Provide a responsive landing page, real Supabase email/password login route, protected administrator showcase list, create/edit forms, mock link-generation modal, and public showcase route with an invalid-token state.
- Use Supabase Auth for real sessions. Read `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the environment, refresh cookies in middleware, validate users server-side with `auth.getUser()`, and redirect unauthenticated `/admin` requests to `/login`.
- Keep showcase data in `lib/mock`; design components so a future data source can replace mock data without changing the visual layer.
- Keep routes mobile-first and accessible with visible focus states, semantic controls, and alt text or equivalent accessible labels for visual assets.
