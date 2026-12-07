begin;
create schema askim_private;
revoke all on schema askim_private from public;
grant usage on schema askim_private to anon,authenticated;
create table public.staff_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin','kitchen'))
);
create table public.dining_tables (
  id bigint generated always as identity primary key,
  label text not null unique check (length(btrim(label)) between 1 and 40),
  token uuid not null unique default gen_random_uuid(),
  active boolean not null default true
);
create table public.menu_items (
  id text primary key check (id ~ '^[0-9]{1,2}-[0-9]{1,2}$'),
  title text not null,
  price_dzd integer not null check (price_dzd > 0),
  active boolean not null default true
);
create table public.orders (
  id bigint generated always as identity primary key,
  table_id bigint not null references public.dining_tables,
  table_label text not null,
  request_id uuid not null,
  status text not null default 'new' check (status in ('new','preparing','ready','served','cancelled')),
  total_dzd integer not null check (total_dzd > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(table_id,request_id)
);
create index orders_status_time_idx on public.orders(status,created_at);
create index orders_table_time_idx on public.orders(table_id,created_at desc);
create table public.order_items (
  order_id bigint not null references public.orders on delete cascade,
  item_id text not null references public.menu_items,
  title text not null,
  quantity integer not null check (quantity between 1 and 12),
  unit_dzd integer not null check (unit_dzd > 0),
  primary key(order_id,item_id)
);
alter table public.staff_members enable row level security;
alter table public.dining_tables enable row level security;
alter table public.menu_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
revoke all on public.staff_members,public.dining_tables,public.menu_items,public.orders,public.order_items from public,anon,authenticated;
grant select on public.staff_members, public.dining_tables,public.orders,public.order_items to authenticated;
grant insert(label), update(active) on public.dining_tables to authenticated;
grant usage, select on sequence public.dining_tables_id_seq to authenticated;

create policy own_staff_role on public.staff_members for select to authenticated using (user_id=(select auth.uid()));
create policy staff_reads_orders on public.orders for select to authenticated using
  (exists(select 1 from public.staff_members where user_id=(select auth.uid())));
create policy staff_reads_order_items on public.order_items for select to authenticated using
  (exists(select 1 from public.staff_members where user_id=(select auth.uid())));
create policy admin_reads_tables on public.dining_tables for select to authenticated using
  (exists(select 1 from public.staff_members where user_id=(select auth.uid()) and role='admin'));
create policy admin_creates_tables on public.dining_tables for insert to authenticated with check
  (exists(select 1 from public.staff_members where user_id=(select auth.uid()) and role='admin'));
create policy admin_updates_tables on public.dining_tables for update to authenticated using
  (exists(select 1 from public.staff_members where user_id=(select auth.uid()) and role='admin'))
  with check (exists(select 1 from public.staff_members where user_id=(select auth.uid()) and role='admin'));

create function askim_private.place_table_order(p_token uuid,p_request_id uuid,p_items jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare t public.dining_tables; existing public.orders; new_id bigint; total integer; units integer; cnt integer;
begin
 if p_request_id is null or jsonb_typeof(p_items) is distinct from 'array' then raise exception 'invalid_order'; end if;
 cnt:=jsonb_array_length(p_items);
 if cnt<1 or cnt>20 then raise exception 'invalid_order'; end if;
 select * into t from public.dining_tables where token=p_token and active;
 if t.id is null then raise exception 'invalid_table'; end if;
 perform pg_catalog.pg_advisory_xact_lock(t.id);
 select * into existing from public.orders where table_id=t.id and request_id=p_request_id;
 if existing.id is not null then return jsonb_build_object('id',existing.id,'total',existing.total_dzd,'table',existing.table_label); end if;
 if (select count(*) from public.orders where table_id=t.id and created_at>now()-interval '60 seconds')>=3
    or (select count(*) from public.orders where table_id=t.id and created_at>now()-interval '1 hour')>=20
 then raise exception 'table_rate_limit'; end if;
 if exists(select 1 from jsonb_array_elements(p_items) j where jsonb_typeof(j) <> 'object'
   or coalesce(j->>'id','') !~ '^[0-9]{1,2}-[0-9]{1,2}$' or coalesce(j->>'qty','') !~ '^([1-9]|1[0-2])$') then raise exception 'invalid_order'; end if;
 if (select count(distinct j->>'id') from jsonb_array_elements(p_items) j) <> cnt then raise exception 'invalid_order'; end if;
 select count(*),sum(m.price_dzd*(j->>'qty')::int),sum((j->>'qty')::int)
   into cnt,total,units from jsonb_array_elements(p_items) j join public.menu_items m on m.id=j->>'id' and m.active;
 if cnt<>jsonb_array_length(p_items) or units>30 or total is null then raise exception 'invalid_order'; end if;
 insert into public.orders(table_id,table_label,request_id,total_dzd) values(t.id,t.label,p_request_id,total) returning id into new_id;
 insert into public.order_items(order_id,item_id,title,quantity,unit_dzd)
   select new_id,m.id,m.title,(j->>'qty')::int,m.price_dzd from jsonb_array_elements(p_items) j join public.menu_items m on m.id=j->>'id';
 return jsonb_build_object('id',new_id,'total',total,'table',t.label);
end $$;
revoke all on function askim_private.place_table_order(uuid,uuid,jsonb) from public,anon,authenticated;
grant execute on function askim_private.place_table_order(uuid,uuid,jsonb) to anon,authenticated;
create function public.place_table_order(p_token uuid,p_request_id uuid,p_items jsonb)
returns jsonb language sql security invoker set search_path='' as $$
 select askim_private.place_table_order(p_token,p_request_id,p_items)
$$;
revoke all on function public.place_table_order(uuid,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.place_table_order(uuid,uuid,jsonb) to anon,authenticated;
create function askim_private.table_label(p_token uuid) returns text
language sql stable security definer set search_path='' as $$
 select label from public.dining_tables where token=p_token and active
$$;
revoke all on function askim_private.table_label(uuid) from public,anon,authenticated;
grant execute on function askim_private.table_label(uuid) to anon,authenticated;
create function public.table_label(p_token uuid) returns text
language sql stable security invoker set search_path='' as $$ select askim_private.table_label(p_token) $$;
revoke all on function public.table_label(uuid) from public,anon,authenticated;
grant execute on function public.table_label(uuid) to anon,authenticated;

create function askim_private.set_order_status(p_id bigint,p_expected text,p_status text)
returns void language plpgsql security definer set search_path='' as $$
declare staff_role text;
begin
 select role into staff_role from public.staff_members where user_id=auth.uid();
 if staff_role is null then raise exception 'forbidden'; end if;
 if not coalesce(
   (p_expected='new' and p_status='preparing')
   or (p_expected='preparing' and p_status='ready')
   or (p_expected='ready' and p_status='served')
   or (staff_role='admin' and p_expected in ('new','preparing','ready') and p_status='cancelled'),false)
 then raise exception 'invalid_transition'; end if;
 update public.orders set status=p_status,updated_at=now() where id=p_id and status=p_expected;
 if not found then raise exception 'order_changed'; end if;
end $$;
revoke all on function askim_private.set_order_status(bigint,text,text) from public,anon,authenticated;
grant execute on function askim_private.set_order_status(bigint,text,text) to authenticated;
create function public.set_order_status(p_id bigint,p_expected text,p_status text) returns void
language sql security invoker set search_path='' as $$
 select askim_private.set_order_status(p_id,p_expected,p_status)
$$;
revoke all on function public.set_order_status(bigint,text,text) from public,anon,authenticated;
grant execute on function public.set_order_status(bigint,text,text) to authenticated;

create function askim_private.restaurant_summary(p_days integer)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare from_time timestamptz;
begin
 if not exists(select 1 from public.staff_members where user_id=auth.uid() and role='admin') then raise exception 'forbidden'; end if;
 if p_days is null or p_days not in(1,7,30) then raise exception 'invalid_period'; end if;
 from_time:=((date_trunc('day',now() at time zone 'Africa/Algiers') - (p_days-1)*interval '1 day') at time zone 'Africa/Algiers');
 return (select jsonb_build_object('received',count(*),'served',count(*) filter(where status='served'),
   'cancelled',count(*) filter(where status='cancelled'),
   'served_value',coalesce(sum(total_dzd) filter(where status='served'),0))
   from public.orders where created_at>=from_time);
end $$;
revoke all on function askim_private.restaurant_summary(integer) from public,anon,authenticated;
grant execute on function askim_private.restaurant_summary(integer) to authenticated;
create function public.restaurant_summary(p_days integer) returns jsonb
language sql stable security invoker set search_path='' as $$
 select askim_private.restaurant_summary(p_days)
$$;
revoke all on function public.restaurant_summary(integer) from public,anon,authenticated;
grant execute on function public.restaurant_summary(integer) to authenticated;
do $$begin
 if exists(select 1 from pg_publication where pubname='supabase_realtime') then
  alter publication supabase_realtime add table public.orders;
 end if;
end$$;
commit;
