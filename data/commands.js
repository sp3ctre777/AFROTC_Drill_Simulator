/* Single source of command metadata. Reference-reviewed is NOT execution-certified. */
(function(root){
  const source='https://static.e-publishing.af.mil/production/1/af_a1/publication/dafpam34-1203/dafpam34-1203.pdf';
  const normalize=s=>String(s).toLowerCase().replace(/[.,]/g,'').trim().replace(/\s+/g,' ');
  const rows=[
    ['fall-in-line','FALL IN',null,'FALL IN','4.3.1–4.3.1.4','prototype','Guide-first staging; exact CC/GB posts, collision routing and automatic dress/ready-front pending',['Flight, in three elements, line formation, FALL IN','Flight, FALL IN']],
    ['fall-in-column','FALL IN — Column',null,'FALL IN','4.3.1, 4.3.2','local-unverified','DAF initial assembly is line; direct column assembly needs applicable local authority',['Flight, in three elements, column formation, FALL IN']],
    ['fall-out','FALL OUT',null,'FALL OUT','3.3.1.4','legacy','Immediate area; urgency/rest zones are gameplay only',['Flight, FALL OUT']],
    ['cover','COVER',null,'COVER','4.4.2','legacy','Column/inverted column; reference person must not move'],
    ['dress-right','Dress Right, DRESS','Dress Right','DRESS','4.4.1.1, 4.4.1.4','planned','Line only; commander inspection and arm/head positions pending'],
    ['ready-front','Ready, FRONT','Ready','FRONT','4.4.1.4','planned','Alignment completion; do not add eyes-right context until supported'],
    ['attention','Flight, ATTENTION','Flight','ATTENTION','3.3.2','legacy','Preparatory command from rest requires parade rest; pose pending',['ATTENTION']],
    ['parade-rest','Parade, REST','Parade','REST','3.3.1.1','legacy','Role-specific guidon pose pending'],
    ['at-ease','AT EASE',null,'AT EASE','3.3.1.2','legacy','Right foot remains in place; artwork pending'],
    ['rest','REST',null,'REST','3.3.1.3','legacy','Right foot remains in place; artwork pending'],
    ['right-face','Right, FACE','Right','FACE','3.4.1, 4.2.5','legacy','Two counts; GB repositioning and footwork pending'],
    ['left-face','Left, FACE','Left','FACE','3.4.1','legacy','Two counts; GB positioning pending'],
    ['about-face','About, FACE','About','FACE','3.4.2','legacy','Two counts; pivot footwork pending'],
    ['present-arms','Present, ARMS','Present','ARMS','3.7','legacy','GB-specific movement pending'],
    ['order-arms','Order, ARMS','Order','ARMS','3.7','legacy','GB-specific movement pending'],
    ['forward','Forward, MARCH','Forward','MARCH','3.10.1, 3.12.3','legacy','Left foot from halt; mark-time resume transition implemented; physical footwork pending'],
    ['halt','Flight, HALT','Flight','HALT','3.10.2, 3.12.2','legacy','Either foot; final step and closure modeled; animation pending'],
    ['mark-time','Mark Time, MARCH','Mark Time','MARCH','3.12.1–3.12.3','legacy','Either foot while marching; final step and closure modeled; animation pending'],
    ['right-flank','Right Flank, MARCH','Right Flank','MARCH','3.17, 4.2.6','legacy','Right heel; step/pivot/step-off validation pending'],
    ['left-flank','Left Flank, MARCH','Left Flank','MARCH','3.17, 4.2.6','legacy','Left heel; step/pivot/step-off validation pending'],
    ['rear','To the Rear, MARCH','To the Rear','MARCH','3.16, 4.2.6','prototype','Right heel; 12-inch steps and full-count pivot modeled; individual footwork not certified'],
    ['column-right','Column Right, MARCH','Column Right','MARCH','4.11.1, 4.11.3–4.11.4','prototype','Normal-column three-file path and half-step prototype; exact guide/CC posts and interval unverified'],
    ['column-left','Column Left, MARCH','Column Left','MARCH','4.11.1, 4.11.3–4.11.4','prototype','Normal-column three-file path and half-step prototype; exact guide/CC posts and interval unverified']
  ];
  const commands=Object.freeze(rows.map(([id,label,prep,execution,section,status,note,aliases=[]])=>Object.freeze({id,label,prep,execution,section,status,note,source,aliases:Object.freeze(aliases),certified:false})));
  const find=raw=>commands.find(c=>[c.label,...c.aliases].some(x=>normalize(x)===normalize(raw)))||null;
  const foot=(c,movement)=> movement==='Halted'?null:({forward:'left',halt:'either','mark-time':'either','right-flank':'right','left-flank':'left',rear:'right','column-right':'right','column-left':'left'}[c.id]||null);
  const canonical=c=>c.id==='fall-in-line'?'Flight, in three elements, line formation, FALL IN':c.id==='fall-in-column'?'Flight, in three elements, column formation, FALL IN':c.label;
  const api=Object.freeze({commands,find,foot,canonical,normalize,source});
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DrillCommands=api;
})(globalThis);
