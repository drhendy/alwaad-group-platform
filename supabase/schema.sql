-- الوعد جروب — مخطط قاعدة البيانات الكامل لمشروع جديد (الجداول + الأدوار والصلاحيات)
-- للمشروع الحالي القائم شغّل supabase/migration_roles_permissions.sql فقط.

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

-- ===== الأدوار والصلاحيات (نفس محتوى migration_roles_permissions.sql) =====
-- الوعد جروب — نظام الحسابات والأدوار والصلاحيات
-- شغّله مرة واحدة في Supabase SQL Editor على المشروع الحالي (آمن لإعادة التشغيل، لا يحذف منتجات أو مبيعات).
-- الفكرة: كل حساب جديد مستخدم عادي (customer) بلا أي صلاحية إدارية.
-- الأدمن (البريد الموجود في جدول admins) وحده يرقّي من يريد إلى مدير مبيعات أو مندوب ويضبط صلاحياته من لوحة الإدارة.
-- لا اختيار لنوع الحساب عند التسجيل، ولا يمكن لأحد تخفيض الأدمن صاحب المنصة.

create extension if not exists pgcrypto;

-- 1) جدول المستخدمين والأدوار والصلاحيات
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null default '',
  role text not null default 'customer' check (role in ('admin','sales_manager','delegate','customer')),
  status text not null default 'active' check (status in ('active','suspended')),
  permissions jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists profiles_email_idx on public.profiles (lower(email));

alter table public.products add column if not exists created_by uuid default auth.uid();
alter table public.sales add column if not exists created_by uuid default auth.uid();

-- 2) دوال الصلاحيات
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email','')));
$$;

create or replace function public.default_permissions(p_role text)
returns jsonb language sql immutable as $$
  select case p_role
    when 'admin' then '{"create_product":true,"edit_product":true,"edit_price":true,"delete_product":true,"publish_product":true,"upload_images":true,"record_sale":true,"view_sales":true,"export_reports":true,"view_cost":true,"manage_users":true}'::jsonb
    when 'sales_manager' then '{"create_product":true,"edit_product":true,"edit_price":true,"delete_product":true,"publish_product":true,"upload_images":true,"record_sale":true,"view_sales":true,"export_reports":true,"view_cost":true,"manage_users":false}'::jsonb
    when 'delegate' then '{"create_product":true,"edit_product":false,"edit_price":false,"delete_product":false,"publish_product":false,"upload_images":true,"record_sale":true,"view_sales":false,"export_reports":false,"view_cost":false,"manage_users":false}'::jsonb
    else '{}'::jsonb
  end;
$$;

create or replace function public.has_permission(p_key text)
returns boolean language sql stable security definer set search_path = public as $$
  select case
    when p_key = 'manage_users' then public.is_admin()
    when public.is_admin() then true
    else exists (
      select 1 from public.profiles
      where user_id = auth.uid() and status = 'active' and role <> 'customer'
        and coalesce((permissions ->> p_key)::boolean, false)
    )
  end;
$$;

-- 3) حماية جدول profiles: صاحب المنصة لا يُخفَّض، وmanage_users للأدمن فقط، والعميل بلا صلاحيات
create or replace function public.guard_profile()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'UPDATE' then
    new.user_id := old.user_id;
    new.email := old.email;
    new.created_at := old.created_at;
  end if;
  if exists (select 1 from public.admins where lower(email) = lower(new.email)) then
    new.role := 'admin';
    new.status := 'active';
    new.permissions := public.default_permissions('admin');
  else
    if new.role = 'admin' and auth.uid() is not null and not public.is_admin() then
      raise exception 'لا يمكن منح دور الأدمن إلا بواسطة الأدمن';
    end if;
    if new.role = 'customer' then
      new.permissions := '{}'::jsonb;
    elsif new.role <> 'admin' then
      new.permissions := coalesce(new.permissions, '{}'::jsonb) || '{"manage_users":false}'::jsonb;
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
drop trigger if exists guard_profile_trigger on public.profiles;
create trigger guard_profile_trigger before insert or update on public.profiles
  for each row execute function public.guard_profile();

