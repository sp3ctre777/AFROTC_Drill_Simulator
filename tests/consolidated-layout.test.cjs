const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('home modes route to existing four trainers without new views',()=>{
 const js=read('ui/alpha2-layout.js');assert.match(js,/\['Flight Simulator','Quick Fire Drill','Cadence Trainer','Guidon Bearer Trainer'\]/);assert.match(js,/original\.click\(\);tabs\[i\]\.click\(\)/);
});
test('commands overlay uses shared guide content and independent drawer state',()=>{
 const js=read('ui/alpha2-layout.js'),guide=read('ui/guide-preview.js'),css=read('styles/layer-28.css');assert.match(js,/AlphaGuideCommands\.mount/);assert.match(guide,/commandList\.filter/);assert.match(js,/drawer\.classList\.toggle\('closed',!open\)/);assert.match(css,/#simulatorView #hud361rail\{position:fixed/);assert.match(css,/overscroll-behavior-y:none/);assert.match(css,/html,body\{background:#080e17/);
});
test('Phantom uses pointer hover while retaining tap and existing blur',()=>{
 const js=read('ui/phantom-navigation.js');assert.match(js,/pointerType==='mouse'&&matchMedia/);assert.match(js,/handle\.onclick=\(\)=>setOpen\(!open\)/);assert.match(read('styles/layer-15.css'),/backdrop-filter:blur\(22px\)/);
});
test('guide does not replace the simulator command registry with stale embedded metadata',()=>{
 const guide=read('ui/guide-preview.js');assert.doesNotMatch(guide,/root\.DrillCommands\s*=/);assert.match(guide,/DrillCommands\.commands/);
 const registry=require('../data/commands.js');
 for(const id of ['rear','column-right','column-left'])assert.equal(registry.commands.find(c=>c.id===id).status,'prototype');
});
