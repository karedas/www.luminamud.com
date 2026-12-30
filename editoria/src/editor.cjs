const places=require('./voci.json');
const gods=['xandros','syrax','vhrant','sira','mnemora','khor-ael','aelonis'];
const coords=[[51,50.4,'Xandria'],[35,43,'Bacino di Xandros'],[67,38,'Bosco dei Nodi'],[35,72,'Campi di Syrax'],[55,17,'Gelo Silente'],[58,68,'I canneti']];
const primary=['introduzione','atlante','xandria','le-lance','gioco','progetto','comunita'];
const retained=['index','risveglio','prologo','calendario','terre',...primary,...gods];
const a=(id,txt,cls='')=>`<a class="${cls}" href="${id}.html">${txt}</a>`;
const redact=s=>s.replaceAll('Il Reame sospeso','Il Reame delle Sette Lance').replaceAll('Il continente sospeso','Il Reame di Lumina')
 .replaceAll('sulla terra appena sollevata','sulle terre del Reame')
 .replaceAll('I cartografi di corte hanno lasciato ampi tratti in bianco.','A occidente il mare si perde nella nebbia.')
 .replaceAll('Porta la terra sulle spalle.','Sulle spalle ha il giogo di un cavatore.')
 .replaceAll('I marinai del Nord','I pescatori del Bacino').replaceAll('Prima di salpare','Prima di calare le reti')
 .replaceAll('Sira si china sull’Abisso','Sira si china sulle acque').replaceAll('rimasti nell’Abisso','rimasti nel passato')
 .replaceAll('Atlante del Reame','Mappa del Reame').replaceAll('Il continente','Mappa del Reame').replaceAll('mondo.html','atlante.html').replaceAll('>Il mondo</a>','>Mappa</a>')
 .replaceAll('panorama.jpg','rilievo.jpg').replaceAll('Venti luoghi da esplorare.','La carta dei pellegrini.')
 .replaceAll('Gioco di ruolo testuale online','GDR testuale online · In sviluppo')
 .replaceAll('Un veliero nell’Oceano Muto sotto un’onda gigantesca','Una torre capovolta sospesa nella tela di un ragno gigantesco sopra Xandria').replaceAll('L’Oceano Muto',places.find(p=>p.id==='sarti').name).replaceAll('oceano.jpg','sarti.jpg').replaceAll('data-scene="oceano"','data-scene="sarti"')
 .replace(/alt="[^"]*(?:sospes[oa]|continente|panorama di Lumina)[^"]*"/gi,'alt="Rilievo della valle di Xandria"');