-- 4) كل حساب جديد = مستخدم عادي بلا صلاحيات، تلقائيًا عند التسجيل
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (user_id, email, role, status, permissions)
  values (new.id, coalesce(new.email,''), 'customer', 'active', '{}'::jsonb)
  on conflict (user_id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- تعبئة الحسابات الموجودة قبل هذا الترحيل + تثبيت صاحب المنصة أدمن كاملًا
insert into public.profiles (user_id, email, role, status, permissions)
select id, coalesce(email,''), 'customer', 'active', '{}'::jsonb from auth.users
on conflict (user_id) do nothing;
insert into public.admins (email) values ('drhendy1@gmail.com') on conflict (email) do nothing;
update public.profiles set role = 'admin', status = 'active', permissions = public.default_permissions('admin')
where lower(email) in (select lower(email) from public.admins);

create or replace function public.guard_product_update()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.is_admin() then new.updated_at := now(); return new; end if;
  -- نقص المخزون وعدّاد المبيعات التلقائيان بعد تسجيل بيعة: مسموحان لمن يسجل مبيعات
  if public.has_permission('record_sale')
     and new.name is not distinct from old.name and new.brand is not distinct from old.brand
     and new.category is not distinct from old.category and new.description is not distinct from old.description
     and new.price is not distinct from old.price and new.compare_at_price is not distinct from old.compare_at_price
     and new.image_url is not distinct from old.image_url and new.source_url is not distinct from old.source_url
     and new.is_published is not distinct from old.is_published and new.is_featured is not distinct from old.is_featured then
    new.created_by := old.created_by; new.created_at := old.created_at; new.updated_at := now();
    return new;
  end if;
  if (new.price is distinct from old.price or new.compare_at_price is distinct from old.compare_at_price)
     and not public.has_permission('edit_price') then
    raise exception 'ليس لديك صلاحية تعديل السعر';
  end if;
  if new.is_published is distinct from old.is_published and not public.has_permission('publish_product') then
    raise exception 'ليس لديك صلاحية نشر أو إخفاء المنتجات';
  end if;
  if new.image_url is distinct from old.image_url and not public.has_permission('upload_images') then
    raise exception 'ليس لديك صلاحية تحميل أو تغيير الصور';
  end if;
  if (new.name is distinct from old.name or new.brand is distinct from old.brand
      or new.category is distinct from old.category or new.description is distinct from old.description
      or new.stock is distinct from old.stock or new.source_url is distinct from old.source_url
      or new.is_featured is distinct from old.is_featured)
     and not public.has_permission('edit_product') then
    raise exception 'ليس لديك صلاحية تعديل بيانات المنتج';
  end if;
  new.created_by := old.created_by;
  new.created_at := old.created_at;
  new.updated_at := now();
  return new;
end;
$$;


-- 5) حماية تعديل المنتج على مستوى الصف: السعر والنشر والصورة كلٌّ بصلاحيته
drop trigger if exists guard_product_update_trigger on public.products;
create trigger guard_product_update_trigger before update on public.products
  for each row execute function public.guard_product_update();

-- 6) المبيعات: التكلفة تُحسب من البيانات الداخلية لمن لا يرى التكلفة، والمخزون ينقص تلقائيًا
create or replace function public.prepare_sale()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_cost numeric;
begin
  new.created_by := coalesce(auth.uid(), new.created_by);
  if new.product_id is not null and (not public.has_permission('view_cost') or coalesce(new.unit_cost,0) = 0) then
    select cost into v_cost from public.product_private where product_id = new.product_id;
    if v_cost is not null then new.unit_cost := v_cost; end if;
  end if;
  new.total := coalesce(new.unit_price,0) * coalesce(new.quantity,1);
  new.profit := (coalesce(new.unit_price,0) - coalesce(new.unit_cost,0)) * coalesce(new.quantity,1);
  return new;
end;
$$;
drop trigger if exists prepare_sale_trigger on public.sales;
create trigger prepare_sale_trigger before insert on public.sales
  for each row execute function public.prepare_sale();

create or replace function public.apply_sale_stock()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.product_id is not null then
    update public.products
    set stock = greatest(0, stock - new.quantity), sales_count = sales_count + new.quantity
    where id = new.product_id;
  end if;
  return new;
