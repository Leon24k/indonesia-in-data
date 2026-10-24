-- ============================================================
-- Republik dalam Angka — skema Supabase
-- Jalankan seluruh file ini di Supabase Dashboard → SQL Editor.
-- ============================================================

-- 1) Waitlist (form di landing page; insert-only via anon key)
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;

drop policy if exists "anon insert waitlist" on public.waitlist;
create policy "anon insert waitlist"
  on public.waitlist
  for insert
  to anon
  with check (true);
-- tanpa policy select: anon tidak bisa membaca daftar email.

-- 2) Profil pembaca (opsional, untuk statistik sendiri)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  display_name text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "pemilik membaca profilnya" on public.profiles;
create policy "pemilik membaca profilnya"
  on public.profiles
  for select
  using (auth.uid() = id);

-- sinkron profil tiap user Google baru
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
