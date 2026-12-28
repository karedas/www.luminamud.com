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

function atlasLife(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.documentElement;
 const muted=()=>reduced.matches||root.dataset.still==='yes';
 const remember=(k,value)=>{try{sessionStorage.setItem('lumina.'+k,value)}catch{}};
 const get=k=>{try{return sessionStorage.getItem('lumina.'+k)||''}catch{return ''}};
 if(get('still')==='yes')root.dataset.still='yes';
 const pause=document.createElement('button');
 pause.className='motionControl';
 const setPause=()=>{
  pause.textContent=muted()?'Animazioni disattivate':'Animazioni attive';
  pause.setAttribute('aria-pressed',String(!muted()));pause.hidden=reduced.matches;
 };
 pause.onclick=()=>{
  root.dataset.still=muted()?'no':'yes';remember('still',root.dataset.still);
  setPause();window.dispatchEvent(new Event('lumina-motion'));
 };
 $('footer').append(pause);setPause();
 const index=$('.gazette'), cycle=$('.year');
 const fade=el=>{if(!muted())el.animate([{opacity:.12},{opacity:1}],{duration:420,easing:'ease-out'})};
 const parent=$('.godHero')?'le-lance':($('.landHero,.atlasHero')?'mondo':'');
 if(parent){
  const current=$('#mainnav a[href$="'+parent+'.html"],#mainnav a[href$="/'+parent+'"]');
  current?.setAttribute('aria-current','location');
 }
 for(const btn of all('.expandScene')){
  btn.onclick=()=>{
   const p=btn.parentElement.querySelector('img'),preview=$('dialog img');
   preview.src=p.src;preview.alt=p.alt;$('dialog').showModal();
  };
 }
 const signals=all('[data-eternal]');
 function illuminate(id){
  signals.forEach(a=>a.classList.toggle('shining',a.dataset.eternal===id));
 }
 signals.forEach(a=>{
  a.onmouseenter=a.onfocus=()=>illuminate(a.dataset.eternal);
  a.onmouseleave=a.onblur=()=>illuminate('');
 });
 if(cycle){
  const periods=all('[data-season]'),sections=all('[data-cycle]');
  function season(n){
   periods.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.season===n)));
   sections.forEach((s,i)=>s.hidden=i!==n);fade(sections[n]);
  }
  periods.forEach((b,i)=>{
   b.onclick=()=>season(i);
   b.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:3))%4;
    periods[n].focus();season(n);
   };
  });
 }
 if(index){
  const rows=all('[data-land]'), images=all('[data-preview]'), zones=all('[data-filter]');
  const search=index.querySelector('input'), clear=$('#clearMap');
  const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'–-]/g,' ');
  const strings=rows.map(a=>normal(a.textContent+' '+a.dataset.region+' '+a.dataset.find));
  let active='',filter='Tutte';
  const saved=get('route');
  if(saved&&saved.split('|').length>=2){
   const [key,...term]=saved.split('|');
   if(zones.some(z=>z.dataset.filter===key))filter=key;
   search.value=term.join('|').slice(0,80);
  }
  const display=id=>{
   if(id===active)return;active=id;
   rows.forEach(a=>a.classList.toggle('chosen',a.dataset.land===id));
   images.forEach(p=>{
    p.hidden=p.dataset.preview!==id;
    if(!p.hidden){p.querySelector('img').loading='eager';fade(p)}
   });
  };
  const apply=()=>{
   const words=normal(search.value.trim()).split(/\s+/);
   let count=0,first='';
   rows.forEach((a,i)=>{
    const show=(filter==='Tutte'||a.dataset.region===filter)&&words.every(w=>strings[i].includes(w));
    a.hidden=!show;
    if(show){count++;if(!first)first=a.dataset.land}
   });
   zones.forEach(b=>b.setAttribute('aria-pressed',String(filter===b.dataset.filter)));
   $('#matches').textContent=count+(count===1?' luogo':' luoghi');
   $('.empty').hidden=count>0;
   clear.hidden=filter==='Tutte'&&!search.value;
   display(first);
   remember('route',filter+'|'+search.value);
  };
  zones.forEach(b=>b.onclick=()=>{filter=b.dataset.filter;apply()});
  search.oninput=apply;
  clear.onclick=()=>{search.value='';filter='Tutte';apply();search.focus()};
  rows.forEach(a=>{a.onmouseenter=a.onfocus=()=>display(a.dataset.land)});
  apply();
 }
 if(offline&&!muted()&&!document.documentElement.hasAttribute('data-turning')&&document.body.dataset.page!=='index'){
  $('main').animate([{opacity:.25},{opacity:1}],{duration:510,easing:'ease-out'});
 }
}

