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
test('legacy command validation and forward / mark time state',()=>{const h=harness();assert.match(h.command('Right Flank, MARCH'),/ERROR/);assert.match(h.nodes.feedback.textContent,/Flank requires/);assert.match(h.command('Forward, MARCH'),/OK/);assert.equal(h.run('state.movement'),'Marching');assert.match(h.command('Right, FACE'),/ERROR/);assert.match(h.command('Mark Time, MARCH'),/OK/);h.run('advanceMarchClock(1500)');assert.equal(h.run('state.movement'),'Mark Time');});
test('legacy geometry has fixed roster and guide first face sequence',()=>{const h=harness();assert.equal(h.run('people.length'),10);assert.equal(h.run("guidonFacingPlan('line',0,90)[0].phase"),'Face with the flight');assert.equal(h.run("guidonFacingPlan('line',0,90).at(-1).angle"),90);});
test('bounded detail drift and cover clears applicable errors',()=>{const h=harness();h.run("motion.points.d1={x:1,y:1,angle:0};motion.points.guidon={x:1,y:1,angle:0};introduceDrift('d1',1,1);introduceDrift('guidon',1,1)");assert.equal(h.run('drift.d1[0]'),.07);assert.equal(h.run('motion.points.guidon.x'),1);h.run("state.formation='column'");assert.match(h.command('COVER'),/OK/);assert.equal(h.run('Object.keys(drift).length'),0);});
test('march motion and flank queue preserve phase timing',()=>{const h=harness();h.command('Forward, MARCH');h.run('advanceMarchClock(500)');assert.equal(h.run('motion.clock'),500);assert.equal(h.run('motion.origin.y'),-.6);assert.match(h.command('Right Flank, MARCH'),/OK/);assert.equal(h.run('motion.pending.foot'),'right');assert.equal(h.run('motion.pending.at'),1500);});

test('line assembly holds the actual CC anchor and stages GB before other personnel',()=>{
 const h=harness();h.run("state.fallenOut=true;state.position='Fallen Out';state.ccPost=[1.6,.1];motion.points={guidon:{x:3.1,y:0,angle:90},e1l:{x:0,y:0,angle:90}}");
 assert.match(h.command('Flight, in three elements, line formation, FALL IN'),/OK/);
 assert.equal(h.run('assembly.index'),0);
 assert.equal(h.run('assembly.poses.guidon.slot[0]'),3.1);
 assert.equal(h.run('assembly.poses.e1l.slot[0]'),0);
 assert.equal(h.run('busy'),true);
 assert.match(h.command('Right, FACE'),/Premature/);
 h.run('advanceAssembly(1899)');assert.equal(h.run('assembly.index'),0);
 h.run('advanceAssembly(1)');assert.equal(h.run('assembly.index'),1);
 assert.ok(Math.abs(h.run('assembly.poses.e1l.slot[0]')-2.1)<1e-9);
 for(let i=0;i<3;i++)h.run('advanceAssembly(1900)');
 assert.equal(h.run('assembly'),null);assert.equal(h.run('busy'),false);assert.equal(h.run('state.fallenOut'),false);
 assert.equal(h.run('liveSlot("cc")[0]'),1.6);assert.equal(h.run('liveSlot("guidon")[0]'),3.1);
});
test('line assembly rejects CC positions that cannot fit the prototype pad',()=>{
 const h=harness();h.run("state.fallenOut=true;state.ccPost=[0,2]");
 assert.match(h.command('Flight, in three elements, line formation, FALL IN'),/Insufficient space/);
 assert.equal(h.run('assembly'),null);assert.equal(h.run('state.fallenOut'),true);
});
test('direct column prototype also establishes guide before other personnel',()=>{
 const h=harness();h.command('Flight, in three elements, column formation, FALL IN');
 assert.equal(h.run('assembly.phase'),'Guide taking post');assert.equal(h.run('state.formation'),'line');
 for(let i=0;i<4;i++)h.run('advanceAssembly(1900)');
 assert.equal(h.run('state.formation'),'column');assert.equal(h.run('assembly'),null);
});

