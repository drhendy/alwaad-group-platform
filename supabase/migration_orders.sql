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
