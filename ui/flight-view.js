/* Prototype paved drill pad only. Map-based routing and designated rest zones are future integration. */
(function(){
 const canvas=$('formationCanvas'),field=document.querySelector('.formation-field');
 const timer=document.createElement('div');timer.id='alphaOutTimer';timer.hidden=true;timer.setAttribute('role','status');$('feedback').before(timer);
 const target=()=>DrillFoundation.cameraTarget(state);
 function update(dt){
   field.classList.toggle('alpha-marching',advancing());
   field.dataset.cameraTarget=target();
   canvas.classList.toggle('alpha-manual-cc',state.fallenOut&&!busy);
   if(state.fallenOut&&!busy){state.outElapsed=(state.outElapsed||0)+dt;const seconds=Math.floor(state.outElapsed/1000);const t=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');timer.hidden=false;timer.dataset.urgency=seconds>=60?'extended':seconds>=20?'waiting':'initial';const label='Flight fallen out · '+t+' · Awaiting FALL IN';if(timer.textContent!==label)timer.textContent=label;}
   else timer.hidden=true;
 }
 // Only the CC may move independently, and only after FALL OUT. Click-to-move is limited to this
 // existing prototype's paved square and rejects blocked straight paths rather than teleporting.
 canvas.addEventListener('click',e=>{
   if(!state.fallenOut||busy||window.AlphaSession?.isPaused())return;
   const r=canvas.getBoundingClientRect(),dx=(e.clientX-r.left-r.width/2)/r.width*100,dy=(e.clientY-r.top-r.height/2)/r.height*100;
   const a=-state.cameraRotation*Math.PI/180,px=50+dx*Math.cos(a)-dy*Math.sin(a),py=50+dx*Math.sin(a)+dy*Math.cos(a);
   const dest={x:(px-12.5)/25,y:(py-12.5)/25},old=liveSlot('cc'),from={x:old[0],y:old[1]};
   const others=Object.keys(scattered).map(id=>({x:(Math.max(10,Math.min(90,12.5+scattered[id][0]*25))-12.5)/25,y:(Math.max(10,Math.min(90,12.5+scattered[id][1]*25))-12.5)/25}));
   const paved=(x,y)=>x>=-.5&&x<=3.5&&y>=-.5&&y<=3.5&&others.every(p=>Math.hypot(p.x-x,p.y-y)>.26);
   if(!DrillFoundation.sweepAllows([from],[dest],paved,.14,.06)){say('CC route blocked or outside the paved drill pad.',false);return;}
   state.ccAngle=Math.atan2(dest.x-from.x,from.y-dest.y)*180/Math.PI;state.ccPost=[dest.x,dest.y];busy=true;const token=++generation;render();settle(token);say('Commander moving to selected position.');
 });
 window.AlphaFlightView={update};
})();
