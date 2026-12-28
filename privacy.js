(()=>{
 const key='mental-health-manual:analytics-v1';
 const panel=document.getElementById('privacy');
 const manage=document.getElementById('manage');
 const group=document.body.dataset.count;
 let frame;
 function read(){
  try{return localStorage.getItem(key)}catch{return 'no'}
 }
 function sync(){
  const choice=read();
  const allowed=group==='home'||group==='reading';
  panel.hidden=!!choice||!allowed;
  if(!panel.hidden)document.querySelector('.hero,.intro')?.after(panel);
  manage.hidden=!panel.hidden;
  if(choice!=='yes'||!allowed){
   frame?.remove();
   frame=null;
  }else if(!frame){
   frame=document.createElement('iframe');
   frame.hidden=true;
   frame.title='Optional visit count';
   frame.referrerPolicy='no-referrer';
   frame.src='measure.html?v=4&section='+group;
   document.body.append(frame);
  }
 }
 manage.onclick=()=>{
  manage.before(panel);
  panel.hidden=false;
  manage.hidden=true;
  document.getElementById('no').focus();
 };
 for(const value of ['yes','no']){
  document.getElementById(value).onclick=()=>{
   try{localStorage.setItem(key,value)}catch{}
   sync();
   manage.focus();
  };
 }
 addEventListener('storage',sync);
 addEventListener('pageshow',sync);
 sync();
})();