// Every route owns its observers and its animation loop.
let releaseScene=()=>{};
function stagecraft(){
 releaseScene();
 atlasLife();
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const reduced={get matches(){return preference.matches||document.documentElement.dataset.still==='yes'}};
 const scope=new AbortController(), signal=scope.signal;
 const listen=(target,type,fn)=>target.addEventListener(type,fn,{signal,passive:true});
 const photos=all('.hero,.splash,.vista');
 const guide=$('.guideIndex');
 const story=all('.folio,.guideText>section');
 const tabs=all('.trail a,.guideIndex a');
 const toggle=guide?.querySelector('button');
 if(toggle){
  guide.classList.add('enhanced');
  const close=()=>toggle.setAttribute('aria-expanded','false');
  listen(toggle,'click',()=>toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true')));
  listen(document,'click',e=>{if(!toggle.contains(e.target))close()});
  listen(document,'focusin',e=>{if(!guide.contains(e.target))close()});
  listen(guide,'keydown',e=>{
   if(e.key==='Escape'){close();toggle.focus({preventScroll:true})}
  });
  listen(window,'resize',readingPosition);
 }
 const sprites=new Map();
 let frame=0,then=0,activeLink='',pointerX=.5,pointerY=.4,scrollFrame=0;
 function readingPosition(){
  scrollFrame=0;
  let active=story[0]?.id;
  for(const section of story){
   const b=section.getBoundingClientRect();
   if(b.top<(guide?Math.max(164,innerHeight*.32):innerHeight*.45))active=section.id;
  }
  if(active!==activeLink){
   activeLink=active;
   for(const a of tabs){
    if(a.dataset.placeLink===active){
     a.setAttribute('aria-current','location');
     if(toggle)toggle.querySelector('span').textContent=a.textContent;
    }
    else a.removeAttribute('aria-current');
   }
  }
 }
 if(story.length){
  listen(window,'scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(readingPosition)});
  readingPosition();
 }
 for(const b of all('[data-vista]'))b.onclick=()=>{
  const scene=b.closest('.vista'),photo=scene.querySelector(scene.classList.contains('depth')?'.below img':'img'),preview=$('dialog img');
  preview.src=photo.src;preview.alt=photo.alt;$('dialog').showModal();
 };
 const lift=$('.lift');
 if(lift){
  const scene=$('#marmo .vista'),below=$('.below'),overlay=$('.below img'),words=scene.querySelector('.inscription p');
  const initial=words.textContent,source=scene.querySelector('cite');
  overlay.loading='eager';
  lift.onclick=async()=>{
   try{await overlay.decode()}catch{if(!overlay.naturalWidth)return}
   if(!scene.isConnected)return;
   const on=lift.getAttribute('aria-pressed')!=='true';
   const rect=scene.getBoundingClientRect(),center=lift.querySelector('.orb').getBoundingClientRect();
   const x=center.left+center.width/2-rect.left,y=center.top+center.height/2-rect.top;
   const radius=Math.ceil(Math.hypot(Math.max(x,rect.width-x),Math.max(y,rect.height-y)));
   const closed='circle(0px at '+x+'px '+y+'px)',open='circle('+radius+'px at '+x+'px '+y+'px)';
   const msg=on?'Sotto i tuoi piedi il marmo vibra ancora.':initial;
   lift.setAttribute('aria-pressed',String(on));
   $('.liftLabel').textContent=on?'Riporta la luce':'Solleva il velo';
   scene.classList.toggle('depth',on);
   below.setAttribute('aria-hidden',String(!on));scene.querySelector(':scope > img').setAttribute('aria-hidden',String(on));
   below.getAnimations().forEach(a=>a.cancel());
   below.style.clipPath=on?'none':'circle(0 at 50% 50%)';
   if(!reduced.matches){
    below.animate([{clipPath:on?closed:open},{clipPath:on?open:closed}],{duration:1250,easing:'cubic-bezier(.58,.04,.16,1)'});
    words.animate([{opacity:.1},{opacity:1}],{duration:780});
   }
   words.textContent=msg;source.textContent=on?'Quartieri operai di Xandria':'Canto proibito della Stirpe Aethel-Khor';
   $('.revelation').textContent=on?overlay.alt:scene.querySelector(':scope > img').alt;
   const v=sprites.get(scene);if(v)v.art=on?'pozzo':'candore';
  };
 }
 // Let each photograph stay still. Only light, dust, sea spray and snow move.
 const visible=new Set();
 const lightObserver=new IntersectionObserver(entries=>{
   for(const e of entries)e.isIntersecting?visible.add(e.target):visible.delete(e.target);
   start();
 });
 const resize=new ResizeObserver(entries=>{
  for(const {target} of entries){
   const v=sprites.get(target);if(!v)continue;
   const d=Math.min(1.5,devicePixelRatio||1);
   v.w=target.clientWidth;v.h=target.clientHeight;
   v.canvas.width=Math.round(v.w*d);v.canvas.height=Math.round(v.h*d);v.ctx.setTransform(d,0,0,d,0,0);
  }
 });
 for(const el of photos){
  const photo=el.querySelector('img'),canvas=document.createElement('canvas');
  canvas.className='lightfield';canvas.setAttribute('aria-hidden','true');el.append(canvas);
  const ctx=canvas.getContext('2d');if(!ctx)continue;
  const art=el.closest('[data-place]')?.dataset.place||el.dataset.art||photo.dataset.file?.split('.')[0]||photo.getAttribute('src')?.split('.')[0];
  const dust=Array.from({length:innerWidth<700?48:103},()=>({x:Math.random(),y:Math.random(),z:.28+Math.random()*.95,phase:Math.random()*6.28}));
  sprites.set(el,{canvas,ctx,art,dust,w:0,h:0,dx:0,dy:0});
  resize.observe(el);lightObserver.observe(el);
 }
 function start(){
  if(!frame&&visible.size&&!document.hidden&&!reduced.matches){then=performance.now();frame=requestAnimationFrame(paint)}
 }
 function paint(now){
  frame=0;
 if(!visible.size||document.hidden||reduced.matches||document.documentElement.hasAttribute('data-turning'))return;
  frame=requestAnimationFrame(paint);
  if(now-then<31)return;
  const t=now/1000,dt=Math.min(.09,(now-then)/1000);then=now;
  for(const el of visible){
   const v=sprites.get(el);if(!v||!v.w)continue;
   const {w,h,ctx:c,dust,art}=v;
   const cold=['pozzo','oceano','gelo','palude','panorama','gelo-sacro','porto','specola','campane','mnemora','xandros','peso'].includes(art),snow=['gelo','gelo-sacro'].includes(art),sea=['oceano','bacino','porto','peso'].includes(art);
   const cx=({regina:.73,candore:.41,pozzo:.64,corte:.34,soglia:.41,syrax:.64,vhrant:.46,sira:.76,'khor-ael':.62,'gelo-sacro':.61,morvanya:.59})[art]||.6;
   const intensity=art==='corte'?.36:1;
   v.dx+=((pointerX-.5)*18-v.dx)*dt*2;v.dy+=((pointerY-.5)*12-v.dy)*dt*2;
   c.clearRect(0,0,w,h);
   const y=innerWidth<761?.22:.29,x=cx*w+v.dx;
   const glow=c.createRadialGradient(x,h*y,0,x,h*y,w*.39);
   glow.addColorStop(0,cold?'#79c8ff':'#ffce87');glow.addColorStop(1,'rgba(40,70,100,0)');
   c.globalAlpha=(.091+.039*Math.sin(t*.73))*intensity;c.fillStyle=glow;c.fillRect(0,0,w,h);
   if(['pozzo','regina','soglia','syrax','sira','morvanya'].includes(art)){
    c.save();c.translate(x,-20);c.rotate(art==='soglia'?.035:.32);
    const ray=c.createLinearGradient(0,0,0,h*.88);
    ray.addColorStop(0,cold?'#9cdbff':'#ffe6b6');ray.addColorStop(1,'transparent');c.fillStyle=ray;
    for(let i=0;i<5;i++){
     c.globalAlpha=.026+.015*Math.cos(i+t*.56);const a=(i-2)*w*.029+6*Math.cos(t*.17+i);
     c.beginPath();c.moveTo(a*.24,0);c.lineTo(a*.24+13,0);c.lineTo(a+32,h);c.lineTo(a-26,h);c.closePath();c.fill();
    }
    c.restore();
   }
   c.fillStyle=cold?'#c5ecff':'#ffe0a2';
   for(const p of dust){
    p.x=(1+p.x+dt*p.z*((sea?-44:snow?24:5)+7*Math.cos(t*.6+p.phase))/w)%1;
    p.y=(1+p.y+dt*p.z*(snow?49:sea?21:art==='pozzo'?12:-10)/h)%1;
    const px=p.x*w+v.dx*p.z,py=p.y*h+v.dy*p.z;
    const beam=Math.max(0,1-Math.abs(p.x-cx)*2);
    c.globalAlpha=Math.max(0,(.37+.27*Math.sin(t*p.z+p.phase))*intensity*beam*Math.sin(Math.PI*p.y)*(sea||snow?1:.86));
    c.beginPath();c.arc(px,py,(snow?1.7:1.04)*p.z,.0,Math.PI*2);c.fill();
   }
   c.globalAlpha=1;
   atmosphere(v,t,dt);
  }
 }
 listen(window,'pointermove',e=>{pointerX=e.clientX/innerWidth;pointerY=e.clientY/innerHeight});
 listen(document,'visibilitychange',start);listen(preference,'change',start);
 listen(window,'lumina-motion',start);
 const reveals=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
   reveals.unobserve(e.target);
   if(!reduced.matches&&e.boundingClientRect.top>0){
    e.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:850,easing:'cubic-bezier(.18,.65,.3,1)'});
   }
  }
 },{threshold:.035});
 all('.chronicle>div,.folio:not(:first-of-type) .inscription,.discover h2,.split>div,.prose h2,.note,.portrait,.witness,.canticle>aside,.routes>div,.seeAlso').forEach(el=>reveals.observe(el));
 releaseScene=()=>{scope.abort();lightObserver.disconnect();reveals.disconnect();resize.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(scrollFrame)};
 mountClientGallery({signal,reduced});
 mountDirection({signal,reduced,preference,sprites});
}

