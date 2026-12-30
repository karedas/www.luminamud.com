module.exports = ({pages,labels,world,pics,src,img,ic,link,eyebrow,button,tile,cards,cont,art,splash,para,split,text,indexLinks,section,listGods,eterni})=>{
Object.assign(pics,{
 serpe:'Una serpe gigantesca segue la lanterna di un viandante sotto il ghiaccio del lago',
 candore:'L’ingresso a Xandria sotto lo sguardo della statua d’oro',
 pozzo:'Un viandante attraversa un ponte nel buio sotto la città',
 corte:'Due Integri si scambiano un segreto al riparo del colonnato',
 oceano:'Un veliero nell’Oceano Muto sotto un’onda gigantesca',
 soglia:'Un Custode porge la coppa nel Tempio della Prima Luce',
 regina:'Krys-Thea II sullo scalone del Trono d’Oro'
});
const arrow='<svg class="icon descent" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v19M5 14l7 7 7-7"/></svg>';
const jump=(id,t)=>`<a href="#${id}" class="jump">${arrow}${t}</a>`;
const sigil=`<svg class="seal" viewBox="-80 -80 160 160" fill="none" stroke="currentColor" stroke-width=".66" aria-hidden="true">
<circle r="49"/><circle r="43" stroke-dasharray="1 3"/><circle r="33"/>
${Array.from({length:32},(_,i)=>`<path d="M0 -37V-${i%4?i%2?54:62:76}" transform="rotate(${i*11.25})"/>`).join('')}
<path d="M0-57 8-8 43 0 8 8 0 57 -8 8 -43 0 -8-8Z"/><circle r="10"/><path d="M0-9 4 0 0 9-4 0Z" fill="currentColor"/></svg>`;
const atlas=(a,b,c)=>`<section class="discover">${eyebrow('Atlante di Lumina')}<h2>Sentieri del Reame</h2>${cards(a,b,c)}</section>`;
const city=tile('xandria','candore','La capitale','Dalla processione della Regina alle scale infestate sotto la città.');
const gods=tile('le-lance','lance','Il dogma','Quattro nomi da invocare, tre da tacere.');
const lands=tile('terre','oceano','Taccuino di viaggio','Sul lago ghiacciato, una corda ti lega al primo che cade.');
const scenes=[['regina','La processione','xandria'],['serpe','Il Gelo Silente','gelo'],['oceano','L’Oceano Muto','sarti'],['pozzo','La scala di Oron','xandria']];
pages.index=`<section class="hero"><div class="stage" data-art="regina">${img('regina','back',true)}<div class="dust" aria-hidden="true"></div></div>
<div class="intro">${eyebrow('Gioco di ruolo testuale online')}<h1>Lumina</h1><div class="subline">Il Reame delle Sette Lance</div>
<p>Sette Eterni vegliano su Lumina. A Xandria puoi pregarne quattro ad alta voce. Per gli altri tre, prima guarda chi ti ascolta.</p>
<div class="actions">${button('introduzione','Scopri Lumina')}${link('mondo',ic('star')+'Il mondo','quiet')}</div></div>
<div class="sceneNav"><div class="thumbs" role="group" aria-label="Scene del Reame">${scenes.map(([p,t,d],i)=>`<button data-scene="${p}" data-target="${d}.html" aria-label="${t}" title="${t}" aria-pressed="${i===0}">${img(p)}</button>`).join('')}</div>
<div class="caption">${link('xandria','La processione','currentScene','aria-live="polite"')}<button aria-label="Guarda la scena intera" data-zoom>${ic('zoom')}</button></div></div></section>`+
atlas(city,gods,lands)+cont('risveglio','soglia','Il giuramento al Tempio');
const chapters=[
 ['marmo','Il marmo','candore','La capitale dei due mondi','Xandria','«Hanno dipinto la fine del mondo di bianco.»','La città di marmo bianco',
 'Il Custode ti copre gli occhi col palmo mentre i battenti di bronzo si aprono. Quando ritira la mano, per qualche istante riesci a distinguere soltanto il bordo nero della sua manica.|Poi il bianco si divide in gradini. Sono a migliaia. Scendono tra i giardini pensili fino alle vele del Bacino di Xandros. Alla tua destra, una donna d’oro alza il braccio sopra la folla. Gli uccelli le fanno il nido tra le dita.|Oron II, il Restauratore, fece rivestire di marmo perfino i quartieri operai. All’alba il vento ci porta la polvere nera delle fucine. Una donna in ginocchio sui gradini solleva la spazzola al tuo passaggio. Quando ti volti ha già cancellato le tue impronte.'],
 ['corte','La corte','corte','Gli Integri','Le spie di corte','Per portare un biglietto da un capo all’altro del portico ti offrono la paga di un mese.','L’occhio cieco del Duca',
 '«Glielo infili nella manica e torni qui.» La dama posa le monete sul davanzale. «Avvicinati da sinistra. Da quella parte è cieco.»|In fondo al portico riconosci il Duca Aethel-Vhor, cugino della Regina. È uno degli Integri. Nelle loro vene scorre l’Icore dorato e da quella sola differenza discende il diritto di decidere della vita di tutti gli altri.|Passi alle spalle del Duca. Hai ancora due dita nella sua manica quando lui ti saluta per nome.|«Adesso torna da lei. Dille che per la risposta ti deve il doppio.»|Dall’altra parte del portico un servitore sta raccogliendo le monete. Della dama neanche l’ombra.'],
 ['trono','Il trono','regina','Il Trono d’Oro','Krys-Thea II','La piazza si inginocchia prima ancora che lei compaia.','La processione',
 'Si ferma prima il mercato del pesce. Il silenzio risale la scalinata, gradino dopo gradino, fino ai banchi delle sete. Quando arriva dove sei tu, i Mastini di Xandros hanno già sgombrato il passaggio.|Dall’alto scende una donna. Per un istante inclina appena il capo e la luce corre sull’orlo della maschera d’oro. Accanto a te qualcuno trattiene il fiato. La distanza è tale che non sapresti dire se la Regina abbia guardato nella tua direzione.|Lo strascico blu impiega più tempo di lei a sparire dietro le colonne. Accanto a te un bambino tira la madre per la gonna. «Mamma, perché dobbiamo inginocchiarci se lei nemmeno ci vede?» La donna gli tappa la bocca. Un Mastino si ferma. Dal pugno del bambino sfugge una biglia che rotola giù per i gradini. La segui con gli occhi, come tutti gli altri, finché senti gli stivali riprendere la discesa.'],
 ['abisso','Il sottosuolo','pozzo','Sotto la città','Le lucertole cieche','Appoggia l’orecchio al marmo. Aspetta che passi il corteo.','La scala di Oron',
 'La vibrazione continua anche dopo l’ultimo passo. Un fabbro dei quartieri bassi dice di sentirla ogni sera nei denti, quando spegne il fuoco e si stende sul letto.|Nei racconti degli operai, la fortezza di Oron I aveva scale che scendevano nella roccia. Su ogni pianerottolo gli scalpellini incidevano il segno di Vhrant, l’Immobile, perché reggesse il peso della città sopra le loro teste.|Il fabbro sposta una lastra e ti mostra l’imbocco della scala. «Conta i segni di Vhrant. Al settimo, togliti gli stivali.»|Al settimo pianerottolo hai appena slacciato il primo quando un chiodo si stacca dalla suola e rimbalza sul gradino più basso. Dalla volta piomba una lucertola cieca lunga quanto una barca. Le mandibole si chiudono sul marmo. Ti arriva in faccia una scheggia.|Il fabbro ti blocca il polso. Il secondo stivale ti sta scivolando di mano.']
];
const folio=(c,i)=>`<article id="${c[0]}" class="folio" data-place="${c[2]}">
 <div class="vista">${img(c[2],'back',!i)}
${i?'':`<div class="below" aria-hidden="true">${img('pozzo','back')}</div>
 <button class="lift" aria-pressed="false" aria-label="Solleva il velo di marmo"><span class="orb">${sigil}</span><span class="liftLabel">Solleva il velo</span></button>
 <span class="revelation" role="status"></span>`}
 <div class="inscription">${eyebrow(c[3])}<${i?'h2':'h1'}>${c[4]}</${i?'h2':'h1'}><p>${c[5]}</p>${i?'':'<cite>Canto proibito della Stirpe Aethel-Khor</cite>'}${jump('storia-'+i,i?'Leggi':'Oltre la soglia')}</div>
 <button class="fullPhoto" aria-label="Ingrandisci la scena" data-vista>${ic('zoom')}</button></div>
 <div id="storia-${i}" class="chronicle"><div>${sigil}${eyebrow('Xandria · '+['I','II','III','IV'][i])}<h2>${c[6]}</h2></div>
 <div>${para(c[7])}${i===0?art('guglie','Il mercato ai piedi delle guglie'):''}
 ${i<3?jump(chapters[i+1][0],chapters[i+1][1]):link('le-lance','Leggi di Vhrant e degli Eterni','reading')}</div></div></article>`;
pages.xandria=`<div class="descentBook"><nav class="trail" aria-label="Capitoli di Xandria">${chapters.map(([id,n],i)=>`<a href="#${id}" data-place-link="${id}"><span>0${i+1}</span> ${n}</a>`).join('')}</nav>${chapters.map(folio).join('')}</div>`+cont('mondo','panorama','Oltre Xandria');
pages.mondo=splash('mondo','panorama','Il Vascello della Grazia','Sulle carte dei pellegrini, il mondo finisce dove cominciano le montagne della Corona Sorda.')+
indexLinks({reame:'Il Reame',centro:'Valthos',mari:'I tre mari',confini:'La Corona Sorda'})+
text('L’Ascensione d’Oro','Nei Templi della Prima Luce si racconta che un tempo l’umanità vivesse nel fango. Auron, il Padre Fondatore, tese la mano ai giusti e li sollevò tanto in alto da perdere di vista il mondo in cui erano nati.|La terra che portò con sé si chiama Lumina. Per tenerla sospesa chiamò i Sette Eterni. Se il cielo è terso, dalle alture si vedono le loro Lance attraversare le nuvole. Alla fine di ogni funzione i bambini salgono sul muro del sagrato e fanno a gara a contarle.','reame')+
`<div class="center">${link('le-lance','Il Dogma delle Sette Luci','reading')}</div><div id="centro">${split('candore','La Cuna di Valthos','Al centro di Lumina','Nei Terrazzamenti di Syrax il grano matura al canto della Madre del Giorno. I carri scendono nella Cuna di Valthos prima dell’alba. Per tutto il viaggio basta seguire il riflesso delle guglie di Xandria.|Molto più in basso, nelle Fucine di Grave-Profonda, i fabbri lavorano il Ferro Sordo. Raccontano che a quella profondità il braccio di un uomo adulto pesi quanto un’incudine.',link('xandria','Entra nella capitale','reading'))}</div>`+
art('oceano','L’Oceano Muto, oltre i ghiacciai del Nord','wide')+
section('I tre mari interni',[
 ['Il Bacino di Xandros','La flotta degli Integri salpa da Xandria in acque così calme che i capitani vi si specchiano per radersi. Verso ovest i marinai fissano i barili al ponte. A volte, durante una tempesta, intere porzioni di mare si sollevano sopra gli alberi delle navi.'],
 ['Il Golfo dell’Assimilazione','A sud-est, davanti a Porto Necrosi, le scie si chiudono con la lentezza dell’olio. Se una rete cade in mare, i pescatori la lasciano andare. La piaga di Zul attecchisce anche fra le maglie.'],
 ['L’Oceano Muto','A nord ogni vedetta tiene in mano una corda legata al polso del timoniere. Due strappi per un banco di ghiaccio. Tre per un’onda sopra la coffa. Nel dominio di Aelonis un ghiacciaio si può spaccare in due senza svegliare un solo marinaio.']
],'mari')+
text('La Corona Sorda','Le ultime carte segnano la Costa di Cenere con una fila di piccoli punti. Oltre quella linea, i monti della Corona Sorda chiudono il Reame da ogni lato.|In una locanda di confine puoi ancora chiedere quanto disti il primo valico. Se vuoi sapere che cosa si veda dall’altra parte, aspetta almeno che gli uomini di Xandros abbiano finito di cenare.','confini')+cont('terre','dune');
pages.risveglio=splash('risveglio','soglia','Il Tempio della Prima Luce','Sai che l’acqua sarà fredda. Di chi ti abbia insegnato la parola «freddo» non ricordi nulla.',button('prologo','Vivi il prologo'))+
text('La Tabula Rasa','Un Custode ti sorregge la nuca mentre bevi. Ti chiede di indicare prima la coppa, poi la porta, poi te stesso. Indichi la coppa e la porta. Poi ti tocchi il petto. «E come ti chiami?»|La risposta dovrebbe essere facile. Aspetti che ti venga. Ti accorgi di quanto stai stringendo la coppa solo quando il Custode prova a riprendersela.|Il Custode dice che Sira ti ha restituito un corpo. I debiti, i peccati e i dolori della vita precedente sono rimasti nell’Abisso. A questa grazia dà il nome di Tabula Rasa.')+
art('tabula','Il registro dei pellegrini','wide')+
text('La prova del Peso','Nel cortile un uomo ti invita a sollevare una pietra e a portarla fino alla parete opposta. Ti osserva mentre la posi, poi ti chiede di riportarla indietro. Uno scrivano annota il tempo impiegato e si china a guardarti le mani. Vuole sapere se ti fanno male.|«Un po’», rispondi. Sulla pergamena lo scrivano aggiunge una croce accanto alla parola Peso.|Ti consegnano una tunica. Il sacerdote tiene ancora il tuo lasciapassare. Mentre ti detta il giuramento intravedi il nome in cima al foglio. Lo leggi muovendo appena le labbra.|«È il mio?»|Il sacerdote gira la pergamena verso di te. «Lo sarà appena avrai giurato.»')+
`<aside class="note">${eyebrow('Il Giuramento del Risveglio')}<p>«Io accolgo la vita che Sira mi ha restituito. Prometto fedeltà al Trono d’Oro e rispetto alle leggi del Reame. Che le Sette Luci mi siano testimoni.»</p></aside>`+cont('prologo','santuario','Due ragazze, un nome sul registro');
pages['le-lance']=pages['le-lance'].replaceAll('Aurati','Integri').replaceAll('un Aurato','un Integro').replace('La voce di Syrax tende il Velo della Luce. I Cantori di Xandria le prestano il fiato a turno. Se l’alba tarda, si chiede alla città intera di unirsi al Coro.','Syrax ha steso il Velo del Cielo. Il suo canto accompagna i contadini al lavoro e i neonati nel sonno. Chi si allontana da Xandria si accorge di quanto si fosse abituato a quella voce.').replace('Nelle case dei Cantori si contano i giorni dai cambi di turno. È un metodo più affidabile del sole.','Nei Terrazzamenti gli anziani sostengono che il canto cambi appena prima di una nascita.');
for(const [id,body] of Object.entries(pages)){
 pages[id]=body.replaceAll('Trono di Luce','Trono d’Oro').replaceAll('dei Cantori','dei pellegrini')
 .replaceAll('prima-luce.webp','soglia.jpg').replaceAll('bronzo.webp','santuario.jpg').replaceAll('notte.webp','guglie.jpg').replaceAll('frammenti.webp','tabula.jpg')
 .replaceAll('giorno.webp','candore.jpg').replaceAll('coro.webp','corte.jpg')
 .replaceAll('La soglia del Tempio',pics.santuario).replaceAll('Testimonianze ai margini del Reame',pics.tabula)
 .replaceAll('Xandria al calare del sole',pics.guglie).replaceAll('Il Tempio della Prima Luce" loading=',pics.soglia+'" loading=');
}
for(const k of Object.keys(pics)){
 if(!Object.values(pages).some(s=>s.includes(src(k))))delete pics[k];
}
};
