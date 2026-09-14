-- ==========================================================================
-- Innomarks Tech (Pty) Ltd — Supabase seed data (OPTIONAL)
--
-- Purpose: give the real `leads` table a few realistic sample rows so the
-- admin dashboard has something to show immediately after connecting your
-- Supabase project — proving the connection is live with real data.
--
-- These rows are DIFFERENT companies from the in-app demo mode
-- (lib/demo-data.ts) on purpose: no overlap, no confusion about which
-- environment you're looking at.
--
-- HOW TO USE
--   1. Run supabase/schema.sql FIRST (it creates the table + policies).
--   2. Then run this file in the SQL Editor.
--   3. Refresh the admin dashboard — these rows appear (log in first!).
--
-- HOW TO REMOVE LATER (when real submissions arrive)
--   delete from leads where company_name like '%(Sample)%';
--   -- or simply: truncate table leads;  (removes ALL rows)
--
-- Safety: guarded with "insert only if the table is empty", so re-running
-- this script never duplicates rows and never touches real submissions.
-- ==========================================================================

insert into leads (
  company_name, contact_name, email, scope_of_work,
  budget_range, timeline, source, source_detail, status, created_at
)
select * from (
  values
    ('Honest Auto Repairs (Sample)', 'Sipho Ndlovu', 'sipho@honestautorepairs.co.za',
     'Two workshop branches running on paper job cards. We need a digital job card system with customer SMS updates, parts inventory tracking, and a monthly management report.',
     'R50k–R150k', '1–3 months', 'Referral', null, 'New',
     now() - interval '1 day' at time zone 'utc'),

    ('Sunrise Fresh Produce (Sample)', 'Alicia Fourie', 'alicia@sunrisefresh.co.za',
     'Cold-chain temperature data sits in three disconnected loggers. We want a consolidated dashboard with alerts when temperatures drift outside safe ranges, plus weekly export for our auditors.',
     'R50k–R150k', '3–6 months', 'Google Search', null, 'In Review',
     now() - interval '2 days' at time zone 'utc'),

    ('Bramley & Co Accounting (Sample)', 'Nathan Bramley', 'nathan@bramleyco.co.za',
     'Client onboarding is entirely manual — scanned documents, retyped details. We''re looking at document capture automation and a secure client portal for document upload.',
     'Under R50k', 'ASAP', 'LinkedIn', null, 'Contacted',
     now() - interval '4 days' at time zone 'utc'),

    ('Tshwane Event Group (Sample)', 'Portia Mabaso', 'portia@tshwaneevents.co.za',
     'We organise 30+ events a year. Need a central booking calendar, vendor management database, and post-event feedback analysis to guide next year''s programme.',
     'R150k–R500k', '3–6 months', 'Networking Event', null, 'Proposal Sent',
     now() - interval '6 days' at time zone 'utc'),

    ('Karoo Solar Installers (Sample)', 'Daan van der Merwe', 'daan@karoosolar.co.za',
     'Quoting is done in spreadsheets and takes two days per site. We want a guided quoting tool with roof-area calculations, component pricing, and PDF quote generation.',
     'R150k–R500k', '1–3 months', 'Referral', 'Recommended by our solar supplier', 'Negotiation',
     now() - interval '9 days' at time zone 'utc'),

    ('Mzansi Coffee Roasters (Sample)', 'Thulani Dube', 'thulani@mzansicoffee.co.za',
     'Retail and wholesale orders clash across WhatsApp, email and phone. We want a single order intake system, automated order confirmations, and a weekly sales dashboard.',
     'R50k–R150k', '1–3 months', 'Instagram', null, 'Won',
     now() - interval '12 days' at time zone 'utc'),

    ('Silverline Dental Practice (Sample)', 'Dr. Priya Naidoo', 'priya@silverlinedental.co.za',
     'Patient follow-ups are tracked in a diary. Interested in automated appointment reminders and a simple treatment history view at reception.',
     'Under R50k', 'ASAP', 'Facebook', null, 'Lost',
     now() - interval '16 days' at time zone 'utc'),

    ('Garden Route Freight (Sample)', 'Johan Botha', 'johan@gardenroutefreight.co.za',
     'Border paperwork is prepared by hand for every cross-border load. Exploring a document template system with customs checklist automation.',
     'R500k+', '6+ months', 'Other', 'Saw your founder present at a logistics breakfast', 'On Hold',
     now() - interval '21 days' at time zone 'utc')
) as seed(company_name, contact_name, email, scope_of_work,
          budget_range, timeline, source, source_detail, status, created_at)
where not exists (select 1 from leads);

-- Confirm what landed (visible in the SQL Editor result pane):
-- select status, count(*) from leads group by status order by min(created_at) desc;