end;
$$;
drop trigger if exists apply_sale_stock_trigger on public.sales;
create trigger apply_sale_stock_trigger after insert on public.sales
  for each row execute function public.apply_sale_stock();

-- نقص المخزون التلقائي بعد البيعة مستثنى داخل الحارس لمن له صلاحية تسجيل بيعة.
-- 7) سياسات RLS
alter table public.profiles enable row level security;
alter table public.admins enable row level security;
alter table public.products enable row level security;
alter table public.product_private enable row level security;
alter table public.sales enable row level security;

drop policy if exists "profiles read own or admin" on public.profiles;
create policy "profiles read own or admin" on public.profiles for select
  using (user_id = auth.uid() or public.is_admin());
drop policy if exists "profiles insert own customer" on public.profiles;
create policy "profiles insert own customer" on public.profiles for insert
  with check (user_id = auth.uid() and role = 'customer' and status = 'active' and permissions = '{}'::jsonb);
drop policy if exists "profiles update admin only" on public.profiles;
create policy "profiles update admin only" on public.profiles for update
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins for select using (lower(email) = lower(coalesce(auth.jwt() ->> 'email','')));

drop policy if exists "public read published products" on public.products;
drop policy if exists "products read published or staff" on public.products;
create policy "products read published or staff" on public.products for select using (
  is_published = true or public.is_admin()
  or public.has_permission('create_product') or public.has_permission('edit_product')
  or public.has_permission('delete_product') or public.has_permission('publish_product')
  or public.has_permission('record_sale') or public.has_permission('export_reports')
);
drop policy if exists "admin insert products" on public.products;
drop policy if exists "products insert by permission" on public.products;
create policy "products insert by permission" on public.products for insert with check (
  public.has_permission('create_product') and (is_published = false or public.has_permission('publish_product'))
);
drop policy if exists "admin update products" on public.products;
drop policy if exists "products update by permission" on public.products;
create policy "products update by permission" on public.products for update
  using (public.has_permission('edit_product') or public.has_permission('edit_price') or public.has_permission('publish_product'))
  with check (public.has_permission('edit_product') or public.has_permission('edit_price') or public.has_permission('publish_product'));
drop policy if exists "admin delete products" on public.products;
drop policy if exists "products delete by permission" on public.products;
create policy "products delete by permission" on public.products for delete using (public.has_permission('delete_product'));

drop policy if exists "admin only product private" on public.product_private;
drop policy if exists "product private by cost permission" on public.product_private;
create policy "product private by cost permission" on public.product_private for all
  using (public.has_permission('view_cost')) with check (public.has_permission('view_cost'));

drop policy if exists "admin only sales" on public.sales;
drop policy if exists "sales read by permission" on public.sales;
create policy "sales read by permission" on public.sales for select
  using (public.has_permission('view_sales') or public.has_permission('export_reports'));
drop policy if exists "sales insert by permission" on public.sales;
create policy "sales insert by permission" on public.sales for insert with check (public.has_permission('record_sale'));
drop policy if exists "sales update admin only" on public.sales;
create policy "sales update admin only" on public.sales for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "sales delete admin only" on public.sales;
create policy "sales delete admin only" on public.sales for delete using (public.is_admin());

-- صور المنتجات: القراءة عامة، والرفع/التغيير بصلاحية الصور
insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true)
on conflict (id) do nothing;
drop policy if exists "public read product images" on storage.objects;
create policy "public read product images" on storage.objects for select using (bucket_id = 'product-images');
drop policy if exists "admin upload product images" on storage.objects;
drop policy if exists "upload product images by permission" on storage.objects;
create policy "upload product images by permission" on storage.objects for insert
  with check (bucket_id = 'product-images' and public.has_permission('upload_images'));
drop policy if exists "admin update product images" on storage.objects;
drop policy if exists "update product images by permission" on storage.objects;
create policy "update product images by permission" on storage.objects for update
  using (bucket_id = 'product-images' and public.has_permission('upload_images'));
