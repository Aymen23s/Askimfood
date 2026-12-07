import {createHmac} from "node:crypto";
import {createClient} from "@supabase/supabase-js";
import {readSmallJson} from "../../lib/request-json.mjs";
export const dynamic="force-dynamic";

const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const headers={"Cache-Control":"no-store","Referrer-Policy":"no-referrer"};
const reply=(data,status=200)=>Response.json(data,{status,headers});
function routes(){
 if(process.env.ASKIM_MENU_ONLY!=="1"||process.env.ASKIM_PICKUP_LIVE!=="1")return new Map();
 return new Map([
  ["el-hadjar",process.env.ASKIM_PICKUP_EL_HADJAR],
  ["sidi-amar",process.env.ASKIM_PICKUP_SIDI_AMAR]
 ].filter(([,token])=>UUID.test(token??"")));
}
function database(){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 return url&&key?createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false}}):null;
}
export async function GET(){
 const r=routes();if(!r.size)return reply({error:"unavailable"},404);
 const db=database();if(!db)return reply({error:"unavailable"},503);
 const checks=await Promise.all([...r].map(async ([branch,token])=>{
  const {data,error}=await db.rpc("table_label",{p_token:token});
  return {branch,active:!!data,error:!!error};
 }));
 if(checks.every(x=>x.error))return reply({error:"unavailable"},503);
 return reply({mode:"live",branches:checks.filter(x=>x.active&&!x.error).map(x=>x.branch)});
}
export async function POST(request){
 const r=routes();if(!r.size)return reply({error:"unavailable"},404);
 if(request.headers.get("content-type")?.split(";")[0]!=="application/json")return reply({error:"invalid_order"},415);
 let payload;
 try{payload=await readSmallJson(request);}catch{return reply({error:"invalid_order"},400);}
 const {branch,items,requestId}=payload??{},token=r.get(branch);
 if(!token)return reply({error:"invalid_branch"},400);
 if(typeof requestId!=="string"||!UUID.test(requestId)||!Array.isArray(items)||items.length<1||items.length>20||
    items.some(i=>!i||typeof i.id!=="string"||!/^[0-9]{1,2}-[0-9]{1,2}$/.test(i.id)||!Number.isInteger(i.qty)||i.qty<1||i.qty>12||!Number.isInteger(i.price)||i.price<1||i.price>100000))
  return reply({error:"invalid_order"},400);
 const db=database();if(!db)return reply({error:"unavailable"},503);
 // Vercel supplies the client address. Store only a short-lived keyed digest, never the address.
 const addr=(request.headers.get("x-forwarded-for")??"unknown").split(",")[0].trim().slice(0,128)||"unknown";
 const actor=createHmac("sha256",token).update("pickup:"+addr).digest("hex");
 const {data,error}=await db.rpc("place_pickup_order",{p_token:token,p_request_id:requestId,p_items:items.map(({id,qty,price})=>({id,qty,price})),p_actor:actor});
 if(error){
  const codes={invalid_order:400,invalid_table:404,table_rate_limit:429,menu_changed:409};
  return Object.hasOwn(codes,error.message)?reply({error:error.message},codes[error.message]):reply({error:"unavailable"},503);
 }
 return reply(data,201);
}
