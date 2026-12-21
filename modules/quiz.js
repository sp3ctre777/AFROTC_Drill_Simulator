
(()=>{
 const root=document.getElementById('simulatorView'),main=root.querySelector('main'),nav=document.createElement('div');nav.style.cssText='padding:12px;text-align:center';main.before(nav);
 const panel=document.createElement('section');panel.className='training356';panel.hidden=true;main.after(panel);
 const banks={
 'Quick Fire Drill':[['Bring a resting flight to attention','Flight ATTENTION'],['Rotate right at a halt','Right FACE'],['Return from salute','Order ARMS'],['Begin marching forward','Forward MARCH'],['Stop a marching flight','Flight HALT'],['Align a halted column','COVER'],['March in place','Mark Time MARCH'],['Rotate 180 degrees','About FACE']],
 'Cadence Trainer':[['Column Right, MARCH','right'],['Column Left, MARCH','left'],['Right Flank, MARCH','right'],['Left Flank, MARCH','left'],['To the Rear, MARCH','right'],['Route Step, MARCH','either'],['Mark Time while marching','either'],['Forward from Mark Time','left']],
 'Guidon Bearer Trainer':[['In line, GB stands to the right of which element leader?','EL1'],['In inverted line, GB stands to the left of which element leader?','EL3'],['In column, GB stands in front of which element leader?','EL3'],['In inverted column, GB stands behind which element leader?','EL3'],['Which hand controls the staff during marching?','right'],['Which arm swings while marching?','left'],['Does GB move during COVER?','no']]
 };
 const norm=v=>v.toLowerCase().replace(/[^a-z0-9]/g,'');let bank=[],i=0,results=[],started=0,mode='';
 function draw(){panel.replaceChildren();const h=document.createElement('h2');h.textContent=mode;panel.append(h);
 if(i===bank.length){const p=document.createElement('p');p.textContent=results.filter(r=>r.ok).length+'/'+bank.length+' correct';panel.append(p);results.forEach(r=>{const p=document.createElement('p');p.textContent=r.q+' — '+r.a+' | Expected: '+r.expected+' | '+r.seconds+'s';panel.append(p)});return;}
 const q=document.createElement('p');q.textContent=(i+1)+' / '+bank.length+' — '+bank[i][0];panel.append(q);
 const form=document.createElement('form'),input=document.createElement('input'),button=document.createElement('button');input.required=true;input.placeholder=mode==='Cadence Trainer'?'Left / Right / Either':'Enter answer';button.textContent='Submit';form.append(input,button);panel.append(form);started=performance.now();form.onsubmit=e=>{e.preventDefault();const a=input.value;results.push({q:bank[i][0],a,expected:bank[i][1],ok:norm(a)===norm(bank[i][1]),seconds:((performance.now()-started)/1000).toFixed(1)});i++;draw()};if(!matchMedia('(max-width:899px), (max-height:550px) and (pointer:coarse)').matches)input.focus();}
 for(const name of ['Flight Simulation',...Object.keys(banks)]){const b=document.createElement('button');b.className='secondary';b.textContent=name;b.onclick=()=>{main.hidden=name!=='Flight Simulation';panel.hidden=!main.hidden;if(main.hidden){mode=name;bank=banks[name].map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);i=0;results=[];draw()}};nav.append(b);}
})();
