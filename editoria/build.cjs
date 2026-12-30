const fs=require('node:fs'),path=require('node:path');
const pages={},nav={index:'Inizio',mondo:'Il mondo',xandria:'Xandria',gioco:'Il gioco',comunita:'Comunità'},world={mondo:'Il continente',xandria:'Xandria','le-lance':'Le Sette Lance',terre:'Le Terre Lontane',risveglio:'Il Risveglio'};
const labels={...nav,...world,prologo:'Il prologo'};
const pics={regina:'Krys-Thea II sullo scalone del Palazzo della Sentenza',guard:'Il volto di un Custode dietro la maschera dorata',gelo:'Una lanterna sulla distesa ghiacciata del Nord',dune:'Carovana nella foschia delle Dune Nebbiose',palude:'La traversata della Palude della Carne',notte:'Xandria al calare del sole',giorno:'Xandria di giorno',coro:'La Cattedrale del Coro',guglie:'Le Guglie del Velo',panorama:'Il continente sospeso',lance:'Le Lance all’orizzonte',santuario:'Il Santuario del Coro Profondo',tabula:'Il rito della Tabula Rasa','prima-luce':'Il Tempio della Prima Luce',bronzo:'La soglia del Tempio',frammenti:'Testimonianze ai margini del Reame'};
const src=k=>k+(['lance','notte','giorno','prima-luce','bronzo','frammenti','coro'].includes(k)?'.webp':'.jpg');
const sizes={filorosso:' width="619" height="619"',pergamena:' width="1983" height="793"'};
const img=(k,c='',eager=false)=>`<img class="${c}" src="${src(k)}"${sizes[k]||''} alt="${pics[k]}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`;
const icons={
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 moon:'<path d="M20 15.5A9 9 0 0 1 8.5 4 9 9 0 1 0 20 15.5Z"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1"/>',
 quill:'<path d="M3 22 17 8M6 19C5 9 12 3 22 2c0 3-1 7-3 10l-6 2 3 1c-2 2-6 4-10 4Z"/>',
 zoom:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',bars:'<path d="M2 7h20M2 16h20"/>',open:'<path d="m6 9 6 6 6-6"/>',
 star:'<circle cx="12" cy="12" r="8"/><path d="m12 0 2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4zM4 4l5 5m6 6 5 5M4 20l5-5m6-6 5-5"/><path d="m12 4 1.5 8-1.5 8-1.5-8z" fill="currentColor"/>'};