let photoWatch;
function mountPhotos(){
 photoWatch?.disconnect();
 const fill=img=>{img.decoding='async';img.src=asset(img.dataset.file)};
 photoWatch=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   fill(entry.target);photoWatch.unobserve(entry.target);
  }
 },{rootMargin:'320px'});
 for(const img of document.querySelectorAll('img[data-file]')){
  if(img.loading==='lazy'&&!img.closest('.enlarge,.hero,.stage,.sceneNav,[data-scene],.sky,.vista,.splash'))photoWatch.observe(img);
  else fill(img);
 }
}
(()=>{
 let topButton;
 const reduced=()=>document.documentElement.dataset.still==='yes'||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const scroll=()=>{if(topButton)topButton.hidden=scrollY<Math.min(innerHeight*.58,460)};
 window.addEventListener('scroll',scroll,{passive:true});
 const setup=()=>{
  topButton=document.querySelector('.toTop');scroll();
  const dir=document.querySelector('.directory');
  if(!dir)return;
  const rows=[...dir.querySelectorAll('[data-destination]')],box=dir.querySelector('.placeRows');
  const input=dir.querySelector('input'),button=dir.querySelector('button');
  const chart=document.querySelector('.chart');
  const pins=[...document.querySelectorAll('.pin')],notes=[...document.querySelectorAll('[data-note]')];
  const save=(key,value)=>{try{sessionStorage.setItem('lumina-'+key,value)}catch{}};
  const get=key=>{try{return sessionStorage.getItem('lumina-'+key)}catch{return null}};
  const current=dir.querySelector('[aria-current="page"]')?.dataset.destination;
  if(current)save('carta',current);
  const last=current||get('carta')||'xandria';
  const restore=()=>{
   box.scrollTop=Number(get('scroll'))||0;
   const row=rows.find(a=>a.dataset.destination===last);
   if(!row||!box.clientHeight)return;
   const top=row.getBoundingClientRect().top-box.getBoundingClientRect().top;
   if(top<0||top+row.offsetHeight>box.clientHeight)box.scrollTop+=top-(box.clientHeight-row.offsetHeight)/2;
  };
  if(button){
   const open=on=>{
    dir.classList.toggle('expanded',on);
    button.setAttribute('aria-expanded',on);
    button.textContent=on?'Chiudi ×':'Luoghi ▾';
    if(on)restore();
   };
   button.onclick=()=>open(!dir.classList.contains('expanded'));
   dir.onkeydown=e=>{if(e.key==='Escape'&&dir.classList.contains('expanded')&&!input.value){open(false);button.focus()}};
   dir.onfocusout=e=>{if(e.relatedTarget&&!dir.contains(e.relatedTarget))open(false)};
  }
  const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  const filter=()=>{
   const words=normal(input.value).split(/\s+/);
   let count=0;
   for(const a of rows){
    a.hidden=!words.every(word=>normal(a.textContent).includes(word));
    if(!a.hidden)count++;
   }
   for(const group of box.querySelectorAll('section'))group.hidden=!group.querySelector('a:not([hidden])');
   dir.querySelector('[role=status]').textContent=count;
   box.querySelector('p').hidden=count>0;
  };
  input.oninput=()=>{filter();box.scrollTop=0};
  input.onkeydown=e=>{
   if(e.key==='Enter'||e.key==='ArrowDown'){
    const first=box.querySelector('a:not([hidden])');
    if(first){e.preventDefault();e.key==='Enter'?first.click():first.focus()}
   }
  };
  input.value='';filter();restore();
  if(button)button.setAttribute('aria-label','Mostra o nascondi i luoghi');
  box.onscroll=()=>{if(!input.value&&box.clientHeight)save('scroll',box.scrollTop)};
  if(!chart)return;
  let selected=-1;
  const select=(id,reveal=false)=>{
   const i=rows.findIndex(a=>a.dataset.destination===id);
   if(i<0||i===selected)return;
   selected=i;
   pins.forEach(pin=>pin.setAttribute('aria-current',String(pin.dataset.place===id)));
   rows.forEach(a=>a.classList.toggle('selected',a.dataset.destination===id));
   notes.forEach(note=>note.hidden=note.dataset.note!==id);
   document.querySelector('.mapControls span').textContent=String(i+1).padStart(2,'0')+' / '+rows.length;
   if(reveal){
    if(input.value){input.value='';filter()}
    const row=rows[i],y=row.getBoundingClientRect().top-box.getBoundingClientRect().top;
    if(y<0||y+row.offsetHeight>box.clientHeight)box.scrollTop+=y-(box.clientHeight-row.offsetHeight)/2;
    save('carta',id);
   }
  };
  select(rows.some(a=>a.dataset.destination===last)?last:'xandria');
  for(const a of [...pins,...rows]){
   const id=a.dataset.place||a.dataset.destination;
   a.onpointermove=e=>{if(e.pointerType==='mouse')select(id)};
   a.onfocus=()=>select(id);
  }
  for(const btn of document.querySelectorAll('[data-cycle-map]')){
   btn.onclick=()=>select(rows[(selected+Number(btn.dataset.cycleMap)+rows.length)%rows.length].dataset.destination,true);
  }
  chart.onkeydown=e=>{
   if(!['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(e.key))return;
   e.preventDefault();
   const i=pins.indexOf(e.target.closest('.pin'));
   const next=pins[(i+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)+pins.length)%pins.length];
   select(next.dataset.place,true);next.focus({preventScroll:true});
  };
 };
 document.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button>0)return;
  const el=e.target.closest('.toTop,.enlarge');
  if(!el)return;
  e.preventDefault();e.stopPropagation();
  if(el.matches('.toTop')){
   window.scrollTo({top:0,behavior:reduced()?'instant':'smooth'});
   document.querySelector('header .brand')?.focus({preventScroll:true});
  }else if(el.matches('.enlarge')){
   const dialog=document.querySelector('dialog'),photo=el.querySelector('img'),large=dialog.querySelector('img');
   large.src=photo.currentSrc||photo.src;large.alt=photo.alt;
   if(!dialog.open)dialog.showModal();
   dialog.querySelector('button').onclick=()=>dialog.close();
  }
 },true);
 const app=document.getElementById('app');
 new MutationObserver(setup).observe(app,{childList:true});
 window.addEventListener('pageshow',setup);
 // On a direct page navigation the browser already has the destination DOM.
 // Keep the header stable and avoid a bitmap snapshot of both documents.
 if(typeof views==='undefined'&&!reduced()&&document.referrer){
  try{
   const from=new URL(document.referrer);
   if(from.origin===location.origin&&from.pathname!==location.pathname){
    document.getElementById('lettura')?.animate([{opacity:.32},{opacity:1}],{duration:225,easing:'ease-out'});
   }
  }catch{}
 }
 document.addEventListener('DOMContentLoaded',setup,{once:true});
 const warm=new Map();
 function prepare(e){
  const link=e.target.closest?.('a[href]');
  if(!link||link.matches('.pin')||navigator.connection?.saveData)return;
  const url=link.getAttribute('href');
  if(!offline){
   if(!/^[a-z0-9-]+\.html$/.test(url)||warm.has(url)||warm.size>4)return;
   const hint=document.createElement('link');hint.rel='prefetch';hint.href=url;hint.as='document';
   warm.set(url,hint);document.head.append(hint);return;
  }
  const id=url.replace(/^#\//,'').split(/[./#]/)[0];
  const file=views[id]?.match(/data-file="([^"]+)"/)?.[1];
  if(!file||!embedded[file]||warm.has(file))return;
  const img=new Image();img.decoding='async';img.src=asset(file);img.decode().catch(()=>{});
  if(warm.size>=2)warm.delete(warm.keys().next().value);
  warm.set(file,img);
 }
 for(const type of ['pointerover','focusin','touchstart'])document.addEventListener(type,prepare,{passive:true});
})();

