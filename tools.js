(()=>{
 const $=id=>document.getElementById(id);
 let elapsed=0,start=0,timer=null;
 function pause(){
  if(timer===null)return;
  clearInterval(timer);
  timer=null;
  $('cue').textContent='Paused';
  $('breathe').textContent='Resume';
 }
 function reset(done=false){
  pause();
  elapsed=0;
  $('clock').textContent=done?'0:00':'1:00';
  $('sun').style.transform='';
  $('cue').textContent=done?'All done':'Ready?';
  $('breathe').textContent=done?'Go again':'Start breathing';
  $('stop').hidden=true;
 }
 function tick(){
  elapsed=(performance.now()-start)/1000;
  if(elapsed>=60)return reset(true);
  const left=Math.ceil(60-elapsed);
  $('clock').textContent=left===60?'1:00':'0:'+String(left).padStart(2,'0');
  const cue=elapsed%10<5?'Breathe in':'Breathe out';
  if($('cue').textContent!==cue)$('cue').textContent=cue;
  $('sun').style.transform='scale('+(1.25-.25*Math.cos(elapsed*Math.PI/5))+')';
 }
 $('breathe').onclick=()=>{
  if(timer!==null)return pause();
  start=performance.now()-elapsed*1000;
  $('breathe').textContent='Pause';
  $('stop').hidden=false;
  timer=setInterval(tick,60);
  tick();
 };
 $('stop').onclick=()=>reset();
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 const senses=[
  ['see','A shadow on a wall, a colour, a leaf outside.'],
  ['feel','Your feet on the floor or the fabric at your wrist.'],
  ['hear','A ceiling fan, a voice or a distant vehicle.'],
  ['smell','Soap on your hands or tea nearby. You can recall a familiar scent.'],
  ['taste','A sip of water or the memory of a favourite fruit.']
 ];
 let index=0;
 function draw(){
  const count=5-index;
  $('dots').replaceChildren();
  $('step').textContent=count?'Step '+(index+1)+' of 5':'Finished';
  $('sense').textContent=count?count+(count===1?' thing':' things')+' you can '+senses[index][0]:'Take a moment.';
  $('hint').textContent=count?senses[index][1]:'Notice how you feel now. You can finish here or repeat the exercise.';
  $('nextSense').textContent=count>1?'Next sense':count?'Finish':'Try again';
  $('restart').hidden=!count;
  for(let n=1;n<=count;n++){
   const dot=document.createElement('button');
   dot.setAttribute('aria-label','Observation '+n);
   dot.setAttribute('aria-pressed','false');
   dot.onclick=()=>{
    const on=dot.getAttribute('aria-pressed')!=='true';
    dot.setAttribute('aria-pressed',String(on));
    dot.textContent=on?'✓':'';
   };
   $('dots').append(dot);
  }
 }
 $('nextSense').onclick=()=>{index=(index+1)%6;draw()};
 $('restart').onclick=()=>{index=0;draw()};
 draw();
 const first=['Hey, I’ve been having a rough few days.','There’s something I’d like to talk about privately. I’ve been struggling lately.','I’ve been quieter lately and I want to let you in on what’s going on.','I’m having a difficult week and could use a little support.'];
 const last=['Could you listen for a bit? I don’t need advice just yet.','I’d like to see a doctor. Would you be able to come with me?','I need some quiet time today. Can I get back to you when I’m ready?','Would you mind checking in with me tomorrow? Even a short message would help.'];
 function draft(){
  $('draft').textContent=first[$('personTo').selectedIndex]+' '+last[$('askFor').selectedIndex];
  $('copied').textContent='Copying puts the text on your device’s clipboard.';
 }
 $('personTo').onchange=$('askFor').onchange=draft;
 draft();
 $('copyDraft').onclick=async()=>{
  try{
   await navigator.clipboard.writeText($('draft').textContent);
   $('copied').textContent='Copied. Paste and edit it wherever you like.';
  }catch{
   const range=document.createRange();
   range.selectNodeContents($('draft'));
   const selection=getSelection();
   selection.removeAllRanges();
   selection.addRange(range);
   $('copied').textContent='Use your device’s Copy command on the selected text.';
  }
 };
 const boxes=[...$('prepare').querySelectorAll('input')];
 const update=()=>$('progressVisit').textContent=boxes.filter(b=>b.checked).length+' of '+boxes.length+' prepared';
 $('prepare').onchange=update;
 $('printVisit').onclick=()=>window.print();
 $('clearVisit').onclick=()=>{boxes.forEach(b=>b.checked=false);update()};
 update();
 addEventListener('pagehide',()=>{
  reset();index=0;draw();
  $('personTo').selectedIndex=$('askFor').selectedIndex=0;draft();
  $('clearVisit').click();
 });
 const tiles=[...document.querySelectorAll('.mosaic a')];
 const panels=tiles.map(a=>document.querySelector(a.hash));
 let active=-1;
 function showPanel(){
  const idx=tiles.findIndex(a=>a.hash===location.hash);
  const last=active;
  active=idx;
  if(idx!==0)pause();
  $('shelf').hidden=idx!==-1;
  $('toolnav').hidden=idx===-1;
  document.querySelector('.kit-pair').hidden=idx!==0&&idx!==1;
  panels.forEach((node,i)=>node.hidden=i!==idx);
  if(idx!==-1){
   $('position').textContent=(idx+1)+' / '+tiles.length;
   $('prevTool').href=tiles[(idx+tiles.length-1)%tiles.length].hash;
   $('nextTool').href=tiles[(idx+1)%tiles.length].hash;
   const heading=panels[idx].querySelector('h2');
   heading.tabIndex=-1;
   heading.focus({preventScroll:true});
  }else if(last!==-1)tiles[last].focus({preventScroll:true});
  if(idx!==-1||last!==-1)window.scrollTo(0,0);
 }
 $('surprise').hidden=false;
 $('surprise').onclick=()=>{location.hash=tiles[Math.floor(Math.random()*tiles.length)].hash};
 addEventListener('hashchange',showPanel);
 addEventListener('keydown',event=>{
  if(active!==-1&&event.key==='Escape'&&!event.defaultPrevented&&event.target.tagName!=='SELECT')location.hash='shelf';
 });
 const types=['Read','Listen','Read Listen Practise','Practise','Practise','Read'];
 $('booktypes').hidden=false;
 $('booktypes').onclick=event=>{
  const btn=event.target.closest('button');
  if(!btn)return;
  for(const b of $('booktypes').children)b.setAttribute('aria-pressed',b===btn);
  document.querySelectorAll('.books a').forEach((a,i)=>a.hidden=btn.textContent!=='All'&&!types[i].includes(btn.textContent));
 };
 showPanel();
})();
