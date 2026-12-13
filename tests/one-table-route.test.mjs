import {test} from "node:test";
import assert from "node:assert/strict";
import {GET,POST} from "../app/api/dine-in-live/route.js";

test("only active, correctly labelled branch tables are public and orderable",async t=>{
 const rows=[
  {branch:"el-hadjar",ref:"1",label:"Table 1",token:"20000000-0000-4000-8000-000000000001"},
  {branch:"sidi-amar",ref:"1",label:"Table 1",token:"20000000-0000-4000-8000-000000000002"},
 ];
 const [a,b]=rows;
 const env={VERCEL_ENV:"production",ASKIM_MENU_ONLY:"1",ASKIM_DINE_IN_LIVE:"1",ASKIM_DINE_IN_LIVE_TABLES:JSON.stringify(rows),NEXT_PUBLIC_SUPABASE_URL:"https://database.example",NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:"fixture-key"};
 const old=Object.fromEntries(Object.keys(env).map(k=>[k,process.env[k]]));
 Object.assign(process.env,env);
 t.after(()=>{for(const [k,v] of Object.entries(old))v===undefined?delete process.env[k]:process.env[k]=v;});
 const submissions=[];
 t.mock.method(globalThis,"fetch",async (url,opts)=>{
  const args=JSON.parse(opts.body);
  if(String(url).endsWith("/table_label"))return Response.json(args.p_token===a.token?"SUR PLACE · El Hadjar · Table 1":"SUR PLACE · Sidi Amar · Table 1");
  assert.ok(String(url).endsWith("/place_table_order"));
  submissions.push(args);
  return args.p_items[0].price===300?Response.json({id:27,total:300,table:"SUR PLACE · El Hadjar · Table 1"}):Response.json({message:"menu_changed"},{status:400});
 });
 const response=await GET();
 assert.equal(response.status,200);
 assert.deepEqual(await response.json(),{mode:"live",tables:rows.map(({branch,ref,label})=>({branch,ref,label}))});
 const request=(branch,price=300)=>new Request("https://menu.example/api/dine-in-order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({branch,tableRef:"1",items:[{id:"0-0",qty:1,price}],requestId:"30000000-0000-4000-8000-000000000001"})});
 assert.equal((await POST(request("wrong-branch"))).status,404);
 assert.equal(submissions.length,0);
 const accepted=await POST(request(a.branch));
 assert.equal(accepted.status,201);
 assert.deepEqual(await accepted.json(),{id:27,total:300});
 assert.equal(submissions[0].p_token,a.token);
 assert.equal((await POST(request(b.branch))).status,201);
 assert.equal(submissions[1].p_token,b.token);
 assert.equal((await POST(request(a.branch,1))).status,409);
 process.env.ASKIM_DINE_IN_LIVE="0";
 assert.equal((await GET()).status,404);
 assert.equal((await POST(request(a.branch))).status,404);
});
