(()=>{const root=document.getElementById('simulatorView'),main=root.querySelector('main'),field=main.querySelector('.formation-field'),hud=field.querySelector('#hud360'),section=field.parentElement,dock=field.querySelector('.simulation-dock');if(!hud||!dock)return;const mobile=matchMedia('(max-width:899px), (max-height:550px) and (pointer:coarse)'),rail=document.createElement('div');rail.id='hud361rail';const map=hud.querySelector('.mapstack .glass').cloneNode(true);map.querySelector('#hudGB').id='hud361GB';rail.append(map);function drawer(name,cls,open){const d=document.createElement('div');d.className='drawer '+cls+(open?'':' closed');d.innerHTML='<div class="drawer-inner"><button type="button" class="drawer-tab" aria-expanded="'+open+'">'+name+' '+(open?'›':'‹')+'</button><div class="glass drawer-body"></div></div>';const b=d.querySelector('button'),body=d.querySelector('.drawer-body');body.inert=!open;b.onclick=()=>{const o=d.classList.toggle('closed')===false;b.setAttribute('aria-expanded',String(o));b.textContent=name+' '+(o?'›':'‹');body.inert=!o};rail.append(d);return body}const weather=drawer('WEATHER','weather',true),status=drawer('FLIGHT STATUS','flight',false);const compass=document.createElement('div');compass.id='hud361compass';section.insertBefore(compass,field);const tools=document.createElement('div');tools.id='hud361tools';tools.innerHTML='<button type="button" data-action="center">◎ Recenter</button><button type="button" data-action="full">⛶ Fullscreen</button><button type="button" data-action="hud">HUD</button><button type="button" data-action="reference">Command reference</button><button type="button" id="openDrillGuide" data-action="guide" aria-controls="guideView"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6c-3-3-7-3-10-2v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2v15"/></svg><span>Drill Guide</span></button>';section.insertBefore(tools,field.nextSibling);main.append(rail);const aside=main.querySelector('aside'),reference=tools.querySelector('[data-action="reference"]'),rotate=document.getElementById('rotateView'),controls=dock.querySelector('.controls'),input=document.getElementById('commandInput'),close=aside.firstElementChild;
const backdrop=document.createElement('div');backdrop.className='mobile-reference-backdrop';backdrop.hidden=true;main.append(backdrop);
aside.id='simCommandReference';aside.setAttribute('aria-label','Command reference');reference.setAttribute('aria-controls',aside.id);reference.setAttribute('aria-expanded','false');
const quick=document.createElement('select');quick.id='mobileQuickCommand';quick.setAttribute('aria-label','Choose a drill command');quick.innerHTML='<option value="">Choose a command…</option>';
for(const code of aside.querySelectorAll('.command code')){const option=document.createElement('option');option.value=code.textContent;option.textContent=code.textContent;quick.append(option);}
dock.insertBefore(quick,controls);
quick.addEventListener('change',()=>{if(quick.value){input.value=quick.value;input.blur();}});
input.addEventListener('input',()=>{quick.value='';});
document.getElementById('execute').addEventListener('click',()=>{if(!input.value)quick.value='';});
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!input.value)quick.value='';});
let referenceOpen=false;
function setReference(open,restore=false){
 referenceOpen=open;main.classList.toggle('hud-reference-open',open);aside.inert=!open;aside.setAttribute('aria-hidden',String(!open));reference.setAttribute('aria-expanded',String(open));reference.textContent=open?'Close reference ×':'Command reference';backdrop.hidden=!open||!mobile.matches;
 if(open&&mobile.matches){const heading=aside.querySelectorAll('.mobile-ref-toggle')[1];if(heading?.getAttribute('aria-expanded')==='false')heading.click();}
 if(open)close.focus({preventScroll:true});else if(restore)reference.focus({preventScroll:true});
}
function fullState(){const full=!!document.fullscreenElement||main.classList.contains('mobile-fullscreen');const b=tools.querySelector('[data-action="full"]');b.textContent=full?'Exit fullscreen':'⛶ Fullscreen';b.setAttribute('aria-pressed',String(full));}
function toggleFull(){
 if(document.fullscreenElement){document.exitFullscreen?.();return;}
 if(main.classList.contains('mobile-fullscreen')){main.classList.remove('mobile-fullscreen');fullState();return;}
 if(main.requestFullscreen){try{Promise.resolve(main.requestFullscreen()).catch(()=>{main.classList.add('mobile-fullscreen');fullState();});}catch{main.classList.add('mobile-fullscreen');fullState();}}
 else{main.classList.add('mobile-fullscreen');fullState();}
}
document.addEventListener('fullscreenchange',fullState);
tools.onclick=e=>{const button=e.target.closest('button[data-action]');if(!button)return;const a=button.dataset.action;
 if(a==='center')cameraTo(0);
 if(a==='full')toggleFull();
 if(a==='hud'){const on=main.classList.toggle('hud361-immersive');button.setAttribute('aria-pressed',String(on));button.textContent=on?'Show HUD':'HUD';}
 if(a==='reference')setReference(!referenceOpen,true);
 if(a==='guide'){
   const guide=document.getElementById('homeView').querySelector('[data-view="guide"]');
   const openGuide=()=>{guide.click();document.getElementById('returnToSimulator').focus({preventScroll:true});};
   if(document.fullscreenElement&&main.contains(document.fullscreenElement)){
     Promise.resolve().then(()=>document.exitFullscreen()).then(openGuide,openGuide);
   }else openGuide();
 }

};
close.onclick=()=>setReference(false,true);backdrop.onclick=()=>setReference(false,true);
function layout(){
 section.insertBefore(dock,tools);hud.style.display='none';hud.inert=true;hud.setAttribute('aria-hidden','true');
 if(mobile.matches){tools.prepend(rotate);section.insertBefore(rail,tools.nextSibling);}
 else{controls.prepend(rotate);main.append(rail);main.classList.remove('mobile-fullscreen');}
 quick.hidden=!mobile.matches;main.classList.toggle('mobile-layout',mobile.matches);
 setReference(false);fullState();
}
mobile.addEventListener('change',layout);layout();
for(const el of [root,main])new MutationObserver(()=>{if(root.hidden||main.hidden){setReference(false);main.classList.remove('mobile-fullscreen');fullState();}}).observe(el,{attributes:true,attributeFilter:['hidden']});
const names=['N','NE','E','SE','S','SW','W','NW'];let last='';function tick(){if(!root.hidden&&!main.hidden){const gb=hud.querySelector('#hudGB'),a=hud.querySelector('.arrow'),w=hud.querySelector('#hudWeather'),c=((Math.round(-state.cameraRotation)%360)+360)%360;map.querySelector('.arrow').style.transform=a.style.transform;map.querySelector('#hud361GB').textContent=gb.textContent;if(!document.getElementById('hud362-script')&&weather.innerHTML!==w.innerHTML)weather.innerHTML=w.innerHTML;const key=[c,...['position','direction','movement','formationStatus'].map(id=>document.getElementById(id).textContent)].join('|');if(key!==last){last=key;compass.replaceChildren();for(let i=-2;i<=2;i++){const n=((Math.round(c/45)+i)%8+8)%8;const el=document.createElement('span');el.textContent=i===0?'▾ '+names[n]+' '+c+'°':names[n]+' · '+n*45+'°';compass.append(el)}}}requestAnimationFrame(tick)}tick();document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(referenceOpen){setReference(false,true);return;}main.classList.remove('hud361-immersive','mobile-fullscreen');const b=tools.querySelector('[data-action="hud"]');b.textContent='HUD';b.setAttribute('aria-pressed','false');fullState()}})})();