alter table public.products
  add column if not exists size text not null default 'Non précisée',
  add column if not exists is_sold boolean not null default false;
