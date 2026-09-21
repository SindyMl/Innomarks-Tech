-- ==========================================================================
-- Innomarks Tech (Pty) Ltd — Supabase schema
--
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor → New query),
-- or via `supabase db push` / `psql` against your project's connection string.
--
-- Contents:
--   1. `leads` table (public submissions from the Project Discovery form)
--   2. Row Level Security:
--        - anon           → INSERT only  (public form submissions)
--        - authenticated  → SELECT/UPDATE (admin portal)
--   3. CHECK constraint keeping statuses to the pipeline values
--   4. Helpful indexes (status filtering, date sorting)
--   5. `updated_at` trigger (timestamp of the last status change)
-- ==========================================================================

-- --------------------------------------------------------------------------
-- 1) Table
-- --------------------------------------------------------------------------
create table if not exists leads (
  id            uuid primary key default gen_random_uuid(),
  company_name  text not null,
  contact_name  text not null,
  email         text not null,
  scope_of_work text not null,
  budget_range  text not null,
  timeline      text not null,
  source        text not null,
  -- Free-text note captured when "How did you hear about us?" = "Other".
  source_detail text,
  status        text not null default 'New',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- --------------------------------------------------------------------------
-- 2) Row Level Security
--    Public can insert (form submissions); only authenticated admins
--    can select/update.
-- --------------------------------------------------------------------------
alter table leads enable row level security;

-- Public form submissions: anyone (anon role) may insert a lead.
create policy "Public can insert leads"
  on leads for insert
  to anon
  with check (true);

-- IMPORTANT: authenticated users must also be able to insert, otherwise
-- admins testing the form while logged in would be blocked.
create policy "Authenticated can insert leads"
  on leads for insert
  to authenticated
  with check (true);

-- Admin portal: any signed-in user can view every lead.
create policy "Authenticated users can view leads"
  on leads for select
  to authenticated
  using (true);

-- Admin portal: any signed-in user can update lead status/details.
create policy "Authenticated users can update leads"
  on leads for update
  to authenticated
  using (true)
  with check (true);

-- NOTE (least-privilege hardening): to restrict the portal to a specific
-- list of admin emails instead of "any authenticated user", add:
--
--   create table admin_emails (email text primary key);
--   insert into admin_emails (email) values ('chantymulondo@gmail.com');
--
--   drop policy "Authenticated users can view leads" on leads;
--   create policy "Admins can view leads"
--     on leads for select to authenticated
--     using (exists (select 1 from admin_emails where lower(email) = lower(auth.jwt() ->> 'email')));
--
--   drop policy "Authenticated users can update leads" on leads;
--   create policy "Admins can update leads"
--     on leads for update to authenticated
--     using (exists (select 1 from admin_emails where lower(email) = lower(auth.jwt() ->> 'email')))
--     with check (exists (select 1 from admin_emails where lower(email) = lower(auth.jwt() ->> 'email')));

-- --------------------------------------------------------------------------
-- 3) Data integrity: statuses must match the pipeline values (same order
--    as LEAD_STATUSES in types/lead.ts).
-- --------------------------------------------------------------------------
alter table leads
  add constraint leads_status_allowed
  check (
    status in (
      'New', 'In Review', 'Contacted', 'Proposal Sent',
      'Negotiation', 'Won', 'Lost', 'On Hold'
    )
  );

-- --------------------------------------------------------------------------
-- 4) Indexes — keep the dashboard snappy on filter + sort.
-- --------------------------------------------------------------------------
create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_status_idx      on leads (status);

-- --------------------------------------------------------------------------
-- 5) updated_at trigger — track the last status change.
-- --------------------------------------------------------------------------
create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists leads_set_updated_at on leads;
create trigger leads_set_updated_at
  before update on leads
  for each row execute function set_updated_at();
