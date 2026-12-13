export const uuid=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const branchNames=new Map([["el-hadjar","El Hadjar"],["sidi-amar","Sidi Amar"]]);
const validRef=/^[a-z0-9][a-z0-9-]{0,19}$/;
const validLabel=/^[\p{L}\p{N}][\p{L}\p{M}\p{N} /-]{0,23}$/u;

export function configuredTables(env=process.env){
 if(env.VERCEL_ENV!=="production"||env.ASKIM_MENU_ONLY!=="1"||env.ASKIM_DINE_IN_LIVE!=="1")return [];
 let values;
 try{values=JSON.parse(env.ASKIM_DINE_IN_LIVE_TABLES??"[]");}catch{return [];}
 if(!Array.isArray(values)||values.length!==2)return [];
 const refs=new Set(),tokens=new Set(),labels=new Set(),tables=[];
 for(const v of values){
  if(!v||!branchNames.has(v.branch)||typeof v.ref!=="string"||!validRef.test(v.ref)||typeof v.label!=="string"||!validLabel.test(v.label)||
     v.label.trim()!==v.label||typeof v.token!=="string"||!uuid.test(v.token))return [];
  const token=v.token.toLowerCase(),key=v.branch+"/"+v.ref,label="SUR PLACE · "+branchNames.get(v.branch)+" · "+v.label;
  if(refs.has(key)||tokens.has(token)||labels.has(label.toLowerCase()))return [];
  refs.add(key);tokens.add(token);labels.add(label.toLowerCase());
  tables.push({branch:v.branch,ref:v.ref,label:v.label,token,expectedLabel:label});
 }
 return tables;
}
