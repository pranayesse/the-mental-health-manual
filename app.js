const byId=id=>document.getElementById(id);
const progress=()=>byId('progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';
addEventListener('scroll',progress,{passive:true});
if(byId('filters')){
 const input=byId('search'), filters=byId('filters');
 filters.hidden=input.hidden=false;
 function filter(){
  let count=0,category=filters.querySelector('[aria-pressed=true]').textContent;
  for(const a of document.querySelectorAll('.card')){
   a.hidden=(category!='All'&&category!=a.dataset.category)||!input.value.toLowerCase().trim().split(/\s+/).every(q=>(a.textContent.toLowerCase()+' '+a.dataset.search).includes(q));
   if(!a.hidden) count++;
  }
  byId('empty').hidden=count>0;
 }
 filters.onclick=e=>{
  if(e.target.tagName!='BUTTON')return;
  for(const b of filters.children)b.setAttribute('aria-pressed',b===e.target);
  filter();
 };
 input.oninput=filter;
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
let ctx;
if(window.AudioContext || window.webkitAudioContext)button.hidden=false;
button.onclick=async()=>{
 if(ctx){ctx.close();ctx=null}
 else {
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  const master=ctx.createGain();
  master.gain.value=0;master.gain.linearRampToValueAtTime(.035,ctx.currentTime+2);master.connect(ctx.destination);
  [146.83,220,293.66,369.99,440,554.37].forEach((f,i)=>{
   const o=ctx.createOscillator(),g=ctx.createGain(),l=ctx.createOscillator(),depth=ctx.createGain();
   o.frequency.value=f;l.frequency.value=.022+i*.009;
   depth.gain.value=g.gain.value=.55/(1+i*.35);
   l.connect(depth).connect(g.gain);o.connect(g).connect(master);l.start();o.start();
  });
  ctx.resume();
 }
 button.setAttribute('aria-pressed',!!ctx);
 button.querySelector('span').textContent=ctx?'Sound on':'Sound off';
};
addEventListener('pagehide',()=>{if(ctx)button.click()});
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
