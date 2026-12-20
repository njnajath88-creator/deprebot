-- DepreBot Admin Dashboard Schema (No participant login required)
-- Run this in Supabase Dashboard -> SQL Editor -> New query -> Run

create table if not exists public.deprebot_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  -- Section A: Demographic Variable
  participant_code text not null,
  assessment_date date not null,
  age integer not null,
  sex text not null,
  marital_status text not null,
  education text not null,
  occupation text not null,
  residence text not null,

  -- Clinical Characteristics (Q1-Q4)
  prior_diagnosis text not null,
  diagnosis_duration text,
  current_treatment text not null,
  treatment_types text,

  -- Section B: 21-Question Depression Screening (0-63)
  section_b_score integer not null,
  section_b_level text not null,
  section_b_answers jsonb not null,

  -- Section C: Usability & Satisfaction Assessment (5-25)
  section_c_score integer not null,
  section_c_avg numeric(3, 1) not null,
  section_c_answers jsonb not null
);

-- If the table was created earlier with required user_id / user_email / user_name columns,
-- allow anonymous (no-login) submissions by making them optional.
alter table public.deprebot_submissions
  add column if not exists user_id uuid,
  add column if not exists user_email text,
  add column if not exists user_name text;

alter table public.deprebot_submissions
  alter column user_id drop not null;

-- Lock down direct browser access completely.
-- Only Vercel serverless functions using SUPABASE_SERVICE_ROLE_KEY can insert/read/delete rows.
alter table public.deprebot_submissions enable row level security;

drop policy if exists "Users can insert their own submissions" on public.deprebot_submissions;
drop policy if exists "Users can read their own submissions" on public.deprebot_submissions;

create index if not exists idx_deprebot_submissions_created_at
  on public.deprebot_submissions (created_at desc);
