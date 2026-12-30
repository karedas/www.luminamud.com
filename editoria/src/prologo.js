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
