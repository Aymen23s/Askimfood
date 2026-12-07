const UUID=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const ISO=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/;
const MAX_WINDOW=4*60*60*1000;
export function pilotSettings(env=process.env){
 const token=env.ASKIM_PILOT_TABLE_TOKEN, start=env.ASKIM_PILOT_START, end=env.ASKIM_PILOT_END;
 if(!UUID.test(token??'')||!ISO.test(start??'')||!ISO.test(end??''))return null;
 const from=Date.parse(start),to=Date.parse(end);
 if(!Number.isFinite(from)||!Number.isFinite(to)||to<=from||to-from>MAX_WINDOW)return null;
 return {token:token.toLowerCase(),from,to};
}
export function tableOrderWindowOpen(env=process.env,now=Date.now()){
 if(env.ASKIM_MENU_ONLY!=="1")return true;
 const p=pilotSettings(env);
 return !!p&&now>=p.from&&now<p.to;
}
export function tableOrderAllowed(token,env=process.env,now=Date.now()){
 if(!tableOrderWindowOpen(env,now))return false;
 return env.ASKIM_MENU_ONLY!=="1"||pilotSettings(env)?.token===token.toLowerCase();
}
