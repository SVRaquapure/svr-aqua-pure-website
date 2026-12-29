-- Run this SQL in Supabase Dashboard > SQL Editor.
-- 1) Create a private bookings table. Public visitors can submit requests but cannot read them.
create table if not exists public.service_bookings (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  mobile text not null,
  area text not null,
  brand text,
  service text not null,
  message text,
  status text not null default 'New'
    check (status in ('New','Contacted','Scheduled','Completed','Cancelled'))
);

alter table public.service_bookings enable row level security;

-- Public can submit a booking. No public SELECT, UPDATE or DELETE policy is created.
drop policy if exists "Anyone can submit a service request" on public.service_bookings;
create policy "Anyone can submit a service request"
on public.service_bookings for insert
to anon, authenticated
with check (
  length(trim(name)) between 1 and 100
  and length(trim(mobile)) between 10 and 20
  and length(trim(area)) between 1 and 150
  and length(trim(service)) between 1 and 100
);

-- Admin allow-list. Only an existing project owner should insert the admin's auth user UUID.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admin_users enable row level security;

-- Admins can see their own allow-list row; ordinary users cannot.
drop policy if exists "Admin can read own admin record" on public.admin_users;
create policy "Admin can read own admin record"
on public.admin_users for select
to authenticated
using (user_id = auth.uid());

-- Security-definer helper avoids recursive RLS checks against admin_users.
create or replace function public.is_svr_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users a where a.user_id = (select auth.uid())
  );
$$;
revoke all on function public.is_svr_admin() from public;
grant execute on function public.is_svr_admin() to authenticated;

drop policy if exists "Only SVR admins can read bookings" on public.service_bookings;
create policy "Only SVR admins can read bookings"
on public.service_bookings for select
to authenticated
using (public.is_svr_admin());

drop policy if exists "Only SVR admins can update bookings" on public.service_bookings;
create policy "Only SVR admins can update bookings"
on public.service_bookings for update
to authenticated
using (public.is_svr_admin())
with check (public.is_svr_admin());

-- Allow authenticated admins to update status. No public update/delete policy.
grant select, update on public.service_bookings to authenticated;
grant insert on public.service_bookings to anon, authenticated;
