-- Staged for Askim Rewards. Do not apply until cashier flow and offer are approved.
begin;

create table askim_private.reward_cards (
 id uuid primary key default gen_random_uuid(),
 secret_hash text not null unique check (secret_hash ~ '^[0-9a-f]{64}$'),
 created_at timestamptz not null default now()
);
create table askim_private.reward_visits (
 card_id uuid not null references askim_private.reward_cards(id) on delete cascade,
 business_day date not null,
 branch text not null check(branch in ('el-hadjar','sidi-amar')),
 receipt text not null check(receipt ~ '^[A-Z0-9][A-Z0-9/-]{0,59}$'),
 stamped_by uuid references auth.users(id) on delete set null,
 stamped_at timestamptz not null,
 primary key(card_id,business_day),
 unique(branch,receipt)
);
create table askim_private.reward_offer_versions (
 id bigint generated always as identity primary key,
 name text not null check (length(btrim(name)) between 1 and 70),
 terms text not null check (length(terms)<=180),
 changed_by uuid references auth.users(id) on delete set null,
 created_at timestamptz not null default now()
);
create table askim_private.reward_claims (
 card_id uuid not null references askim_private.reward_cards(id) on delete cascade,
 week_start date not null,
 offer_id bigint not null references askim_private.reward_offer_versions(id),
 code text not null unique default upper(substr(replace(gen_random_uuid()::text,'-',''),1,16)),
 earned_at timestamptz not null,
 redeemed_at timestamptz,
 redeemed_by uuid references auth.users(id) on delete set null,
 primary key(card_id,week_start)
);
alter table askim_private.reward_cards enable row level security;
alter table askim_private.reward_visits enable row level security;
alter table askim_private.reward_claims enable row level security;
alter table askim_private.reward_offer_versions enable row level security;
revoke all on askim_private.reward_cards,askim_private.reward_visits,askim_private.reward_claims,askim_private.reward_offer_versions from public,anon,authenticated;

create function askim_private.current_reward_offer()
returns jsonb language sql stable set search_path='' as $$
 select jsonb_build_object('version',id,'name',name,'terms',terms)
 from askim_private.reward_offer_versions order by id desc limit 1
$$;
revoke all on function askim_private.current_reward_offer() from public,anon,authenticated;

create function askim_private.reward_state(p_card uuid, p_now timestamptz)
returns jsonb language sql stable set search_path='' as $$
 with period as (select date_trunc('week',p_now at time zone 'Africa/Algiers')::date as start_day)
 select jsonb_build_object(
  'cardId',p_card,'weekStart',period.start_day,'weekEndsBefore',period.start_day+7,'goal',5,
  'visits',(select count(*) from askim_private.reward_visits where card_id=p_card and business_day>=period.start_day and business_day<period.start_day+7),
  'offer',askim_private.current_reward_offer(),
  'claim',(select jsonb_build_object('status',case when c.redeemed_at is null then 'available' else 'used' end,'code',case when c.redeemed_at is null then c.code end,
      'offer',jsonb_build_object('version',o.id,'name',o.name,'terms',o.terms))
     from askim_private.reward_claims c join askim_private.reward_offer_versions o on o.id=c.offer_id
     where c.card_id=p_card and c.week_start=period.start_day)
 ) from period
$$;
revoke all on function askim_private.reward_state(uuid,timestamptz) from public,anon,authenticated;

create function askim_private.record_reward_visit(p_card uuid,p_branch text,p_receipt text,p_staff uuid,p_now timestamptz)
returns jsonb language plpgsql set search_path='' as $$
declare local_day date:=(p_now at time zone 'Africa/Algiers')::date;
        week_of date:=date_trunc('week',local_day::timestamp)::date;
        receipt_key text:=upper(btrim(p_receipt));
        n integer;
        reward_offer_id bigint;
begin
 if p_branch is null or p_branch not in ('el-hadjar','sidi-amar') or receipt_key is null or receipt_key !~ '^[A-Z0-9][A-Z0-9/-]{0,59}$'
 then raise exception 'invalid_receipt'; end if;
 perform id from askim_private.reward_cards where id=p_card for update;
 if not found then raise exception 'unknown_card'; end if;
 if exists(select 1 from askim_private.reward_visits where card_id=p_card and business_day=local_day)
 then raise exception 'already_stamped_today'; end if;
 select count(*) into n from askim_private.reward_visits where card_id=p_card and business_day>=week_of and business_day<week_of+7;
 if n>=5 then raise exception 'week_complete'; end if;
 select id into reward_offer_id from askim_private.reward_offer_versions order by id desc limit 1;
 if reward_offer_id is null then raise exception 'offer_not_configured'; end if;
 begin
  insert into askim_private.reward_visits(card_id,business_day,branch,receipt,stamped_by,stamped_at)
  values (p_card,local_day,p_branch,receipt_key,p_staff,p_now);
 exception when unique_violation then raise exception 'receipt_already_used';
 end;
 if n=4 then insert into askim_private.reward_claims(card_id,week_start,offer_id,earned_at) values (p_card,week_of,reward_offer_id,p_now); end if;
 return askim_private.reward_state(p_card,p_now);
