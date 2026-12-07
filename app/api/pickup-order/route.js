import {POST as placeTableOrder} from "../table-order/route";
import {readSmallJson} from "../../lib/request-json.mjs";
export const dynamic="force-dynamic";

const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const headers={"Cache-Control":"no-store","Referrer-Policy":"no-referrer"};
const reply=(data,status=200)=>Response.json(data,{status,headers});
function pickupRoutes(){
 if(process.env.VERCEL_ENV==="production"||process.env.ASKIM_MENU_ONLY==="1"||process.env.ASKIM_PICKUP_PREVIEW!=="1")return new Map();
 return new Map([
  ["el-hadjar",process.env.ASKIM_PICKUP_EL_HADJAR],
  ["sidi-amar",process.env.ASKIM_PICKUP_SIDI_AMAR]
 ].filter(([,token])=>UUID.test(token??"")));
}
export function GET(){
 const routes=pickupRoutes();
 return routes.size?reply({mode:"test",branches:[...routes.keys()]}):reply({error:"unavailable"},404);
}
export async function POST(request){
 const routes=pickupRoutes();
 if(!routes.size)return reply({error:"unavailable"},404);
 if(request.headers.get("content-type")?.split(";")[0]!=="application/json")return reply({error:"invalid_order"},415);
 let payload;
 try{payload=await readSmallJson(request);}catch{return reply({error:"invalid_order"},400);}
 const {branch,items,requestId}=payload??{}, token=routes.get(branch);
 if(!token)return reply({error:"invalid_branch"},400);
 return placeTableOrder(new Request(request.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({table:token,items,requestId})}));
}
