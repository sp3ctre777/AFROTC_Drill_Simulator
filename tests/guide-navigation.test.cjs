const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('Drill Guide shortcut and return share existing navigation; no flight reconstruction',()=>{
 const views=Object.fromEntries(['home','simulator','guide'].map(n=>[n,{hidden:n!=='simulator'}]));
 const makeButton=n=>({dataset:{view:n},addEventListener(type,fn){this.fn=fn},click(){this.fn()}});
 const guide=makeButton('guide'),back=makeButton('simulator');
 const commandInput={value:'Left, FACE'},flight={angle:270,formation:'invertedColumn',movement:'Halted'};
 const before=JSON.stringify(flight);
 const context={document:{getElementById:id=>id==='commandInput'?commandInput:views[id.replace('View','')],querySelectorAll:s=>s==='[data-view]'?[guide,back]:[]},window:{location:{hash:'#simulator'},scrollTo(){},addEventListener(){}},history:{pushState(a,b,hash){context.window.location.hash=hash}},flight};
 vm.runInNewContext(read('ui/navigation.js'),context);
 guide.click();assert.equal(views.guide.hidden,false);assert.equal(views.simulator.hidden,true);
 back.click();assert.equal(views.guide.hidden,true);assert.equal(views.simulator.hidden,false);
 assert.equal(JSON.stringify(flight),before);assert.equal(commandInput.value,'Left, FACE');
 assert.equal(context.window.location.hash,'#simulator');
});
test('shortcut uses existing HUD, guide route and mobile touch sizing',()=>{
 const hud=read('ui/hud-layout.js'),html=read('index.html'),css=read('styles/layer-27.css');
 assert.match(hud,/id="openDrillGuide" data-action="guide"/);
 assert.match(hud,/homeView'\)\.querySelector\('\[data-view="guide"\]'/);
 assert.match(hud,/guide\.click\(\)/);
 assert.match(html,/id="returnToSimulator"[^>]*data-view="simulator"/);
 assert.match(css,/mobile-layout #openDrillGuide\{min-height:44px;touch-action:manipulation\}/);
});
