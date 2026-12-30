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