const ic=k=>`<svg class="icon ${k}" viewBox="0 0 24 24" aria-hidden="true">${icons[k]}</svg>`;
const link=(k,name=labels[k],c='',extra='')=>`<a href="${k}.html" class="${c}"${extra?' '+extra:''}>${name}</a>`;
const brand=link('index',`${ic('star')}<span>Lumina</span><sup>2.0</sup>`,'brand');
const pro=link('prologo',ic('quill')+'Leggi il prologo','btn outline');
const header=id=>`<a class="skip" href="#lettura">Vai al contenuto</a><header>${brand}<nav id="mainnav" aria-label="Navigazione principale">${Object.entries(nav).map(([k,n])=>{
 const active=k===id?'aria-current="page"':'';
 if(k==='mondo')return `<div class="drop ${['terre','le-lance','risveglio'].includes(id)?'active':''}">${link(k,n,'',active)}<button aria-label="Indice del mondo" aria-expanded="false" aria-controls="sub">${ic('open')}</button><div id="sub" hidden>${Object.entries(world).map(([k,v])=>link(k,v)).join('')}</div></div>`;
 return link(k,n,'',active)
}).join('')}</nav>${id==='prologo'?link('risveglio','Il Risveglio','btn outline'):pro}<a class="btn gold entryLink" href="https://play.luminamud.com/"><svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><circle cx="16" cy="8" r="5.25"/><circle cx="17.5" cy="6.5" r="1"/><path d="M12.25 11.75 3 21m2-2 2 2m.5-4.5 2 2"/></svg>Accedi</a><button class="menu" aria-label="Menu" aria-controls="mainnav" aria-expanded="false">${ic('bars')}</button><div class="meter"></div></header>`;
const footer=`<footer>${brand}<div>${link('mondo','Il mondo')} ${link('gioco')} ${link('comunita')} <a href="https://luminamud.com/privacy">Privacy</a></div><small>© 2026 Lumina MUD · <a href="/copyright">Copyright</a></small></footer>`;
const eyebrow=t=>`<span class="kicker">${t}</span>`;
const button=(k,title)=>link(k,title,'btn gold');
const tile=(k,p,t,d)=>link(k,`${img(p)}<div><small>${t}</small><h3>${labels[k]}</h3><span>${d}</span></div>`,'tile');
const cards=(...items)=>`<div class="tiles">${items.join('')}</div>`;
const toCity=tile('xandria','giorno','La capitale','Sette fiumi e un solo canto.');
const toLances=tile('le-lance','lance','I pilastri','Quattro nomi da invocare, tre da tacere.');
const toWild=tile('terre','palude','Oltre le mura','Le pagine di un taccuino di viaggio.');
const toWake=tile('risveglio','prima-luce','Il rito','Il nome che ti hanno scelto.');
const cont=(k,p,t='Continua a leggere')=>link(k,img(p)+`<div>${eyebrow(t)}<h2>${labels[k]}</h2></div>`,'continue');
const art=(p,cap='',c='')=>`<figure class="${c}"><button data-zoom aria-label="Ingrandisci la scena">${img(p)}${ic('zoom')}</button>${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`;
const splash=(k,p,sub,desc,more='')=>`<div class="splash">${img(p,'back',true)}<div>${eyebrow(sub)}<h1>${labels[k]}</h1><p>${desc}</p>${more}</div></div>`;
const para=body=>body.split('|').map(t=>`<p>${t}</p>`).join('');
const split=(p,sub,title,txt,cta='',c='')=>`<section class="split ${c}">${art(p)}<div>${eyebrow(sub)}<h2>${title}</h2>${para(txt)}${cta}</div></section>`;
const text=(title,body,id='')=>`<section class="prose" ${id?`id="${id}"`:''}><h2>${title}</h2>${para(body)}</section>`;
const quote=(line,author)=>`<blockquote>${ic('star')}<p>«${line}»</p><cite>${author}</cite></blockquote>`;
const indexLinks=(items)=>`<nav class="chapters" aria-label="In questa pagina">${Object.entries(items).map(([k,n])=>`<a href="#${k}">${n}</a>`).join('')}</nav>`;
const entries=(items)=>`<dl>${items.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const section=(title,items,id='')=>`<section class="prose" ${id?`id="${id}"`:''}><h2>${title}</h2>${entries(items)}</section>`;
const scenes=[['regina','Il Palazzo della Sentenza','xandria'],['guglie','Il mercato di Xandria','xandria'],['panorama','La via delle Lance','mondo'],['gelo','Il Gelo Silente','terre']];
pages.index=`<section class="hero"><div class="stage">${img('regina','back',true)}<div class="dust" aria-hidden="true"></div></div>
<div class="intro">${eyebrow('Gioco di ruolo testuale online')}<h1>Lumina</h1><div class="subline">Il continente sospeso</div>
<p>Ti risvegli senza memoria. A Xandria lo chiamano un dono. Nessuno ti dice cosa hai dovuto dare in cambio.</p>
<div class="actions">${button('mondo','Esplora il mondo')}${link('gioco',ic('book')+'Come si gioca','quiet')}</div></div>
<div class="sceneNav"><div class="thumbs" role="group" aria-label="Scene del Reame">${scenes.map(([p,t,d],i)=>`<button data-scene="${p}" data-target="${d}.html" aria-label="${t}" title="${t}" aria-pressed="${i===0}">${img(p)}</button>`).join('')}</div>
<div class="caption">${link('xandria','Il Palazzo della Sentenza','currentScene','aria-live="polite"')}<button aria-label="Guarda la scena intera" data-zoom>${ic('zoom')}</button></div></div></section>
<section class="discover">${eyebrow('Atlante di Lumina')}<h2>Sentieri del Reame</h2>${cards(toCity,toLances,toWild)}</section>`;
pages.mondo=splash('mondo','panorama','Il mondo di Lumina','Fuori dalle mura di Xandria, la prima cosa che perdi è il suono del Coro. La seconda dipende dalla strada che scegli.')+
indexLinks({reame:'Il Reame',centro:'La capitale',confini:'I confini',inizio:'Il tuo ingresso'})+
text('Una terra sospesa',`In una giornata limpida, da qualunque strada del continente puoi vedere le Lance. A volte ne distingui solo una. Altre volte, fra una cresta e l’altra, scopri che una di quelle che avevi preso per montagne continua ben oltre le nuvole.|I sacerdoti raccontano che Auron le piantò nella terra quando sollevò il Reame. Il nome che danno alla forza che lo tiene sospeso è <em>Grazia</em>. A un muratore basta appoggiare la guancia a una parete per riconoscerne il ronzio. Se gli chiedi da dove provenga, ti indica la Lancia più vicina.|A ognuna è legato un Eterno. Quattro hanno altari nelle città. Delle altre tre si parla sottovoce. Eppure, da questa distanza, tutte e sette sembrano reggere lo stesso peso.`,'reame')+
`<div class="center">${link('le-lance','Conosci i Sette Eterni','reading')}</div>`+
`<div id="centro">${split('guglie','Il cuore del Reame','Tutte le strade di Xandria',`Sette fiumi entrano nella capitale. A seguirli controcorrente si passa sotto acquedotti di pietra chiara, poi sotto ponti tanto alti che le barche sembrano ferme.|Più ti avvicini alle guglie, più diventa difficile distinguere il canto di Syrax dal rumore dell’acqua. Al primo cancello un Cancelliere ha già aperto il registro alla pagina giusta.`,link('xandria','Entra a Xandria','reading'))}</div>`+
text('Dove finiscono le mappe',`La carta di un mercante ha un centro molto preciso e bordi assai vaghi. A ovest il tratto della strada si perde nelle Dune Nebbiose. A sud-est i canali della Palude della Carne si ramificano finché l’inchiostro forma una macchia. Il Nord è un foglio bianco con due parole, <em>Gelo Silente</em>.|Chi disegna le carte dei Margini conserva le correzioni in un quaderno a parte. A ogni stagione certe distanze cambiano. La copia destinata alla capitale rimane identica.`,'confini')+
art('dune','Le Dune Nebbiose, a ovest di Xandria','wide')+
`<div class="center">${link('terre','Sfoglia il taccuino di viaggio','reading')}</div>`+
text('La strada che tocca a te',`Qualunque regione ti accolga, la prima finestra che vedrai sarà rivolta a Xandria. È così in ogni Tempio della Prima Luce. Il Custode ti consegnerà un nome e ti mostrerà il cammino verso la capitale.|Dopo la porta di bronzo potrai seguirlo. Oppure potrai voltarti e guardare, per la prima volta, che cosa c’è dall’altra parte del tempio.`,'inizio')+cont('risveglio','prima-luce');
pages.xandria=splash('xandria','giorno','La capitale','A ogni alba l’oro delle guglie accende le finestre, una strada alla volta. Il Coro canta già da ore.',`<div class="light" role="group" aria-label="Luce di Xandria"><button aria-pressed="true" data-light="giorno">${ic('sun')}Giorno</button><button aria-pressed="false" data-light="notte">${ic('moon')}Notte</button></div>`)+
indexLinks({guglie:'Le guglie',coro:'Il Coro',trono:'Il Trono',ordini:'I cinque ordini'})+
text('Le Guglie del Velo',`Xandria sorge fra quattro Lance, nel punto in cui il Reame ha deciso di porre il proprio centro. La prima cosa che vedi da lontano sono le statue d’oro in cima alle torri. Ritraggono gli Aurati che la città ha scelto di ricordare. Dal basso hanno tutti il sole dietro la testa.|Dal Foro delle Sentenze una scalinata sale verso il Quartiere Alto. A ogni svolta ti sembra di aver raggiunto la terrazza più elevata. Poi, fra due colonne, appare un’altra rampa. Per ritrovare la strada i barcaioli consigliano di tenere d’occhio i fiumi. Le ombre delle guglie, dicono, confondono anche chi è nato qui.`,'guglie')+
art('guglie','Il Quartiere Alto visto dal Foro delle Sentenze','wide')+
`<div id="coro">${split('coro','I Cantori del Velo','Il canto che tiene il sole',`Ogni quattro ore un monaco prende posto sotto la cupola. Chi lo precede aspetta che la sua voce trovi esattamente la stessa nota. Per un respiro cantano insieme. Solo allora il primo può tacere.|A Syrax si attribuisce il giorno. Ai Cantori spetta mantenerlo. Nelle notti che durano tre giorni, le famiglie aspettano fuori dalla Cattedrale del Coro.|Se uno stallo rimane vuoto, lo coprono con un drappo azzurro. Ne tengono sempre uno pronto.`,link('le-lance','Leggi di Syrax e degli Eterni','reading'))}</div>`+
text('Il Palazzo della Sentenza',`La folla apre due corridoi per i Cancellieri d’Oro. Quando passa Krys-Thea II, anche chi è in fondo alla piazza china la testa. Della Regina, da laggiù, si vede soprattutto il lungo strascico blu che scivola sul marmo.|Il Trono di Luce è la sorgente dell’Icore, il bagliore che scorre nel sangue degli Aurati. La stessa autorità che lo riconosce può ritirarlo. A pronunciare la sentenza per le strade sono i Mastini di Xandros.`,'trono')+
art('regina','Krys-Thea II fra i Cancellieri d’Oro','wide')+
`<aside class="note">${eyebrow('Dalla zecca')}<p>Prova a sovrapporre due monete di anni diversi. I bordi combaciano. Il profilo della Regina, qualche volta, no.</p></aside>`+
section('I cinque ordini di Xandria',[
 ['I Mastini','Inquisitori di Xandros, portano il nero e l’oro. Bussano tre volte. In città si impara presto a riconoscere quella cadenza.'],
 ['I Cantori del Velo','Servono Syrax. Regolano i turni sotto la cupola perché il canto sopravviva a ogni singola voce.'],
 ['I Custodi della Prima Luce','Accolgono i Risorti al primo respiro, porgono la coppa e suggeriscono le parole del Giuramento.'],
 ['I Cancellieri d’Oro','Amministrano il Trono. Di ciascun Risorto conservano una registrazione che l’interessato non può consultare.'],
 ['Gli Aurati','L’Icore illumina le loro vene. Quando la luce si spegne, alla famiglia viene chiesto il silenzio.']
],'ordini')+cont('le-lance','lance');

const eterni=[
 ['Xandros','Re di Spade','Lancia della Giustizia','La sua legge regola la discendenza degli Aurati e il giudizio dei Mastini. A Xandria l’accusa stessa è considerata una prova. Per questo gli archivi ricordano così tante condanne e così poche assoluzioni.','Quando l’Icore di un Aurato perde luce, la famiglia fa sparire i suoi ritratti prima ancora che arrivino i Mastini.'],
 ['Syrax','Madre del Giorno','Lancia del Cielo','La voce di Syrax tende il Velo della Luce. I Cantori di Xandria le prestano il fiato a turno. Se l’alba tarda, si chiede alla città intera di unirsi al Coro.','Nelle case dei Cantori si contano i giorni dai cambi di turno. È un metodo più affidabile del sole.'],
 ['Vhrant','L’Immobile','Lancia del Fondamento','Tiene sulle spalle il peso del continente. Non ha mai risposto a una supplica. Dopo un terremoto il villaggio colpito riceve un elenco di penitenze, poi si comincia a ricostruire.','Al Nord, dove gli altari sono rari, la terra rimane immobile anche negli inverni peggiori.'],
 ['Sira','Donatrice di Vita','Lancia della Misericordia','A Sira spetta scegliere le anime che possono risalire dall’Abisso. Nei Templi della Prima Luce ricevono un nuovo corpo. Il primo respiro del Risorto è il momento in cui i Custodi ringraziano la Donatrice.','Fra tutte le domande del rito ne manca una. Nessun Custode chiede al Risorto se ricordi di essere morto.'],
 ['Mnemora','La Ladra di Memorie','Lancia Maledetta','Le attribuiscono il furto dei ricordi di chi ritorna. Dal pulpito il suo gesto è una colpa. Davanti al letto di un Risorto, lo stesso vuoto prende il nome di Tabula Rasa e diventa una benedizione.','Si racconta che i bambini di Xandria sognino tutti lo stesso nome. Al mattino nessuno riesce a ripeterlo.'],
 ['Khor-Ael','L’Apostata del Margine','Lancia dell’Esilio','Un tempo vegliava su Auron. Ora, secondo le omelie, tenta di aprire un varco ai demoni dell’Abisso. I Mastini pattugliano i passaggi dove il confine si fa più sottile.','C’è una domanda che i viandanti si fanno lontano dai posti di guardia. Da quale lato del confine si trova davvero Khor-Ael?'],
 ['Aelonis','La Silenziosa','Lancia del Silenzio','Dimora sotto il Gelo Silente. Le scritture prescrivono di placarla e si fermano lì. Non le attribuiscono una guerra, una vittima o una colpa precisa.','Nelle case antiche della capitale il suo nome si tace dopo il tramonto. Nel Nord lo pronunciano al primo fiocco di neve.']
];
const listGods=group=>`<div class="gods">${group.map(([n,t,l,p,q],i)=>`<details id="${n.toLowerCase()}" ${i?'':'open'}><summary><span>${n}<em>${t}</em></span><small>${l}</small></summary><p>${p}</p><p class="whisper">${q}</p></details>`).join('')}</div>`;
pages['le-lance']=splash('le-lance','lance','I Sette Eterni','Dal pulpito se ne lodano quattro. Sul profilo delle montagne, però, se ne contano sempre sette.')+
indexLinks({auron:'Auron',custodi:'I quattro Custodi',ombre:'Le tre Ombre'})+
text('L’atto di Auron',`Auron sollevò la terra e vi piantò le Lance. Così comincia il racconto che si insegna a Xandria. Quattro pilastri furono affidati ai Custodi della Grazia. Gli altri andarono alle Ombre della Discordia, perché anche la discordia avesse un limite.|Ciascuna Lancia è la dimora di un Eterno. Di Auron, che le assegnò tutte, si conserva molto meno. Nessuno sa descriverne il volto. A seconda della provincia cambia persino il nome con cui i fedeli si rivolgono a lui.`,'auron')+
`<section class="prose" id="custodi">${eyebrow('Le preghiere dell’alba')}<h2>I Custodi della Grazia</h2>${listGods(eterni.slice(0,4))}</section>`+
art('santuario','Il Santuario del Coro Profondo','wide')+
`<section class="prose" id="ombre">${eyebrow('I nomi taciuti')}<h2>Le Ombre della Discordia</h2><p>Durante la preghiera della sera il sacerdote lascia tre pause. I fedeli più anziani sanno quale nome corrisponde a ciascun silenzio.</p>${listGods(eterni.slice(4))}</section>`+cont('terre','gelo');
pages.terre=splash('terre','gelo','Taccuino di viaggio','Ho perso due muli sul lago, il mio nome fra le dune e quasi la vita in una palude. Se riparti domani, porta con te queste pagine.')+
indexLinks({nord:'Il Gelo Silente',ovest:'Le Dune Nebbiose',sud:'La Palude della Carne'})+
text('Tre strattoni sul Gelo Silente',`Con la prima neve il silenzio di Aelonis scende sulla valle. Vedi spaccarsi la montagna e la valanga ti arriva addosso senza un rombo. Sul lago le guide ci hanno legati con una corda. Uno strattone per fermarsi, due per ripartire.|Poco prima del passo ho sentito tre strattoni. Mi sono voltato appena in tempo per vedere le fauci della serpe sfondare il ghiaccio fra i due muli. La corda mi ha rovesciato a terra e ha cominciato a trascinarmi verso lo squarcio.|Ho tirato l’accetta per il manico. Il guanto s’è impigliato nel laccio. Me lo sono sfilato coi denti e al secondo colpo ho tranciato la corda. Della carovana, sul ghiaccio, eravamo rimasti in due. L’altro era il ragazzo che avevo legato dietro di me.|Oggi, prima di mettere piede sul lago, faccio provare a tutti a estrarre la lama con i guanti.`,'nord')+
art('dune','Ovest  ·  Le Dune Nebbiose','wide')+
text('Un nome da custodire fra le dune',`Prima di entrare nella nebbia ci siamo scambiati i nomi. Ciascuno doveva custodire quello di chi lo precedeva nella fila. Mi è toccato il nome della donna con il mantello color ruggine. Per tutto il pomeriggio l’ho ripetuto a ogni passo.|Al tramonto, sopra la cresta di una duna, è comparso un arco. C’era ancora la scanalatura del portone, consumata all’altezza di una mano. Abbiamo attraversato l’apertura uno per volta, perché fra i pilastri si vedevano ancora le torri di Morvanya. Dalla cima della duna, un passo più in là, vedevamo solo le rovine.|Alla seconda sosta ho restituito il nome alla donna. L’ha scritto nella sabbia, lo ha studiato a lungo e mi ha chiesto se fossi sicuro. Prima di risponderle ho cercato con gli occhi l’uomo che camminava dietro di me.|Era già lì. «Mi dispiace», mi ha detto. «L’ho ripetuto finché ho potuto.»`,'ovest')+
art('palude','Sud-est  ·  I canali della Palude della Carne','wide')+
text('Il richiamo della cantatrice',`Su un ramo a pelo d’acqua era appesa una lanterna. Un bambino chiamava la madre. «Tieniti forte, vengo io!» Ho allungato il remo e il barcaiolo me l’ha strappato di mano.|«È una cantatrice. Guarda dove finisce il ramo.» La lanterna si è mossa. Sotto, nel fango, ho distinto i resti di una barca stretta fra le radici. Una mano spuntava ancora dal fasciame.|Quando è passata la barca dietro di noi ho provato ad avvertirli. Dalle canne la mia voce è arrivata prima.|«Tieniti forte, vengo io!»|A poppa si è alzato un uomo. L’ho visto tendere il remo verso il ramo.`,'sud')+cont('xandria','notte','Ritorno alla capitale');
pages.risveglio=splash('risveglio','prima-luce','Il tuo ingresso','Qualcuno sa già come ti chiami. È la prima cosa che scopri di te, e devi credergli sulla parola.')+
indexLinks({luogo:'Il Tempio',dono:'La Tabula Rasa',patto:'Il Giuramento'})+
text('Il marmo freddo',`Ti svegli con una guancia contro la pietra. La luce entra da una finestra troppo alta per vedere il cielo. Accanto a te un Custode tiene una coppa d’argento. Aspetta che tu riesca a sederti prima di avvicinarla alle tue labbra.|Ti chiama Risorto. Dice che Sira ti ha riportato dall’Abisso e che il corpo a cui stai cercando di abituarti adesso è tuo. Muovi le dita. Su una nocca c’è un piccolo segno bianco. Sai che è una cicatrice. Non sai come te la sei fatta.`,'luogo')+
`<div id="dono">${split('tabula','Il dono di Sira','La Tabula Rasa',`Ricordi a cosa serve una chiave. Non trovi nella memoria una sola porta che tu abbia aperto. Il Custode chiama questa assenza Tabula Rasa. Ti spiega che puoi ricominciare senza portarti dietro le colpe di prima.|Una delle preghiere che recita accusa Mnemora di averti sottratto i ricordi. Vorresti chiedergli perché si ringrazia Sira per la stessa cosa. Lui ha già posato la coppa.`,link('le-lance','Sira e Mnemora','reading'))}</div>`+
text('Il Giuramento del Risveglio',`Il Custode indica tre righe incise sull’altare. Ti chiede di riconoscerti come un frammento del Vascello, un filo della trama e una mano della Grazia. Ti suggerisce le parole una alla volta. Alla terza riga ti accorgi che le labbra si muovono un istante prima delle sue.|Il bronzo si apre senza un cigolio. Dalla strada entra odore di pane e, per la prima volta, ti viene fame. Il Custode sorride. Questa sembra essere la risposta che aspettava.`,'patto')+
art('bronzo','Le porte della Prima Luce','wide')+cont('prologo','guard','Scegli le tue prime parole');
Object.assign(pics,{
 pontedelfalco:'La guida chiede silenzio mentre tre artigli affiorano tra le assi del ponte',
 filorosso:'Un lupo osserva due viandanti che seguono il filo rosso nel Bosco dei Nodi',
 pergamena:'Una penna intinta nell’inchiostro sfiora la pergamena a lume di candela',
 compagnia:'Tre viaggiatori discutono la rotta attorno a una carta a lume di candela',
 primipassi:'Il primo passo oltre un arco di pietra sulla strada che scende a valle',
 varco:'Una lama di luce passa tra i battenti di bronzo del Tempio',
 controluce:'La luce rivela le tracce di una frase cancellata dalla pergamena',
 inchino:'Al mercato la folla si inginocchia davanti al Palazzo',
 sussurro:'Dal pennino posato sul marmo si allargano cerchi dorati',
 coppa:'Il sigillo sul polso di chi porge la coppa d’argento',
 moneta:'Una moneta d’oro fra le dita davanti alla scalinata deserta'
});
pages.gioco=require('./src/guida.cjs')({splash,link,cont,art});
pages.comunita=splash('comunita','compagnia','Fuori dal gioco','Qui si incontrano le persone che danno voce ai personaggi di Lumina.')+
`<section class="social"><div>${eyebrow('Discussioni della comunità')}<h2>Il forum</h2><p>Il forum è temporaneamente non disponibile. Nel frattempo puoi raggiungerci su Discord.</p><button class="btn" type="button" disabled style="color:#b4bbc5;border:1px solid #657080;background:#101926;cursor:not-allowed">Visita il forum</button></div><div>${eyebrow('Incontra gli altri giocatori')}<h2>Discord</h2><p>Entra nella lobby di Lumina per conoscere gli altri giocatori e fare le tue prime domande.</p><a class="btn outline" href="https://discord.gg/WAHqTd47zS" target="_blank" rel="noopener noreferrer">Entra su Discord</a></div></section>`+cont('gioco','primipassi','Muovi i primi passi');
pages.prologo=require('./src/racconto.cjs')({img,link,eyebrow,ic});

const source=name=>fs.readFileSync(path.join(__dirname,'src',name),'utf8');
const css=['style.css','cinema.css','atlante.css','regia.css','carta.css','guida.css','prologo.css','consenso.css','accesso.css'].map(name=>name==='consenso.css'?source(name).trimEnd():source(name)).join('\n').replace(/navigation:\s*auto/g,'navigation:none');
const browser=['regia.js','atlante.js','cinema.js','carta.js','prologo.js','site.js'].map(source).join('\n');

require('./src/reame.cjs')({pages,labels,world,pics,src,img,ic,link,eyebrow,button,tile,cards,cont,art,splash,para,split,text,indexLinks,section,listGods,eterni});
require('./src/introduzione.cjs')({pages,labels,pics,link,splash,indexLinks,text,art,cont});
require('./src/atlante.cjs')({pages,labels,world,nav,pics,src,img,ic,link,eyebrow,button,tile,cards,cont,art,splash,para,split,text,indexLinks,section});
const {frame}=require('./src/editor.cjs')({pages,labels,pics,header,footer,ic});
require('./src/capitoli.cjs')({pages,labels});
const {brandingFiles,description,escape,publicHead,searchFiles}=require('./src/metadata.cjs');
const files = new Map();
for (const [id,body] of Object.entries(pages)) {
 const view=frame(id,body)+`<dialog aria-label="Scena ingrandita"><button aria-label="Chiudi">${ic('close')}</button><img alt=""></dialog>`;
 const title=({index:'Il Reame di Lumina','nil-vhor':'Nil-Vhor, l’Apolide'}[id] || labels[id])+' · Lumina 2.0';
 files.set(id+'.html', `<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#071323">
