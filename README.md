# MarketMate AI

**Your AI Marketing Partner for Smarter Business Growth.**

MarketMate AI is a full-stack marketing workspace for small businesses, local shops, restaurants, cafés and home-based businesses. It combines AI content generation, campaign planning, offers, customer insights, analytics and prioritised recommendations in one premium dashboard — no agency required.

## Tech stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** + shadcn-style UI primitives (Radix UI)
- **Supabase** (PostgreSQL + Authentication + Row Level Security)
- **Lucide React** icons
- **Recharts** for analytics

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The app runs in **demo mode** out of the box (sample data, no Supabase required) so you can explore the full dashboard immediately. Connect Supabase to enable authentication, persistence and real per-user data.

## Supabase setup

### 1. Create a project

Create a project at [supabase.com](https://supabase.com) and open **Project Settings → API**.

### 2. Create the database schema

Open **SQL Editor → New query**, paste the contents of [`supabase/schema.sql`](./supabase/schema.sql) and run it. The script is idempotent and creates:

| Table | Purpose |
| --- | --- |
| `profiles` | One row per authenticated user (auto-created by trigger) |
| `businesses` | One business profile per user |
| `products` | Products / services belonging to a business |
| `campaigns` | Campaigns and offers (offer fields live on campaigns) |
| `generated_content` | AI-generated content history |
| `campaign_analytics` | Daily reach / impressions / clicks / engagement / conversions |

Every table has UUID primary keys, timestamps, foreign keys and **Row Level Security** enabled. Policies restrict all reads and writes to `auth.uid() = user_id` (and `auth.uid() = id` for profiles), so a user can only ever access their own business data.

The schema also installs:

- `handle_new_user()` trigger — creates a `profiles` row on sign-up.
- `set_updated_at()` triggers for `businesses` and `campaigns`.
- A partial unique index on `(business_id, offer_code)` for promo codes.

### 3. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in your project values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
GEMINI_API_KEY=your-gemini-api-key
```

`GEMINI_API_KEY` is optional and is only used by the server-side generation route. Keep it private; do not use a `NEXT_PUBLIC_` prefix. Without it, MarketMate uses its built-in fallback generator. Restart the dev server after changing environment variables. The dashboard will now require authentication and persist generated content and campaigns to Supabase.

### 4. Configure auth redirects

In **Authentication → URL Configuration**:

- **Site URL**: `http://localhost:3000` (use your production URL after deploying)
- **Redirect URLs**: add `http://localhost:3000/auth/callback` (and `https://your-domain.com/auth/callback` in production). Wildcards such as `https://*.vercel.app/auth/callback` are supported.

Also enable **Authentication → Providers → Email → Confirm email** so new users must verify their address.

Email confirmation and password-reset links are routed through `/auth/callback`, which verifies the link, starts a session and redirects to the correct page. The callback accepts both Supabase flows:

- `?code=...` — the default PKCE flow used by `{{ .ConfirmationURL }}`. The link must be opened in the same browser that started the sign-up, because it relies on a short-lived code-verifier cookie. This is the default and works out of the box.
- `?token_hash=...&type=...` — the most robust flow, including when the link is opened on a different device or browser. To use it, edit the email templates in **Authentication → Email Templates** and point them at the app:

  ```html
  <!-- Confirm signup -->
  <a href="{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=email&next=/dashboard">
    Confirm your email
  </a>

  <!-- Reset password -->
  <a href="{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=recovery&next=/reset-password">
    Reset your password
  </a>
  ```

If confirmation links land on the app root instead of `/auth/callback`, the redirect URL is missing from the allow-list above. Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`) in production so generated links always use the correct host.

## Project structure

```
app/
  page.tsx                  Landing page
  (auth)/                   Login, signup, forgot & reset password
  auth/callback/route.ts    Supabase auth code exchange
  (dashboard)/              Authenticated workspace + sidebar layout
    dashboard/              Overview
    business/               Business profile form
    studio/                 AI content studio
    campaigns/              Campaign planner
    customers/              Customer insights
    offers/                 Offers & discounts
    analytics/              Analytics
    recommendations/        AI recommendations
    settings/               Account settings
  actions/                  Server actions (business, content, campaigns, offers, settings)
components/
  auth/ dashboard/ forms/ landing/ ui/ brand/
lib/
  ai.ts                     On-device content & recommendation engine
  queries.ts                Cached server-side data access
  supabase/                 Browser, server and middleware clients
  demo-data.ts              Sample workspace data
supabase/schema.sql         Database schema + RLS policies
```

## How the AI works

The content, campaign and offer generators call Gemini through the server-side `/api/ai/generate` route. Content is saved to the existing `generated_content` table and generated campaigns to `campaigns`; offer ideas can be copied into the existing offer form. If Gemini is unavailable or no key is configured, the route returns a built-in fallback instead. Recommendations and audience modeling continue to use the deterministic helpers in `lib/ai.ts`.

## Scripts

```bash
npm run dev        # Development server
npm run build      # Production build
npm run start      # Start production server
npm run typecheck  # TypeScript check
```

## Notes

- No `localStorage` is used for application data. Supabase is the single source of truth.
- Dashboard pages on the server use cached queries (`lib/queries.ts`) and actions call `revalidatePath` after mutations.
- The demo workspace is read-only for writes and clearly labelled; content generation still works in-memory so you can try the AI.
