module.exports = function({pages,labels,world,nav,pics,img,ic,link,eyebrow,button,tile,cards,cont,art,splash,para,split,text,indexLinks,section}){
 const {gods,lands,seasons}=require('./cronache.json');
 const roman=['I','II','III','IV','V','VI','VII'];
 const number=n=>String(n+1).padStart(2,'0');
 const glyphs=[
 'M32 6l5 23-5 23-5-23zM17 37h30M32 52v6M13 21l8 6 5-7m12 0 5 7 8-6',
 'M8 39a24 24 0 0 1 48 0M14 39h36M32 10V2M13 15l6 6M51 15l-6 6M32 24l5 15-5 19-5-19z',
 'M32 7 9 44h46zM32 19 18 40h28zM12 49h40M23 54h18M32 19v21',
 'M32 55V20C9 44 31 52 32 52c1 0 23-8 0-32M32 8l5 8-5 4-5-4zM32 50Q11 46 9 27q9 2 14 9M32 50q21-4 23-23-9 2-14 9',
 'M5 32q27-30 54 0Q32 62 5 32zM32 11V4m0 56v-7M14 46l36-28M40 32a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 'M25 10 8 32l17 22 5-20-8-4 9-9M39 54l17-22-17-22-5 20 8 4-9 9M33 8l-1 6m-1 36-1 6',
 'M32 4v56M8 18l48 28M8 46l48-28M24 13l8 8 8-8M24 51l8-8 8 8M12 28l10-2-2-10M44 48l-2-10 10-2M12 36l10 2-2 10M44 16l-2 10 10 2'
 ];
 const mark=i=>`<svg viewBox="-4 -4 72 72" class="insignia" stroke="currentColor" fill="none" stroke-width="1.25" aria-hidden="true"><circle cx="32" cy="32" r="34" stroke-width=".58" stroke-dasharray="1 3"/><path d="${glyphs[i]}"/></svg>`;
 const photoButton=`<button class="fullPhoto expandScene" aria-label="Guarda l’immagine intera">${ic('zoom')}</button>`;
 const rule=`<span class="sunline">${ic('star')}</span>`;
 const note=(tag,body)=>`<aside class="note">${eyebrow(tag)}<p>${body}</p></aside>`;
 const down=(id,t)=>`<a href="#${id}" class="jump">${ic('open')}${t}</a>`;
 const photo=k=>k==='aelonis'?'gelo-sacro':k;
 const owner=key=>gods.findIndex(g=>g[0]===key);
 const places=Object.fromEntries(lands.map(l=>[l[0],l]));
 Object.keys(nav).forEach(n=>delete nav[n]);
 Object.assign(nav,{index:'Inizio',mondo:'Il mondo','le-lance':'Le Sette Lance',xandria:'Xandria',gioco:'Il gioco',comunita:'Comunità'});
 Object.keys(world).forEach(n=>delete world[n]);
 Object.assign(world,{mondo:'Il continente',atlante:'Atlante del Reame',calendario:'Il calendario',terre:'Taccuino di viaggio',risveglio:'Il Risveglio'});
 Object.assign(labels,{atlante:'Atlante del Reame',calendario:'Il calendario',terre:'Taccuino di viaggio'});
 Object.assign(pics,{bosco:'Un cervo tra le felci e i nastri rossi del Bosco dei Nodi',vincolo:'Un pellegrino osserva le sette Lance sopra le nubi',porto:'Una nave ormeggiata sotto le case di Porto Necrosi',morvanya:'La rotonda degli archivi invasa dalla sabbia',bacino:'Sfere d’acqua sospese sopra una nave nel Bacino di Xandros',peso:'Un colosso di pietra sorregge il ponte nei Canyon del Peso',campane:'Le barche navigano fra campanili semisommersi',specola:'La sfera armillare in ottone sotto il cielo stellato',traghetto:'Passeggeri con maschere di porcellana a bordo del traghetto'});
 for(const [id,title] of lands)labels[id]=title;
 for(const g of gods){labels[g[0]]=g[1];pics[photo(g[0])]=g[11]}
 const intro=(id,key,sub,lead,more='',focus=65,cls='')=>`<div class="splash chapterHero ${cls}" style="--focus:${focus}%">${img(key,'back',true)}<div>${eyebrow(sub)}<h1>${labels[id]}</h1><p>${lead}</p>${more}</div>${photoButton}</div>`;
 const links=(arr,caption)=>`<nav class="seeAlso" aria-label="${caption}">${eyebrow(caption)}${arr.map(k=>link(k,`<span>${labels[k]}</span><b aria-hidden="true">↗</b>`)).join('')}</nav>`;
 const pathNav=active=>`<nav class="starPath" aria-label="Le sette Lance">${gods.map(([id,n],i)=>link(id,mark(i)+`<span>${n}</span>`,'',`data-eternal="${id}" ${active===id?'aria-current="page"':''}`)).join('')}</nav>`;
 const positions=[[33.3,46],[38.1,43],[43.9,41],[51.6,34],[73.1,11.3],[86.2,40],[95.8,45.6]];
 const horizon=`<section class="horizon"><div class="sky">${img('vincolo','',true)}<div class="beacons">${gods.map(([id,n],i)=>link(id,`<i></i><span>${n}</span>`,'beacon',`style="--x:${positions[i][0]}%;--y:${positions[i][1]}%;--delay:${i*-.42}s" data-eternal="${id}" aria-label="La Lancia di ${n}"`)).join('')}</div></div><div class="hTitle">${eyebrow('Il Dogma delle Sette Luci')}<h1>Le Sette <br>Lance</h1><p>All’alba il coro intona quattro preghiere.<br>Per chi suonano gli ultimi tre rintocchi?</p>${down('eterni','I Sette Eterni')}</div></section>`;
 const shelf=(from,to)=>`<div class="portraits">${gods.slice(from,to).map(([id,name,title],j)=>link(id,`${img(photo(id))}<div><small>${roman[j+from]}</small><h3>${name}</h3><em>${title}</em></div>`,'portrait',`style="--focus:${gods[j+from][12]}%"`)).join('')}</div>`;
 pages['le-lance']=horizon+pathNav('')+`<section class="house" id="eterni">${eyebrow('Il racconto dei pellegrini')}<h2>I Custodi della Grazia</h2><p>Secondo il Tempio, <a class="founder" href="introduzione.html#auron">Auron, il Padre Fondatore</a>, creò Lumina per salvare i giusti da un mondo morente. Chiamò a proteggerli i Sette Eterni, divinità che presero forma nelle Lance. Nel cortile del Tempio un sacerdote solleva un bambino sulle spalle. Da lassù il piccolo indica a turno le Lance di Xandros, Syrax, Vhrant e Sira. A ogni nome il coro risponde con una preghiera.</p>${shelf(0,4)}${rule}${eyebrow('Le preghiere taciute')}<h2>Le Ombre della Discordia</h2><p>Il bambino ha già il dito puntato verso la quinta Lancia. Il sacerdote lo rimette a terra. Suonano le ultime tre campane e per tre volte il coro prende fiato in silenzio.</p><p>Sul lago del Nord, prima di avventurarsi sul ghiaccio, anche i più devoti sussurrano il nome di Aelonis. Le chiedono di tenere la serpe nel sonno fino all’altra riva.</p>${shelf(4,7)}</section>`+cont('calendario','specola','Le quattro stagioni del Reame');
 gods.forEach(([id,n,title,domain,area,opening,faith,heading,story,author,secret,alt,focus],i)=>{
  const next=gods[(i+1)%7],region=places[area];
  pages[id]=intro(id,photo(id),`Lancia ${roman[i]} · ${i<4?'Custodi della Grazia':'Ombre della Discordia'}`,`<em>${title}</em>${opening}`,down('culto','Il culto'),focus,'godHero')+pathNav(id)+
  `<section class="canticle" id="culto"><aside>${mark(i)}${eyebrow('Dalle Sette Luci')}<h2>${domain}</h2>${link('le-lance','Tutte le Lance','reading')}</aside><div>${para(faith)}<details class="secret"><summary>${ic('star')}La voce dei pellegrini</summary><p>${secret}</p></details></div></section>`+
  `<section class="witness">${eyebrow('Testimonianza')}<h2>${heading}</h2>${para(story)}<cite>${author}</cite></section>`+
  links([area,...lands.filter(r=>r[4]===id&&r[0]!==area).map(r=>r[0]).slice(0,2)],'Sulle tracce di '+n)+
  (i===6?cont('atlante','panorama','Dopo la settima Lancia'):cont(next[0],photo(next[0]),'La prossima Lancia · '+roman[i+1]));
 });
 const group=['Tutte',...new Set(lands.map(l=>l[2]))];
 const domains={xandros:"acqua mare sangue giustizia",syrax:"canto sole grano cielo luce",vhrant:"peso gravità roccia pietra",sira:"vita malattia piaga forma guarigione",mnemora:"memoria ricordi oblio nebbia deserto","khor-ael":"confine abisso esilio",aelonis:"inverno neve silenzio ghiaccio"};
 const row=([id,n,zone,view,god,lead,heading,body,aside],i)=>link(id,`<small>${number(i)}</small>${img(view,'rowPic')}<span>${n}<em>${zone} · ${labels[god]}</em></span><b aria-hidden="true">↗</b>`,'placeRow',`data-region="${zone}" data-land="${id}" data-find="${[lead,heading,body,aside,domains[god]].join(' ').replaceAll('|',' ').replaceAll('"','&quot;')}"`);
 const filters=`<div class="mapTools"><label>${ic('star')}<input type="search" aria-label="Cerca nell’atlante" placeholder="Cerca un luogo, una Lancia, un fenomeno…" maxlength="80"></label><div class="regionBar" role="group" aria-label="Filtra per zona">${group.map((g,i)=>`<button data-filter="${g}" aria-pressed="${!i}">${g}</button>`).join('')}</div></div>`;
 const stage=`<div class="lookout">${lands.map(([id,n,zone,p,g,line],i)=>`<div class="plate" data-preview="${id}" ${i?'hidden':''}>${img(p)}<div>${eyebrow(zone+' · '+labels[g])}<h3>${n}</h3><p>${line}</p>${link(id,'Leggi la cronaca','reading')}</div></div>`).join('')}</div>`;
 pages.atlante=intro('atlante','peso','Le vie di Lumina','Venti luoghi, dai campi di Syrax all’ultimo presidio della Costa di Cenere.',down('luoghi','Scegli una rotta'),72,'atlasHero')+
 `<section id="luoghi" class="gazette">${filters}<div class="listGrid"><div><div class="match"><span role="status" id="matches">20 luoghi</span><button id="clearMap" hidden>Azzera filtri</button></div><div class="rows">${lands.map(row).join('')}</div><p class="empty" hidden>Nessun luogo corrisponde alla ricerca. Prova con un altro nome o seleziona tutte le zone.</p></div>${stage}</div></section>`+
 links(['xandria','calendario','terre'],'Pagine del viandante')+cont('le-lance','vincolo','I pilastri del Reame');
 const focusMap={candore:80,syrax:64,pozzo:59,porto:64,'gelo-sacro':64,peso:70,traghetto:68,specola:65,bacino:68,'khor-ael':74,campane:69,vhrant:74};
 lands.forEach(([id,name,zone,p,g,lead,heading,body,aside,next],i)=>{
  const k=owner(g),dest=places[next]?.[3]||'guglie';
  pages[id]=intro(id,p,'Atlante · '+zone+' / '+number(i),lead,down('cronaca','Leggi la cronaca'),focusMap[p]||61,'landHero')+
   `<nav class="breadcrumbs" aria-label="Itinerario">${link('atlante','Torna all’atlante')}${link(g,mark(k)+labels[g])}${link('calendario','Calendario')}</nav>`+
   text(heading,body,'cronaca')+note('Sul margine della carta',aside)+
   links([g,...lands.filter(r=>r[2]===zone&&r[0]!==id&&r[0]!==next).map(r=>r[0]).slice(0,2)],'Luoghi e leggende')+cont(next,dest,'Continua il viaggio');
 });
 Object.assign(pics,{
  lagogelato:'La sagoma di una serpe sotto il lago ghiacciato attraversato dai viandanti',
  pane:'Una donna offre il primo pane della stagione',
  grifone:'Un giovane grifone in picchiata sopra una carovana nei Canyon del Peso',
  lumi:'I lumi della Veglia sui davanzali fra i ponti avvolti dalla nebbia'
 });
 pages.calendario=intro('calendario','specola','Anno 4500 d.L.','Quattro stagioni scandiscono la vita del Reame. Ciascuna ha due nomi. Uno si legge sui calendari del Tempio, l’altro si impara per strada.',down('ciclo','Le quattro stagioni'),62,'atlasHero')+
 `<section class="year" id="ciclo"><div class="months" role="group" aria-label="Le quattro stagioni">${seasons.map(([s],i)=>`<button data-season="${i}" aria-pressed="${i===0}">${roman[i]} <span>${s}</span></button>`).join('')}</div>
 ${seasons.map(([s,alias,months,p,g,a,b],i)=>`<article data-cycle="${i}" ${i?'hidden':''}>${art(p)}<div>${eyebrow(months)}<h2>${s}</h2><p>${a}</p><details class="secret"><summary>Il nome proibito</summary><h3>${alias}</h3><p>${b}</p></details>${link(g,'La Lancia di '+labels[g],'reading')}</div></article>`).join('')}</section>`+cont('atlante','campane','I luoghi del calendario');
 pages.mondo=intro('mondo','panorama','Anno 4500 d.L. · Il Reame sospeso','Dove finiscono le carte dei pellegrini cominciano le strade dei contrabbandieri.',`<div class="worldGo">${button('atlante','Esplora l’atlante')}${link('le-lance','Le Sette Lance','quiet')}</div>`,70)+
 indexLinks({reame:'Il Reame',itinerari:'Itinerari',mari:'I tre mari',tempo:'Le stagioni'})+
 text('Il Vascello della Grazia','Secondo l’insegnamento dei Custodi, Auron sollevò i giusti dal fango di un mondo morente. Del viaggio rimane un solo ricordo comune. Una stretta al petto, quella che i pellegrini sentono quando si affacciano per la prima volta sul vuoto.|Al centro di Lumina si apre la Cuna di Valthos. Le acque di un mare a forma di falce arrivano fin sotto le terrazze di Xandria. Chi parte verso ovest incontra la nebbia, chi si spinge a nord perde il suono della propria voce. In qualunque direzione si metta in cammino, prima o poi si troverà davanti alle montagne della Corona Sorda.','reame')+
 `<div id="itinerari" class="routes">${eyebrow('Tre vie da Xandria')}<h2>Fuori dalle mura</h2>${[['La via del ferro','valthos','fucine','peso','labirinto'],['Sulla strada dell’Oblio','bacino','traghetto','dune','morvanya'],['La rotta dei ghiacci','campane','gelo','eco','oceano']].map(([n,...ids])=>`<div><h3>${n}</h3><p>${ids.map(id=>link(id)).join(' <span>›</span> ')}</p></div>`).join('')}${link('atlante','Tutti i luoghi del Reame','reading')}</div>`+
 `<section class="discover" id="mari">${eyebrow('Diario di bordo')}<h2>I tre mari interni</h2>${cards(tile('bacino','bacino','Ovest','Quando il mare si solleva.'),tile('golfo','porto','Sud-est','Le acque di Porto Necrosi.'),tile('oceano','oceano','Nord','Una tempesta senza tuono.'))}</section>`+
 `<div id="tempo">${split('specola','Il calendario di Lumina','Il giorno delle due ombre','Al cambio di stagione i sacerdoti cambiano la veste all’effigie di Syrax. Alla Specola, nel frattempo, un apprendista traccia sul muro una linea di carbone. La veste nuova si sceglie consultando il calendario. La posizione della linea è più difficile da prevedere.',link('calendario','Sfoglia il calendario','reading'))}</div>`+cont('le-lance','vincolo','All’origine del mondo');
 pages.index=pages.index.replace(/<section class="discover">[\s\S]*$/,'')+
 `<section class="discover">${eyebrow('Oltre la capitale')}<h2>Le vie di Lumina</h2>${cards(tile('le-lance','vincolo','I Sette Eterni','Perché al Tempio si possono pronunciare solo quattro nomi?'),tile('atlante','bosco','Le terre selvagge','Segui le tracce dei lupi nel Bosco dei Nodi.'),tile('risveglio','soglia','Il Tempio della Prima Luce','Perché hai dimenticato il tuo nome?'))}</section>`+cont('prologo','santuario','Un racconto a scelte');
 pages.terre=pages.terre.replace(/<a [^>]*class="continue"[^>]*>[\s\S]*$/,'')+links(['dune','gelo','palude'],'Nel taccuino')+cont('atlante','morvanya','Prosegui sulla carta');
 delete pics.lance;
};
