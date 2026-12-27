-- الوعد جروب — AL.WAAD GROUP
-- شغّل هذا الملف مرة واحدة في Supabase SQL Editor لمشروع جديد خاص بالوعد جروب.
-- غيّر بريد المشرف في السطر الأخير قبل التشغيل لو أردت بريدًا آخر.

create extension if not exists pgcrypto;

create table if not exists public.admins (
  email text primary key,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text not null default '',
  category text not null default 'large-appliances',
  description text not null default '',
  price numeric not null default 0 check (price >= 0),
  compare_at_price numeric check (compare_at_price is null or compare_at_price >= 0),
  stock integer not null default 0 check (stock >= 0),
  image_url text,
  source_url text,
  is_published boolean not null default false,
  is_featured boolean not null default false,
  sales_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- بيانات داخلية لا يراها الزوار ولا العملاء: التكلفة
create table if not exists public.product_private (
  product_id uuid primary key references public.products(id) on delete cascade,
  cost numeric not null default 0 check (cost >= 0)
);

create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null default 1 check (quantity > 0),
  unit_price numeric not null default 0,
  unit_cost numeric not null default 0,
  total numeric not null default 0,
  profit numeric not null default 0,
  sold_at date not null default current_date,
  notes text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where email = (auth.jwt() ->> 'email'));
$$;

alter table public.admins enable row level security;
alter table public.products enable row level security;
alter table public.product_private enable row level security;
alter table public.sales enable row level security;

drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins for select using (email = (auth.jwt() ->> 'email'));

drop policy if exists "public read published products" on public.products;
create policy "public read published products" on public.products for select using (is_published = true or public.is_admin());
drop policy if exists "admin insert products" on public.products;
create policy "admin insert products" on public.products for insert with check (public.is_admin());
drop policy if exists "admin update products" on public.products;
create policy "admin update products" on public.products for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin delete products" on public.products;
create policy "admin delete products" on public.products for delete using (public.is_admin());

drop policy if exists "admin only product private" on public.product_private;
create policy "admin only product private" on public.product_private for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin only sales" on public.sales;
create policy "admin only sales" on public.sales for all using (public.is_admin()) with check (public.is_admin());

-- صور المنتجات
insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true)
on conflict (id) do nothing;
drop policy if exists "public read product images" on storage.objects;
create policy "public read product images" on storage.objects for select using (bucket_id = 'product-images');
drop policy if exists "admin upload product images" on storage.objects;
create policy "admin upload product images" on storage.objects for insert with check (bucket_id = 'product-images' and public.is_admin());
drop policy if exists "admin update product images" on storage.objects;
create policy "admin update product images" on storage.objects for update using (bucket_id = 'product-images' and public.is_admin());
drop policy if exists "admin delete product images" on storage.objects;
create policy "admin delete product images" on storage.objects for delete using (bucket_id = 'product-images' and public.is_admin());

-- بريد صاحب المنصة (غيّره قبل التشغيل لو أردت)
insert into public.admins (email) values ('drhendy1@gmail.com') on conflict (email) do nothing;
