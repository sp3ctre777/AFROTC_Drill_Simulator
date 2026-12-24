(function(root){
  const KEY='afrotc.alpha1.session.v1',PREF='afrotc.alpha1.resume.v1';
  const ids=['cc','guidon','deputy','e1l','e2l','e3l','d1','d2','d3','d4'];
  const finite=n=>typeof n==='number'&&Number.isFinite(n);
  const slot=a=>Array.isArray(a)&&a.length===2&&a.every(finite);
  function valid(s){
    if(!s||s.version!==1||!s.state||!s.motion||!s.scattered||!s.huddleAngles||!s.drift||!Array.isArray(s.log))return false;
    const st=s.state,m=s.motion;
    return ['line','column'].includes(st.baseLayout)&&['line','column'].includes(st.formation)&&['Halted','Marching','Mark Time'].includes(st.movement)&&['Attention','Parade Rest','At Ease','Rest','Fallen Out'].includes(st.position)&&['Front','Right','Rear','Left'].includes(st.direction)&&(st.layoutRotation===undefined||finite(st.layoutRotation))&&(st.halfStep===undefined||typeof st.halfStep==='boolean')&&['flightAngle','ccAngle','cameraRotation','worldRotation'].every(k=>finite(st[k]))&&['fallenOut','salute','ccRear','pivoted'].every(k=>typeof st[k]==='boolean')&&(st.formationOffset===undefined||slot(st.formationOffset))&&(st.ccPost===null||slot(st.ccPost))&&(st.guidonHold===null||slot(st.guidonHold))&&st.guidonMotion===null&&m.pending===null&&finite(m.clock)&&m.clock>=0&&finite(m.origin?.x)&&finite(m.origin?.y)&&ids.every(id=>finite(m.points?.[id]?.x)&&finite(m.points[id].y)&&finite(m.points[id].angle))&&ids.filter(id=>id!=='cc').every(id=>slot(s.scattered[id]))&&Object.values(s.drift).every(slot)&&Object.values(s.huddleAngles).every(finite)&&s.log.length<=200&&s.log.every(x=>typeof x==='string'&&x.length<=400);
  }
  function create(storage){
    return {read(){try{const s=JSON.parse(storage.getItem(KEY));return valid(s)?s:null}catch{return null}},write(s){try{if(!valid(s))return false;storage.setItem(KEY,JSON.stringify(s));return true}catch{return false}},clear(){try{storage.removeItem(KEY)}catch{}},preference(){try{return storage.getItem(PREF)}catch{return null}},choose(v){try{storage.setItem(PREF,v)}catch{}}};
  }
  const api={create,valid,KEY,PREF};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DrillSessionStore=api;
})(globalThis);
