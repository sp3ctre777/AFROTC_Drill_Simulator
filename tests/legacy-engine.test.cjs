const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function harness(){
 const nodes={commandInput:{value:''},feedback:{},log:{},formationCanvas:{}};
 const context=vm.createContext({window:{},document:{getElementById:id=>nodes[id]},console,Math,matchMedia:()=>({matches:false})});
 let source=fs.readFileSync(require.resolve('../engine/legacy-flight.js'),'utf8').split("$('rotateView').addEventListener")[0];
 source+='\n render=()=>{};paintWorld=()=>{};cameraTo=a=>{state.cameraRotation=a};focusCommandInput=()=>{};settle=()=>{busy=false};runFacing=()=>{busy=false};addLog=(c,r)=>{globalThis.lastLog=r};';
 vm.runInContext(source,context);
 const run=code=>vm.runInContext(code,context);
 return {run,command(raw){nodes.commandInput.value=raw;run('execute()');return context.lastLog;},nodes};
}
test('legacy command validation and forward / mark time state',()=>{const h=harness();assert.match(h.command('Right Flank, MARCH'),/ERROR/);assert.match(h.nodes.feedback.textContent,/Flank requires/);assert.match(h.command('Forward, MARCH'),/OK/);assert.equal(h.run('state.movement'),'Marching');assert.match(h.command('Right, FACE'),/ERROR/);assert.match(h.command('Mark Time, MARCH'),/OK/);assert.equal(h.run('state.movement'),'Mark Time');});
test('legacy geometry has fixed roster and guide first face sequence',()=>{const h=harness();assert.equal(h.run('people.length'),10);assert.equal(h.run("guidonFacingPlan('line',0,90)[0].phase"),'Face with the flight');assert.equal(h.run("guidonFacingPlan('line',0,90).at(-1).angle"),90);});
test('bounded detail drift and cover clears applicable errors',()=>{const h=harness();h.run("motion.points.d1={x:1,y:1,angle:0};motion.points.guidon={x:1,y:1,angle:0};introduceDrift('d1',1,1);introduceDrift('guidon',1,1)");assert.equal(h.run('drift.d1[0]'),.07);assert.equal(h.run('motion.points.guidon.x'),1);h.run("state.formation='column'");assert.match(h.command('COVER'),/OK/);assert.equal(h.run('Object.keys(drift).length'),0);});
test('march motion and flank queue preserve phase timing',()=>{const h=harness();h.command('Forward, MARCH');h.run('advanceMarchClock(500)');assert.equal(h.run('motion.clock'),500);assert.equal(h.run('motion.origin.y'),-.6);assert.match(h.command('Right Flank, MARCH'),/OK/);assert.equal(h.run('motion.pending.foot'),'right');assert.equal(h.run('motion.pending.at'),1500);});