function mountPrologue(){
 const book=$('.prologue');
 if(!book)return;
 const parts=new Map(all('.prologue [data-part]').map(el=>[el.dataset.part,el]));
 const ending=book.querySelector('.afterword');
 const path=['start'];
 function read(part){
  const title=part.querySelector('h1,h2');
  title.focus({preventScroll:true});
  if(path.length===1)window.scrollTo({top:0,behavior:'instant'});
 }
 function reopen(part){
  const choices=part.querySelector('.decisions');
  const spoken=part.querySelector('.spoken');
  for(const id of path.splice(path.indexOf(part.dataset.part)+1)){
   const discarded=parts.get(id);
   discarded.hidden=true;
   discarded.querySelector('[data-picked]')?.removeAttribute('data-picked');
   discarded.querySelector('.decisions')?.removeAttribute('hidden');
   discarded.querySelector('.spoken')?.setAttribute('hidden','');
  }
  ending.hidden=true;
  choices.hidden=false;
  spoken.hidden=true;
  const previous=choices.querySelector('[data-picked]')||choices.querySelector('button');
  previous.removeAttribute('data-picked');
  previous.focus({preventScroll:true});
  choices.scrollIntoView({block:'center',behavior:'instant'});
 }
 book.onclick=e=>{
  const button=e.target.closest('button');
  if(!button)return;
  const part=button.closest('[data-part]');
  if(button.hasAttribute('data-restart')){
   reopen(parts.get('start'));
   read(parts.get('start'));
   return;
  }
  if(button.hasAttribute('data-revise'))return reopen(part);
  const next=parts.get(button.dataset.next);
  if(!next||part.dataset.part!==path.at(-1))return;
  button.setAttribute('data-picked','');
  part.querySelector('.decisions').hidden=true;
  const spoken=part.querySelector('.spoken');
  spoken.querySelector('em').textContent=button.querySelector('span').textContent;
  spoken.hidden=false;
  path.push(next.dataset.part);
  for(const line of next.querySelectorAll('[data-after]'))line.hidden=!path.includes(line.dataset.after);
  next.hidden=false;
  ending.hidden=!!next.querySelector('.decisions');
  if(!ending.hidden){
   for(const example of ending.querySelectorAll('[data-after]'))example.hidden=example.dataset.after!==next.dataset.part;
  }
  read(next);
  spoken.scrollIntoView({block:'start'});
 };
}