module.exports=({pages,labels,header,footer,ic})=>{
 for(const id of Object.keys(pages))if(!retained.includes(id))delete pages[id];
 Object.assign(labels,{atlante:'Mappa',gioco:'Il gioco',progetto:'Progetto',terre:'Taccuino',index:'Inizio'});
 for(const p of places)labels[p.id]=p.name;
 function onwardLink(p){
  const [route,label]=p.onward;
  const [id,anchor]=route.split('#');
  return `<a class="inkLink" href="${id}.html${anchor?'#'+anchor:''}">${label} →</a>`;
 }
 const marked=places.slice(0,coords.length);
 const points=marked.map((p,i)=>{
  const [x,y,label]=coords[i];
  return `<a href="${p.id}.html" class="pin" data-place="${p.id}" style="left:${x}%;top:${y}%" aria-label="${p.name}" aria-controls="nota" aria-current="${i===0}"><i></i><span>${label}</span></a>`
 }).join('');
 const notes=places.map((p,i)=>`<div data-note="${p.id}" ${i?'hidden':''}><a href="${p.id}.html"><img loading="lazy" src="${p.art}.jpg" width="160" height="90" alt=""><div><h2>${p.name} ↗</h2><p>${p.lead}</p></div></a></div>`).join('');
 function directory(current){
  const row=p=>`<a href="${p.id}.html" data-destination="${p.id}"${current===p.id?' aria-current="page"':''}><img loading="lazy" width="68" height="44" src="${p.art}.jpg" alt=""><span>${p.name}${p.sighting?`<em>${p.sighting}</em>`:''}</span></a>`;
  const group=(title,list)=>`<section><h3>${title}</h3>${list.map(row).join('')}</section>`;
  const i=places.findIndex(p=>p.id===current);
  const step=(delta,txt)=>a(places[(i+delta+places.length)%places.length].id,txt,'stepPlace');
  return `<nav class="directory" aria-label="Luoghi del Reame">
${i<0?'':`<div class="travelBar">${a('atlante','← Mappa')}<button type="button" aria-controls="placeShelf" aria-expanded="false">Luoghi ▾</button>${step(-1,'<span aria-label="Luogo precedente">←</span>')}${step(1,'<span aria-label="Luogo successivo">→</span>')}</div>`}
   <div id="placeShelf"><label><input type="search" aria-label="Cerca un luogo o una creatura" placeholder="Luogo o creatura…" maxlength="64"><span role="status">${places.length}</span></label>
   <div class="placeRows">${group('Sulla mappa',marked)}${group('Senza coordinate',places.slice(coords.length))}<p hidden>Nessun luogo trovato.</p></div></div></nav>`;
 }
 pages.atlante=`<section class="atlasPage"><div class="atlasTitle"><div><small>Archivio di Xandria · 4500 d.L.</small><h1>La carta del Reame</h1></div><p>Segui il filo dei cacciatori nel Bosco dei Nodi o cerca il veliero che sorvola il Bacino di Xandros.</p></div>
 <div class="atlasGrid"><div class="mapView"><div class="chart"><div class="landscape"><img src="rilievo.jpg" width="1672" height="941" alt="La valle di Xandria fra rilievi innevati, colline e acque che sfumano nella nebbia a occidente" fetchpriority="high"><div class="haze"></div>${points}</div></div>
 <aside id="nota" aria-live="polite" aria-atomic="true">${notes}<div class="mapControls"><button aria-label="Luogo precedente" data-cycle-map="-1">←</button><span>01 / ${places.length}</span><button aria-label="Luogo successivo" data-cycle-map="1">→</button></div></aside></div>${directory("atlante")}</div>
 <nav class="horizons" aria-label="Altre letture">${a('terre','Taccuino di viaggio')}${a('calendario','Il calendario')}${a('le-lance','Le Sette Lance')}</nav>
 </section>`;
 for(const p of places.slice(1)){
  const onward=onwardLink(p);
  pages[p.id]=`<article class="voice"><div class="voicePhoto"><img src="${p.art}.jpg" fetchpriority="high" alt="${p.name}"><div><small>${p.tag}</small><h1>${p.name}</h1></div></div><div class="manuscript"><p>${p.lead}</p>${p.story.split('|').map(s=>`<p>${s}</p>`).join('')}${a('atlante','← Torna alla mappa','inkLink')}${onward}</div></article>`;
 }
 for(const p of places){
  pages[p.id]=`<div class="travelGrid"><div class="readingView">${pages[p.id]}</div>${directory(p.id)}</div>`;
 }
 const scenes=[
  ['citta','Alle porte di Xandria','Selviana raggiunge il ponte che conduce alla città cinta di mura, circondata dal fiume.',1600,960],
  ['vie','Tra le vie di Xandria','La via del Falco si apre fra portici e tetti, percorsa dal nuovo personaggio rappresentato sulla mappa.',1600,960],
  ['cavalcatura','Davanti alla Locanda del Ponte','La fontana, gli edifici della piazza e le nuove figure dei viandanti, a piedi e a cavallo.',1298,855,'Studio della città'],
  ['notte-citta','Xandria dopo il tramonto','Lanterne e bracieri illuminano la piazza e le vie fra le case. Tre viandanti si incontrano nel buio.',1298,855,'Studio della città'],
  ['locanda','La sala della locanda','Viandanti e mercanti si radunano fra i tavoli, accanto al fuoco.',1600,960],
  ['scheda','La scheda del personaggio','Il corredo di Selviana con gli spazi per l’equipaggiamento, lo zaino, il peso trasportato e il suo ritratto.',1120,706],
  ['fiume','Il ponte sul torrente','Selviana attraversa il ponte di pietra fra la locanda e le torri della valle.',1600,960],
  ['valico','Il Valico della Spina','Un sentiero innevato si insinua fra i contrafforti di roccia. La temperatura scende sotto lo zero.',1600,960],
  ['torcia','La luce durante il viaggio','Con la torcia accesa impugnata, Selviana distingue il sentiero nella bufera prima dell’alba.',1600,960]
 ];
 const gallery=`<section class="clientGallery" id="client" aria-labelledby="client-title" aria-roledescription="galleria">
  <h2 id="client-title">Dentro il client <small>Alpha</small></h2>
  <p>Il client è ancora in alpha. Le schermate di gioco e gli studi di Xandria mostrano alcune delle funzionalità in sviluppo, non la versione definitiva. <a class="entryLink inkLink" href="https://play.luminamud.com/">Accedi a Lumina →</a></p>
  <div class="clientStage" aria-live="polite">
   ${scenes.map(([id,title,description,width,height,kind],i)=>`<figure id="scena-${id}"${i?' inert':''}>
    <button type="button" class="clientZoom" aria-label="Ingrandisci · ${title}" aria-haspopup="dialog"><img draggable="false" width="${width}" height="${height}" loading="lazy" src="client-${id}.jpg" alt="${description}"></button>
    <figcaption>${title}${kind?` <span>· ${kind}</span>`:''}</figcaption>
   </figure>`).join('')}
  </div>
  <div class="clientStrip">
   <button type="button" class="clientArrow clientPrev" aria-label="Schermata precedente"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M16 4 8 12l8 8"/></svg></button>
   <div class="clientChoices" role="group" aria-label="Schermate di gioco">
    ${scenes.map(([id,title],i)=>`<button type="button" aria-controls="scena-${id}" aria-pressed="${i===0}" aria-label="${title}" title="${title}"><img src="mini-${id}.jpg" alt="" loading="lazy" draggable="false"></button>`).join('')}
   </div>
   <button type="button" class="clientArrow clientNext" aria-label="Schermata successiva"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m8 4 8 8-8 8"/></svg></button>
  </div>
 </section>`;
 pages.progetto=`<section class="workshop"><small>Lumina 2.0 · Gioco in sviluppo</small><h1>Dietro Lumina</h1>
 <p class="opening">Come si fa ad avere paura di attraversare un ponte in un gioco di ruolo testuale?</p>
 <p>Alzi la lanterna. Sul parapetto ci sono solchi di artigli ancora chiari nel legno. Fai un passo e qualcosa, sotto le assi, fa un passo con te. Ti fermi. Da sotto ne arriva un altro.</p>
 <p>Per costruire una scena così dobbiamo decidere fin dove arriva la luce, chi può sentire quei passi e cosa vede il compagno che ti aspetta sull’altra sponda. È il lavoro che facciamo su Lumina.</p>
 ${gallery}
 <h2>Come usiamo l’intelligenza artificiale</h2><p>Il mondo, i personaggi e le regole di Lumina nascono da idee originali. Nel lavoro creativo usiamo anche l’intelligenza artificiale per esplorare scene e produrre immagini, come quelle che accompagnano queste pagine.</p>
 <p>L’AI ci affianca anche nella progettazione dei sistemi di gioco e nello sviluppo del codice. Ci aiuta a confrontare diverse soluzioni, costruire prototipi e preparare test. A decidere cosa entra nel Reame siamo noi, dopo averlo provato.</p>
 ${a('gioco','Come si gioca →','inkLink')}${a('comunita','Segui lo sviluppo →','inkLink')}</section>`;
 const about=`<div class="devNote"><small>Gioco di ruolo testuale online</small>${a('gioco','Come si gioca a Lumina →')}</div>`;
 pages.index=pages.index.replace('<section class="discover">',about+'<section class="discover">');
 const substitute={specola:'sarti',labirinto:'fucine',porto:'bosco',golfo:'saline',cenere:'voliera',corona:'peso',eco:'gelo'};
 for(const id of gods){
  const used=new Set();
  pages[id]=pages[id].replace(/<a [^>]*href="([\w-]+)\.html"[^>]*>[\s\S]*?<\/a>/g,(s,target)=>{
   const next=substitute[target]||target;
   if(!places.some(p=>p.id===next))return s;
   if(used.has(next))return '';
   used.add(next);return substitute[target]?a(next,labels[next]+' ↗'):s;
  });
 }
 function frame(id,body){
  const reame=['xandria','le-lance','vhra','zul','nil-vhor','terre','calendario'];
  const parent=gods.includes(id)?'le-lance':['vhra','zul','nil-vhor'].includes(id)?'terre':['risveglio','prologo'].includes(id)?'gioco':!primary.includes(id)&&!reame.includes(id)&&id!=='index'?'atlante':'';
  const current=primary.includes(id)||reame.includes(id)?id:parent;
  const item=(k,name=labels[k])=>`<a href="${k}.html"${id===k?' aria-current="page"':current===k?' aria-current="location"':''}>${name}</a>`;
  const realmActive=reame.includes(current);
  const realm=`<div class="drop${realmActive?' active':''}"><button type="button" class="navTrigger" aria-expanded="false" aria-controls="sub">Il mondo ${ic('open')}</button><div id="sub" hidden>${item('xandria')}${item('le-lance')}${item('vhra')}${item('zul')}${item('nil-vhor')}${item('terre','Taccuino di viaggio')}${item('calendario','Calendario e stagioni')}</div></div>`;
  const nav=[item('introduzione'),realm,item('atlante','Mappa'),item('gioco'),item('progetto'),item('comunita')];
  let top=header(id).replace(/(<nav [^>]*id="mainnav"[^>]*>)([\s\S]*?)<\/nav>/,(_,open)=>open+nav.join('')+'</nav>');
  const crumbs=id==='index'||id==='prologo'?'':`<nav class="pathway" aria-label="Percorso">${a('index','Inizio')}${parent?a(parent,labels[parent]):''}<span aria-current="page">${labels[id]}</span></nav>`;
  const up=`<button type="button" class="toTop" aria-label="Torna su" hidden>↑ <span>Torna su</span></button>`;
  const bottom=footer.replace(/>Il mondo</g,'>Mappa<');
  return redact(top+`<main id="lettura" tabindex="-1">${crumbs}${body}</main>`+up+bottom);
 }
 return {frame,redact};
};
