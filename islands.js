// A decorative egret and shoal follow the reader around each group of islands.
(()=>{
const map=document.querySelector('.mosaic.world, #guides .grid');
if(!map)return;
const home=map.classList.contains('grid');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const nodes=[...map.children];
if(home){map.classList.add('world');const info=document.createElement('small');info.className='instructions';info.textContent='Tap an island to move the egret. Select a title to read.';map.before(info)}
const canvas=document.createElement('canvas');
canvas.setAttribute('aria-hidden','true');
const pen=canvas.getContext('2d');
const bird=document.createElement('div');
bird.className='guide-bird';
bird.setAttribute('aria-hidden','true');
bird.innerHTML='<svg viewBox="0 0 80 72" fill="#fffef0" stroke="#27453e" stroke-linejoin="round" stroke-width="1.6"><path d="M35 47l-6 17h-9m24-18-5 17h-7" fill="none" stroke-width="2.4"/><path d="M57 11l21 6-22 1Z" fill="#ed9d32"/><path d="M8 50q4-15 26-17C24 17 40 4 52 6c10 1 13 16 0 15C34 18 58 32 50 43Q43 57 8 50Z"/><path class="wing" d="M39 35Q23 22 4 47q30 6 35-12Z" fill="#f1f2dc"/><circle cx="53" cy="12" r="2" fill="#1a382c"/></svg>';
const trail=document.createElementNS('http://www.w3.org/2000/svg','svg');
trail.setAttribute('aria-hidden','true');
trail.classList.add('water-route');
trail.innerHTML='<path fill="none" stroke="#fff9d2" stroke-width="2.7" stroke-dasharray="3 10" stroke-linecap="round"/>';
map.append(canvas,trail,bird);
let active,visible=[],w=0,h=0,t=0,frame=0,last=0,onscreen=false;
let ripples=[],sparkles=[],target=null;
const fish=Array.from({length:7},(_,n)=>({x:0,y:0,a:n,speed:0.6+n*.08}));
function world(){return !home||map.classList.contains('gallery')}
function center(tile){
 const rect=tile.getBoundingClientRect(),box=map.getBoundingClientRect();
 return {x:rect.left-box.left+rect.width/2,y:rect.top-box.top+rect.height*.45};
}
function land(tile,instant=false){
 if(!tile||!world())return;
 const {x,y}=center(tile);
 const dx=tile.clientWidth*.23;
 const side=x>w*.65?-1:1;
 const tx=x+dx*side,ty=y-tile.clientHeight*.21;
 if(!instant&&!reduced.matches&&active!==tile){
  const box=map.getBoundingClientRect(),old=bird.getBoundingClientRect();
  const sx=old.left+old.width/2-box.left-tx,sy=old.top+old.height/2-box.top-ty;
  bird.getAnimations().forEach(a=>a.cancel());
  bird.animate([{transform:'translate('+sx+'px,'+sy+'px)'},{transform:'translate('+sx/2+'px,'+(sy/2-40)+'px) scale(1.23)'},{transform:'translate(0,0)'}],{duration:540,easing:'ease-in-out'});
  bird.classList.remove('flying');void bird.offsetWidth;bird.classList.add('flying');
 }
 bird.style.left=tx+'px';bird.style.top=ty+'px';
 bird.firstChild.style.transform='scaleX('+(-side)+')';
 active?.classList.remove('landed');
 active=tile;
 tile.classList.add('landed');
}
function layout(){
 if(!world()||!map.clientWidth)return;
 visible=nodes.filter(a=>!a.hidden);
 if(!visible.length)return;
 w=map.clientWidth;h=map.clientHeight;
 const ratio=Math.min(2,devicePixelRatio);
 canvas.width=w*ratio;canvas.height=h*ratio;
 pen.setTransform(ratio,0,0,ratio,0,0);
 const cols=innerWidth<=650?2:3;
 const stops=[];
 for(let i=0;i<visible.length;i+=cols){
  const row=visible.slice(i,i+cols);
  stops.push(...((i/cols)%2?row.reverse():row));
 }
 const points=stops.map(center);
 trail.firstChild.setAttribute('d',points.map(({x,y},i)=>{
  if(!i)return 'M '+x+' '+y;
  const prev=points[i-1],vertical=Math.abs(x-prev.x)<1;
  const cx=(x+prev.x)/2+(vertical?(x<w/2?-1:1)*w*.22:0);
  const cy=(y+prev.y)/2+(vertical?0:(i%2?36:-36));
  return 'Q '+cx+' '+cy+' '+x+' '+y;
 }).join(' '));
 fish.forEach((f,i)=>{f.x=w*(i+.5)/7;f.y=h*(i%2?.52:.3)});
 land(visible.includes(active)?active:visible[0],true);
 draw(0);
 run();
}
function splash(x,y){
 if(reduced.matches)return;
 ripples.push({x,y,age:0});
 for(let k=0;k<10;k++)sparkles.push({x,y,vx:Math.random()*5-2.5,vy:-1-Math.random()*4,age:0});
 target={x,y,age:0};
}
function draw(delta){
 t+=delta;
 pen.clearRect(0,0,w,h);
 if(target&&(target.age+=delta)>180)target=null;
 for(let i=0;i<fish.length;i++){
  const f=fish[i],u=target?target.x+Math.cos(i)*27:w*(.5+.46*Math.cos(t*.004+i*4)),v=target?target.y+Math.sin(i)*24:h*(.5+.44*Math.sin(t*.006+i*2));
  const diff=Math.atan2(v-f.y,u-f.x)-f.a;
  f.a+=Math.atan2(Math.sin(diff),Math.cos(diff))*.055*delta;
  const speed=f.speed*delta*(target?2.3:1);
  f.x+=Math.cos(f.a)*speed;f.y+=Math.sin(f.a)*speed;
  pen.save();pen.translate(f.x,f.y);pen.rotate(f.a);
  pen.globalAlpha=.74;
  pen.fillStyle=i%2?'#ed9653':'#fff2c1';
  pen.beginPath();pen.ellipse(0,0,9,3.3,0,0,Math.PI*2);pen.fill();
  pen.rotate(Math.sin(t*.14+i)*.26);
  pen.beginPath();pen.moveTo(-6,0);pen.lineTo(-14,4);pen.lineTo(-13,-4);pen.fill();
  pen.fillStyle='#ca6337';pen.beginPath();pen.arc(4,0,2.5,0,Math.PI*2);pen.fill();
  pen.restore();
 }
 for(const r of ripples){
  r.age+=delta;
  pen.strokeStyle='rgba(255,255,220,'+Math.max(0,1-r.age/50)+')';
  for(const scale of [1,1.55]){
   pen.beginPath();pen.ellipse(r.x,r.y,scale*r.age,scale*r.age*.53,0,0,2*Math.PI);pen.stroke()
  }
 }
 ripples=ripples.filter(r=>r.age<50);
 for(const s of sparkles){
  s.age+=delta;s.x+=s.vx*delta;s.y+=s.vy*delta;s.vy+=.12*delta;
  pen.save();pen.translate(s.x,s.y);pen.rotate(.785);pen.fillStyle='#fff5a5';const size=Math.max(0,5-s.age/8);pen.fillRect(-size/2,-size/2,size,size);pen.restore();
 }
 sparkles=sparkles.filter(s=>s.age<40);
}
function run(now=0){
 if(frame||!onscreen||document.hidden||!world()||reduced.matches||!w)return;
 if(now-last>32){draw(Math.min(3,(now-last)/16.67));last=now}
 frame=requestAnimationFrame(ts=>{frame=0;run(ts)});
}
map.addEventListener('pointerdown',event=>{
 const box=map.getBoundingClientRect();
 if(world())splash(event.clientX-box.left,event.clientY-box.top);
});
for(const tile of nodes){
 if(home){
  const img=document.createElement('img');
  img.alt='';img.className='mini';img.loading='lazy';
  img.src='g'+tile.dataset.isle+'.webp';
  tile.append(img);
 }
 tile.addEventListener('focus',()=>land(tile));
 tile.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')land(tile)});
 tile.addEventListener('click',event=>{
  if(!world()||event.detail===0||event.metaKey||event.ctrlKey||event.shiftKey)return;
  if(event.target.tagName==='IMG'||event.target===tile){
   event.preventDefault();event.stopPropagation();
   land(tile);
   tile.classList.remove('bounce');void tile.offsetWidth;tile.classList.add('bounce');
  }
 },true);
}
new ResizeObserver(layout).observe(map);
new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;if(onscreen){layout();run()}}).observe(map);
if(home)new MutationObserver(layout).observe(map,{subtree:true,attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',()=>run());
reduced.addEventListener('change',layout);
layout();
})();
