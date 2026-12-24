-- Optional Production Database Schema for Supabase (PostgreSQL)
-- Run in your Supabase SQL Editor when migrating from local JSON storage.

create table if not exists public.categories (
  id text primary key,
  name text not null,
  slug text unique not null,
  description text default '',
  image_url text default '',
  created_at timestamptz default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category_slug text references public.categories(slug) on delete set null,
  short_description text default '',
  description text default '',
  images text[] default '{}',
  highlights text[] default '{}',
  featured boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  location text default 'Delhi NCR',
  item_type text check (item_type in ('completed', 'inspiration')) default 'inspiration',
  image_url text not null,
  description text default '',
  created_at timestamptz default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text default '',
  location text not null,
  interest text not null,
  message text not null,
  reference_image_url text default '',
  status text check (status in ('Pending', 'Contacted', 'Completed')) default 'Pending',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.site_settings (
  id integer primary key default 1,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.gallery_items enable row level security;
alter table public.enquiries enable row level security;
alter table public.site_settings enable row level security;

-- Public read access for catalogue & gallery only (enquiries remain private)
create policy "Public read categories" on public.categories for select using (true);
create policy "Public read products" on public.products for select using (true);
create policy "Public read gallery" on public.gallery_items for select using (true);
create policy "Public read settings" on public.site_settings for select using (true);
create policy "Public submit enquiry" on public.enquiries for insert with check (true);
