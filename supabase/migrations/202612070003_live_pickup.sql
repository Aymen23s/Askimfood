begin;
alter table public.dining_tables add column channel text not null default 'table' check(channel in ('table','pickup'));
create table askim_private.pickup_rates(
 order_id bigint primary key references public.orders(id) on delete cascade,
 table_id bigint not null references public.dining_tables(id),
 actor_hash text not null,
 created_at timestamptz not null default now()
);
alter table askim_private.pickup_rates enable row level security;
create index pickup_rates_actor_time_idx on askim_private.pickup_rates(table_id,actor_hash,created_at);
create index pickup_rates_expiry_idx on askim_private.pickup_rates(created_at);
create function askim_private.place_order(p_token uuid,p_request_id uuid,p_items jsonb,p_actor text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare t public.dining_tables; existing public.orders; new_id bigint; total integer; units integer; cnt integer;
begin
 if p_request_id is null or jsonb_typeof(p_items) is distinct from 'array' then raise exception 'invalid_order'; end if;
 cnt:=jsonb_array_length(p_items);
 if cnt<1 or cnt>20 then raise exception 'invalid_order'; end if;
 select * into t from public.dining_tables where token=p_token and active and channel=(case when p_actor is null then 'table' else 'pickup' end);
 if t.id is null then raise exception 'invalid_table'; end if;
 perform pg_catalog.pg_advisory_xact_lock(t.id);
 select * into existing from public.orders where table_id=t.id and request_id=p_request_id;
 if existing.id is not null then return jsonb_build_object('id',existing.id,'total',existing.total_dzd,'table',existing.table_label); end if;
 if (select count(*) from public.orders where table_id=t.id and created_at>now()-interval '60 seconds')
      >= (case when p_actor is null then 3 else 25 end)
    or (select count(*) from public.orders where table_id=t.id and created_at>now()-interval '1 hour')
      >= (case when p_actor is null then 20 else 150 end)
 then raise exception 'table_rate_limit'; end if;
 if p_actor is not null then
   if p_actor !~ '^[0-9a-f]{64}$' then raise exception 'invalid_order'; end if;
   if (select count(*) from askim_private.pickup_rates where table_id=t.id and actor_hash=p_actor and created_at>now()-interval '5 minutes') >= 6
   then raise exception 'table_rate_limit'; end if;
 end if;
 if exists(select 1 from jsonb_array_elements(p_items) j where jsonb_typeof(j) <> 'object'
   or coalesce(j->>'id','') !~ '^[0-9]{1,2}-[0-9]{1,2}$' or coalesce(j->>'qty','') !~ '^([1-9]|1[0-2])$') then raise exception 'invalid_order'; end if;
 if (select count(distinct j->>'id') from jsonb_array_elements(p_items) j) <> cnt then raise exception 'invalid_order'; end if;
 perform m.id from jsonb_array_elements(p_items) j join public.menu_items m on m.id=j->>'id' order by m.id for share of m;
 if exists(select 1 from jsonb_array_elements(p_items) j left join public.menu_items m on m.id=j->>'id'
   where m.id is null or not m.active or m.archived or (j ? 'price' and coalesce(j->>'price','') is distinct from m.price_dzd::text))
 then raise exception 'menu_changed'; end if;
 select count(*),sum(m.price_dzd*(j->>'qty')::int),sum((j->>'qty')::int)
   into cnt,total,units from jsonb_array_elements(p_items) j join public.menu_items m on m.id=j->>'id' and m.active and not m.archived;
 if cnt<>jsonb_array_length(p_items) or units>30 or total is null then raise exception 'invalid_order'; end if;
 insert into public.orders(table_id,table_label,request_id,total_dzd) values(t.id,t.label,p_request_id,total) returning id into new_id;
 insert into public.order_items(order_id,item_id,title,quantity,unit_dzd)
   select new_id,m.id,m.title,(j->>'qty')::int,m.price_dzd from jsonb_array_elements(p_items) j join public.menu_items m on m.id=j->>'id';
 if p_actor is not null then
  insert into askim_private.pickup_rates(order_id,table_id,actor_hash) values(new_id,t.id,p_actor);
  delete from askim_private.pickup_rates where created_at<now()-interval '24 hours';
 end if;
 return jsonb_build_object('id',new_id,'total',total,'table',t.label);
end $$;

revoke all on function askim_private.place_order(uuid,uuid,jsonb,text) from public,anon,authenticated;
create or replace function askim_private.place_table_order(p_token uuid,p_request_id uuid,p_items jsonb)
returns jsonb language sql security definer set search_path='' as $$
 select askim_private.place_order(p_token,p_request_id,p_items,null)
$$;
create function askim_private.place_pickup_order(p_token uuid,p_request_id uuid,p_items jsonb,p_actor text)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if p_actor is null or p_actor !~ '^[0-9a-f]{64}$' then raise exception 'invalid_order'; end if;
 return askim_private.place_order(p_token,p_request_id,p_items,p_actor);
end $$;
revoke all on function askim_private.place_pickup_order(uuid,uuid,jsonb,text) from public,anon,authenticated;
grant execute on function askim_private.place_pickup_order(uuid,uuid,jsonb,text) to anon,authenticated;
create function public.place_pickup_order(p_token uuid,p_request_id uuid,p_items jsonb,p_actor text)
returns jsonb language sql security invoker set search_path='' as $$
 select askim_private.place_pickup_order(p_token,p_request_id,p_items,p_actor)
$$;
revoke all on function public.place_pickup_order(uuid,uuid,jsonb,text) from public,anon,authenticated;
grant execute on function public.place_pickup_order(uuid,uuid,jsonb,text) to anon,authenticated;
commit;
