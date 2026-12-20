-- DepreBot Supabase Database Schema
-- Run this in Supabase Dashboard -> SQL Editor -> New query -> Run

create table if not exists public.deprebot_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  user_email text,
  user_name text,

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
  section_c_answers jsonb not null,

  created_at timestamptz not null default now()
);

-- Enable Row Level Security so users can only insert/read their own rows.
-- You (the project owner) can still view and export ALL rows as CSV in
-- Supabase Dashboard -> Table Editor -> deprebot_submissions -> Export CSV.
alter table public.deprebot_submissions enable row level security;

drop policy if exists "Users can insert their own submissions" on public.deprebot_submissions;
create policy "Users can insert their own submissions"
  on public.deprebot_submissions
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can read their own submissions" on public.deprebot_submissions;
create policy "Users can read their own submissions"
  on public.deprebot_submissions
  for select
  to authenticated
  using (auth.uid() = user_id);
