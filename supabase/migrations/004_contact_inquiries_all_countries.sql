-- ============================================================================
-- Migration 004: Unified contact inquiries for all country sites
-- ----------------------------------------------------------------------------
-- One shared inbox for every /contact page (global + Kenya, US, UK, UAE,
-- Singapore, Nigeria and other/international enquiries).
--
-- Run in the Supabase SQL editor (or `supabase db push`). Every statement is
-- additive / idempotent and safe to re-run.
--
-- It:
--   1. Adds the contact-form columns used by /api/contact to contact_inquiries.
--   2. Ensures the supported desk countries exist in public.countries.
--   3. Recreates public.submit_inquiry(...) with the current payload
--      (including country_of_residence and subject) and returns {id, reference}.
-- ============================================================================

create extension if not exists "uuid-ossp";

-- ============================================================================
-- 1. contact_inquiries — keep existing columns, add the contact-form columns
-- ============================================================================

create table if not exists public.contact_inquiries (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  phone text,
  organisation text,
  subject text,
  message text not null default '',
  status text default 'new' check (status in ('new', 'contacted', 'qualified', 'closed')),
  assigned_to uuid references public.profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.contact_inquiries add column if not exists reference text;
alter table public.contact_inquiries add column if not exists country_code text;
alter table public.contact_inquiries add column if not exists country_of_residence text;
alter table public.contact_inquiries add column if not exists investment_range text;
alter table public.contact_inquiries add column if not exists property_type text;
alter table public.contact_inquiries add column if not exists budget text;
alter table public.contact_inquiries add column if not exists objectives text;
alter table public.contact_inquiries add column if not exists page_url text;
alter table public.contact_inquiries add column if not exists referrer text;
alter table public.contact_inquiries add column if not exists source text;
alter table public.contact_inquiries add column if not exists medium text;
alter table public.contact_inquiries add column if not exists campaign text;
alter table public.contact_inquiries add column if not exists marketing_consent boolean not null default false;
alter table public.contact_inquiries add column if not exists updated_at timestamptz default now();

create unique index if not exists idx_contact_inquiries_reference
  on public.contact_inquiries (reference)
  where reference is not null;
create index if not exists idx_contact_inquiries_country
  on public.contact_inquiries (country_code);
create index if not exists idx_contact_inquiries_country_of_residence
  on public.contact_inquiries (country_of_residence);
create index if not exists idx_contact_inquiries_created_at
  on public.contact_inquiries (created_at desc);
create index if not exists idx_contact_inquiries_email
  on public.contact_inquiries (email);

alter table public.contact_inquiries enable row level security;

-- Keep updated_at current when an operator changes an inquiry.
do $$
begin
  if exists (select 1 from pg_proc where proname = 'set_updated_at') then
    drop trigger if exists trg_contact_inquiries_updated_at on public.contact_inquiries;
    create trigger trg_contact_inquiries_updated_at
      before update on public.contact_inquiries
      for each row execute function public.set_updated_at();
  end if;
end $$;

-- ============================================================================
-- 2. countries — canonical desk list used to validate the market of interest
-- ============================================================================

create table if not exists public.countries (
  code text primary key,
  name text not null,
  currency text,
  office text,
  phone text,
  region_note text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- If an older countries table already exists with fewer columns, add them.
alter table public.countries add column if not exists code text;
alter table public.countries add column if not exists name text;
alter table public.countries add column if not exists currency text;
alter table public.countries add column if not exists office text;
alter table public.countries add column if not exists phone text;
alter table public.countries add column if not exists region_note text;
alter table public.countries add column if not exists active boolean not null default true;
alter table public.countries add column if not exists created_at timestamptz not null default now();

create index if not exists idx_countries_code on public.countries (code);

do $$
begin
  insert into public.countries (code, name, currency, office, phone, region_note)
  select v.code, v.name, v.currency, v.office, v.phone, v.region_note
  from (values
    ('KE', 'Kenya', 'KES',
      '14th Floor, The Lofts, Riverside Drive, Parklands, Nairobi',
      '+254 115 277 610',
      'our curated portfolio of prime Kenyan residential and commercial opportunities'),
    ('GB', 'United Kingdom', 'GBP',
      '12 Berkeley Square, Mayfair, London W1J 6BS',
      '+44 7864 855742',
      'our international portfolio and UK investor advisory services'),
    ('US', 'United States', 'USD',
      'Nairobi office — serving US investors remotely',
      '+254 115 277 610',
      'our international portfolio dedicated to US-based investors'),
    ('AE', 'United Arab Emirates', 'AED',
      'Nairobi office — serving GCC investors remotely',
      '+254 115 277 610',
      'our portfolio of income-generating opportunities for GCC-based investors'),
    ('SG', 'Singapore', 'SGD',
      '1 Raffles Place, #24-01, Singapore 048616',
      '+65 6123 4567',
      'our Singapore and Asia Pacific institutional advisory desk'),
    ('NG', 'Nigeria', 'NGN',
      'Nairobi office — serving West African investors remotely',
      '+254 115 277 610',
      'our portfolio of opportunities for West African investors'),
    ('XX', 'Other / International', 'USD',
      'Nairobi office — serving international investors remotely',
      '+254 115 277 610',
      'our international portfolio and cross-border advisory services')
  ) as v(code, name, currency, office, phone, region_note)
  where not exists (
    select 1 from public.countries c where c.code = v.code
  );
exception
  when others then
    raise notice 'countries seed skipped (%): %', sqlstate, sqlerrm;
end $$;

-- ============================================================================
-- 3. submit_inquiry RPC — one transaction for every country contact form
-- ----------------------------------------------------------------------------
-- Drop any older overloads first so PostgREST only exposes the current
-- signature (protected against ambiguity when calling with named arguments).
-- ============================================================================

do $$
declare
  r record;
begin
  for r in
    select p.oid::regprocedure as sig
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname = 'submit_inquiry'
  loop
    execute format('drop function if exists %s', r.sig);
  end loop;
end $$;

create or replace function public.submit_inquiry(
  p_country_code text,
  p_name text,
  p_email text,
  p_phone text default null,
  p_message text default null,
  p_investment_range text default null,
  p_property_type text default null,
  p_budget text default null,
  p_objectives text default null,
  p_page_url text default null,
  p_referrer text default null,
  p_source text default null,
  p_medium text default null,
  p_campaign text default null,
  p_company text default null,
  p_marketing_consent boolean default false,
  p_country_of_residence text default null,
  p_subject text default 'General inquiry'
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_id uuid;
  v_reference text;
  v_country text;
  v_residence text;
  v_subject text;
  v_name text;
  v_email text;
begin
  v_country := upper(btrim(coalesce(p_country_code, '')));
  if v_country = '' then
    v_country := 'KE';
  end if;
  if not (v_country = any (array['KE','GB','US','AE','SG','NG','XX'])) then
    raise exception 'Unsupported country code: %', v_country using errcode = '22023';
  end if;

  v_residence := upper(btrim(coalesce(p_country_of_residence, '')));
  if v_residence !~ '^[A-Z]{2}$' then
    v_residence := case when v_country = 'XX' then 'KE' else v_country end;
  end if;

  v_name := btrim(coalesce(p_name, ''));
  v_email := lower(btrim(coalesce(p_email, '')));
  if v_name = '' then
    raise exception 'Name is required' using errcode = '22023';
  end if;
  if v_email = '' or v_email !~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then
    raise exception 'A valid email address is required' using errcode = '22023';
  end if;

  v_subject := coalesce(nullif(btrim(coalesce(p_subject, '')), ''), 'General inquiry');

  loop
    v_reference := 'MRV-' || v_country || '-' || to_char(now(), 'YYYYMMDD') || '-' ||
      upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
    exit when not exists (
      select 1 from public.contact_inquiries where reference = v_reference
    );
  end loop;

  insert into public.contact_inquiries (
    reference,
    name,
    email,
    phone,
    organisation,
    subject,
    message,
    status,
    country_code,
    country_of_residence,
    investment_range,
    property_type,
    budget,
    objectives,
    page_url,
    referrer,
    source,
    medium,
    campaign,
    marketing_consent,
    created_at,
    updated_at
  ) values (
    v_reference,
    v_name,
    v_email,
    nullif(btrim(coalesce(p_phone, '')), ''),
    nullif(btrim(coalesce(p_company, '')), ''),
    v_subject,
    coalesce(btrim(coalesce(p_message, '')), ''),
    'new',
    v_country,
    v_residence,
    nullif(btrim(coalesce(p_investment_range, '')), ''),
    nullif(btrim(coalesce(p_property_type, '')), ''),
    nullif(btrim(coalesce(p_budget, '')), ''),
    nullif(btrim(coalesce(p_objectives, '')), ''),
    nullif(btrim(coalesce(p_page_url, '')), ''),
    nullif(btrim(coalesce(p_referrer, '')), ''),
    nullif(btrim(coalesce(p_source, '')), ''),
    nullif(btrim(coalesce(p_medium, '')), ''),
    nullif(btrim(coalesce(p_campaign, '')), ''),
    coalesce(p_marketing_consent, false),
    now(),
    now()
  )
  returning id into v_id;

  return jsonb_build_object('id', v_id, 'reference', v_reference);
end;
$$;

-- Only the server (service_role key in /api/contact) may call this RPC.
revoke all on function public.submit_inquiry(
  text, text, text, text, text, text, text, text, text,
  text, text, text, text, text, text, boolean, text, text
) from public;

grant execute on function public.submit_inquiry(
  text, text, text, text, text, text, text, text, text,
  text, text, text, text, text, text, boolean, text, text
) to service_role;

comment on table public.contact_inquiries is
  'Unified inquiries from every country /contact page (general and investment enquiries).';
comment on column public.contact_inquiries.country_code is
  'Market / desk of interest (KE, GB, US, AE, SG, NG, XX).';
comment on column public.contact_inquiries.country_of_residence is
  'Visitor country of residence (ISO 3166-1 alpha-2).';

-- Refresh PostgREST's function/table schema cache immediately.
notify pgrst, 'reload schema';
