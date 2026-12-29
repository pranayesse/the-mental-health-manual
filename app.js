const byId=id=>document.getElementById(id);
const progress=()=>byId('progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';
addEventListener('scroll',progress,{passive:true});
if(byId('filters')){
 const input=byId('search'), filters=byId('filters');
 filters.hidden=input.hidden=false;
 const shelf=byId('browse'),grid=document.querySelector('#guides .grid');
 const [back,range,next,all]=shelf.children;
 const cards=[...grid.children];
 let pages=1,page=0,expanded=false;
 const size=6;
 function filter(){
  const category=filters.querySelector('[aria-pressed=true]').textContent;
  const words=input.value.toLowerCase().trim().split(/\s+/);
  const matches=cards.filter(a=>(category==='All'||category===a.dataset.category)&&words.every(q=>(a.textContent.toLowerCase()+' '+a.dataset.search).includes(q)));
  const count=matches.length;
  pages=Math.ceil(count/size);
  if(page>=pages)page=0;
  const start=expanded?0:page*size,end=expanded?count:Math.min(start+size,count);
  const visible=new Set(matches.slice(start,end));
  cards.forEach(a=>a.hidden=!visible.has(a));
  byId('empty').hidden=count>0;
  shelf.hidden=count<=size;
  back.hidden=next.hidden=expanded;
  range.textContent=(start+1)+'–'+end+' of '+count;
  all.textContent=expanded?'Show six':'Show all';
  grid.classList.toggle('gallery',!expanded);
 }
 function move(delta){
  page+=delta;
  if(page<0)page=pages-1;
  filter();
 }
 back.onclick=()=>move(-1);
 next.onclick=()=>move(1);
 all.onclick=()=>{expanded=!expanded;page=0;filter()};
 let origin;
 grid.addEventListener('touchstart',e=>{origin=e.touches.length===1?e.touches[0]:null},{passive:true});
 grid.addEventListener('touchend',e=>{
  if(!origin||expanded||shelf.hidden)return;
  const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;
  if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy))move(dx<0?1:-1);
  origin=null;
 },{passive:true});
 filters.onclick=e=>{
  if(e.target.tagName!='BUTTON')return;
  for(const b of filters.children)b.setAttribute('aria-pressed',b===e.target);
  page=0;filter();
 };
 input.oninput=()=>{page=0;filter()};
 addEventListener('pageshow',filter);
}
for(const form of document.forms){
 const out=form.querySelector('output');
 form.hidden=false;
 form.onreset=form.onchange=()=>out.textContent='';
 form.onsubmit=e=>{
  e.preventDefault();
  const answers=[...new FormData(form).values()], score=answers.reduce((s,x)=>s+Number(x),0);
  const gad=answers.length===7, high=score>=(gad?10:3);
  out.textContent=(gad?'GAD-7 · '+score+'/21 · '+['Minimal','Mild','Moderate','Severe'][Math.min(3,Math.floor(score/5))]+' anxiety symptoms. ':'PHQ-2 · '+score+'/6 · '+(high?'At or above':'Below')+' the usual screening threshold of 3. ')+(high?'Arrange a fuller assessment with a healthcare professional. ':'A lower score can still miss difficulties. Seek help if symptoms affect your life. ')+'This score cannot diagnose you. For support in India, call 14416.';
  out.focus();
 };
 addEventListener('pagehide',()=>form.reset());
}
const button=byId('sound');
const AudioEngine=window.AudioContext||window.webkitAudioContext;
if(AudioEngine){
 const key='mental-health-manual:muted-v2';
 let ctx, muted=true;
 button.hidden=false;
 function updateSound(){
  const playing=ctx?.state==='running';
  button.setAttribute('aria-pressed',String(!!playing));
  const label=playing?'Sound on':muted?'Sound off':'Start sound';
  button.querySelector('span').textContent=label;
  button.title=playing?'Mute ambient sound':'Play ambient sound';
  button.setAttribute('aria-label',button.title);
 }
 function stopSound(){
  const old=ctx;
  ctx=null;
  if(old)old.close().catch(()=>{});
  updateSound();
 }
 function playSound(){
  if(muted||document.hidden||ctx?.state==='running')return;
  try{
   if(!ctx){
    ctx=new AudioEngine();
    ctx.onstatechange=updateSound;
    const master=ctx.createGain();
    master.gain.value=0;master.gain.linearRampToValueAtTime(.035,ctx.currentTime+2);master.connect(ctx.destination);
    [146.83,220,293.66,369.99,440,554.37].forEach((f,i)=>{
     const o=ctx.createOscillator(),g=ctx.createGain(),l=ctx.createOscillator(),depth=ctx.createGain();
     o.frequency.value=f;l.frequency.value=.022+i*.009;
     depth.gain.value=g.gain.value=.55/(1+i*.35);
     l.connect(depth).connect(g.gain);o.connect(g).connect(master);l.start();o.start();
    });
   }
   ctx.resume().then(updateSound,updateSound);
   updateSound();
  }catch{stopSound()}
 }
 function restoreSound(){
  try{muted=localStorage.getItem(key)!=='no'}catch{}
  if(muted||document.hidden)stopSound();
  else playSound();
 }
 button.onclick=()=>{
  muted=ctx?.state==='running';
  try{localStorage.setItem(key,muted?'yes':'no')}catch{}
  if(muted)stopSound();
  else playSound();
 };
 function unlock(event){
  if(!button.contains(event.target))playSound();
 }
 for(const type of ['click','keydown','touchend','pointerup']){
  document.addEventListener(type,unlock,{passive:true,capture:true});
 }
 addEventListener('pagehide',stopSound);
 addEventListener('pageshow',restoreSound);
 document.addEventListener('visibilitychange',restoreSound);
 restoreSound();
}
const person=document.querySelector('.person');
if(person){
 const panels=[...document.querySelectorAll('.maptext details')];
 panels.forEach((p,i)=>{
  const b=document.createElement('button');
  b.textContent=i+1;
  b.setAttribute('aria-label',p.querySelector('summary').textContent);
  b.setAttribute('aria-pressed',p.open);
  b.style.top=[12,34,49,63][i]+'%';
  b.style.left=i===3?'85%':'50%';
  person.append(b);
  b.onclick=()=>{for(const panel of panels)panel.open=panel===p};
  p.ontoggle=()=>{b.setAttribute('aria-pressed',p.open)};
 });
}
for(const box of document.querySelectorAll('.steps')){
 const flow=document.createElement('div');
 flow.className='flow';
 box.querySelector('label').after(flow);
 for(const step of box.querySelectorAll('.step')){
  const b=document.createElement('button');
  b.innerText=step.querySelector('summary').textContent.slice(3);
  b.setAttribute('aria-expanded',step.open);
  b.onclick=()=>{for(const child of box.querySelectorAll('.step'))child.open=child===step};
  step.ontoggle=()=>b.setAttribute('aria-expanded',step.open);
  flow.append(b);
 }
}

// Reveal an expandable section when a reader follows a deep link.
function openLinkedSection(){
 const section=document.getElementById(location.hash.slice(1));
 if(section?.tagName==='DETAILS'){
  section.open=true;
  section.scrollIntoView();
 }
}
addEventListener('hashchange',openLinkedSection);
openLinkedSection();
