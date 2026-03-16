-- Run this in the Supabase SQL Editor to create the tables

-- Users table
create table if not exists users (
  id text primary key check (id in ('steph', 'max')),
  display_name text not null,
  avatar_setup_complete boolean not null default false,
  avatar_hat text,
  avatar_glasses text,
  avatar_shirt text,
  avatar_pants text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Journal entries table
create table if not exists journal_entries (
  id uuid primary key default gen_random_uuid(),
  author_id text not null references users(id),
  author_name text not null,
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable realtime for both tables
alter publication supabase_realtime add table users;
alter publication supabase_realtime add table journal_entries;

-- Allow anonymous access (this is a private two-person app)
-- Row Level Security is enabled by default, so we add permissive policies
alter table users enable row level security;
alter table journal_entries enable row level security;

create policy "Allow all access to users" on users
  for all using (true) with check (true);

create policy "Allow all access to journal_entries" on journal_entries
  for all using (true) with check (true);