end $$;
revoke all on function askim_private.record_reward_visit(uuid,text,text,uuid,timestamptz) from public,anon,authenticated;

create function askim_private.redeem_reward(p_card uuid,p_code text,p_staff uuid,p_now timestamptz)
returns jsonb language plpgsql set search_path='' as $$
begin
 update askim_private.reward_claims set redeemed_at=p_now,redeemed_by=p_staff
 where card_id=p_card and code=upper(btrim(p_code)) and redeemed_at is null
   and week_start=date_trunc('week',p_now at time zone 'Africa/Algiers')::date;
 if not found then raise exception 'reward_not_redeemable'; end if;
 return askim_private.reward_state(p_card,p_now);
end $$;
revoke all on function askim_private.redeem_reward(uuid,text,uuid,timestamptz) from public,anon,authenticated;

-- Customer endpoints must go through a rate-limited application server. The bearer
-- secret is never printed on the barcode; only its digest reaches this function.
create function public.rewards_open_card(p_secret_hash text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare card uuid;
begin
 if p_secret_hash is null or p_secret_hash !~ '^[0-9a-f]{64}$' then raise exception 'invalid_card'; end if;
 insert into askim_private.reward_cards(secret_hash) values (p_secret_hash) on conflict(secret_hash) do nothing;
 select id into card from askim_private.reward_cards where secret_hash=p_secret_hash;
 return askim_private.reward_state(card,now());
end $$;
create function public.rewards_read_card(p_secret_hash text)
returns jsonb language sql stable security definer set search_path='' as $$
 select askim_private.reward_state(id,now()) from askim_private.reward_cards where secret_hash=p_secret_hash
$$;
revoke all on function public.rewards_open_card(text),public.rewards_read_card(text) from public,anon,authenticated;
grant execute on function public.rewards_open_card(text),public.rewards_read_card(text) to service_role;

-- Existing authenticated admins only for initial pilot. No role changes.
create function public.rewards_get_offer()
returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if not exists (select 1 from public.staff_members where user_id=(select auth.uid()) and role='admin')
 then raise exception 'not_allowed'; end if;
 return askim_private.current_reward_offer();
end $$;
create function public.rewards_set_offer(p_name text,p_terms text,p_expected_version bigint)
returns jsonb language plpgsql security definer set search_path='' as $$
declare current_id bigint; new_id bigint; clean_name text:=btrim(p_name); clean_terms text:=coalesce(btrim(p_terms),'');
begin
 if not exists (select 1 from public.staff_members where user_id=(select auth.uid()) and role='admin')
 then raise exception 'not_allowed'; end if;
 if clean_name is null or length(clean_name) not between 1 and 70 or length(clean_terms)>180
 then raise exception 'invalid_offer'; end if;
 perform pg_catalog.pg_advisory_xact_lock(613880472,901);
 select id into current_id from askim_private.reward_offer_versions order by id desc limit 1;
 if current_id is distinct from p_expected_version then raise exception 'offer_changed'; end if;
 insert into askim_private.reward_offer_versions(name,terms,changed_by) values(clean_name,clean_terms,auth.uid()) returning id into new_id;
 return jsonb_build_object('version',new_id,'name',clean_name,'terms',clean_terms);
end $$;
revoke all on function public.rewards_get_offer(),public.rewards_set_offer(text,text,bigint) from public,anon,authenticated;
grant execute on function public.rewards_get_offer(),public.rewards_set_offer(text,text,bigint) to authenticated;

create function public.rewards_stamp(p_card uuid,p_branch text,p_receipt text)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if not exists (select 1 from public.staff_members where user_id=(select auth.uid()) and role='admin')
 then raise exception 'not_allowed'; end if;
 return askim_private.record_reward_visit(p_card,p_branch,p_receipt,auth.uid(),now());
end $$;
create function public.rewards_redeem(p_card uuid,p_code text)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if not exists (select 1 from public.staff_members where user_id=(select auth.uid()) and role='admin')
 then raise exception 'not_allowed'; end if;
 return askim_private.redeem_reward(p_card,p_code,auth.uid(),now());
end $$;
revoke all on function public.rewards_stamp(uuid,text,text),public.rewards_redeem(uuid,text) from public,anon,authenticated;
grant execute on function public.rewards_stamp(uuid,text,text),public.rewards_redeem(uuid,text) to authenticated;
commit;
