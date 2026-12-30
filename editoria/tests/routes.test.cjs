const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const places=require('../src/voci.json');
test('Ogni pista porta a una pagina pubblica e a una sezione esistente',()=>{
 for(const p of places.slice(1)){
  const [route,label]=p.onward;
  const [id,anchor]=route.split('#');
  const source=fs.readFileSync('dist/'+p.id+'.html','utf8');
  const target=fs.readFileSync('dist/'+id+'.html','utf8');
  assert.ok(source.includes(`href="${id}.html${anchor?'#'+anchor:''}">${label} →</a>`),p.id);
  if(anchor)assert.ok(target.includes(`id="${anchor}"`),route);
 }
});
test('Solo capitoli pubblici, raggiungibili dalla home',()=>{
 const found=new Set(['index.html']);
 for(const page of found){
  const html=fs.readFileSync('dist/'+page,'utf8');
  assert.match(html,/aria-label="Torna su"/);
  assert.doesNotMatch(html,/reame sospeso|continente sospeso|terra appena sollevata|oltre la Corona|sul vuoto|mondo galleggia|salpa verso|undefined/i);
  for(const [,target] of html.matchAll(/(?:href|src)="([\w.-]+)"/g)){
   assert.ok(fs.existsSync('dist/'+target),page+' → '+target);
   if(target.endsWith('.html'))found.add(target);
  }
 }
 assert.deepEqual(found,new Set(fs.readdirSync('dist').filter(s=>s.endsWith('.html'))));
 assert.equal(new Set(places.map(p=>p.art)).size,places.length);
 assert.equal(fs.readFileSync('dist/atlante.html','utf8').match(/data-place=/g).length,6);
});
test('La carta e le schede permettono il passaggio diretto a tutti i luoghi',()=>{
 for(const id of ['atlante',...places.map(p=>p.id)]){
  const html=fs.readFileSync('dist/'+id+'.html','utf8');
  assert.match(html,/<div id="sub" hidden>/);
  const links=[...html.matchAll(/href="([\w-]+)\.html" data-destination="([\w-]+)"([^>]*)>/g)];
  assert.deepEqual(links.map(m=>m[1]),places.map(p=>p.id));
  for(const [,target,key,attrs] of links){
   assert.equal(target,key);
   assert.equal(attrs.includes('aria-current="page"'),target===id);
  }
  if(id==='atlante'){
   const pins=[...html.matchAll(/href="([\w-]+)\.html" class="pin" data-place="([\w-]+)"/g)];
   assert.deepEqual(pins.map(m=>[m[1],m[2]]),places.slice(0,6).map(p=>[p.id,p.id]));
   assert.equal([...html.matchAll(/data-note=/g)].length,places.length);
  }else assert.match(html,/class="travelBar"><a [^>]+href="atlante.html"/);
 }
 assert.match(fs.readFileSync('dist/aelonis.html','utf8'),/href="sacche.html"/);
 assert.match(fs.readFileSync('dist/sacche.html','utf8'),/class="voicePhoto"><img src="sacche.jpg"/);
 assert.notDeepEqual(fs.readFileSync('dist/sacche.jpg'),fs.readFileSync('dist/gelo.jpg'));
});
test('Il clic sul sigillo resta nativo e il pulsante Torna su segue lo scorrimento',()=>{
 const handlers={},top={};
 const document={documentElement:{dataset:{}},getElementById(){},querySelector:s=>s==='.toTop'?top:null,addEventListener:(k,fn)=>handlers[k]=fn};
 const mock={document,window:{addEventListener:(k,fn)=>handlers[k]=fn},scrollY:0,innerHeight:900,matchMedia:()=>({matches:true}),MutationObserver:class{observe(){}}};
 vm.runInNewContext(fs.readFileSync('src/carta.js','utf8'),mock);
 handlers.pageshow();assert.equal(top.hidden,true);
 handlers.click({target:{closest:s=>s.includes('.pin')?{}:null},preventDefault:()=>assert.fail('Link intercettato')});
 mock.scrollY=520;handlers.scroll();assert.equal(top.hidden,false);
});
test('Due cambi di pagina ravvicinati mostrano solo l’ultimo',async()=>{
 const attrs=new Set(),main={animate:()=>({finished:Promise.resolve()})};
 const document={documentElement:{dataset:{},setAttribute:k=>attrs.add(k),removeAttribute:k=>attrs.delete(k)},querySelector:()=>main};
 const ctx={document,window:{dispatchEvent(){}},location:{hash:'#/atlante'},matchMedia:()=>({matches:false}),Event,requestAnimationFrame:f=>f()};
 vm.runInNewContext(fs.readFileSync('src/regia.js','utf8'),ctx);
 const seen=[];
 ctx.turnPage(()=>seen.push('atlante'),'index');ctx.location.hash='#/gioco';
 ctx.turnPage(()=>seen.push('gioco'),'index');
 await new Promise(resolve=>setImmediate(resolve));
 assert.deepEqual(seen,['gioco']);assert.equal(attrs.size,0);
});
test('La galleria alpha mostra Xandria, i personaggi e il viaggio senza filmati',()=>{
 const html=fs.readFileSync('dist/progetto.html','utf8');
 const ids=['citta','vie','cavalcatura','notte-citta','locanda','scheda','fiume','valico','torcia'];
 assert.match(html,/client è ancora in alpha/);
 assert.doesNotMatch(html,/<video|\.mp4|beta chiusa|Test ambiente|Test mondo/i);
 assert.doesNotMatch(html,/clientToggle|>Pausa<|>A terra</);
 assert.doesNotMatch(html,/Torcia posata|(?:mini|client)-terra\.jpg/);
 assert.match(html,/aria-label="La scheda del personaggio"/);
 assert.match(html,/aria-label="Xandria dopo il tramonto"/);
 assert.equal((html.match(/<span>· Studio della città<\/span>/g)||[]).length,2);
 assert.match(html,/class="clientArrow clientPrev"/);
 assert.match(html,/class="clientArrow clientNext"/);
 assert.ok(html.indexOf('class="clientStage"')<html.indexOf('class="clientChoices"'));
 const choices=[...html.matchAll(/aria-controls="scena-([\w-]+)" aria-pressed="(true|false)"/g)];
 assert.deepEqual(choices.map(m=>m[1]),ids);
 assert.deepEqual(choices.filter(m=>m[2]==='true').map(m=>m[1]),['citta']);
 for(const [,id,pressed] of choices){
  assert.ok(html.includes('<figure id="scena-'+id+'"'+(pressed==='true'?'':' inert')+'>'));
  for(const name of ['client-'+id+'.jpg','mini-'+id+'.jpg']){
   assert.ok(html.includes('src="'+name+'"'));
   assert.ok(fs.existsSync('dist/'+name));
  }
 }
 assert.equal(fs.existsSync('dist/client-porta.png'),false);
 for(const name of ['client-piazza.png','mini-piazza.jpg','client-ponte.jpg','mini-ponte.jpg','client-cantina.jpg','mini-cantina.jpg'])assert.equal(fs.existsSync('dist/'+name),false);
});
