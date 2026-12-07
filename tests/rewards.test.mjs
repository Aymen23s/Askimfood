import {test} from "node:test";
import assert from "node:assert/strict";
import {startDemo,moveDay,snapshot,stamp,redeem,weekStart,changeOffer} from "../app/rewards-demo/rules.mjs";
const member=()=>({...startDemo(),enrolled:true});
const tick=(s,n=1)=>({...s,day:moveDay(s.day,n)});
test("fifth visit over five days across both branches unlocks exactly one reward",()=>{
 let s=member();
 for(let i=1;i<=5;i++){
  const result=stamp(s,i%2?"el-hadjar":"sidi-amar","ref-"+i);
  assert.equal(result.event,i===5?"unlocked":"stamped");
  s=i<5?tick(result.state):result.state;
 }
 assert.equal(snapshot(s).count,5);
 assert.equal(stamp(tick(s),"sidi-amar","six").event,"goal");
 const once=redeem(s);
 assert.equal(once.event,"redeemed");
 assert.equal(redeem(once.state).event,"used");
});
test("same day across branches, repeat receipt, no enrollment cannot earn extra visits",()=>{
 const init=member();
 const first=stamp(init,"el-hadjar","Ticket1").state;
 assert.equal(stamp(first,"sidi-amar","Ticket2").event,"day");
 assert.equal(stamp(tick(first),"el-hadjar"," ticket1 ").event,"duplicate");
 assert.equal(stamp(startDemo(),"el-hadjar","receipt").event,"enroll");
});
test("Algiers calendar week wraps after Sunday, old visits excluded",()=>{
 assert.equal(weekStart("2026-12-13"),"2026-12-07");
 assert.equal(weekStart("2026-12-14"),"2026-12-14");
 const s=stamp(member(),"el-hadjar","receipt").state;
 assert.equal(snapshot(tick(s,7)).count,0);
});

test("staff can change the reward without changing a claim already earned",()=>{
 let s=member();
 for(let i=1;i<=5;i++){
  if(i>1)s=tick(s);
  s=stamp(s,"el-hadjar","r-"+i).state;
 }
 assert.equal(snapshot(s).reward.offer.name,"Free fries");
 s=changeOffer(s,"  Free lemonade  ","  Only with a meal. ");
 assert.equal(s.offer.name,"Free lemonade");
 assert.equal(snapshot(s).reward.offer.name,"Free fries");
 assert.equal(changeOffer(s,"   ",""),null);
 s=tick(s,3);
 for(let i=1;i<=5;i++){
  if(i>1)s=tick(s);
  s=stamp(s,"el-hadjar","next-"+i).state;
 }
 assert.deepEqual(snapshot(s).reward.offer,{name:"Free lemonade",terms:"Only with a meal."});
});