drop policy if exists "admin delete product images" on storage.objects;
drop policy if exists "delete product images by permission" on storage.objects;
create policy "delete product images by permission" on storage.objects for delete
  using (bucket_id = 'product-images' and (public.has_permission('upload_images') or public.has_permission('delete_product')));

-- ===== عملية البيع/الطلب (نفس محتوى migration_orders.sql) =====
-- الوعد جروب — عملية البيع/الطلب: سلة محفوظة + طلبات عملاء تُؤكَّد بالتواصل
-- شغّله مرة واحدة في Supabase SQL Editor على المشروع الحالي (آمن لإعادة التشغيل).
-- خطة صاحب المنصة: العميل يطلب من السلة ويسجّل بياناته، وفريق المتجر يتواصل
-- معه لتأكيد الطلب والسعر النهائي والتوصيل. لا بوابة دفع إلكتروني ولا تقسيط.
-- قرار الصلاحية: صلاحية مستقلة manage_orders — الأدمن ومدير المبيعات افتراضيًا،
-- والمندوب لا يراها إلا إن فعّلها له الأدمن من لوحة الإدارة.

create extension if not exists pgcrypto;

-- 1) صلاحية إدارة الطلبات في الافتراضيات والحسابات القائمة
create or replace function public.default_permissions(p_role text)
returns jsonb language sql immutable as $$
  select case p_role
    when 'admin' then '{"create_product":true,"edit_product":true,"edit_price":true,"delete_product":true,"publish_product":true,"upload_images":true,"record_sale":true,"view_sales":true,"export_reports":true,"view_cost":true,"manage_orders":true,"manage_users":true}'::jsonb
    when 'sales_manager' then '{"create_product":true,"edit_product":true,"edit_price":true,"delete_product":true,"publish_product":true,"upload_images":true,"record_sale":true,"view_sales":true,"export_reports":true,"view_cost":true,"manage_orders":true,"manage_users":false}'::jsonb
    when 'delegate' then '{"create_product":true,"edit_product":false,"edit_price":false,"delete_product":false,"publish_product":false,"upload_images":true,"record_sale":true,"view_sales":false,"export_reports":false,"view_cost":false,"manage_orders":false,"manage_users":false}'::jsonb
    else '{}'::jsonb
  end;
$$;
-- مديرو المبيعات القائمون يأخذون الصلاحية إن لم يكن الأدمن ضبطها من قبل؛
-- المندوبون لا تُضاف لهم (تبقى بقرار الأدمن وحده).
update public.profiles
set permissions = permissions || '{"manage_orders":true}'::jsonb
where role = 'sales_manager' and status = 'active' and not (permissions ? 'manage_orders');
update public.profiles
set permissions = public.default_permissions('admin')
where role = 'admin';

-- 2) جداول الطلبات
create sequence if not exists public.orders_number_seq start with 1001;
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique default ('WG-' || nextval('public.orders_number_seq')),
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null check (char_length(trim(customer_name)) >= 2),
  phone text not null check (phone ~ '^01[0125][0-9]{8}$'),
  whatsapp text check (whatsapp is null or whatsapp ~ '^01[0125][0-9]{8}$'),
  governorate text not null,
  address text not null check (char_length(trim(address)) >= 5),
  notes text,
  total numeric not null default 0 check (total >= 0),
  status text not null default 'new'
    check (status in ('new','contacted','confirmed','delivered','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists orders_status_created_idx on public.orders (status, created_at desc);
create index if not exists orders_user_idx on public.orders (user_id);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  brand text not null default '',
  image_url text,
  unit_price numeric not null check (unit_price >= 0),
  quantity integer not null check (quantity between 1 and 99),
  line_total numeric not null check (line_total >= 0),
  created_at timestamptz not null default now()
);
create index if not exists order_items_order_idx on public.order_items (order_id);

-- 3) سلة محفوظة مرتبطة بحساب العميل المسجل
create table if not exists public.saved_carts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  items jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 4) إنشاء الطلب: الأسعار والإجمالي من المنتجات المنشورة في قاعدة البيانات،
--    لا من المتصفح. الزائر ينشئ طلبًا فقط ولا يقرأ أي طلب.
create or replace function public.create_order(
  p_customer_name text, p_phone text, p_whatsapp text,
  p_governorate text, p_address text, p_notes text, p_items jsonb
) returns table (order_number text, total numeric)
language plpgsql security definer set search_path = public as $$
declare
  v_order_id uuid; v_number text; v_total numeric := 0;
  v_item jsonb; v_product public.products%rowtype; v_qty integer; v_count integer := 0;
