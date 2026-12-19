-- Wellness with Jayanti: database for the admin area.
-- Run this whole file once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- It is safe to run again: it only creates what is missing and refreshes the rules.

-- ---------------------------------------------------------------- Who is an admin
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- True when the person making the request is listed in public.admins.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

-- ---------------------------------------------------------------- Blog posts
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  content text not null default '',          -- HTML from the editor
  excerpt text not null default '',
  cover_image_url text,
  pillar text not null
    check (pillar in ('yoga', 'nutrition', 'meditation', 'senior-wellness', 'community')),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Two optional boxes on a post. Added separately so existing databases get them too.
alter table public.blog_posts add column if not exists key_takeaway text not null default '';
alter table public.blog_posts add column if not exists important_note text not null default '';

-- ---------------------------------------------------------------- Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  quote text not null,
  country text not null default 'India',
  class_type text not null,
  type text not null check (type in ('Classes', 'Online', 'Retreats')),
  rating int not null default 5 check (rating in (4, 5)),
  consent boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- A testimonial can never be public without the person's consent.
  constraint testimonial_needs_consent check (not published or consent)
);

-- ---------------------------------------------------------------- Keep updated_at fresh
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end
$$;

drop trigger if exists blog_posts_touch on public.blog_posts;
create trigger blog_posts_touch before update on public.blog_posts
  for each row execute function public.touch_updated_at();

drop trigger if exists testimonials_touch on public.testimonials;
create trigger testimonials_touch before update on public.testimonials
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------- Security (Row Level Security)
-- These rules are enforced by the database itself, whatever the website code does.
alter table public.admins enable row level security;
alter table public.blog_posts enable row level security;
alter table public.testimonials enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.blog_posts, public.testimonials to anon, authenticated;
grant insert, update, delete on public.blog_posts, public.testimonials to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- A signed-in person may check whether they are an admin. Nobody can add themselves:
-- admins are only added from the Supabase dashboard (see the bottom of this file).
drop policy if exists "read own admin row" on public.admins;
create policy "read own admin row" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- Visitors see published rows. Admins see everything.
drop policy if exists "read published posts" on public.blog_posts;
create policy "read published posts" on public.blog_posts
  for select to anon, authenticated using (published or public.is_admin());

drop policy if exists "admins write posts" on public.blog_posts;
create policy "admins write posts" on public.blog_posts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "read published testimonials" on public.testimonials;
create policy "read published testimonials" on public.testimonials
  for select to anon, authenticated using (published or public.is_admin());

drop policy if exists "admins write testimonials" on public.testimonials;
create policy "admins write testimonials" on public.testimonials
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------- Cover pictures (Storage)
-- A public bucket: anyone can view a picture, only admins can add or remove one.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog-covers', 'blog-covers', true, 4194304, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "admins see blog covers" on storage.objects;
create policy "admins see blog covers" on storage.objects
  for select to authenticated using (bucket_id = 'blog-covers' and public.is_admin());

drop policy if exists "admins upload blog covers" on storage.objects;
create policy "admins upload blog covers" on storage.objects
  for insert to authenticated with check (bucket_id = 'blog-covers' and public.is_admin());

drop policy if exists "admins delete blog covers" on storage.objects;
create policy "admins delete blog covers" on storage.objects
  for delete to authenticated using (bucket_id = 'blog-covers' and public.is_admin());

-- ---------------------------------------------------------------- Make yourself an admin
-- 1. Dashboard > Authentication > Users > Add user (email + password, tick "Auto Confirm User").
-- 2. Run this, with that email:
--
--    insert into public.admins (user_id)
--    select id from auth.users where email = 'you@example.com'
--    on conflict do nothing;
