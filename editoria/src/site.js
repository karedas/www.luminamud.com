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
