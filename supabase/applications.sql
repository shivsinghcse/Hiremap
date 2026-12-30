create table public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,

  company_name text not null,
  role text not null,
  work_type text check (work_type in ('Full-time', 'Part-time', 'Internship', 'Contract', 'Freelance', 'Other')),
  work_mode text check (work_mode in ('On-Site', 'Work From Home', 'Hybrid', 'Remote')),
  location text,
  date_applied date not null default current_date,
  poc text,
  poc_details text,
  status text not null default 'Applied'
    check (status in ('Applied', 'Interview', 'Offer', 'Rejected', 'No Response')),
  note text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.applications enable row level security;

create policy "Users can view own applications"
on public.applications for select
using (auth.uid() = user_id);

create policy "Users can insert own applications"
on public.applications for insert
with check (auth.uid() = user_id);

create policy "Users can update own applications"
on public.applications for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete own applications"
on public.applications for delete
using (auth.uid() = user_id);

create index applications_user_date_idx
on public.applications (user_id, date_applied desc, created_at desc);

grant select, insert, update, delete
on public.applications
to authenticated;