begin
  if char_length(trim(coalesce(p_customer_name, ''))) < 2 then
    raise exception 'اكتب اسمك بالكامل';
  end if;
  if coalesce(p_phone, '') !~ '^01[0125][0-9]{8}$' then
    raise exception 'اكتب رقم موبايل مصري صحيح';
  end if;
  if p_whatsapp is not null and p_whatsapp !~ '^01[0125][0-9]{8}$' then
    raise exception 'رقم الواتساب مش صحيح';
  end if;
  if char_length(trim(coalesce(p_governorate, ''))) = 0 then
    raise exception 'اختر المحافظة';
  end if;
  if char_length(trim(coalesce(p_address, ''))) < 5 then
    raise exception 'اكتب العنوان بالتفصيل';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 50 then
    raise exception 'السلة فاضية، ضيف منتجات الأول';
  end if;

  insert into public.orders (user_id, customer_name, phone, whatsapp, governorate, address, notes, total, status)
  values (auth.uid(), trim(p_customer_name), p_phone, p_whatsapp,
          trim(p_governorate), trim(p_address), nullif(trim(coalesce(p_notes, '')), ''), 0, 'new')
  returning id, orders.order_number into v_order_id, v_number;

  for v_item in select * from jsonb_array_elements(p_items) loop
    v_qty := least(99, greatest(1, coalesce((v_item ->> 'quantity')::integer, 1)));
    select * into v_product from public.products
      where id = (v_item ->> 'product_id')::uuid and is_published = true;
    if not found then
      raise exception 'في منتج في السلة لم يعد متاحًا، حدّث السلة وجرّب تاني';
    end if;
    insert into public.order_items (order_id, product_id, product_name, brand, image_url, unit_price, quantity, line_total)
    values (v_order_id, v_product.id, v_product.name, v_product.brand, v_product.image_url,
            v_product.price, v_qty, v_product.price * v_qty);
    v_total := v_total + v_product.price * v_qty;
    v_count := v_count + 1;
  end loop;
  if v_count = 0 then raise exception 'السلة فاضية، ضيف منتجات الأول'; end if;

  update public.orders set total = v_total, updated_at = now() where id = v_order_id;
  return query select v_number, v_total;
end;
$$;

-- 5) RLS: الطلبات لمن له manage_orders فقط؛ لا قراءة ولا إدخال مباشر للزائر
--    (الإنشاء عبر create_order وحدها حتى لا تُلاعب الأسعار أو الإجمالي).
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.saved_carts enable row level security;

drop policy if exists "orders read by permission" on public.orders;
create policy "orders read by permission" on public.orders for select
  using (public.has_permission('manage_orders'));
drop policy if exists "orders update by permission" on public.orders;
create policy "orders update by permission" on public.orders for update
  using (public.has_permission('manage_orders'))
  with check (public.has_permission('manage_orders'));
drop policy if exists "orders delete admin only" on public.orders;
create policy "orders delete admin only" on public.orders for delete
  using (public.is_admin());

drop policy if exists "order items read by permission" on public.order_items;
create policy "order items read by permission" on public.order_items for select
  using (public.has_permission('manage_orders'));
drop policy if exists "order items delete admin only" on public.order_items;
create policy "order items delete admin only" on public.order_items for delete
  using (public.is_admin());

drop policy if exists "saved cart own only" on public.saved_carts;
create policy "saved cart own only" on public.saved_carts for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 6) منح صلاحيات الجداول والدالة (بدون grant لا يعمل شيء، وRLS يحكم الصفوف)
revoke all on public.orders, public.order_items, public.saved_carts from anon;
grant select, update, delete on public.orders to authenticated;
grant select, delete on public.order_items to authenticated;
grant select, insert, update, delete on public.saved_carts to authenticated;
grant execute on function public.create_order(text, text, text, text, text, text, jsonb) to anon, authenticated;
