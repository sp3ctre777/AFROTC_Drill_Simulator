/* Alpha input adapter. Existing prototype movement implementations remain explicitly uncertified. */
(function(){
 const input=$('commandInput'),button=$('execute'),root=$('simulatorView'),main=root.querySelector('main');
 const coarse=matchMedia('(max-width:899px), (max-height:550px) and (pointer:coarse)');
 let prep=null, queued=null;
 let executionClock=null;
 const active=()=>!document.hidden&&!root.hidden&&!main.hidden&&!window.AlphaSession?.isPaused();
 function clear(){prep=null;queued=null;button.textContent='Execute';}
 function reject(raw,msg){clear();addLog(raw,'ERROR: '+msg);say(msg,false);input.value='';focusCommandInput();}
 function deliver(c){clear();input.value=DrillCommands.canonical(c);executionClock=DrillCommands.foot(c,state.movement)?motion.clock:null;try{execute();if(c.status==='local-unverified')say('Legacy column assembly: local procedural verification pending.');}finally{executionClock=null;}}
 function correctFoot(foot){return foot==='either'||marchFoot()===foot;}
 function submit(){
   const raw=input.value.trim();if(!raw)return;
   const c=DrillCommands.find(raw);
   if(!c){clear();execute();return;}
   if(c.status==='planned')return reject(raw,'Not implemented in Alpha 2. See DAFPAM '+c.section+'.');
   if(busy)return reject(raw,'Premature command: personnel still moving.');
   if(queued)return reject(raw,'Previous command still queued.');
   const foot=DrillCommands.foot(c,state.movement);
   if(!c.prep){deliver(c);return;}
   if(coarse.matches){
     if(foot){queued={c,at:DrillFoundation.nextStrike(motion.clock,foot)+(2*STEP_MS)};say('Command queued for its preparatory and execution footfalls.');button.textContent='Queued';}
     else deliver(c);
     return;
   }
   // 150 ms input grace is a simulator usability setting, not a DAF timing tolerance.
   if(!prep||prep.id!==c.id){
     if(foot&&(!correctFoot(foot)||motion.clock%STEP_MS>150))return reject(raw,'Preparatory command: use the '+foot+' heel strike.');
     prep={id:c.id,clock:motion.clock,wall:performance.now(),foot:foot==='either'?marchFoot():foot};
     button.textContent=c.execution;say('Preparatory command: '+c.prep+'. Await '+c.execution+'.');return;
   }
   if(foot&&(!correctFoot(prep.foot)||Math.floor(motion.clock/STEP_MS)!==Math.floor(prep.clock/STEP_MS)+2||motion.clock%STEP_MS>150))return reject(raw,'Incorrect execution footfall or cadence interval.');
   if(!foot&&performance.now()-prep.wall<400)return reject(raw,'Allow time between preparatory and execution commands.');
   deliver(c);
 }
 input.addEventListener('input',clear);button.addEventListener('click',submit);
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submit();}});
 $('reset').addEventListener('click',clear);coarse.addEventListener('change',clear);
 window.AlphaInput={cancel:clear,get executionClock(){return executionClock},update(){if(!active()){if(prep||queued)clear();return;}if(queued&&motion.clock>=queued.at){const c=queued.c;deliver(c);}}};
})();