<title>${escape(title)}</title><meta name="description" content="${escape(description(id,title))}">${publicHead(id,title)}
</head><body data-page="${id}"><div id="app">${view}</div><script src="lumina.js"></script></body></html>`);
}
for (const [file,contents] of Object.entries(searchFiles(Object.keys(pages)))) files.set(file,contents);
files.set('design.css',css+'\n/* Capitoli autonomi */\n'+source('capitoli.css'));
files.set('lumina.js',browser+'\n'+source('misurazione.js'));

const { execFileSync } = require('node:child_process');
const publicDir = path.resolve(__dirname, '../public');
const out = path.join(__dirname, 'dist');
fs.mkdirSync(out, { recursive: true });
const assets = new Set([...brandingFiles, 'cinzel.woff2', 'cinzel600.woff2', 'crimson.woff2', 'italico.woff2', 'luce.svg']);
const changed = [];
for (const [name, content] of files) {
 const text = content.trim() + '\n';
 fs.writeFileSync(path.join(out, name), text);
 const target = path.join(publicDir, name);
 if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8').replaceAll('\r\n', '\n') !== text) changed.push(name);
 if (name.endsWith('.html')) {
  for (const [,asset] of text.matchAll(/ src="([\w.-]+)"/g)) {
   if (!files.has(asset)) assets.add(asset);
  }
 }
}
for (const name of assets) fs.copyFileSync(path.join(publicDir, name), path.join(out, name));

// The editorial tests use paths relative to this directory.
execFileSync(process.execPath, ['--test', 'tests/*.test.cjs'], { cwd: __dirname, stdio: 'inherit' });
if (changed.length && process.argv[2] !== '--write') {
 console.error('Esegui pnpm editoria per aggiornare in public/ ' + changed.join(', '));
 process.exitCode = 1;
} else {
 for (const name of changed) fs.copyFileSync(path.join(out, name), path.join(publicDir, name));
 console.log(Object.keys(pages).length, 'pagine verificate,', changed.length, 'file aggiornati.');
}
