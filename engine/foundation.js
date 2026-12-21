/* Logical contracts: no rendering, no invented drill geometry. Units are inches. */
(function(root){
  const roster=Object.freeze(['cc','guidon','deputy','e1l','e2l','e3l','d1','d2','d3','d4']);
  const constants=Object.freeze({stepInches:24,baseDistanceInches:40,stepsPerMinute:120,stepMs:500});
  const footAt=t=>Math.floor(Math.max(0,t)/constants.stepMs)%2===0?'left':'right';
  const nextStrike=(t,foot='either')=>{let i=Math.floor(t/constants.stepMs)+1;if(foot!=='either'&&footAt(i*constants.stepMs)!==foot)i++;return i*constants.stepMs;};
  const cameraTarget=s=>s.fallenOut?'cc':'formation';
  const inputMode=(width,coarse=false,height=800)=>width<900||(coarse&&height<=550)?'single':'two-part';
  const terrainAllows=(points,isPaved,radius=0)=>points.every(({x,y})=>[[0,0],[radius,0],[-radius,0],[0,radius],[0,-radius],[radius,radius],[-radius,radius],[radius,-radius],[-radius,-radius]].every(([dx,dy])=>isPaved(x+dx,y+dy)));
  function sweepAllows(from,to,isPaved,radius=0,increment=1){
    if(from.length!==to.length||increment<=0)throw Error('Invalid footprint');
    const steps=Math.max(1,Math.ceil(Math.max(0,...from.map((p,i)=>Math.hypot(to[i].x-p.x,to[i].y-p.y)))/increment));
    for(let i=0;i<=steps;i++)if(!terrainAllows(from.map((p,j)=>({x:p.x+(to[j].x-p.x)*i/steps,y:p.y+(to[j].y-p.y)*i/steps})),isPaved,radius))return false;
    return true;
  }
  const boundaryResponse=(safe,clearance,warnDistance)=>!safe?'mark-time':clearance<=warnDistance?'warn':'continue';
  const assemblyPhases=Object.freeze(['validate-space','position-guide','guide-established','assemble-flight','verify-alignment','commander-post']);
  // These phases are integration gates, not an official sequence of physical counts.
  const api=Object.freeze({roster,constants,footAt,nextStrike,cameraTarget,inputMode,terrainAllows,sweepAllows,boundaryResponse,assemblyPhases});
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DrillFoundation=api;
})(globalThis);
