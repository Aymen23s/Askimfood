/* Run with PGLITE_MODULE pointing to a local @electric-sql/pglite build. */
import {test} from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const {PGlite}=await import(process.env.PGLITE_MODULE ?? "@electric-sql/pglite");

test("rewards database verifies grants and real week, receipt, and claim rules",async()=>{
 const db=new PGlite();
 try{
  await db.exec(`
   create role anon; create role authenticated; create role service_role;
   create schema auth; create table auth.users(id uuid primary key);
   create function auth.uid() returns uuid language sql stable as
     $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
   insert into auth.users values ('30000000-0000-4000-8000-000000000001');
  `);
  for(const migration of ["202612060001_restaurant.sql","202612070004_rewards_core.sql"]){
    await db.exec(await readFile(new URL("../supabase/migrations/"+migration,import.meta.url),"utf8"));
  }
  const run=async (sql,...params)=>(await db.query(sql,params)).rows[0];
  await db.exec("set role anon");
  await assert.rejects(run("select public.rewards_open_card($1)", "a".repeat(64)),/permission denied/);
  await db.exec("reset role; set role authenticated");
  await assert.rejects(run("select public.rewards_stamp($1,$2,$3)", "30000000-0000-4000-8000-000000000001","el-hadjar","A1"),/not_allowed/);
  await db.exec("reset role; set role service_role");
  const secret="a".repeat(64), secret2="b".repeat(64);
  const a=(await run("select public.rewards_open_card($1) as data",secret)).data.cardId;
  const b=(await run("select public.rewards_open_card($1) as data",secret2)).data.cardId;
  assert.equal((await run("select public.rewards_read_card($1) as data",secret)).data.cardId,a);
  await db.exec("reset role");
  const stamp=async(card,branch,receipt,when)=>(await run("select askim_private.record_reward_visit($1,$2,$3,null,$4) as data",card,branch,receipt,when)).data;
  await stamp(a,"el-hadjar","A1","2026-12-06T23:30:00Z");
  await assert.rejects(stamp(a,"sidi-amar","B1","2026-12-07T20:00:00Z"),/already_stamped_today/);
  await assert.rejects(stamp(b,"el-hadjar","a1","2026-12-07T20:00:00Z"),/receipt_already_used/);
  let status;
  for(let i=8;i<=11;i++)status=await stamp(a,i%2?"el-hadjar":"sidi-amar","A"+i,"2026-12-"+String(i).padStart(2,"0")+"T15:00:00Z");
  assert.equal(status.visits,5);assert.equal(status.weekStart,"2026-12-07");assert.equal(status.claim.status,"available");
  await assert.rejects(stamp(a,"el-hadjar","SIX","2026-12-12T15:00:00Z"),/week_complete/);
  const code=status.claim.code;
  await assert.rejects(run("select askim_private.redeem_reward($1,$2,null,$3)",a,code,"2026-12-13T23:00:00Z"),/reward_not_redeemable/);
  const result=await run("select askim_private.redeem_reward($1,$2,null,$3) as data",a,code,"2026-12-13T22:59:59Z");
  assert.equal(result.data.claim.status,"used");assert.equal(result.data.claim.code,null);
  await assert.rejects(run("select askim_private.redeem_reward($1,$2,null,$3)",a,code,"2026-12-13T22:59:59Z"),/reward_not_redeemable/);
  status=await stamp(a,"el-hadjar","NEW","2026-12-13T23:00:00Z");
  assert.equal(status.visits,1);assert.equal(status.weekStart,"2026-12-14");
 }finally{await db.close();}
});
