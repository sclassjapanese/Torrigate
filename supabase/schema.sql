-- Torrigate editorial CMS starter schema
create extension if not exists pgcrypto;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  body text not null default '',
  cover_image text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  category_id uuid references public.categories(id) on delete set null,
  author_name text not null default 'Torrigate Editorial',
  seo_title text,
  seo_description text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_status_published_idx on public.articles(status, published_at desc);
create index if not exists articles_category_idx on public.articles(category_id);

alter table public.categories enable row level security;
alter table public.articles enable row level security;

-- Public visitors can only read published articles and categories.
create policy "Public can read categories" on public.categories for select using (true);
create policy "Public can read published articles" on public.articles for select using (status = 'published' and published_at <= now());

-- No public insert/update/delete policies are created. Manage content through
-- a trusted server-side admin workflow using Supabase Auth and server credentials.
insert into public.categories(name, slug, description) values
 ('Dunia Kerja','dunia-kerja','Informasi dunia kerja dan budaya profesional di Jepang.'),
 ('Magang Jepang','magang-jepang','Edukasi sistem magang dan hal yang perlu diverifikasi.'),
 ('Bahasa Jepang','bahasa-jepang','Kosakata dan pembelajaran bahasa Jepang.'),
 ('Kehidupan & Budaya','kehidupan-budaya','Budaya dan kehidupan sehari-hari di Jepang.')
on conflict (slug) do nothing;


-- Admin allowlist. Add the UUID of the authorized Supabase Auth user here.
create table if not exists public.admin_users (user_id uuid primary key references auth.users(id) on delete cascade, created_at timestamptz not null default now());
alter table public.admin_users enable row level security;
create policy "Admins can read own admin record" on public.admin_users for select to authenticated using (auth.uid() = user_id);
create policy "Admins manage categories" on public.categories for all to authenticated using (exists(select 1 from public.admin_users where user_id=auth.uid())) with check (exists(select 1 from public.admin_users where user_id=auth.uid()));
create policy "Admins manage articles" on public.articles for all to authenticated using (exists(select 1 from public.admin_users where user_id=auth.uid())) with check (exists(select 1 from public.admin_users where user_id=auth.uid()));

-- Public cover-image bucket. Admin-only uploads; public read access for website images.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('article-covers','article-covers',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
create policy "Public can view article covers" on storage.objects for select using (bucket_id='article-covers');
create policy "Admins upload article covers" on storage.objects for insert to authenticated with check (bucket_id='article-covers' and exists(select 1 from public.admin_users where user_id=auth.uid()));
create policy "Admins update article covers" on storage.objects for update to authenticated using (bucket_id='article-covers' and exists(select 1 from public.admin_users where user_id=auth.uid())) with check (bucket_id='article-covers' and exists(select 1 from public.admin_users where user_id=auth.uid()));
create policy "Admins delete article covers" on storage.objects for delete to authenticated using (bucket_id='article-covers' and exists(select 1 from public.admin_users where user_id=auth.uid()));
