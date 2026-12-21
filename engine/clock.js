
(()=>{let last=0;function frame(t){const dt=last?Math.min(100,t-last):0;last=t;if(!document.hidden){advanceMarchClock(dt);paintWorld();}requestAnimationFrame(frame);}requestAnimationFrame(frame);})();
