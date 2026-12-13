import {createClient} from "@supabase/supabase-js";
import {configuredTables,uuid} from "../../lib/dine-in-config.mjs";
import {readSmallJson} from "../../lib/request-json.mjs";

export const dynamic="force-dynamic";
const headers={"Cache-Control":"no-store","Referrer-Policy":"no-referrer"};
const reply=(data,status=200)=>Response.json(data,{status,headers});
function database(){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 return url&&key?createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false}}):null;
}
async function checkTable(db,t){
 const {data,error}=await db.rpc("table_label",{p_token:t.token});
 return {active:data===t.expectedLabel,error:!!error};
}
export async function GET(){
 const tables=configuredTables();if(!tables.length)return reply({error:"unavailable"},404);
 const db=database();if(!db)return reply({error:"unavailable"},503);
 const checks=await Promise.all(tables.map(async t=>({t,...await checkTable(db,t)})));
 if(checks.every(x=>x.error))return reply({error:"unavailable"},503);
 return reply({mode:"live",tables:checks.filter(x=>x.active&&!x.error).map(({t:{branch,ref,label}})=>({branch,ref,label}))});
}
export async function POST(request){
 const tables=configuredTables();if(!tables.length)return reply({error:"unavailable"},404);
 if(request.headers.get("content-type")?.split(";")[0]!=="application/json")return reply({error:"invalid_order"},415);
 let payload;
 try{payload=await readSmallJson(request);}catch{return reply({error:"invalid_order"},400);}
 const {branch,tableRef,items,requestId}=payload??{},table=tables.find(t=>t.branch===branch&&t.ref===tableRef);
 if(!table)return reply({error:"invalid_table"},404);
 if(typeof requestId!=="string"||!uuid.test(requestId)||!Array.isArray(items)||items.length<1||items.length>20||
    items.some(i=>!i||typeof i.id!=="string"||!/^[0-9]{1,2}-[0-9]{1,2}$/.test(i.id)||!Number.isInteger(i.qty)||i.qty<1||i.qty>12||!Number.isInteger(i.price)||i.price<1||i.price>100000))
  return reply({error:"invalid_order"},400);
 const db=database();if(!db)return reply({error:"unavailable"},503);
 const state=await checkTable(db,table);
 if(state.error)return reply({error:"unavailable"},503);
 if(!state.active)return reply({error:"invalid_table"},404);
 const {data,error}=await db.rpc("place_table_order",{p_token:table.token,p_request_id:requestId,p_items:items.map(({id,qty,price})=>({id,qty,price}))});
 if(error){
  const codes={invalid_order:400,invalid_table:404,table_rate_limit:429,menu_changed:409};
  return Object.hasOwn(codes,error.message)?reply({error:error.message},codes[error.message]):reply({error:"unavailable"},503);
 }
 return reply({id:data.id,total:data.total},201);
}