const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const offline=typeof embedded!=='undefined';
const asset=p=>offline?embedded[p]:p;
function mountClientGallery({signal,reduced}){
 const gallery=$('.clientGallery');
 if(!gallery)return;
 const stage=$('.clientStage'),strip=$('.clientChoices'),dialog=$('dialog'),large=dialog.querySelector('img');
 const choices=all('.clientChoices button'),slides=all('.clientStage figure');
 let current=0;
 function zoomPhoto(){
  const photo=slides[current].querySelector('img');
  large.src=photo.currentSrc||photo.src;
  large.alt=photo.alt;
 }
 function select(index){
  current=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>{
   slide.inert=i!==current;
   choices[i].setAttribute('aria-pressed',String(i===current));
  });
  const button=choices[current];
  strip.scrollTo({left:button.offsetLeft+(button.offsetWidth-strip.clientWidth)/2,behavior:reduced.matches?'instant':'smooth'});
  if(dialog.open)zoomPhoto();
 }
 choices.forEach((button,i)=>button.onclick=()=>select(i));
 for(const arrow of gallery.querySelectorAll('.clientArrow')){
  const next=()=>select(current+(arrow.classList.contains('clientNext')?1:-1));
  arrow.onclick=next;
  const copy=arrow.cloneNode(true);
  copy.onclick=e=>{e.stopPropagation();next()};
  dialog.append(copy);
  signal.addEventListener('abort',()=>copy.remove());
 }
 function navigate(e){
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  const index={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:slides.length-1}[e.key];
  if(index===undefined)return;
  e.preventDefault();
  select(index);
  if(strip.contains(e.target))choices[current].focus({preventScroll:true});
  if(stage.contains(e.target))slides[current].querySelector('button').focus({preventScroll:true});
 }
 gallery.addEventListener('keydown',navigate,{signal});
 dialog.addEventListener('keydown',navigate,{signal});
 const focusPhoto=()=>slides[current].querySelector('button').focus({preventScroll:true});
 dialog.addEventListener('close',focusPhoto,{signal});
 function enlarge(){
  if(dialog.open)return;
  focusPhoto();
  zoomPhoto();
  dialog.showModal();
 }
 for(const surface of [stage,large]){
  let start=null,dragged=false;
  surface.addEventListener('pointerdown',e=>{
   if(!e.isPrimary){start=null;return}
   if(e.button!==0)return;
   dragged=false;
   start={x:e.clientX,y:e.clientY,id:e.pointerId};
   if(e.pointerType==='mouse')surface.setPointerCapture(e.pointerId);
  },{signal});
  surface.addEventListener('pointercancel',()=>{start=null},{signal});
  surface.addEventListener('pointerup',e=>{
   if(!start||start.id!==e.pointerId)return;
   const dx=e.clientX-start.x,dy=e.clientY-start.y;
   start=null;
   dragged=Math.hypot(dx,dy)>10;
   if(surface===stage&&!dragged&&e.pointerType==='touch')enlarge();
   if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy))select(current+(dx<0?1:-1));
  },{signal});
  if(surface===stage)stage.addEventListener('click',e=>{
   if(e.detail&&(dragged||e.pointerType==='touch'))return;
   enlarge();
  },{signal});
 }
 large.draggable=false;
 const observer=new IntersectionObserver(([entry])=>gallery.classList.toggle('inView',entry.intersectionRatio>=.3),{threshold:.3});
 observer.observe(stage);
 signal.addEventListener('abort',()=>observer.disconnect());
}
function activate(){
 const header=$('header'),menu=$('.menu'),toggle=$('.drop button');
 const drop=toggle.closest('.drop'),sub=$('#sub');
 let closeTimer;
 function expand(on){
  clearTimeout(closeTimer);
  toggle.setAttribute('aria-expanded',on);sub.hidden=!on;
 }
 drop.onpointerenter=e=>{if(e.pointerType==='mouse'&&!header.classList.contains('open'))expand(true)};
 drop.onpointerleave=e=>{
  if(e.pointerType==='mouse'&&!header.classList.contains('open'))closeTimer=setTimeout(()=>expand(false),170);
 };
 drop.onfocusout=e=>{if(!header.classList.contains('open')&&e.relatedTarget&&!drop.contains(e.relatedTarget))expand(false)};
 drop.onkeydown=e=>{
  if(e.key==='ArrowDown'){e.preventDefault();expand(true);sub.querySelector('a').focus()}
 };
 function mobile(on){menu.setAttribute('aria-expanded',on);header.classList.toggle('open',on);expand(on)}
 menu.onclick=()=>mobile(!header.classList.contains('open'));
 toggle.onclick=e=>expand((e.pointerType==='mouse'&&!header.classList.contains('open'))||sub.hidden);
 document.onclick=e=>{
  if(!header.classList.contains('open')&&!e.target.closest('.drop'))expand(false);
  if(!e.target.closest('header')||e.target.closest('a'))mobile(false);
 };
 document.onkeydown=e=>{
  if(e.key==='Escape'){
   if(header.classList.contains('open')){mobile(false);menu.focus()}
   else if(!sub.hidden){expand(false);toggle.focus()}
  }
 };
 header.onfocusout=e=>{if(!header.contains(e.relatedTarget)&&e.relatedTarget)mobile(false)};
 all('[data-zoom]').forEach(btn=>btn.onclick=()=>{
  const source=btn.closest('figure')?.querySelector('img')||$('.stage img');
  const dialog=$('dialog');dialog.querySelector('img').src=source.src;dialog.querySelector('img').alt=source.alt;dialog.showModal();
 });
 $('dialog').onclick=e=>{if(e.target.closest('button')||e.target===$('dialog'))$('dialog').close()};
 mountPrologue();
 window.onscroll=()=>{
  header.classList.toggle('solid',scrollY>35);
  const height=document.documentElement.scrollHeight-innerHeight;
  $('.meter').style.transform='scaleX('+(height>0?Math.max(0,Math.min(1,scrollY/height)):0)+')';
 };
 window.onscroll();
 stagecraft();
}
if(offline){
 let last='';
 const render=()=>{
  const [key,anchor]=location.hash.slice(2).split('/');
  const id=Object.hasOwn(views,key)?key:'index';
  if(last!==id){
   last=id;
   document.title=titles[id];
   document.body.dataset.page=id;
   $('#app').innerHTML=views[id];
   mountPhotos();
   all('a[href]').forEach(a=>{
    const ref=a.getAttribute('href');
    if(ref.startsWith('#'))a.setAttribute('href','#/'+id+'/'+ref.slice(1));
    else if(/^[\w-]+\.html(?:#[\w-]+)?$/.test(ref))a.setAttribute('href','#/'+ref.replace(/\.html(#|$)/,(_,hash)=>hash?'/':''));
   });
   activate();
  }
  const el=anchor?document.getElementById(anchor):null;
  if(el)el.scrollIntoView();else window.scrollTo({top:0,behavior:'instant'});
  if(!el||anchor==='lettura')$('main').focus({preventScroll:true});
  window.onscroll();
 };
 window.addEventListener('hashchange',()=>turnPage(render,last));
 document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(a && a.hash && a.hash===location.hash && !e.ctrlKey && !e.metaKey){e.preventDefault();render()}
 });
 render();
}else {
 activate();
 // Long chapters reflow when the reading fonts replace the fallback.
 const chapter = document.getElementById(location.hash.slice(1));
 if (chapter?.matches('.guideText > section') && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
  const root = document.documentElement;
  root.style.scrollBehavior = 'auto';
  const intent = new AbortController();
  const cancel = () => {
   root.style.removeProperty('scroll-behavior');
   intent.abort();
  };
  for (const event of ['wheel','touchstart','pointerdown','keydown','hashchange']) {
   window.addEventListener(event, cancel, {signal:intent.signal, passive:true});
  }
  window.addEventListener('load', async () => {
   await document.fonts.ready;
   if (!intent.signal.aborted && location.hash === '#' + chapter.id) {
    chapter.scrollIntoView({behavior:'instant', block:'start'});
   }
   cancel();
  }, {once:true, signal:intent.signal});
 }
}

