
(()=>{
 const canvas=document.getElementById('formationCanvas');
 const poses={saluting:[[100,60,100,60,100,59],[100,60,100,60,91,39],[100,60,108,60,78,24]],'rear-left':[[30,60,30,61,30,62],[30,60,24,82,32,94],[30,60,30,83,73,94]],'rear-right':[[100,60,100,61,100,62],[100,60,106,82,98,94],[100,60,100,83,57,94]]};
 const active=new WeakMap();
 function draw(path,hand,v){const salute=path.parentNode.classList.contains('saluting');const dx=v[4]-v[2],dy=v[5]-v[3],len=Math.hypot(dx,dy)||1;if(!salute){path.setAttribute('d',`M${v[0]} ${v[1]} L${v[2]} ${v[3]} L${v[4]} ${v[5]}`);hand.setAttribute('cx',v[4]);hand.setAttribute('cy',v[5]);return;}const nx=-dy/len*10,ny=dx/len*10;const ex=v[2],ey=v[3],wx=v[4],wy=v[5];path.setAttribute('d',`M${ex+nx} ${ey+ny} L${wx+nx} ${wy+ny} L${wx-nx} ${wy-ny} L${ex-nx} ${ey-ny} Z`);const hx=wx+dx/len*6,hy=wy+dy/len*6;hand.setAttribute('cx',hx);hand.setAttribute('cy',hy);hand.setAttribute('rx',9);hand.setAttribute('ry',5);hand.setAttribute('transform','rotate('+Math.atan2(dy,dx)*180/Math.PI+' '+hx+' '+hy+')');}
 function animate(node,groupName,on,delay){
 const group=node.querySelector('.'+groupName);if(!group)return;
 const old=active.get(group);if(old)cancelAnimationFrame(old.frame);
 const entries=groupName==='saluting'?[[group.querySelector('path'),group.querySelector('ellipse'),poses.saluting]]:['rear-left','rear-right'].map(k=>[group.querySelector('path.'+k),group.querySelector('circle.'+k),poses[k]]);
 const from=old?old.progress:0;const to=on?1:0;const start=performance.now()+delay;const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?1:220;
 const run={progress:from,frame:0};active.set(group,run);
 function tick(now){const t=Math.max(0,Math.min(1,(now-start)/duration));const eased=t*t*(3-2*t);const q=from+(to-from)*eased;run.progress=q;group.style.opacity=q>0?'1':'0';
 for(const [path,hand,frames] of entries){const a=q<.5?0:1;const f=q*2-a;draw(path,hand,frames[a].map((v,i)=>v+(frames[a+1][i]-v)*f));}
 if(t<1)run.frame=requestAnimationFrame(tick);else group.style.opacity=on?'1':'0';}
 run.frame=requestAnimationFrame(tick);
 }
 const seen=new WeakMap();function scan(){canvas.querySelectorAll('.sprite-person').forEach(node=>{const next=[node.classList.contains('salute-pose'),node.classList.contains('parade-pose')];const prev=seen.get(node)||[false,false];if(next[0]!==prev[0])animate(node,'saluting',next[0],node.classList.contains('cc')?0:380);if(next[1]!==prev[1])animate(node,'rear-hands',next[1],0);seen.set(node,next);});}
 new MutationObserver(scan).observe(canvas,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});scan();
})();
