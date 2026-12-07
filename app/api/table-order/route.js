import { tableOrderAllowed, tableOrderWindowOpen } from "../../lib/table-pilot.mjs";
import { createClient } from "@supabase/supabase-js";
export const dynamic = "force-dynamic";
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const noStore={"Cache-Control":"no-store","Referrer-Policy":"no-referrer"};
const reply=(body,status=200)=>Response.json(body,{status,headers:noStore});
function database(){
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url&&key ? createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false}}) : null;
}
export async function GET(request){
  if(!tableOrderWindowOpen()) return reply({error:"unavailable"},404);
  const token=new URL(request.url).searchParams.get("table")??"";
  if(!UUID.test(token)) return reply({error:"invalid_table"},400);
  if(!tableOrderAllowed(token)) return reply({error:"invalid_table"},404);
  const db=database();
  if(!db) return reply({error:"unavailable"},503);
  const {data,error}=await db.rpc("table_label",{p_token:token});
  if(error) return reply({error:"unavailable"},503);
  if(!data) return reply({error:"invalid_table"},404);
  return reply({table:data});
}
async function readSmallJson(request){
  const stream=request.body?.getReader();
  if(!stream) throw new Error("invalid_order");
  const decoder=new TextDecoder(); let body="",bytes=0;
  for(;;){
    const {done,value}=await stream.read();
    if(done) break;
    bytes+=value.byteLength;
    if(bytes>8192){await stream.cancel();throw new Error("too_large");}
    body+=decoder.decode(value,{stream:true});
  }
  return JSON.parse(body+decoder.decode());
}
export async function POST(request){
  if(!tableOrderWindowOpen()) return reply({error:"unavailable"},404);
  if(request.headers.get("content-type")?.split(";")[0]!=="application/json") return reply({error:"invalid_order"},415);
  let payload; try {payload=await readSmallJson(request);} catch {return reply({error:"invalid_order"},400);}
  const {table,items,requestId}=payload??{};
  if(typeof table!=="string"||!UUID.test(table)||typeof requestId!=="string"||!UUID.test(requestId)||
     !Array.isArray(items)||items.length<1||items.length>20||
     items.some(i=>!i||typeof i.id!=="string"||!/^[0-9]{1,2}-[0-9]{1,2}$/.test(i.id)||!Number.isInteger(i.qty)||i.qty<1||i.qty>12||!Number.isInteger(i.price)||i.price<1||i.price>100000))
     return reply({error:"invalid_order"},400);
  if(!tableOrderAllowed(table)) return reply({error:"invalid_table"},404);
  const db=database();
  if(!db) return reply({error:"unavailable"},503);
  const {data,error}=await db.rpc("place_table_order",{p_token:table,p_request_id:requestId,p_items:items.map(({id,qty,price})=>({id,qty,price}))});
  if(error){
    const codes={invalid_order:400,invalid_table:404,table_rate_limit:429,menu_changed:409};
    return Object.hasOwn(codes,error.message)?reply({error:error.message},codes[error.message]):reply({error:"unavailable"},503);
  }
  return reply(data,201);
}