test('mark time advances one final full step, then closes before marking in place',()=>{
 const h=harness();h.command('Forward, MARCH');h.run('advanceMarchClock(500)');h.run('window.AlphaInput={executionClock:motion.clock}');
 const y=h.run('motion.origin.y');h.command('Mark Time, MARCH');h.run('advanceMarchClock(500)');
 assert.ok(Math.abs(h.run('motion.origin.y')-y+.6)<1e-9);assert.equal(h.run('motion.pending.phase'),'closure');
 const end=h.run('motion.origin.y');h.run('advanceMarchClock(500)');assert.equal(h.run('state.movement'),'Mark Time');assert.equal(h.run('motion.origin.y'),end);
 h.run('advanceMarchClock(1000)');assert.equal(h.run('motion.origin.y'),end);
});
test('resume from mark time waits one step in place before forward translation',()=>{
 const h=harness();h.command('Mark Time, MARCH');h.run('window.AlphaInput={executionClock:motion.clock}');
 h.command('Forward, MARCH');h.run('advanceMarchClock(250)');assert.equal(h.run('state.movement'),'Mark Time');assert.equal(h.run('motion.origin.y'),0);
 h.run('advanceMarchClock(250)');assert.equal(h.run('state.movement'),'Marching');assert.equal(h.run('motion.origin.y'),0);
 h.run('advanceMarchClock(500)');assert.equal(h.run('motion.origin.y'),-.6);
});
test('halt accepts either foot, advances one full final step and closes without translation',()=>{
 for(const strike of [0,500]){
  const h=harness();h.command('Forward, MARCH');h.run('advanceMarchClock('+strike+')');
  h.run('window.AlphaInput={executionClock:motion.clock};finishMarchHalt=()=>{state.movement="Halted";busy=false}');
  const y=h.run('motion.origin.y');h.command('Flight, HALT');h.run('advanceMarchClock(500)');
  assert.ok(Math.abs(h.run('motion.origin.y')-y+.6)<1e-9);assert.equal(h.run('motion.pending.phase'),'closure');
  const end=h.run('motion.origin.y');h.run('advanceMarchClock(500)');
  assert.equal(h.run('state.movement'),'Halted');assert.equal(h.run('motion.origin.y'),end);
 }
});
test('rear march uses half step, full-count stationary pivot, half step and resumes',()=>{
 const h=harness();h.command('Forward, MARCH');h.run('advanceMarchClock(500);window.AlphaInput={executionClock:motion.clock}');
 const y=h.run('motion.origin.y');assert.match(h.command('To the Rear, MARCH'),/OK/);
 h.run('advanceMarchClock(500)');assert.equal(h.run('state.flightAngle'),180);assert.ok(Math.abs(h.run('motion.origin.y')-y+.3)<1e-9);
 h.run('advanceMarchClock(500)');assert.equal(h.run('motion.pending.phase'),'rear-out');assert.ok(Math.abs(h.run('motion.origin.y')-y+.3)<1e-9);
 h.run('advanceMarchClock(500)');assert.equal(h.run('motion.pending'),null);assert.ok(Math.abs(h.run('motion.origin.y')-y)<1e-9);assert.equal(h.run('state.movement'),'Marching');
});
test('column turn paths follow each file with staggered pivots and end in half step',()=>{
 for(const delta of [90,-90]){
  const h=harness();
  h.run('state.baseLayout="column";state.formation="column";for(const [id] of people){const [x,y]=liveSlot(id);motion.points[id]={x,y,angle:0}}');
  assert.match(h.command(delta===90?'Column Right, MARCH':'Column Left, MARCH'),/OK/);
  h.run('advanceMarchClock(1)');
  assert.equal(h.run('motion.pending.phase'),'turn');
  assert.equal(h.run('Object.keys(motion.pending.paths).length'),10);
  assert.equal(h.run('motion.pending.paths[motion.pending.base].segments.length'),2);
  assert.equal(h.run('Object.values(motion.pending.paths).some(p=>p.segments.length===3)'),true);
  h.run('advanceMarchClock(motion.pending.duration)');
  assert.equal(h.run('state.formation'),'column');assert.equal(h.run('state.flightAngle'),delta);assert.equal(h.run('state.halfStep'),true);
  assert.equal(h.run('busy'),false);assert.equal(h.run('motion.pending'),null);
  h.run('window.AlphaInput={executionClock:motion.clock}');assert.match(h.command('Forward, MARCH'),/OK/);
  h.run('advanceMarchClock(500)');assert.equal(h.run('state.halfStep'),false);
 }
});
test('COVER holds guide and commander references in normal column',()=>{
 const h=harness();h.run('state.baseLayout="column";state.formation="column";drift={d1:[.05,.06]}');
 const guide=JSON.stringify(h.run('liveSlot("guidon")')),cc=JSON.stringify(h.run('liveSlot("cc")'));
 assert.match(h.command('COVER'),/OK/);assert.equal(JSON.stringify(h.run('liveSlot("guidon")')),guide);assert.equal(JSON.stringify(h.run('liveSlot("cc")')),cc);
 assert.equal(h.run('Object.keys(drift).length'),0);
});
test('inverted COVER preserves the leading member of the guide-side base file',()=>{
 const h=harness();h.run('state.baseLayout="column";state.formation="column";state.flightAngle=180;drift={d4:[.03,.05],d1:[.04,.02]}');
 // Guide side is the original right file; d4 is its front member after inversion.
 const before=JSON.stringify(h.run('liveSlot("d4")')),cc=JSON.stringify(h.run('liveSlot("cc")'));
 assert.match(h.command('COVER'),/OK/);assert.equal(JSON.stringify(h.run('liveSlot("d4")')),before);assert.equal(JSON.stringify(h.run('liveSlot("cc")')),cc);
});
