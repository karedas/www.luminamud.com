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