// The existing Privacy page shares this preference with the public pages.
;(() => {
 if (location.protocol !== 'https:' || !['luminamud.com','www.luminamud.com'].includes(location.hostname)) return;
 const key = 'lumina-consent-v1';
 const id = 'G-ZN8VQQN2RN';
 const disable = 'ga-disable-' + id;
 let loaded = false;
 function readChoice() {
  try {
   const value = localStorage.getItem(key);
   if (value === 'accepted' || value === 'rejected') return value;
  } catch {}
  return null;
 }
 function forgetCookies() {
  for (const name of ['_ga', '_ga_' + id.slice(2)]) {
   for (const domain of ['', '; Domain=luminamud.com']) {
    document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax' + domain;
   }
  }
 }
 function measure(allowed) {
  window[disable] = !allowed;
  if (!allowed) {
   try { if (loaded || /(?:^|;\s*)_ga(?:_|=)/.test(document.cookie)) forgetCookies(); } catch {}
   return;
  }
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('consent','default',{ analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' });
  gtag('js', new Date());
  gtag('config', id, { allow_google_signals:false, allow_ad_personalization_signals:false });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.append(script);
 }
 const panel = document.createElement('aside');
 panel.className = 'cookieChoice';
 panel.id = 'cookie-choice';
 panel.setAttribute('aria-label','Preferenze cookie');
 panel.innerHTML = `<p>Con il tuo consenso usiamo Google Analytics per capire quali pagine vengono lette. Puoi cambiare idea in fondo alla pagina. <a href="/privacy">Privacy e cookie</a></p>
  <div><button type="button" value="rejected">Rifiuta</button><button type="button" value="accepted">Accetta</button></div>`;
 const prefs = document.createElement('button');
 prefs.type = 'button';
 prefs.textContent = 'Preferenze cookie';
 prefs.setAttribute('aria-controls',panel.id);
 document.querySelector('footer a[href$="/privacy"]')?.after(prefs);
 function show(open) {
  panel.hidden = !open;
  prefs.setAttribute('aria-expanded',String(open));
 }
 function sync(choice) {
  show(!choice);
  measure(choice === 'accepted');
 }
 prefs.onclick = () => {
  show(true);
  panel.querySelector('button').focus({preventScroll:true});
 };
 panel.onclick = e => {
  if (!e.target.matches('button')) return;
  const choice = e.target.value;
  try { localStorage.setItem(key,choice); } catch {}
  sync(choice);
  if (prefs.isConnected && prefs.getBoundingClientRect().top < innerHeight) prefs.focus({preventScroll:true});
 };
 window.addEventListener('storage',e => {
  if (e.key === key || e.key === null) sync(readChoice());
 });
 window.addEventListener('pageshow',e => { if (e.persisted) sync(readChoice()); });
 document.body.append(panel);
 sync(readChoice());
})();

if (['127.0.0.1','localhost','[::1]'].includes(location.hostname)) {
  for (const link of document.querySelectorAll('a.entryLink')) link.href = 'http://127.0.0.1:4173/login';
}
