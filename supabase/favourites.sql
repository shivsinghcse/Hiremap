-- Record of the existing favourites table.
-- This table was created from the Supabase dashboard.
-- Do not run this on the current project, the table already exists.
-- Run it only on a fresh project to recreate the same table.

create table public.favourites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users(id) on delete cascade,
  company_slug text not null,
  created_at timestamptz not null default now(),

  constraint favourites_user_company_unique
    unique (user_id, company_slug)
);

alter table public.favourites enable row level security;

create policy "Users can view own favourites"
on public.favourites for select
using (auth.uid() = user_id);

create policy "Users can insert own favourites"
on public.favourites for insert
with check (auth.uid() = user_id);

create policy "Users can delete own favourites"
on public.favourites for delete
using (auth.uid() = user_id);