let pendingTurn=0;
function turnPage(render,last){
 const root=document.documentElement;
 const epoch=++pendingTurn;
 const id=location.hash.slice(2).split('/')[0];
 const main=document.querySelector('#lettura');
 if(!main||id===last||root.dataset.still==='yes'||matchMedia('(prefers-reduced-motion: reduce)').matches){
  root.removeAttribute('data-turning');render();return;
 }
 root.setAttribute('data-turning','');
 const fade=main.animate([{opacity:1},{opacity:0}],{duration:115,easing:'ease-in',fill:'forwards'});
 fade.finished.catch(()=>{}).then(()=>{
  if(epoch!==pendingTurn)return;
  render();
  requestAnimationFrame(()=>{
   if(epoch!==pendingTurn)return;
   root.removeAttribute('data-turning');
   document.querySelector('#lettura')?.animate([{opacity:0},{opacity:1}],{duration:215,easing:'ease-out'});
   window.dispatchEvent(new Event('lumina-motion'));
  });
 });
}
// Apertura. La navigazione segue i pixel percorsi, senza catturare la rotellina.
function headerRetreat(previous,dy,y,height,locked){
 return locked?0:Math.min(height,Math.max(0,y),Math.max(0,previous+dy));
}
function mountDirection({signal,reduced,preference,sprites}){
 const on=(el,type,fn,opts={})=>el.addEventListener(type,fn,{passive:true,signal,...opts});
 const header=$('header'), home=$('.hero'), trail=$('.trail');
 let y0=scrollY,offset=0,raf=0;
 const els=all('.hero,.splash,.vista,.continue,.sky,.portrait,.wide,.chronicle,.discover,.tale section');
 const active=new Set();
 const watch=new IntersectionObserver(events=>{
  for(const entry of events){
   const el=entry.target;
   if(entry.isIntersecting){
    active.add(el);el.classList.add('inFilm');
   }else active.delete(el);
  }
  schedule();
 },{rootMargin:'5% 0px'});
 for(const el of els)watch.observe(el);
 function draw(){
  raf=0;
  if(signal.aborted)return;
  const h=innerHeight,y=Math.max(scrollY,0),delta=y-y0;
  y0=y;
  const height=header.offsetHeight;
  const locked=reduced.matches||header.classList.contains('open')||header.matches(':focus-within')||!!$('#sub:not([hidden])')||document.body.dataset.page==='prologo';
  offset=headerRetreat(offset,delta,y,height,locked);
  header.style.setProperty('--retreat',-offset+'px');
  if(trail)trail.style.setProperty('--line',Math.min(1,Math.max(0,(y+h*.24)/Math.max(1,$('.descentBook').offsetHeight-h*.5))));
  for(const el of active){
   const r=el.getBoundingClientRect();
   if(!r.height)continue;
   const clamp=v=>Math.min(1,Math.max(0,v));
   const phase=clamp((h-r.top)/(h+r.height));
   const exit=clamp(-r.top/r.height);
   const shift=reduced.matches?0:el===home?Math.min(90,r.height*.135)*exit:
    (phase-.5)*Math.min(90,r.height*.13);
   el.style.setProperty('--drift',shift.toFixed(2)+'px');
   el.style.setProperty('--turn',((phase-.5)*68).toFixed(2)+'deg');
   if(el===home||el.matches('.vista,.splash')){
    el.style.setProperty('--ink',reduced.matches?0:(exit*exit*.84).toFixed(3));
    el.style.setProperty('--out',reduced.matches?1:(1-clamp((exit-.18)/.5)).toFixed(3));
    el.style.setProperty('--rise',reduced.matches?'0px': -exit*46+'px');
   }
  }
 }
 function schedule(){if(!signal.aborted&&!raf)raf=requestAnimationFrame(draw)}
 on(window,'scroll',schedule);on(window,'resize',schedule);on(window,'pageshow',schedule);
 on(header,'focusin',()=>{offset=0;schedule()});on(header,'focusout',schedule);
 on(window,'lumina-motion',schedule);on(preference,'change',schedule);
 on(document,'keydown',e=>{if(e.key==='Tab'){offset=0;schedule()}});
 on(signal,'abort',()=>{watch.disconnect();cancelAnimationFrame(raf)});
 draw();
 if(home)mountGallery(home,{on,signal,reduced,preference,sprites});
 drawTracery(on,reduced);
}
function mountGallery(home,{on,signal,reduced,preference,sprites}){
 const thumbs=all('[data-scene]'),stage=$('.stage'),photo=stage.querySelector('.back');
 const bar=$('.sceneNav'),caption=$('.currentScene'),sub=$('.intro .subline'),copy=$('.intro p'),cta=$('.intro .gold');
 const slides=[
  {chapter:sub.textContent,line:copy.textContent,name:cta.textContent,target:'introduzione',scene:'xandria',anchor:'trono'},
  {chapter:'Le terre selvagge',line:'Le guide del nord attraversano il Gelo Silente al buio. Sotto il ghiaccio, la serpe del lago segue la luce delle lanterne.',name:'Esplora il Gelo Silente',target:'gelo'},
  {chapter:'La magia di Xandria',line:'Quando piove, sopra i tetti appare la tela che sorregge la Torre Capovolta. La Filatrice sente ogni passo sui suoi fili.',name:'Scopri la torre',target:'sarti'},
  {chapter:'Giocare con le parole',line:'Scrivi le azioni del tuo personaggio. Esplora il Reame da solo o unisciti ad altri giocatori per una spedizione.',name:'Come si gioca',target:'gioco',scene:'xandria',anchor:'abisso'}
 ];
 const duration=8500;
 const icon=(path)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
 const left=icon('M15 5l-7 7 7 7'),right=icon('M9 5l7 7-7 7'),pause=icon('M9 6v12m6-12v12'),play=icon('M7 5l11 7-11 7Z');
 const controls=document.createElement('div');controls.className='reelTools';
 controls.innerHTML='<button class="reelBack" aria-label="Scena precedente">'+left+'</button><button class="reelClock"><svg viewBox="0 0 40 40" class="clockRing" aria-hidden="true"><circle cx="20" cy="20" r="18" pathLength="100"/></svg><span></span></button><button class="reelNext" aria-label="Scena successiva">'+right+'</button>';
 bar.insertBefore(controls,bar.firstChild);
 const clock=$('.reelClock'),arc=clock.querySelector('circle');
 const picLabel=document.createElement('span');picLabel.className='reelStatus';picLabel.setAttribute('role','status');home.append(picLabel);
 home.setAttribute('aria-roledescription','carosello');home.setAttribute('aria-label','Scene di Lumina');
 caption.setAttribute('aria-live','off');
 const url=(page,id='')=>offline?'#/'+page+(id?'/'+id:''):page+'.html'+(id?'#'+id:'');
 const progress=document.createElement('i');progress.className='reelTrack';progress.setAttribute('aria-hidden','true');bar.append(progress);
 let current=0,wanted=0,serial=0,elapsed=0,frame=0,last=0,onscreen=false,waiting=false,manual=false,forcePlay=false,swipe=null;
 const stopped=()=>manual||(reduced.matches&&!forcePlay);
 const held=()=>!onscreen||document.hidden||!!$('dialog[open]')||!!$('header.open')||!!$('#sub:not([hidden])')||
  !!home.querySelector('.intro :focus,.caption :focus')||!!swipe;
 function meter(){
  const ratio=Math.min(1,elapsed/duration);
  arc.style.strokeDashoffset=String(100-100*ratio);
  progress.style.transform='scaleX('+ratio+')';
 }
 function refresh(){
  const label=stopped()?'Avvia lo scorrimento delle scene':'Pausa scorrimento delle scene';
  clock.setAttribute('aria-label',label);clock.title=label;
  clock.querySelector('span').innerHTML=stopped()?play:pause;
  clock.classList.toggle('paused',stopped());
  caption.setAttribute('aria-live',stopped()?'polite':'off');
  wake();
 }
 function tick(time){
  frame=0;
  if(signal.aborted||stopped()||document.hidden||!onscreen||waiting){last=0;return}
  if(!held()&&last)elapsed+=Math.min(1000,time-last);
  last=time;meter();
  if(elapsed>=duration){change(current+1,false);return}
  frame=requestAnimationFrame(tick);
 }
 function wake(){
  last=0;
  if(!frame&&!signal.aborted&&!stopped()&&onscreen&&!document.hidden&&!waiting)frame=requestAnimationFrame(tick);
 }
 function applyText(i,animated){
  const {chapter,line,name,target,scene=target,anchor}=slides[i];
  sub.textContent=chapter;copy.textContent=line;cta.textContent=name;
  cta.setAttribute('href',url(target));
  caption.setAttribute('href',url(scene,anchor));caption.textContent=thumbs[i].title;
  if(animated){
   for(const [j,el] of [sub,copy,cta].entries()){
    el.getAnimations().forEach(anim=>anim.cancel());
    el.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:560,delay:j*70,fill:'backwards',easing:'cubic-bezier(.15,.64,.2,1)'});
   }
  }
 }
 function preload(i){const p=thumbs[(i+1)%thumbs.length].querySelector('img');p.loading='eager'}
 async function change(n,user=true){
  wanted=(n+thumbs.length)%thumbs.length;
  const i=wanted,ticket=++serial;
  elapsed=0;last=0;meter();
  waiting=true;
  const btn=thumbs[i],next=btn.querySelector('img');
  next.loading='eager';
  try{await next.decode()}catch{if(!next.naturalWidth){if(ticket===serial){waiting=false;wanted=current;wake()}return}}
  if(ticket!==serial||signal.aborted)return;
  waiting=false;
  if(!user&&(stopped()||held())){wanted=current;wake();return}
  if(current!==i){
   stage.querySelector('.outgoing')?.remove();
   if(!reduced.matches){
    const old=photo.cloneNode(false);old.alt='';old.className='outgoing';
    old.style.objectPosition=getComputedStyle(photo).objectPosition;
    stage.append(old);
    old.animate([{opacity:1},{opacity:.83,offset:.34},{opacity:0}],{duration:1350,fill:'forwards',easing:'cubic-bezier(.31,.1,.17,1)'}).onfinish=()=>old.remove();
   }
   photo.src=next.src;photo.alt=next.alt;stage.dataset.art=btn.dataset.scene;
   current=i;
   const field=sprites.get(home);if(field)field.art=btn.dataset.scene;
   applyText(i,!reduced.matches);
   thumbs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  }
  if(user)picLabel.textContent='Scena '+(i+1)+' di '+slides.length+'. '+btn.title;
  preload(i);wake();
 }
 clock.onclick=()=>{const was=stopped();manual=!was;forcePlay=was&&reduced.matches;refresh()};
 $('.reelBack').onclick=()=>change(wanted-1);
 $('.reelNext').onclick=()=>change(wanted+1);
 thumbs.forEach((btn,i)=>btn.onclick=()=>change(i));
 on(home,'keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();const n=(wanted+(e.key==='ArrowRight'?1:-1)+thumbs.length)%thumbs.length;
  if(e.target.closest('[data-scene]'))thumbs[n].focus({preventScroll:true});
  change(n);
 },{passive:false});
 on(home,'touchstart',e=>{
  swipe=e.touches.length===1&&!e.target.closest('button,a')?[e.touches[0].clientX,e.touches[0].clientY]:null;
 });
 on(home,'touchcancel',()=>{swipe=null});
 on(home,'touchend',e=>{
  if(!swipe)return;
  const dx=e.changedTouches[0].clientX-swipe[0],dy=e.changedTouches[0].clientY-swipe[1];swipe=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>1.65*Math.abs(dy))change(wanted+(dx<0?1:-1));
 });
 const observer=new IntersectionObserver(es=>{onscreen=es[0].intersectionRatio>=.38;wake()},{threshold:[0,.38]});
 on(signal,'abort',()=>{observer.disconnect();cancelAnimationFrame(frame);serial++});
 on(document,'visibilitychange',wake);
 on(window,'lumina-motion',()=>{forcePlay=false;manual=false;refresh()});
 on(preference,'change',()=>{forcePlay=false;refresh()});
 observer.observe(home);
 applyText(0,false);preload(0);meter();refresh();
}
// Two drifting layers of periodic fractal noise, generated once per document.
let vaporTexture=null;
function vapor(){
 if(vaporTexture)return vaporTexture;
 const w=256,h=96,result=document.createElement('canvas');result.width=w;result.height=h;
 const ctx=result.getContext('2d'),pixels=ctx.createImageData(w,h);
 const field=new Float32Array(w*h);
 for(let f=0;f<5;f++){
  const nx=8<<f,ny=3<<f,points=Float32Array.from({length:nx*ny},()=>Math.random());
  for(let i=0;i<field.length;i++){
   const x=(i%w)*nx/w,y=Math.floor(i/w)*ny/h;
   const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;
   const sx=u*u*(3-2*u),sy=v*v*(3-2*v);
   const p=(j,k)=>points[j%nx+nx*(k%ny)];
   const top=p(a,b)*(1-sx)+p(a+1,b)*sx,bottom=p(a,b+1)*(1-sx)+p(a+1,b+1)*sx;
   field[i]+=(top*(1-sy)+bottom*sy-.5)*Math.pow(.58,f);
  }
 }
 for(let i=0;i<field.length;i++){
  const j=4*i;
  pixels.data[j]=165;pixels.data[j+1]=195;pixels.data[j+2]=218;
  pixels.data[j+3]=Math.min(210,Math.max(0,field[i]*240+65))*Math.pow(Math.sin(Math.PI*Math.floor(i/w)/h),2);
 }
 ctx.putImageData(pixels,0,0);vaporTexture=result;return result;
}
function atmosphere(v,t,dt){
 const {ctx:c,w,h,art}=v;
 const thunder=['oceano','khor-ael','xandros'].includes(art);
 const rain=['oceano','porto','peso','campane','traghetto'].includes(art);
 const fog=rain||['pozzo','vincolo','mnemora','gelo-sacro','gelo','serpe','palude','panorama','sira','khor-ael','dune','morvanya'].includes(art);
 const embers=['vhrant','pozzo','khor-ael','morvanya','vincolo','regina'].includes(art);
 if(!fog&&!thunder&&!embers&&art!=='syrax')return;
 c.save();
 const factor=w<=760?.64:1;
 if(fog){
  const img=vapor();
  for(let l=0;l<2;l++){
   const width=w*(l?1.09:1.55),height=h*(l?.48:.35)*factor;
   const x=((t*(l?17:9))%width)*(l?-1:1);
   c.globalAlpha=(art==='mnemora'||art==='dune'?.34:.2)*(l?.78:1);
   const y=h*factor*((l?.63:.45)+.023*Math.sin(t*.32+l));
   c.drawImage(img,x,y,width,height);
   c.drawImage(img,x+(l?width:-width),y,width,height);
  }
 }
 if(thunder){
  const phase=(t+2.7)%9.5;
  const power=Math.exp(-Math.pow((phase-1.6)/.28,2))+.4*Math.exp(-Math.pow((phase-2.16)/.14,2));
  if(power>.003){
   const glow=c.createRadialGradient(w*.62,h*.11,0,w*.62,h*.11,w*.61);
   glow.addColorStop(0,art==='khor-ael'?'#ff9376':'#c3dfff');glow.addColorStop(1,'transparent');
   c.fillStyle=glow;c.globalAlpha=power*(art==='oceano'?.21:.105);c.fillRect(0,0,w,h);
  }
 }
 if(rain||embers){
  if(!v.wind)v.wind=Array.from({length:w<640?74:156},()=>({x:Math.random(),y:Math.random(),z:Math.random(),a:Math.random()*6.28}));
  const wind=art==='oceano'?-1.1:-.32;
  if(rain){
   c.strokeStyle='#c9e6ff';
   for(let z=0;z<3;z++){
    c.beginPath();c.globalAlpha=.085+.042*z;c.lineWidth=.55+.23*z;
    for(const p of v.wind){
     if(Math.floor(p.z*3)!==z)continue;
     const speed=240+p.z*460;
     p.y=(1+p.y+dt*speed/h)%1;
     p.x=(1+p.x+dt*speed*(wind+.07*Math.sin(t*1.1))/w)%1;
     const x=p.x*w,y=p.y*h*factor,len=4+p.z*14;
     if(y<h*factor*.85){c.moveTo(x,y);c.lineTo(x+wind*len,y+len)}
    }
    c.stroke();
   }
  }else{
   const warm=art==='regina'?10:art==='vhrant'?74:35;
   for(let n=0;n<Math.min(warm,v.wind.length);n++){
    const p=v.wind[n],q=(t*(.046+p.z*.103)+p.y)%1;
    const x=(.34+.63*p.x)*w+q*65+Math.sin(t*1.2+p.a)*q*23;
    const y=h*factor*(.93-.68*q);
    c.globalAlpha=Math.sin(q*Math.PI)*(.43+.31*Math.cos(p.a+t*3));
    c.fillStyle=p.z>.7?'#fff0c1':'#ffaf58';
    c.beginPath();c.ellipse(x,y,.4+p.z,.6+1.6*p.z,.48,0,Math.PI*2);c.fill();
   }
  }
 }
 if(art==='syrax'){
  const ratio=1860/846,sw=Math.max(w,h*ratio),sh=sw/ratio;
  const x=w*.64,y=sh*.28+(h-sh)*.15;
  const r=sh*.032,g=c.createRadialGradient(x,y,r*.92,x,y,r*6.8);
  g.addColorStop(0,'transparent');g.addColorStop(.028,'#fff8cf');g.addColorStop(.16,'#f8bc62');g.addColorStop(1,'transparent');
  c.globalAlpha=.21+.13*Math.cos(t*.98);c.fillStyle=g;c.fillRect(0,0,w,h);
 }
 c.restore();
}
function drawTracery(on,reduced){
 const paths=all('.insignia path,.chronicle .seal path');
 for(const path of paths){
  if(reduced.matches)break;
  const parent=path.closest('.starPath a,.canticle,.chronicle,.breadcrumbs');
  if(!parent)continue;
  const len=path.getTotalLength();
  if(!len)continue;
  path.style.setProperty('--length',len);
  path.classList.add('engraving');
  const route=parent.closest('.starPath a');
  if(route)path.style.animationDelay=(all('.starPath a').indexOf(route)*.085)+'s';
 }
 const sky=$('.sky');
 if(sky){
  const stars=all('.beacon');
  const plane=document.createElementNS('http://www.w3.org/2000/svg','svg');
  plane.setAttribute('viewBox','0 0 1859 846');plane.setAttribute('preserveAspectRatio','none');
  plane.setAttribute('class','firmament');plane.setAttribute('aria-hidden','true');
  const wire=document.createElementNS(plane.namespaceURI,'path');
  const xy=stars.map(s=>[parseFloat(s.style.getPropertyValue('--x'))*18.59,parseFloat(s.style.getPropertyValue('--y'))*8.46]);
  let d='M'+xy[0].join(' ');
  for(let i=1;i<xy.length;i++){
   const [x,y]=xy[i],[a,b]=xy[i-1];
   d+=' Q '+((a+x)/2)+' '+(Math.min(y,b)-Math.min(48,(x-a)*.16))+' '+x+' '+y;
  }
  wire.setAttribute('d',d);wire.setAttribute('pathLength','1');
  plane.append(wire);sky.append(plane);
 }
 for(const el of all('.tile,.portrait')){
  on(el,'pointermove',e=>{
   if(reduced.matches||e.pointerType!=='mouse')return;
   const rect=el.getBoundingClientRect();
   el.style.setProperty('--mx',e.clientX-rect.left+'px');el.style.setProperty('--my',e.clientY-rect.top+'px');
  });
 }
}
