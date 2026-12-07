import test from "node:test";
import assert from "node:assert/strict";
import {classifyKitchenOrder,matchesKitchenQueue} from "../app/lib/kitchen-queue.mjs";
const branches=["El Hadjar","Sidi Amar"];
for(const [i,branch] of branches.entries()){
 test(branch+" includes own pickup and dine-in with original table label",()=>{
  const other=branches[1-i],dine="SUR PLACE · "+branch+" · Table 1",pickup="RETRAIT WEB · "+branch;
  assert.equal(matchesKitchenQueue(dine,branch),true);
  assert.equal(matchesKitchenQueue(pickup,branch),true);
  assert.equal(matchesKitchenQueue(dine,other),false);
  assert.deepEqual(classifyKitchenOrder(dine),{test:false,branch,kind:"dine-in",table:"Table 1"});
  assert.equal(matchesKitchenQueue("SUR PLACE · "+branch+"-Other · Table 1",branch),false);
 });
 test(branch+" has a separate QA queue",()=>{
  const qa="TEST SUR PLACE · "+branch+" · Table 1",other=branches[1-i];
  assert.equal(matchesKitchenQueue(qa,"all"),false);
  assert.equal(matchesKitchenQueue(qa,branch),false);
  assert.equal(matchesKitchenQueue(qa,"test"),true);
  assert.equal(matchesKitchenQueue(qa,"test:"+branch),true);
  assert.equal(matchesKitchenQueue(qa,"test:"+other),false);
 });
}
test("Legacy tests stay in the QA queue and unclassified live orders remain visible",()=>{
 assert.equal(matchesKitchenQueue("TEST - Preview only","all"),false);
 assert.equal(matchesKitchenQueue("TEST - Preview only","test"),true);
 assert.equal(matchesKitchenQueue("Table Standard","all"),true);
});
