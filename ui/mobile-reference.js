
(function(){
 const sidebar=document.querySelector('#simulatorView aside.panel');
 if(!sidebar)return;
 const headings=Array.from(sidebar.querySelectorAll(':scope > h2')).slice(0,2);
 headings.forEach((heading,i)=>{
 const content=heading.nextElementSibling;
 if(!content)return;
 heading.classList.add('mobile-ref-heading');
 const button=document.createElement('button');
 button.type='button';button.className='mobile-ref-toggle';
 button.setAttribute('aria-expanded','false');
 content.id='mobile-reference-'+i;content.classList.add('mobile-ref-content');
 button.setAttribute('aria-controls',content.id);
 const label=document.createElement('span');label.textContent=i===0?'Personnel':'Command reference';
 const arrow=document.createElement('span');arrow.textContent='⌄';arrow.setAttribute('aria-hidden','true');
 button.append(label,arrow);heading.after(button);
 button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));arrow.textContent=open?'⌃':'⌄';});
 });
})();
