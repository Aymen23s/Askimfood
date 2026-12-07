import { createClient } from "@supabase/supabase-js";
export const dynamic="force-dynamic";

export async function GET(){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
 const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 const headers={"Cache-Control":"no-store"};
 if(!url||!key)return Response.json({error:"unavailable"},{status:503,headers});
 const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data,error}=await db.from("menu_items").select("id,price_dzd,active,archived").order("id");
 if(error||!data?.length)return Response.json({error:"unavailable"},{status:503,headers});
 return Response.json({items:data},{headers});
}
