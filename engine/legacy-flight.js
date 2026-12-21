
let busy=false, generation=0, drift={}, resetPose=false, assembly=null;
const state={
  fallenOut:false,
  outElapsed:0,
  salute:false,
  pivoted:false,
  baseLayout:'line',
  ccPost:null,
  formationOffset:[0,0],
  ccRear:false,
  flightAngle:0, ccAngle:180,
  guidonMotion:null, // Temporary independent pose for a multi-stage facing maneuver.
  guidonHold:null, // Preserve the GB's relative position during a marching flank.
  position:"Attention",
  direction:"Front",
  movement:"Halted",
  formation:"line",
  cameraRotation:0,
  worldRotation:0
};
const $=id=>document.getElementById(id);
const formationNames={line:"Line Formation",column:"Column Formation"};
function formationLabel(){return (facingGeometry(state.baseLayout,state.flightAngle).inverted?"Inverted ":"")+formationNames[state.formation];}

// Ten persistent personnel, with independent positions and headings.
const people=[['cc','CC'],['guidon','GB'],['deputy','DC'],['e1l','1E'],['e2l','2E'],['e3l','3E'],['d1','DT'],['d2','DT'],['d3','DT'],['d4','DT']];
const layouts={
 line:{cc:[1.5,0],guidon:[3,1],deputy:[0,3],e1l:[2,1],e2l:[2,2],e3l:[2,3],d1:[1,1],d2:[1,2],d3:[0,2],d4:[1,3]},
 column:{cc:[0,3],guidon:[3,0],deputy:[1,3],e1l:[1,1],e2l:[2,1],e3l:[3,1],d1:[1,2],d2:[2,2],d3:[2,3],d4:[3,2]}
};
const motion={origin:{x:0,y:0},points:{},clock:0,pending:null};
const STEP_MS=500, STEP_DISTANCE=.6; // 120 steps/minute; 24-inch step on a nominal 40-inch slot grid.
const scattered={guidon:[3.65,.15],deputy:[-.15,3.65],e1l:[.05,.15],e2l:[3.65,1.15],e3l:[3.65,3.65],d1:[-.15,1.2],d2:[-.15,2.4],d3:[1.1,3.65],d4:[2.4,3.65]};
const scatterBase=JSON.parse(JSON.stringify(scattered));
function heading(id,formation){if(assembly)return assembly.poses[id].angle;return id==='cc'?state.ccAngle:id==='guidon'&&state.guidonMotion?state.guidonMotion.angle:state.flightAngle;}
let stationaryReturn=false;
let returningView=false;
function finishReturn(){state.cameraRotation=0; returningView=false; for(const el of [$("formationCanvas"),document.querySelector(".formation-field")]){el.classList.remove("stationary-return");el.style.setProperty("--camera-rotation","0deg");}}
let autoMarchView=false;
const huddleAngles={};
function makeHuddles(){const ids=Object.keys(scattered).sort(()=>Math.random()-.5);const centers=[[.15,.45],[2.9,.55],[1.65,3.15]].sort(()=>Math.random()-.5);const sizes=Math.random()<.5?[2,3,4]:[3,3,3];let k=0;centers.forEach(([x,y],g)=>{const phase=Math.random()*6.283;for(let j=0;j<sizes[g];j++){const a=phase+j*6.283/sizes[g],id=ids[k++];scattered[id]=[x+.53*Math.cos(a),y+.53*Math.sin(a)];huddleAngles[id]=Math.atan2(-Math.cos(a),Math.sin(a))*180/Math.PI;}});}
// The same four formations are available whether the flight originally fell in by line or column.
 function facingGeometry(base,angle){
  const layout=layouts[base],q=((Math.round(angle/90)%4)+4)%4;
  const orientation=(q+(base==='column'?1:0))%4;
  const anchor=orientation===0?layout.e1l:layout.e3l;
  const offset=base==='line'?[1,0]:[0,-1];
  return {formation:orientation%2?'column':'line',inverted:orientation>=2,
    guidon:[anchor[0]+offset[0],anchor[1]+offset[1]],direction:['Front','Right','Rear','Left'][q]};
 }
 function offsetSlot(slot){return [slot[0]+state.formationOffset[0],slot[1]+state.formationOffset[1]];}
 function guidonSlot(){
  return state.guidonMotion?state.guidonMotion.slot:state.guidonHold??offsetSlot(facingGeometry(state.baseLayout,state.flightAngle).guidon);
 }
 // Det 025 Training Manual, p.47: face with the flight, face along the outside of
 // the formation, march to the new post, halt, and line up with the flight.
 // The reverse route and alternative face commands use the same geometry.
 function guidonFacingPlan(base,fromAngle,delta,startSlot=null){
  const from=startSlot??offsetSlot(facingGeometry(base,fromAngle).guidon);
  const toAngle=fromAngle+delta,to=offsetSlot(facingGeometry(base,toAngle).guidon);
  const steps=[{slot:from,angle:toAngle,phase:'Face with the flight'}];
  if(from[0]===to[0]&&from[1]===to[1])return steps;
  const travel=nearestAngle(toAngle,Math.atan2(to[0]-from[0],from[1]-to[1])*180/Math.PI,true);
  if(travel!==toAngle)steps.push({slot:from,angle:travel,phase:'Face toward the new post'});
  steps.push({slot:to,angle:travel,phase:'March to the new post'});
  if(travel!==toAngle)steps.push({slot:to,angle:toAngle,phase:'Face with the flight'});
  return steps;
 }
 function liveSlot(id){
 if(id==='guidon')return guidonSlot();
 if(id==='cc')return state.ccPost||offsetSlot(state.baseLayout==='column'?[2,-.65]:layouts.line.cc);
 const p=layouts[state.baseLayout][id],d=drift[id]||[0,0];return offsetSlot([p[0]+d[0],p[1]+d[1]]);
}
function ccFacing(){
 if(state.formation==='column')return state.flightAngle;
 const p=liveSlot('cc'),l=layouts[state.baseLayout],center=offsetSlot([(l.e1l[0]+l.e3l[0])/2,(l.e1l[1]+l.e3l[1])/2]);
 return Math.round(Math.atan2(center[0]-p[0],p[1]-center[1])*180/Math.PI/90)*90;
}
function nearestAngle(from,to,clockwiseHalfTurn=false){const d=((to-from+540)%360+360)%360-180;return from+(clockwiseHalfTurn&&d===-180?180:d);}
function cameraTo(a){state.cameraRotation=nearestAngle(state.cameraRotation,a);for(const el of [$('formationCanvas'),document.querySelector('.formation-field')])el.style.setProperty('--camera-rotation',state.cameraRotation+'deg');}
function waitForMotion(token){
  return new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(token!==generation){resolve(false);return;}
   const nodes=[...$('formationCanvas').querySelectorAll('.sprite-person')];
   const animations=nodes.flatMap(n=>n.getAnimations({subtree:true})).filter(a=>a.effect&&Number.isFinite(a.effect.getComputedTiming().endTime));
   Promise.allSettled(animations.map(a=>a.finished)).then(()=>resolve(token===generation));
  })));
 }
 function settle(token,after){
  waitForMotion(token).then(active=>{if(!active)return;busy=false;if(after)after();});
 }
 async function runFacing(token,steps,after){
  for(const step of steps){
   if(token!==generation)return;
   state.guidonMotion=step;
   render();
   if(!await waitForMotion(token))return;
   if(step.phase==='March to the new post'){
    const gb=$('formationCanvas').querySelector('[data-person-id="guidon"]');
    state.guidonMotion={...step,phase:'Halt at the new post'};
    clearTimeout(gb.walkTimer);gb.classList.remove('walking');gb.classList.add('stomping');
    if(!await waitForMotion(token))return;
    gb.classList.remove('stomping');
   }
  }
  state.guidonMotion=null;
  render(); // Stop walking at the post and clear all temporary animation state.
  if(!await waitForMotion(token))return;
  busy=false;
  if(after)after();
 }
 function populate(canvas,formation,live){
 for(const [id,label] of people){
  let node=canvas.querySelector('[data-person-id="'+id+'"]');
  if(!node){node=document.createElement('div');node.className='sprite-person '+id;node.dataset.personId=id;node.innerHTML='<span class="sprite-art"><i class="step-foot left"><b></b></i><i class="step-foot right"><b></b></i><i class="swing-arm left"></i><i class="swing-arm right"></i><svg class="anatomy" viewBox="0 0 130 120" aria-hidden="true"><g class="shoulders"><rect x="25" y="50" width="80" height="20" rx="2"/></g><g class="body-core"><ellipse cx="65" cy="60" rx="25" ry="25"/></g><g class="head-core"><ellipse cx="65" cy="60" rx="17" ry="23"/></g></svg><svg class="pose-limbs" viewBox="0 0 130 120" aria-hidden="true"><g class="rear-hands" fill="none" stroke-linecap="round" stroke-linejoin="round"><path class="rear-left" d="M30 60 L30 83 L73 94"/><path class="rear-right" d="M100 60 L100 83 L57 94"/><circle class="rear-left hand" cx="73" cy="94" r="5"/><circle class="rear-right hand" cx="57" cy="94" r="5"/></g><g class="saluting" fill="none" stroke-linecap="butt" stroke-linejoin="bevel"><path d="M100 60 L106 43 L82 30"/><ellipse class="hand" cx="74" cy="26" rx="9" ry="4.5"/></g></svg></span><small>'+label+'</small>';if(live&&label==='DT'){node.querySelector('small')?.remove();node.title='';}else{node.title=label;}canvas.appendChild(node);}
  const out=live&&state.fallenOut&&id!=='cc';
  const assembling=live&&assembly;
  const [x,y]=assembling?assembly.poses[id].slot:out?scattered[id]:live?liveSlot(id):layouts[formation][id];
  const target=assembling?assembly.poses[id].angle:out?(huddleAngles[id]??state.flightAngle):live?heading(id,formation):(formation==='line'&&id==='cc'?180:0);
  const px=out&&!assembling?Math.max(10,Math.min(90,12.5+x*25)):12.5+x*25,py=out&&!assembling?Math.max(10,Math.min(90,12.5+y*25)):12.5+y*25;
  if(live)motion.points[id]={x:motion.origin.x+(px-12.5)/25,y:motion.origin.y+(py-12.5)/25,angle:target};
  const oldX=Number(node.dataset.x),oldY=Number(node.dataset.y);
  const moved=live&&!resetPose&&node.dataset.x!==undefined&&(oldX!==px||oldY!==py);
  clearTimeout(node.walkTimer);clearTimeout(node.departTimer);
  node.style.removeProperty('--position-delay');
  node.classList.remove('walking','stomping');
  const place=()=>{node.style.left=px+'%';node.style.top=py+'%';node.dataset.x=px;node.dataset.y=py;};
  const oldHeading=Number(node.dataset.heading??target);
  const turn=nearestAngle(oldHeading,target,live&&!!state.guidonMotion&&id!=='cc');
  node.dataset.heading=turn;
  node.style.setProperty('--heading',turn+'deg');
  if(moved){
    const dx=(px-oldX)*canvas.clientWidth/100,dy=(py-oldY)*canvas.clientHeight/100;
    const duration=Math.max(250,Math.min(1800,Math.hypot(dx,dy)*9));
    node.style.setProperty('--walk-duration',duration+'ms');
    node.classList.add('walking');place();
    node.walkTimer=setTimeout(()=>{node.classList.toggle('walking',['Marching','Mark Time'].includes(state.movement));},duration);
  }else{node.style.setProperty('--walk-duration','0ms');place();node.classList.toggle('walking',live&&['Marching','Mark Time'].includes(state.movement));}
  node.dataset.out=String(out);
  node.classList.toggle('parade-pose',live&&!out&&id!=='cc'&&state.position==='Parade Rest');
  node.classList.toggle('salute-pose',live&&!out&&id!=='guidon'&&state.salute);
 }
}
function renderFormation(){
 $('formationCanvas').style.setProperty('--camera-rotation',state.cameraRotation+'deg');
 document.querySelector('.formation-field').style.setProperty('--camera-rotation',state.cameraRotation+'deg');
 populate($('formationCanvas'),state.formation,true);
 $('formationStatus').textContent='Formation: '+(assembly?'Forming — '+assembly.phase:state.fallenOut?'Fallen Out':formationLabel());
}
function render(){
  renderFormation();
  $("position").textContent="Position: "+(assembly?'Forming':state.position);
  $("direction").textContent="Facing: "+state.direction;
  $("movement").textContent="Movement: "+state.movement;
}
function say(message,good=true){
  $("feedback").textContent=message;
  $("feedback").className="feedback "+(good?"good":"bad");
}
function addLog(command,result){
  const log=$("log");
  if(log.children.length===1&&log.textContent==="No commands issued yet.")log.innerHTML="";
  const item=document.createElement("div");
  item.textContent="› "+command+" — "+result;
  log.prepend(item);
}
// World coordinates remain independent of camera rotation. Each cadet has a
// persistent world pose; the camera follows the formation's marching anchor.
function advancing(){return state.movement==='Marching'||state.movement==='Mark Time';}
function marchFoot(clock=motion.clock){return Math.floor((clock+1e-7)/STEP_MS)%2===0?'left':'right';}
function nextStrike(clock,foot=null){
 let i=Math.floor(clock/STEP_MS)+1;
 if(foot&&((i%2===0?'left':'right')!==foot))i++;
 return i*STEP_MS;
}
function vec(angle){const a=angle*Math.PI/180;return [Math.sin(a),-Math.cos(a)];}
function introduceDrift(id,dx,dy){
 if(!/^d[1-4]$/.test(id)||!motion.points[id])return;
 const prev=drift[id]||[0,0], limit=.07; // 2.8 inches on nominal 40-inch grid
 const next=[Math.max(-limit,Math.min(limit,prev[0]+dx)),Math.max(-limit,Math.min(limit,prev[1]+dy))];
 drift[id]=next;motion.points[id].x+=next[0]-prev[0];motion.points[id].y+=next[1]-prev[1];
}
function occasionalDrift(chance){
 if(Math.random()>=chance)return;
 const id='d'+(1+Math.floor(Math.random()*4));
 introduceDrift(id,(Math.random()-.5)*.065,(Math.random()-.5)*.065);
}
function marchAdvance(dt){
 if(state.movement!=='Marching'||motion.pending?.phase==='closure')return;
 const distance=dt*STEP_DISTANCE/STEP_MS,[dx,dy]=vec(state.flightAngle);
 motion.origin.x+=dx*distance;motion.origin.y+=dy*distance;
 for(const p of Object.values(motion.points)){const [x,y]=vec(p.angle);p.x+=x*distance;p.y+=y*distance;}
}
function paintWorld(){
 const canvas=$('formationCanvas'),field=document.querySelector('.formation-field');
 const scale=canvas.clientWidth/4;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 field.style.setProperty('--ground-x',(reduced?0:-motion.origin.x*scale%24)+'px');
 field.style.setProperty('--ground-y',(reduced?0:-motion.origin.y*scale%24)+'px');
 canvas.classList.toggle('march-clock-active',advancing());
 canvas.style.setProperty('--stride-clock',(motion.clock%1000)+'ms');
 canvas.classList.toggle('flank-pivot',motion.pending?.phase==='pivot');
 for(const [id,p] of Object.entries(motion.points)){
  const n=canvas.querySelector('[data-person-id="'+id+'"]');if(!n)continue;
  n.dataset.worldX=p.x.toFixed(5);n.dataset.worldY=p.y.toFixed(5);
  if(advancing()){
   const x=12.5+(p.x-motion.origin.x)*25,y=12.5+(p.y-motion.origin.y)*25;
   if(Math.abs(x-Number(n.dataset.x))>1e-6||Math.abs(y-Number(n.dataset.y))>1e-6){
    n.style.setProperty('--walk-duration','0ms');n.style.left=x+'%';n.style.top=y+'%';n.dataset.x=x;n.dataset.y=y;
   }
  }
 }
 const readout=$('marchCadence');
 if(readout){
  const foot=advancing()?marchFoot().toUpperCase():'—',p=motion.pending;
  const label=advancing()?'120 SPM · '+foot+(p?' · '+({waiting:'QUEUED',step:'FORWARD STEP',pivot:'PIVOT',resume:'STEP OFF','final-step':'FINAL STEP',closure:'CLOSE FEET','in-place-step':'STEP IN PLACE'}[p.phase]||''):''):'';
  if(readout.textContent!==label)readout.textContent=label;
 }
}
function resetMarch(){
 motion.origin.x=0;motion.origin.y=0;motion.clock=0;motion.pending=null;motion.points={};
 state.guidonHold=null;
}
// Execution occurs at the adapter's accepted cadence instant. Direct legacy
// callers queue to the next applicable strike instead of guessing a foot.
function queueTransition(kind,token){
 const foot=kind==='resume'?'left':null;
 const at=window.AlphaInput?.executionClock??nextStrike(motion.clock,foot);
 motion.pending={kind,token,phase:'waiting',at};
}
function queueFlank(delta,token){
 const foot=delta>0?'right':'left';
 motion.pending={kind:'flank',delta,foot,token,phase:'waiting',at:window.AlphaInput?.executionClock??nextStrike(motion.clock,foot)};
}
async function finishMarchHalt(token){
 if(token!==generation)return;
 const post=guidonSlot().slice();
 occasionalDrift(.25);state.movement='Halted';state.position='Attention';state.ccAngle=ccFacing();
 render();paintWorld();
 const nodes=[...$('formationCanvas').querySelectorAll('.sprite-person')];
 nodes.forEach(n=>n.classList.add('stomping'));
 if(!await waitForMotion(token))return;
 nodes.forEach(n=>n.classList.remove('stomping'));
 // Local simulator post rule: realign the GB only after the flight halts.
 const steps=guidonFacingPlan(state.baseLayout,state.flightAngle,0,post);
 state.guidonHold=null;
 if(steps.length>1){await runFacing(token,steps,null);}
 else{render();busy=false;}
}
function processMarchEvent(p){
 if(p.token!==generation){motion.pending=null;return;}
 if(['halt','mark-time','resume'].includes(p.kind)){
  if(p.phase==='waiting'){
   p.phase=p.kind==='resume'?'in-place-step':'final-step';p.at+=STEP_MS;return;
  }
  if(p.kind==='resume'){
   // The next left step advances normally after one additional step in place.
   motion.pending=null;state.movement='Marching';busy=false;render();say('Flight resumes forward marching.');return;
  }
  if(p.phase==='final-step'){
   // Bring the trailing foot alongside without another forward translation.
   p.phase='closure';p.at+=STEP_MS;return;
  }
  motion.pending=null;
  if(p.kind==='halt')finishMarchHalt(p.token);
  else{state.movement='Mark Time';busy=false;render();say('Flight marking time.');}
  return;
 }
 if(p.phase==='waiting'){
  // Execution command lands on the correct heel strike; one more step follows.
  p.phase='step';p.at+=STEP_MS;
 }else if(p.phase==='step'){
  // All cadets retain their relative position during the flank, including GB.
  state.guidonHold=guidonSlot().slice();
  state.flightAngle+=p.delta;
  const g=facingGeometry(state.baseLayout,state.flightAngle);
  state.formation=g.formation;state.direction=g.direction;state.ccAngle=state.flightAngle;
  p.phase='pivot';p.at+=STEP_MS/2;
  render(); // Camera stays fixed so the 90-degree change in direction is visible.
 }else if(p.phase==='pivot'){
  p.phase='resume';p.at+=STEP_MS/2;
 }else{
  motion.pending=null;busy=false;say('Flank complete. Flight continues marching.',true);
 }
}
function advanceMarchClock(dt){
 if(!advancing())return;
 const end=motion.clock+Math.max(0,dt);
 // Split the frame exactly at cadence events instead of relying on timers.
 while(advancing()&&motion.clock<end){
  const p=motion.pending,t=Math.min(end,p?.at??Infinity);
  const prior=motion.clock;marchAdvance(t-motion.clock);motion.clock=t;if(state.movement==='Marching'&&Math.floor(prior/STEP_MS)!==Math.floor(t/STEP_MS))occasionalDrift(p?.kind==='flank'?.30:.10);
  if(p&&motion.clock>=p.at)processMarchEvent(p);
 }
}
// Alpha 2: staged assembly on the existing prototype grid. The line template's
// spacing and fixed north heading are provisional; local Det 330 procedure is not certified.
function planAssembly(base,anchor){
 const layout=layouts[base],cc=base==='line'?anchor:[2,-.65];
 const offset=base==='line'?[cc[0]-layout.cc[0],cc[1]-layout.cc[1]]:[0,0];
 const guide=[layout.guidon[0]+offset[0],layout.guidon[1]+offset[1]];
 const targets={cc:cc.slice(),guidon:guide};
 for(const [id] of people)if(id!=='cc'&&id!=='guidon'){
   targets[id]=[guide[0]+layout[id][0]-layout.guidon[0],guide[1]+layout[id][1]-layout.guidon[1]];
 }
 // Prototype pad boundaries: reject unsuitable CC positions rather than silently moving him.
 if(base==='line'&&Object.values(targets).some(([x,y])=>x<-.36||x>3.36||y<-.36||y>3.36))return null;
 return {offset,targets,groups:[['guidon'],['e1l'],['e2l','e3l'],['d1','d2','d3','d4','deputy']]};
}
function startAssembly(base,plan){
 const poses={};
 for(const [id] of people){
   const p=motion.points[id],slot=p?[p.x-motion.origin.x,p.y-motion.origin.y]:liveSlot(id);
   poses[id]={slot:slot.slice(),angle:p?.angle??heading(id)};
 }
 assembly={base,plan,poses,index:-1,elapsed:0,phase:'Guide taking post'};
 busy=true;generation++;
 state.outElapsed=0;
 // The CC holds the selected post; column is retained as a provisional local variant.
 assembly.poses.cc={slot:plan.targets.cc.slice(),angle:base==='line'?180:0};
 advanceAssembly(0);
}
function advanceAssembly(dt){
 if(!assembly)return;
 const a=assembly;a.elapsed+=dt;
 if(a.index>=0&&a.elapsed<1900)return;
 a.elapsed=0;a.index++;
 if(a.index>=a.plan.groups.length){
   state.baseLayout=a.base;state.formation=a.base;state.formationOffset=a.plan.offset;
   state.fallenOut=false;state.guidonMotion=null;state.guidonHold=null;state.ccPost=null;state.ccRear=false;
   state.flightAngle=0;state.ccAngle=ccFacing();state.position='Attention';state.direction='Front';drift={};
   assembly=null;busy=false;render();cameraTo(0);say('Flight formed. Prototype spacing; procedural validation pending.');return;
 }
 const groups=a.plan.groups[a.index];
 a.phase=['Guide taking post','First element leader','Remaining element leaders','Remaining flight'][a.index];
 for(const id of groups)a.poses[id]={slot:a.plan.targets[id].slice(),angle:0};
 render();
}
function focusCommandInput(){const input=$('commandInput');if(matchMedia('(max-width:899px), (max-height:550px) and (pointer:coarse)').matches)input.blur();else input.focus();}
function execute(){
 const raw=$('commandInput').value.trim();if(!raw)return;
 const c=raw.toLowerCase().replace(/[.,]/g,'').replace(/\s+/g,' ');
 const halted=state.movement==='Halted',attention=state.position==='Attention';
 const fail=reason=>{addLog(raw,'ERROR: '+reason);say(reason,false);$('commandInput').value='';focusCommandInput();};
 if(busy)return fail('Premature command: personnel still moving.');
 let result='',after=null,animate=true,facingSteps=null;
 if(state.salute&&c!=='order arms')return fail('Order, ARMS required.');
 if(/^flight in three elements (line|column) formation fall in$/.test(c)){
  if(!halted)return fail('Halt first.');
  const base=c.includes('column')?'column':'line',plan=planAssembly(base,liveSlot('cc'));
  if(!plan)return fail('Insufficient space for line formation. Move the CC toward the front center of the drill pad.');
  startAssembly(base,plan);addLog(raw,'OK: Guide-first assembly initiated.');$('commandInput').value='';focusCommandInput();return;
 }else if(c==='fall out'||c==='flight fall out'){
  if(!halted||state.fallenOut)return fail('FALL OUT requires a formed halted flight.');
  Object.assign(scattered,JSON.parse(JSON.stringify(scatterBase)));for(const k in huddleAngles)delete huddleAngles[k];state.fallenOut=true;state.outElapsed=0;state.position='Fallen Out';result='Flight falls out.';
 }else if(state.fallenOut)return fail('Fall in first.');
 else if(['right face','left face','about face'].includes(c)){
  if(!halted||!attention)return fail('Facing requires halted Attention.');
  const delta=c==='right face'?90:c==='left face'?-90:180;
  facingSteps=guidonFacingPlan(state.baseLayout,state.flightAngle,delta);
  state.flightAngle+=delta;
  const g=facingGeometry(state.baseLayout,state.flightAngle);state.formation=g.formation;state.direction=g.direction;state.ccAngle=ccFacing();
  if(state.formation==='line')after=()=>cameraTo(180-state.ccAngle);
  result='Facing command accepted.';
 }else if(c==='forward march'||c==='mark time march'){
  if(!attention||state.movement===(c==='forward march'?'Marching':'Mark Time'))return fail('Invalid marching state.');
  if(!halted){
   if(c==='forward march'&&window.AlphaInput?.executionClock!=null&&marchFoot()!=='left')return fail('Forward, MARCH from Mark Time requires left foot.');
   busy=true;const token=++generation;queueTransition(c==='forward march'?'resume':'mark-time',token);
   addLog(raw,'OK: Cadence transition accepted.');$('commandInput').value='';say('Cadence transition in progress.');focusCommandInput();return;
  }
  motion.clock=0;
  state.movement=c==='forward march'?'Marching':'Mark Time';state.ccAngle=state.flightAngle;animate=false;
  if(c==='forward march'&&halted)cameraTo(-state.flightAngle);
  result=state.movement;
 }else if(['right flank march','left flank march'].includes(c)){
  if(!attention||state.movement!=='Marching')return fail('Flank requires forward marching at Attention.');
  busy=true;const token=++generation;queueFlank(c==='right flank march'?90:-90,token);
  const foot=motion.pending.foot;addLog(raw,'OK: Flank accepted for '+foot+' heel strike.');
  $('commandInput').value='';say('Flank accepted on '+foot+' foot.',true);focusCommandInput();return;
 }else if(c==='flight halt'){
  if(halted)return fail('Flight already halted.');
  busy=true;const token=++generation;
  queueTransition('halt',token);
  result='Halt issued.';addLog(raw,'OK: '+result);$('commandInput').value='';$('feedback').textContent='Command recorded.';focusCommandInput();return;
 }else if(c==='cover'){
  if(!halted||!attention||state.formation!=='column')return fail('COVER requires halted column at Attention.');
  drift={};result='Alignment corrected.';
 }else if(c==='flight attention'){
  if(!halted||attention)return fail('Attention requires a halted rest position.');
  state.position='Attention';result='Attention.';
 }else if(['parade rest','at ease','rest'].includes(c)){
  if(!halted||!attention)return fail('Rest requires halted Attention.');
  state.position={'parade rest':'Parade Rest','at ease':'At Ease','rest':'Rest'}[c];result=state.position;
 }else if(['present arms','order arms'].includes(c)){
  if(!halted||!attention||state.salute===(c==='present arms'))return fail('Invalid arms command.');
  state.salute=c==='present arms';result='Arms command.';
 }else if(c==='rear 2/3'){
  if(!halted||!attention||state.formation!=='column'||state.ccRear)return fail('Rear 2/3 requires halted column and unused marching post.');
  state.ccRear=true;const q=((Math.round(state.flightAngle/90)%4)+4)%4;state.ccPost=offsetSlot(state.baseLayout==='line'?(q===1?[0,0]:[3,3]):[3,0]);state.ccAngle=state.flightAngle;result='Commander changes post.';
 }else return fail('Unrecognized or unsupported command.');
 const token=++generation;busy=animate;
  if(facingSteps)runFacing(token,facingSteps,after);
  else{render();if(animate)settle(token,()=>{if(/^flight in three elements/.test(c)){occasionalDrift(.18);render();}if(after)after();});else if(after)after();}
 addLog(raw,'OK: '+result);$('feedback').textContent='Command recorded.';$('feedback').className='feedback';$('commandInput').value='';focusCommandInput();
}
$('rotateView').addEventListener('click',()=>{if(returningView)return;$('formationCanvas').classList.remove('stationary-return');document.querySelector('.formation-field').classList.remove('stationary-return');state.cameraRotation=-state.flightAngle;$('formationCanvas').style.setProperty('--camera-rotation',state.cameraRotation+'deg');document.querySelector('.formation-field').style.setProperty('--camera-rotation',state.cameraRotation+'deg');});


$("reset").addEventListener("click",()=>{
  generation++;busy=false;assembly=null;resetMarch();drift={};state.fallenOut=false;state.outElapsed=0;state.salute=false;state.guidonMotion=null;autoMarchView=false;returningView=false;
  state.pivoted=false;state.ccRear=false;state.baseLayout="line";state.ccPost=null;state.formationOffset=[0,0];
  state.position="Attention";
  state.direction="Front";
  state.movement="Halted";
  state.formation="line";
  state.flightAngle=0;state.ccAngle=180;
  state.cameraRotation=0;
  state.worldRotation=0;
  resetPose=true;render();paintWorld();resetPose=false;
  say("Flight reset to Attention in Line Formation, facing the starting direction.",true);
});
$("clearLog").addEventListener("click",()=>{$("log").innerHTML="<div>No commands issued yet.</div>"});
render();
$("evaluationToggle").onclick=()=>{$("log").hidden=!$("log").hidden;};
