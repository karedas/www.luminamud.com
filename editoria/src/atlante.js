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
