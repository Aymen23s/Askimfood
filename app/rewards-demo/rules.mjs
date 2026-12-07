export const GOAL=5;
export const DEMO_CODE="ASKIM-DEMO-05";
export const defaultOffer={name:"Free fries",terms:"With your next paid order."};
const dayMs=86400000;
const date=(day)=>new Date(day+"T00:00:00.000Z");
export const moveDay=(day,days)=>new Date(+date(day)+days*dayMs).toISOString().slice(0,10);
export function weekStart(day){
 return moveDay(day,-((date(day).getUTCDay()+6)%7));
}
export function startDemo(){return {day:"2026-12-07",enrolled:false,visits:[],rewards:[],offer:{...defaultOffer},serial:1};}
export function snapshot(state){
 const week=weekStart(state.day);
 const visits=state.visits.filter(v=>weekStart(v.day)===week);
 return {week,visits,count:Math.min(GOAL,visits.length),reward:state.rewards.find(r=>r.week===week)};
}
export function normalizeOffer(name,terms){
 const cleaned={name:name.trim(),terms:terms.trim()};
 if(!cleaned.name||cleaned.name.length>70||cleaned.terms.length>180)return null;
 return cleaned;
}
export function changeOffer(state,name,terms){
 const offer=normalizeOffer(name,terms);
 return offer?{...state,offer}:null;
}
export function stamp(state,branch,receipt){
 const id=receipt.trim().toUpperCase();
 if(!state.enrolled)return {state,event:"enroll"};
 if(!["el-hadjar","sidi-amar"].includes(branch)||!id||id.length>40)return {state,event:"receipt"};
 const now=snapshot(state);
 if(state.visits.some(v=>v.branch===branch&&v.receipt===id))return {state,event:"duplicate"};
 if(now.visits.some(v=>v.day===state.day))return {state,event:"day"};
 if(now.count>=GOAL)return {state,event:"goal"};
 const unlock=now.count===GOAL-1;
 return {state:{...state,serial:state.serial+1,visits:[...state.visits,{branch,receipt:id,day:state.day}],
  rewards:unlock?[...state.rewards,{week:now.week,code:DEMO_CODE,used:false,offer:{...(state.offer??defaultOffer)}}]:state.rewards},event:unlock?"unlocked":"stamped"};
}
export function redeem(state){
 const current=snapshot(state).reward;
 if(!current)return {state,event:"locked"};
 if(current.used)return {state,event:"used"};
 return {state:{...state,rewards:state.rewards.map(r=>r.week===current.week?{...r,used:true}:r)},event:"redeemed"};
}
