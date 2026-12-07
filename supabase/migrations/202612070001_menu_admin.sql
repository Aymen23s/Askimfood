begin;
grant select(id,title,price_dzd,active) on public.menu_items to anon,authenticated;
grant update(price_dzd,active) on public.menu_items to authenticated;
create policy public_reads_menu on public.menu_items for select to anon,authenticated using (true);
create policy admin_edits_menu on public.menu_items for update to authenticated using
 (exists(select 1 from public.staff_members where user_id=(select auth.uid()) and role='admin'))
 with check (price_dzd between 1 and 100000 and exists(select 1 from public.staff_members where user_id=(select auth.uid()) and role='admin'));

create or replace function askim_private.place_table_order(p_token uuid,p_request_id uuid,p_items jsonb)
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
 perform m.id from jsonb_array_elements(p_items) j join public.menu_items m on m.id=j->>'id' order by m.id for share of m;
 if exists(select 1 from jsonb_array_elements(p_items) j left join public.menu_items m on m.id=j->>'id'
   where m.id is null or not m.active or (j ? 'price' and coalesce(j->>'price','') is distinct from m.price_dzd::text))
 then raise exception 'menu_changed'; end if;
 select count(*),sum(m.price_dzd*(j->>'qty')::int),sum((j->>'qty')::int)
   into cnt,total,units from jsonb_array_elements(p_items) j join public.menu_items m on m.id=j->>'id' and m.active;
 if cnt<>jsonb_array_length(p_items) or units>30 or total is null then raise exception 'invalid_order'; end if;
 insert into public.orders(table_id,table_label,request_id,total_dzd) values(t.id,t.label,p_request_id,total) returning id into new_id;
 insert into public.order_items(order_id,item_id,title,quantity,unit_dzd)
   select new_id,m.id,m.title,(j->>'qty')::int,m.price_dzd from jsonb_array_elements(p_items) j join public.menu_items m on m.id=j->>'id';
 return jsonb_build_object('id',new_id,'total',total,'table',t.label);
end $$;
commit;
