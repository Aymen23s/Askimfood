import { POST as placeTableOrder } from "../table-order/route";
import { readSmallJson } from "../../lib/request-json.mjs";
export const dynamic="force-dynamic";
const headers={"Cache-Control":"no-store","Referrer-Policy":"no-referrer"};
const reply=(body,status=200)=>Response.json(body,{status,headers});
const branchIds=["el-hadjar","sidi-amar"];
const validRef=/^[a-zA-Z0-9][a-zA-Z0-9-]{0,19}$/;
const uuid=/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;
function routes(){
 if(process.env.VERCEL_ENV==="production"||process.env.ASKIM_MENU_ONLY==="1")return[];
 let config;
 try{config=JSON.parse(process.env.ASKIM_DINE_IN_PREVIEW_TABLES??"[]");}catch{return[];}
 if(!Array.isArray(config)||config.length>250)return[];
 const safe=config.filter(t=>t&&branchIds.includes(t.branch)&&typeof t.ref==="string"&&validRef.test(t.ref)&&typeof t.token==="string"&&uuid.test(t.token)&&typeof t.label==="string"&&t.label.length>0&&t.label.length<=24);
 if(new Set(safe.map(t=>t.branch+"/"+t.ref)).size!==safe.length||new Set(safe.map(t=>t.token)).size!==safe.length)return[];
 return safe.filter(t=>t.ref==="1");
}
export function GET(){
 const tables=routes();
 if(!tables.length)return reply({error:"unavailable"},404);
 return reply({mode:"test",tables:tables.map(({branch,ref,label})=>({branch,ref,label}))});
}
export async function POST(request){
 const tables=routes();
 if(!tables.length)return reply({error:"unavailable"},404);
 if(request.headers.get("content-type")?.split(";")[0]!=="application/json")return reply({error:"invalid_order"},415);
 let payload;
 try{payload=await readSmallJson(request);}catch{return reply({error:"invalid_order"},400);}
 const {branch,tableRef,requestId,items}=payload??{};
 const t=tables.find(x=>x.branch===branch&&x.ref===tableRef);
 if(!t)return reply({error:"invalid_table"},404);
 return placeTableOrder(new Request(request.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({table:t.token,items,requestId})}));
}
