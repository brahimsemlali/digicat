-- Extensions
create extension if not exists "pgcrypto";

-- Categories enum
create type product_category as enum ('Offre de stock', 'Liquidation', 'Promotion', 'Outlet');

-- Profiles table for admin role mapping
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  is_admin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Products table
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  image_url text,
  quantity_m2 numeric(12,2) not null default 0 check (quantity_m2 >= 0),
  size text not null default 'Non précisée',
  category product_category not null,
  is_sold boolean not null default false,
  description text,
  reference_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category);
create index if not exists products_updated_at_idx on public.products (updated_at desc);

-- Trigger function for updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
before update on public.products
for each row
execute function public.set_updated_at();

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

-- Profile bootstrap on new auth user (default non-admin)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

-- RLS
alter table public.products enable row level security;
alter table public.profiles enable row level security;

-- Helper to avoid recursive RLS checks on profiles
create or replace function public.is_admin(user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = user_id and is_admin = true
  );
$$;

-- Public read access to products
create policy "Public read products"
on public.products
for select
using (true);

-- Admin-only write access for products
create policy "Admin insert products"
on public.products
for insert
to authenticated
with check (
  public.is_admin(auth.uid())
);

create policy "Admin update products"
on public.products
for update
to authenticated
using (
  public.is_admin(auth.uid())
)
with check (
  public.is_admin(auth.uid())
);

create policy "Admin delete products"
on public.products
for delete
to authenticated
using (
  public.is_admin(auth.uid())
);

-- Profiles self-read (enough for app access checks)
create policy "Read own profile"
on public.profiles
for select
to authenticated
using (id = auth.uid());
