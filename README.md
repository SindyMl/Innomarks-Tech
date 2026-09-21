# Innomarks Tech — Public Site + Internal Lead Portal

A production-ready MVP for **Innomarks Tech (Pty) Ltd**, a marketing and growth
services division. The project has two parts:

1. **Public marketing site** (`/`) — hero, about, services, team, and a
   "Project Discovery" lead-capture form.
2. **Internal lead portal** (`/admin`) — Supabase-protected dashboard for
   managing submitted leads (sort, filter, detail view, status pipeline).

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Supabase
(PostgreSQL + Auth)**, deployable to Vercel in one step.

---

## Contents

- [Quick start](#quick-start)
- [Supabase setup](#supabase-setup)
- [Environment variables](#environment-variables)
- [Email notifications (Web3Forms)](#email-notifications-web3forms)
- [Project structure](#project-structure)
- [Admin portal](#admin-portal)
- [Deploying to Vercel](#deploying-to-vercel)
- [Useful details](#useful-details)

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment (see "Supabase setup" first)
cp .env.example .env.local
# …fill in the values…

# 3. Run the dev server
npm run dev
# → http://localhost:3000
```

The admin portal lives at `http://localhost:3000/admin/login`.

> **Demo mode:** run `NEXT_PUBLIC_DEMO_MODE=true` *without* Supabase
> credentials for a fully interactive preview — sign in at `/admin/login`
> with `demo@innomarkstech.co.za` / `demo-password` and explore the seeded
> sample leads: submit the public form, open a lead, change its status,
> filter and sort the dashboard. Everything works in-memory (nothing is
> persisted across restarts). Production should always run against live
> Supabase data (leave demo mode off).

---

## Supabase setup

### 1. Create the project

1. Go to [supabase.com](https://supabase.com) → **New project**.
2. Pick a name (e.g. `innomarks-tech`), a strong database password, and the
   region closest to your users (e.g. `eu-central` / `af-` if available).

### 2. Run the schema

1. In the dashboard, open **SQL Editor → New query**.
2. Paste the entire contents of [`supabase/schema.sql`](supabase/schema.sql).
3. Click **Run**. This creates:
   - the `leads` table (with `source_detail` for "Other" answers and an
     `updated_at` column),
   - Row Level Security policies — **anon can INSERT** (public form),
     **authenticated can SELECT/UPDATE** (admin portal),
   - a CHECK constraint enforcing the 8 pipeline statuses,
   - indexes for status filtering and date sorting,
   - an `updated_at` trigger.

### 3. (Optional) Seed a few sample rows

Want something to show on the dashboard right away, before real submissions
arrive? Run `supabase/seed.sql` in the SQL Editor after the schema — it
inserts 8 realistic sample leads (one per pipeline status, each tagged
`(Sample)` in the company name, and deliberately different companies from the
in-app demo mode). It only inserts when the table is empty, so re-running it
is safe and it never duplicates real submissions.

Remove them later with:
`delete from leads where company_name like '%(Sample)%';`

### 4. Create an admin user

1. Dashboard → **Authentication → Users → Add user**.
2. Enter the team member's email + a password (enable "Auto confirm user").
   For this project the admin account is **`chantymulondo@gmail.com`**.
3. Repeat for each person who needs portal access.

That's it — the login page (`/admin/login`) authenticates against Supabase
Auth, and RLS lets signed-in users view and manage leads.

> **Optional hardening:** by default *any* authenticated user can view/update
> leads. To restrict the portal to specific emails, follow the commented
> `admin_emails` recipe at the bottom of `supabase/schema.sql`.

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | ⚠️ | Server-only secret that bypasses RLS. Not needed for normal operation — reserved for future admin scripts. **Never expose to the browser.** |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | — | Enables real lead notification emails via Web3Forms. Public by design. Empty ⇒ stub mode (logged, not sent). |
| `NEXT_PUBLIC_WEB3FORMS_ENDPOINT` | — | Web3Forms submission endpoint (default: `https://api.web3forms.com/submit`) |
| `NEXT_PUBLIC_EMAIL_FROM_NAME` | — | Friendly sender name on the notification email (default: `Innomarks Tech Website`) |
| `NEXT_PUBLIC_DEMO_MODE` | — | `true` to run a fully interactive preview with sample leads and demo login when Supabase isn't configured (defaults off) |

The same variables must be added in Vercel under
**Project → Settings → Environment Variables**.

---

## Email notifications (Web3Forms)

`lib/email.ts` sends a notification whenever a lead is submitted:

- **With `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` set** → sends a real email through
  Web3Forms.
- **Without it** → stub mode: the submission succeeds, and the email content
  is logged to the browser console. Perfect for local dev and preview deploys.

> **Why client-side?** Web3Forms' free plan only accepts submissions from a
> browser context — server-side POSTs are rejected with *"Use our API in
> client side or contact support with server IP address (Pro plan is
> required)."* So the lead is stored server-side (Supabase) as usual, and the
> notification is fired from the browser in `components/marketing/LeadForm.tsx`
> after a successful submit. The access key is public by design (it's embedded
> in HTML forms), which is why it uses the `NEXT_PUBLIC_` prefix.

**Web3Forms setup:** grab an access key at
[web3forms.com](https://web3forms.com) (create a form, copy the key), then set
`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in your environment. Optionally set
`NEXT_PUBLIC_EMAIL_FROM_NAME` for the sender label. Web3Forms relays each
submission as an email to the inbox tied to your access key.

---

## Project structure

```
app/
  page.tsx                     → marketing site (hero → about → services → team → form → footer)
  layout.tsx                   → root layout (Inter font, metadata)
  icon.svg                     → favicon (iT gradient mark)
  loading.tsx / not-found.tsx  → global loading & 404 states
  admin/
    layout.tsx                 → noindex metadata for the portal
    login/
      page.tsx                 → email/password sign-in (Supabase Auth)
    dashboard/
      page.tsx                 → leads table (sort by date, filter by status)
      loading.tsx              → dashboard skeleton
    leads/[id]/
      page.tsx                 → full lead detail + status control
      not-found.tsx            → lead-level 404
  api/leads/route.ts           → lead submission handler (validate → insert → notify)
components/
  Logo.tsx                     → iT gradient mark + wordmark (inline SVG)
  marketing/                   → Navbar, Hero, About, Services, Team, LeadForm, Footer
  admin/                       → AdminHeader, AuthGuard, LeadsTable, StatusBadge, StatusControl
lib/
  supabase/client.ts           → browser client (anon key)
  supabase/server.ts           → server client (cookie-bound)
  email.ts                     → Web3Forms notification (stub-safe)
  demo-data.ts                 → sample leads for demo mode only
types/lead.ts                  → shared Lead type + validation + status constants
supabase/schema.sql            → table, RLS policies, indexes, triggers
middleware.ts                  → session refresh + /admin/* protection
```

**Conventions used:** server components by default; client components only
where interactivity is required (forms, tables, controls). The public form and
admin dashboard share the same `Lead` type from `types/lead.ts`.

---

## Admin portal

- **Login:** `/admin/login` (email + password via Supabase Auth).
  - *Magic link is a drop-in alternative* — the exact swap is documented in
    the code comments at the top of `app/admin/login/page.tsx`.
- **Dashboard:** `/admin/dashboard`
  - all leads, sortable by date submitted (newest/oldest toggle)
  - filter by status (with per-status counts)
  - columns: Company, Contact, Email, Budget Range, Timeline, Source, Status,
    Date Submitted
  - loading skeleton + empty states included
- **Lead detail:** `/admin/leads/[id]` — full scope of work, contact details,
  and a status dropdown that writes straight to Supabase (optimistic UI with
  rollback on failure).
- **Status pipeline (in order):** New → In Review → Contacted → Proposal Sent
  → Negotiation → Won / Lost / On Hold.
- **Logout:** button in the admin header.
- **Protection:** `middleware.ts` redirects unauthenticated `/admin/*` visits
  to login (with a `next` param), and `AuthGuard` re-checks the session
  client-side.

---

## Deploying to Vercel

### Option A — GitHub (recommended)

1. Push this repo to GitHub.
2. [vercel.com/new](https://vercel.com/new) → **Import** the repository.
3. Framework preset: **Next.js** (auto-detected). No build settings needed.
4. Add the environment variables (same list as `.env.example`).
5. **Deploy** → you'll get a free `*.vercel.app` URL.
   Custom domain/DNS will be configured later by the client — nothing to do
   here.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

Add env vars via `vercel env add ...` or the dashboard, then redeploy.

**CI note:** `npm run build` runs the full type-check + production build —
keep it green before deploying.

---

## Useful details

- **Validation:** the form validates client-side for UX, and `/api/leads`
  re-validates with the exact same rules (see `validateLeadInput` in
  `types/lead.ts`) — bad data can't reach the database.
- **The "Other" source:** picking "Other" in *How did you hear about us?*
  reveals a required text input; the answer is stored in `leads.source_detail`.
- **Design system:** deep navy/slate surfaces with electric blue/cyan
  accents (`tailwind.config.ts`), Inter typography, subtle grid/glow
  backdrops — a Vercel/Linear/Stripe-inspired aesthetic. Fully responsive
  (mobile → tablet → desktop).
- **Logo:** the circular blue→green "iT" gradient mark is an inline SVG
  component (`components/Logo.tsx`) — crisp at any size, no asset dependency.
  Swap in the official asset file later if preferred.

## Placeholder content (deliberate)

Per the brief, these are placeholders pending real content:

- **Team bios** in `components/marketing/Team.tsx` (generic profiles, no photos)
- **Email API key** (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`) — the stub handles this gracefully
- **Social links** in the footer point at expected profile URLs

---

Built for Innomarks Tech (Pty) Ltd · Whitby Manor Office Estate, 167 14th Road,
Noordwyk, Midrand · 068 598 6184 · info@innomarkstech.co.za
