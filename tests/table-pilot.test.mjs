import test from 'node:test';
import assert from 'node:assert/strict';
import {pilotSettings,tableOrderAllowed,tableOrderWindowOpen} from '../app/lib/table-pilot.mjs';
const token='11111111-1111-4111-8111-11111111111a', other='22222222-2222-4222-8222-222222222222';
const env={ASKIM_MENU_ONLY:'1',ASKIM_PILOT_TABLE_TOKEN:token,ASKIM_PILOT_START:'2026-12-07T14:00+01:00',ASKIM_PILOT_END:'2026-12-07T15:00+01:00'};
const now=Date.parse('2026-12-07T13:30Z');
test('preview unchanged; production defaults off',()=>{
 assert.equal(tableOrderAllowed(other,{},now),true);
 assert.equal(tableOrderWindowOpen({ASKIM_MENU_ONLY:'1'},now),false);
});
test('only chosen table in valid Algiers window',()=>{
 assert.equal(tableOrderAllowed(token.toUpperCase(),env,now),true);
 assert.equal(tableOrderAllowed(other,env,now),false);
 assert.equal(tableOrderAllowed(token,env,Date.parse('2026-12-07T13:00Z')-1),false);
 assert.equal(tableOrderAllowed(token,env,Date.parse('2026-12-07T13:00Z')),true);
 assert.equal(tableOrderAllowed(token,env,Date.parse('2026-12-07T14:00Z')),false);
});
test('bad or excessively long windows never open',()=>{
 assert.equal(pilotSettings({...env,ASKIM_PILOT_END:'2026-12-07T19:00+01:00'}),null);
 assert.equal(pilotSettings({...env,ASKIM_PILOT_START:'2026-12-07T14:30'}),null);
 assert.equal(pilotSettings({...env,ASKIM_PILOT_TABLE_TOKEN:'not-a-uuid'}),null);
});
