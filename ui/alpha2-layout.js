/* Consolidated Alpha 2 HUD: no engine mutations, no route reconstruction. */
(()=>{
 const home=$('homeView'),root=$('simulatorView'),main=root.querySelector('main'),rail=$('hud361rail');
 const header=root.querySelector('.tactical359'),weather=rail.querySelector('.weather .drawer-body');
 // Move the live weather node (not a copy) so existing weather updates are retained.
 weather.classList.add('header-weather');header.insertBefore(weather,header.querySelector('.meta'));rail.querySelector('.weather').style.display='none';weather.inert=false;
 const original=home.querySelector('[data-view="simulator"]'),shell=original.parentElement;
 // Keep the legacy route button available for existing Phantom/module routing.
 original.hidden=true;original.style.display='none';
 const toggle=original.cloneNode(true);toggle.removeAttribute('data-view');toggle.removeAttribute('style');toggle.hidden=false;toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','homeModes');shell.append(toggle);
 const modes=document.createElement('div');modes.id='homeModes';modes.hidden=true;
 const nav=main.previousElementSibling,tabs=[...nav.querySelectorAll('button')];
 ['Flight Simulator','Quick Fire Drill','Cadence Trainer','Guidon Bearer Trainer'].forEach((label,i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{original.click();tabs[i].click();};modes.append(b);
 });shell.after(modes);
 toggle.onclick=()=>{modes.hidden=!modes.hidden;toggle.setAttribute('aria-expanded',String(!modes.hidden));toggle.querySelector('.arrow').textContent=modes.hidden?'›':'⌄';};
 const quick=$('mobileQuickCommand');
 for(const c of DrillCommands.commands.filter(c=>c.status!=='planned')){
   const cmd=DrillCommands.canonical(c);if([...quick.options].some(o=>o.value===cmd))continue;
   const o=document.createElement('option');o.value=cmd;o.textContent=c.label;quick.append(o);
 }
 const flight=rail.querySelector('.flight'),flightTab=flight.querySelector('button');
 function flightLabel(){flightTab.insertAdjacentHTML('beforeend','<span>FLIGHT</span>');}
 flightTab.addEventListener('click',flightLabel);flightLabel();
 const drawer=document.createElement('div');drawer.className='drawer commands closed';drawer.innerHTML='<div class="drawer-inner"><button type="button" class="drawer-tab" aria-controls="hudCommands" aria-expanded="false" aria-label="Show Commands"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 5Q6 1 2 4v15q5-3 10 1 5-4 10-1V4q-4-3-10 1v15"/></svg><span>COMMANDS</span></button><div class="glass drawer-body" id="hudCommands" inert><div class="hud362-title">COMMANDS</div><div id="hudCommandContent"></div></div></div>';rail.append(drawer);
 const tab=drawer.querySelector('button'),body=drawer.querySelector('.drawer-body');
 window.AlphaGuideCommands.mount(body.querySelector('#hudCommandContent'));
 function setCommands(open){drawer.classList.toggle('closed',!open);body.inert=!open;tab.setAttribute('aria-expanded',String(open));tab.setAttribute('aria-label',(open?'Hide':'Show')+' Commands');}
 tab.onclick=()=>setCommands(drawer.classList.contains('closed'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!drawer.classList.contains('closed')){setCommands(false);tab.focus({preventScroll:true});}});
 // Collapse seldom-used controls and history without deleting them.
 const section=main.querySelector('section.panel'),legend=section.querySelector('.formation-legend'),extra=section.querySelector(':scope > .controls');
 const details=document.createElement('details');details.className='flight-extras';details.innerHTML='<summary>Flight tools & personnel key</summary>';section.append(details);details.append(legend,extra);
})();
