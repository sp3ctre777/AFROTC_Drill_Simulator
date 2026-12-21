
(function(){
  const views={home:document.getElementById('homeView'),simulator:document.getElementById('simulatorView'),guide:document.getElementById('guideView')};
  function routeView(){
    const name=window.location.hash.slice(1);
    return ['quick-fire','cadence','guidon'].includes(name)?'simulator':Object.prototype.hasOwnProperty.call(views,name)?name:'home';
  }
  function showView(name,updateUrl=true){
    if(!Object.prototype.hasOwnProperty.call(views,name))name='home';
    if(updateUrl && window.location.hash!=='#'+name)history.pushState(null,'','#'+name);
    Object.entries(views).forEach(([key,node])=>{if(node)node.hidden=key!==name;});
    window.scrollTo({top:0,behavior:'instant'});
  }
  document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>showView(button.dataset.view)));
  document.querySelectorAll('[data-guide]').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('[data-guide]').forEach(tab=>tab.classList.toggle('active',tab===button));
    document.querySelectorAll('.guide-section').forEach(section=>section.hidden=section.id!=='guide-'+button.dataset.guide);
  }));
  document.querySelectorAll('[data-practice]').forEach(button=>button.addEventListener('click',()=>{
    showView('simulator');
    const input=document.getElementById('commandInput');
    input.value=button.dataset.practice;
    if(!matchMedia('(max-width:899px), (max-height:550px) and (pointer:coarse)').matches)input.focus();
  }));
  window.addEventListener('popstate',()=>showView(routeView(),false));
  window.addEventListener('hashchange',()=>showView(routeView(),false));
  showView(routeView(),false);
})();
