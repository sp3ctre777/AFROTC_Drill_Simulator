(function(){
 const root=$('simulatorView'),main=root.querySelector('main');
 let store;try{store=DrillSessionStore.create(localStorage)}catch{store=DrillSessionStore.create({getItem:()=>null,setItem(){},removeItem(){}})}
 let previous=store.read(), awaiting=!!previous, open=false;
 const modal=document.createElement('dialog');modal.id='alphaRecovery';modal.className='alpha-recovery';
 modal.innerHTML='<h2>Flight Simulator</h2><p>Previous local session available.</p><p class="alpha-save-summary"></p><div class="alpha-actions"><button type="button" data-continue>Continue Session</button><button type="button" class="secondary" data-new>New Session</button></div><p class="alpha-save-note">Only completed movement states are saved. Your last stable state is kept if a maneuver is interrupted.</p>';
 document.body.append(modal);const cont=modal.querySelector('[data-continue]'),fresh=modal.querySelector('[data-new]');
 function visible(){return !document.hidden&&!root.hidden&&!main.hidden;}
 function capture(){return {version:1,state:JSON.parse(JSON.stringify(state)),motion:JSON.parse(JSON.stringify(motion)),drift:JSON.parse(JSON.stringify(drift)),scattered:JSON.parse(JSON.stringify(scattered)),huddleAngles:{...huddleAngles},log:[...$('log').children].slice(0,200).map(x=>x.textContent.slice(0,400))};}
 function save(){if(awaiting||open||busy||motion.pending||state.guidonMotion)return false;return store.write(capture());}
 function restore(s){
   generation++;busy=false;Object.assign(state,{outElapsed:0,formationOffset:[0,0],layoutRotation:0,halfStep:false},s.state);Object.assign(motion,s.motion);drift=s.drift;
   Object.assign(scattered,s.scattered);for(const k in huddleAngles)delete huddleAngles[k];Object.assign(huddleAngles,s.huddleAngles);
   resetPose=true;render();Object.assign(motion,s.motion);paintWorld();resetPose=false;
   $('log').replaceChildren(...s.log.map(t=>{const n=document.createElement('div');n.textContent=t;return n;}));
   say('Previous stable session restored.');
 }
 function close(){open=false;awaiting=false;modal.close();previous=null;save();}
 cont.onclick=()=>{if(!previous)return;store.choose('continue');restore(previous);close();};
 fresh.onclick=()=>{if(!confirm('Replace the saved flight with a new session?'))return;store.choose('new');store.clear();$('reset').click();$('clearLog').click();close();};
 modal.addEventListener('cancel',e=>e.preventDefault());
 function sync(){
   if(!visible()){window.AlphaInput?.cancel();save();return;}
   if(awaiting&&!open){open=true;modal.querySelector('.alpha-save-summary').textContent=previous.state.formation+' · '+previous.state.movement;modal.showModal();(store.preference()==='new'?fresh:cont).focus();}
 }
 window.AlphaSession={isPaused:()=>awaiting||open||!visible(),save};
 new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['hidden']});new MutationObserver(sync).observe(main,{attributes:true,attributeFilter:['hidden']});document.addEventListener('visibilitychange',sync);window.addEventListener('pagehide',save);
 setInterval(()=>{if(visible())save()},500);sync();
})();
