module.exports = ({splash, link, art, cont}) => {
 const chapters = [
  {
   id:'interpretare', label:'Interpretare', title:'Una promessa al ponte',
   body:`<p>«Avevi detto che da qui si vedeva il rifugio.»</p>
    <p>Il ragazzo apre il pugno. Ha tenuto le monete strette per tutta la salita, tanto che il profilo della Regina gli è rimasto impresso nel palmo. Sono le ultime che ha. Te le ha promesse perché lo porti al rifugio dove hanno visto suo padre prima che sparisse.</p>
    <p>Con la punta dello stivale scopri una tacca sulla prima asse del ponte. È il segno che hai lasciato l’inverno scorso, quando ti sei promesso che la prossima volta saresti arrivato almeno a metà.</p>
    <p>Potrebbe cominciare così una serata in Lumina. Tu e un altro giocatore vi siete conosciuti un’ora fa in locanda. È stato lui a raccontarti del padre scomparso. Tu, per guadagnarti quelle monete, ti sei spacciato per una guida. Adesso c’è da attraversare il ponte.</p>
    <p>Lumina è un <strong>gioco di interpretazione</strong>. Dai al tuo personaggio una voce, dei desideri e qualche buona ragione per fare ciò che fa. Puoi cominciare con poco. Magari ti vergogni di non saper leggere una pista, ma non lasceresti mai qualcuno da solo nel bosco. Quando queste due cose entrano in conflitto, scopri qualcosa di te.</p>
    <p>Non devi indovinare la risposta giusta in un elenco o abbattere un certo numero di creature per avere una storia da raccontare. Anche la decisione di tornare indietro può costarti la fiducia di qualcuno che domani incontrerai di nuovo.</p>`
  },
  {
   id:'esplorare', label:'Mappa e cronologia', title:'Orientarsi con la mappa e la cronologia',
   body:`<p>Lumina è un MUD, un gioco di ruolo online che si svolge attraverso il testo, in tempo reale. Mentre leggi la descrizione di una strada, un altro giocatore può arrivare dalla piazza, rivolgerti la parola e proseguire verso il porto. Il tempo scorre anche quando ti fermi a pensare.</p>
    <p>La <strong>mappa</strong> ti mostra dove sei. Ogni casella rappresenta un luogo o una parte di un ambiente più grande. Nella <strong>cronologia</strong> leggi ciò che il tuo personaggio percepisce, dalle persone che ha vicino al rumore di passi dietro un angolo. Qui ritrovi anche le tue azioni e le parole degli altri.</p>
    <p>Alla Porta del Falco senti il fragore di un torrente a ovest. Scrivi <code>guarda nord</code> nella riga di comando e premi Invio. Nella casella accanto scorgi Ariel. Sei ancora davanti alla porta. Scrivi <code>nord</code> per raggiungerla. La mappa si aggiorna e la cronologia descrive ciò che hai intorno.</p>`
  },
  {
   id:'agire', label:'Azioni e oggetti', title:'Aprire una porta e accendere una torcia',
   body:`<p>Per agire scrivi un verbo e, quando serve, indica su cosa o su chi. Con <code>guarda Ariel</code> osservi la sentinella da vicino. Sul mantello porta un falco dorato. Se scrivi <code>di Ariel: Il ponte è sicuro?</code> ti avverte che sull’altra sponda ci sono delle tracce. Ariel è un personaggio controllato dal gioco. Un incontro come questo può darti una pista da seguire anche se viaggi da solo.</p>
    <p>Avvicinati a una porta chiusa a est e scrivi <code>apri porta est</code>. Se si apre, la luce del corridoio filtra nella stanza. Dalla soglia distingui il piede di un letto. Fai un passo di lato e fra gli stipiti compare qualcuno che prima ti sfuggiva. Quanto riesci a vedere dipende da dove ti trovi e dalla luce che arriva nella stanza. Torna davanti alla porta e scrivi <code>est</code> per entrare. Chi ti segue troverà la porta aperta finché qualcuno non la richiuderà.</p>
    <p>Una torcia sul muro rischiara la stanza. Per esplorare la cantina, cercane una che tu possa portare via. Con una mano libera, scrivi <code>impugna torcia</code> e, se è spenta, <code>accendi torcia</code>. La luce ora si sposta con te. Se scendi per primo, pensa a chi si è attardato sulle scale.</p>`
  },
  {
   id:'parlare', label:'Voci e incontri', title:'Un tavolo in locanda',
   body:`<p>In fondo alla via si apre una porta. Qualche nota di liuto scivola fra le case e per un istante riesci a distinguere le parole della canzone. È qui che, un’ora prima di arrivare al ponte, hai conosciuto il ragazzo. Accanto a lui un viandante sta cercando di asciugarsi gli stivali al fuoco.</p>
    <p>Al tavolo, con <code>siedi sedia</code> prendi la prima sedia libera. Se vuoi sederti proprio accanto al ragazzo, controlla prima dove c’è posto. Con <code>alzati</code> lasci la sedia a qualcun altro.</p>
    <p>Ordini da bere con <code>di Oste: una birra</code>. Quando l’oste ti serve, con <code>guarda tavolo</code> trovi il boccale. Per attaccare discorso basta una frase.</p>
    <blockquote>«Anche tu hai dovuto passare il guado a piedi?»</blockquote>
    <p>Scrivi <code>di</code> seguito dalle tue parole. Se il viandante è il personaggio di un altro giocatore, sarà lui a risponderti. Puoi offrirgli un posto, raccontargli del ponte, perfino mentirgli. Lascia a lui la libertà di crederti. Per interpretare bene una parte spesso basta ascoltare e ricordare ciò che ti viene detto.</p>
    <p>Se si presenta come Elian, ora conosci il suo nome. Per parlargli in disparte avvicinati e scrivi <code>sussurra Elian: Ci stanno seguendo.</code> Se invece lo perdi di vista, <code>grida Elian, dove sei?</code> si sente più lontano. Anche chi ti cerca potrebbe sentirti.</p>
    <p>Se vuoi fermarti per la notte, alla Locanda del Ponte puoi affittare una camera. Al banco scrivi <code>affitta camera 2</code>. Il numero indica per quanti giorni di gioco vuoi tenerla. Solo tu puoi entrare, ma se lasci la porta aperta chi passa in corridoio potrebbe vederti.</p>`
  },
  {
   id:'clima', label:'Clima e visibilità', title:'Pioggia a valle, neve al passo',
   body:`<p>Quando uscite dalla locanda piove. Dal ponte vedete ancora il sentiero sul versante opposto, ma la cima è già sparita nelle nuvole. Prima di partire conviene capire che tempo troverete in quota.</p>
    <p>Il meteo cambia con le stagioni e si sposta sul territorio. <strong>Lo stesso fronte</strong> può portare pioggia nella valle e neve al passo, dove la temperatura è più bassa. La neve si accumula e con il disgelo si scioglie. Sotto le chiome degli alberi il vento si attenua.</p>
    <p>Vicino al lago la nebbia può nasconderti la sponda. Anche in una giornata limpida, sulla strada della locanda puoi distinguere da lontano un cavallo e accorgerti del gatto ai suoi piedi solo qualche passo più avanti. Contano anche la taglia di chi osservi e gli ostacoli fra voi.</p>
    <p>Di notte conta anche quanta luce della luna attraversa le nubi. Una torcia ti aiuta a distinguere quello che hai ai piedi, ma per orientarti può essere più utile aver guardato, prima del buio, da quale lato del torrente sale il sentiero.</p>`
  },
  {
   id:'equipaggiamento', label:'Equipaggiamento', title:'Cosa portare oltre il ponte',
   body:`<p>Con <code>inventario</code> o <code>equipaggiamento</code> apri la scheda che mostra cosa porti, cosa indossi e cosa impugni. La differenza si sente al primo tratto ghiacciato. I ramponi nello zaino pesano e basta. Devi scrivere <code>indossa ramponi</code> per usarli sul ghiaccio.</p>
    <dl class="guideNotes">
     <dt>Carico</dt><dd>Nella versione in sviluppo puoi trasportare fino a <strong>15 kg</strong> senza zaino e <strong>35 kg</strong> con lo zaino indossato. Più porti, più vigore consumi in salita. Oltre i 15 kg il carico ti sbilancia. Lascia spazio per quello che raccoglierai.</dd>
     <dt>Attrezzi</dt><dd>Con <code>prendi corda</code> raccogli la corda che hai vicino. Controlla in che condizioni è prima di affidarle il peso di una persona. Verifica anche chi porta la luce, soprattutto se pensate di dividervi.</dd>
     <dt>Freddo</dt><dd>La protezione termica è in progettazione. L’idea è che i capi indossati contribuiscano alla resistenza al freddo. Su un passo esposto potrà valere la pena portare un indumento pesante anche a costo di fare più fatica in salita.</dd>
    </dl>`
  },
  {
   id:'viaggio', label:'Salita e ritorno', title:'Arrampicarsi e calarsi con la corda',
   body:`<p>Al di là del torrente la parete si spacca in un camino di roccia. Se la salita è a nord, con <code>guarda nord</code> puoi valutare gli appigli, l’esposizione e la fatica prevista. Leggi fino in fondo. Un anello di ferro infisso in alto può essere il primo indizio che per tornare giù dovrai calarti.</p>
    <p>Scrivi <code>sali nord</code> per raggiungere la prossima sosta. Sullo stesso tratto un arrampicatore esperto consuma meno vigore di un principiante. Se il passaggio richiede una tecnica che ancora ti manca, dovrai cercare un’altra via anche se sei in piena forma.</p>
    <p>Per riprendere fiato scrivi <code>siediti</code> e concediti del tempo. Con poco vigore una presa mancata in un tratto esposto può costarti altre forze. Quando sei pronto scrivi <code>alzati</code>. Per tornare verso sud usa <code>scendi sud</code>. Dove è necessaria una calata, servono un ancoraggio e una corda in buone condizioni.</p>`
  },
  {
   id:'risorse', label:'Risorse e scambi', title:'Quanto vale una corda?',
   body:`<p>Fra le pietre vicino al ponte cresce un ciuffo di erbe di montagna. Raggiungi la casella, assicurati di essere in piedi e scrivi <code>raccogli erbe</code>. Se hai spazio, le porti con te. Potrai usarle al primo segno di stanchezza o conservarle per la via del ritorno.</p>
    <dl class="guideNotes">
     <dt>Vigore</dt><dd>È la riserva di forze che spendi per muoverti e arrampicarti. Oltre al riposo, <code>usa erbe</code> permette di recuperare fino a <strong>20 punti vigore</strong>.</dd>
     <dt>Vita</dt><dd>Se sei ferito e hai una pozione curativa, <code>usa pozione</code> ti restituisce fino a <strong>50 punti vita</strong>. Una pozione non risolve la stanchezza.</dd>
    </dl>
    <p>Immagina di conoscere un buon posto per raccogliere erbe e di aver bisogno di una corda. In città un mercante ne ha tre. Qui al passo c’è solo quella di Elian, e anche lui deve scendere. Potreste accordarvi per fare la strada insieme. O potrebbe chiederti di mostrargli dove crescono quelle erbe.</p>
    <p><strong>L’economia è in sviluppo.</strong> L’obiettivo è dare un valore al lavoro di chi cerca le risorse, di chi le trasporta fino a un villaggio isolato e di chi sa dove procurarsele quando servono. Prezzi e regole del commercio sono ancora da definire.</p>`
  },
  {
   id:'avventure', label:'Pericoli e combattimento', title:'Un lupo fra i rami',
   body:`<p>Al limitare del ${link('bosco','Bosco dei Nodi')} ritrovi il filo rosso che segna il sentiero. Elian ne solleva un capo. È reciso. Fra i rami due occhi seguono il movimento della sua mano.</p>
    <p>«Lascialo», sussurra il ragazzo. «Ce n’è un altro dietro di te.»</p>
    <p>Ti giri. Nella luce della torcia vedi il pelo della gola del lupo. Devi alzare la testa per vederne i denti.</p>
    ${art('filorosso')}
    <p>Le creature del Reame possono essere pericolose. Prima di affrontarne una, guarda dove sono i tuoi compagni. Sei tu a reggere la torcia? Se corri avanti, chi resta a illuminare il sentiero per il ferito? Decidete dove ritrovarvi se dovete fuggire. Un grido può richiamare chi si è perso e rivelare la vostra posizione.</p>
    <p><strong>Il combattimento è in progettazione.</strong> Vogliamo che contino anche le condizioni in cui arrivi allo scontro, il terreno e l’equipaggiamento che hai scelto. Per chi ha promesso di riportare a casa il ragazzo, tenere il lupo lontano dal ponte il tempo necessario a farlo passare sarebbe già una vittoria.</p>`
  },
  {
   id:'crescita', label:'Abilità e crescita', title:'Imparare a fare da guida',
   body:`<p>Con <code>info</code> o <code>me</code> apri la scheda del tuo personaggio. Con <code>abilità</code> vai direttamente a ciò che sa fare. L’arrampicata mostra come una competenza possa cambiarti il viaggio. Dove una volta eri costretto ad aggirare la parete, con la tecnica adatta puoi tentare la via diretta. Il modo in cui si acquisiscono e si affinano le abilità è ancora in sviluppo.</p>
    <p>Intanto hai imparato che dal ponte il rifugio si vede soltanto quando il vento spazza via le nubi. Conosci il punto in cui cresce l’erba e sai a chi chiedere una corda. La prossima volta che qualcuno cercherà una guida in locanda, potresti accettare il lavoro senza dover mentire.</p>`
  },
  {
   id:'ritorno', label:'Morte e memoria', title:'Cosa ricordi dopo la morte',
   body:`<p>Al primo ${link('risveglio','Risveglio')} non ricordi la tua vita precedente. È la <strong>Tabula Rasa</strong>. Non sai chi ti abbia portato al Tempio della Prima Luce. Impari a conoscere il Reame insieme al tuo personaggio.</p>
    <p>Puoi morire nel corso di un’avventura. Quando torni, per qualche istante le voci possono arrivarti ovattate. Hai freddo e senti in bocca un sapore di ferro. Qualcuno accanto a te ripete il tuo nome. È Elian. Ti sforzi di metterlo a fuoco. «E il ragazzo?» Elian si volta a guardare la porta della stanza.</p>
    <p><strong>La Tabula Rasa riguarda solo il primo Risveglio.</strong> Dopo la morte continui a interpretare lo stesso personaggio. Ricordi chi sei, cosa hai fatto e le persone a cui ti sei legato. Ricordi anche di aver lasciato un ragazzo sulla strada del rifugio.</p>
    <p>In locanda senti il tintinnio delle monete prima di vederlo. Il ragazzo è seduto al tuo posto e le mette in fila una per una, come se gli servisse tutto quel tempo per decidere cosa dirti.</p>
    <p>«Sei una pessima guida.»</p>
    <p>«Lo so. Tieniti i soldi. Offrimi da bere e raccontami come hai fatto a tornare.»</p>`
  },
  {
   id:'diario', label:'Diario di viaggio', title:'La mappa fra le pagine del diario',
   body:`<blockquote>«Mio padre mi faceva sempre voltare.»</blockquote>
    <p>Il ragazzo stende sul tavolo un ritaglio di mappa e ne ferma due angoli con le monete. Ti mostra il bivio dove vi siete persi di vista.</p>
    <p>«Qui mi sono voltato. Da sotto, quei due abeti sembrano un albero solo. Da sopra ci vedi in mezzo il campanile. Al ritorno ho aspettato che smettesse di nevicare. Appena ho visto il campanile, ho preso il sentiero fra i due tronchi.»</p>
    <p>Gli chiedi di ripetere l’ultima parte e tiri fuori il tuo <strong>diario di viaggio</strong>.</p>
    ${art('pergamena')}
    <p>Con <code>scrivi diario</code> apri una pagina libera. Ti servono luce, penna e calamaio. Al tavolo puoi appoggiare il diario e tenere in mano solo la penna. Se scrivi in piedi, l’altra mano ti serve per reggere il volume. Rileggi prima di confermare. Ogni pagina consuma una dose d’inchiostro e quello che scrivi rimane.</p>
    <p>Il ragazzo ti lascia il ritaglio. Con <code>metti ritaglio diario</code> lo infili fra le pagine, accanto all’ultimo appunto. Quando riapri il volume con <code>leggi diario</code>, puoi sollevare la mappa per guardarla da vicino. Se vuoi restituirgliela, scrivi <code>prendi ritaglio diario</code>.</p>
    <p>Puoi anche dare un titolo al diario. Chiamalo <em>Strada del ritorno</em> e potrai distinguerlo dagli altri con <code>leggi diario strada</code>. Gli appunti e la mappa restano in quel volume. Se lo perdi, per rileggerli dovrai ritrovarlo.</p>
    <p>Il ragazzo raccoglie le sue monete. Prima che si alzi, ne prendi una dalla tua borsa e gliela fai scivolare davanti.</p>
    <blockquote>«Quanto chiedi per accompagnarmi al rifugio?»</blockquote>`
  },
  {
   id:'comandi', label:'Prontuario', title:'Comandi da tenere a mente',
   body:`<p>Scrivi un comando alla volta e premi Invio. Sostituisci i nomi e le direzioni degli esempi con quelli che trovi intorno a te.</p>
    <dl class="guideNotes guideCommands">${[
     ['Osservare','guarda nord','guarda Ariel','guarda tavolo'],
     ['Muoversi','nord','apri porta est','est'],
     ['Parlare','di Posso sedermi?','sussurra Elian: Aspetta.','grida Aiuto!'],
     ['Prepararsi','inventario','prendi corda','indossa ramponi','impugna torcia','accendi torcia'],
     ['In viaggio','sali nord','scendi sud','siediti','alzati'],
     ['Recuperare','raccogli erbe','usa erbe','usa pozione'],
     ['In locanda','siedi sedia','affitta camera 2'],
     ['Diario','scrivi diario','metti ritaglio diario','leggi diario','prendi ritaglio diario'],
     ['Personaggio','info','abilità','equipaggiamento']
    ].map(([label,...examples])=>`<dt>${label}</dt><dd>${examples.map(s=>`<code>${s}</code>`).join(' ')}</dd>`).join('')}</dl>`
  },
  {
   id:'domande', label:'Prima di entrare', title:'Domande sul prologo e sull’accesso',
   body:`<details open><summary>Il prologo funziona come il gioco?</summary><p>Il ${link('prologo','prologo')} è un racconto a scelte scritto per il sito. Le risposte da selezionare appartengono solo a quel racconto. In Lumina ti muovi liberamente nel Reame, esegui azioni con i comandi e scrivi i tuoi dialoghi. Le scelte del prologo non modificano il tuo personaggio.</p></details>
    <details><summary>Devo conoscere la storia del Reame?</summary><p>Puoi scoprirla giocando. Se preferisci conoscere prima il mito di Auron e degli Eterni, leggi l’${link('introduzione','introduzione')}. Quando interpreti il tuo personaggio, tieni presente cosa ha scoperto di persona e cosa sai soltanto tu.</p></details>
    <details><summary>Posso già giocare?</summary><p>Lumina è in fase alpha e l’accesso è riservato ai test interni. Per giocare servirà un computer. I valori riportati nella guida possono cambiare. Puoi seguire le novità nella pagina ${link('comunita','Comunità')}.</p></details>`
  }
 ];
 return splash('gioco','pontedelfalco','Gioco di ruolo testuale online',
  'In Lumina interpreti il tuo personaggio in un mondo condiviso. Scrivi le sue parole, decidi come agire e costruisci la sua storia insieme agli altri giocatori.')+
  `<div class="guideLayout">
   <nav class="guideIndex" aria-label="Indice della guida">
    <h2>Come si gioca</h2>
    <button type="button" aria-expanded="false" aria-controls="guideLinks">Indice <span></span></button>
    <div id="guideLinks">${chapters.map(({id,label})=>`<a href="#${id}" data-place-link="${id}">${label}</a>`).join('')}</div>
   </nav>
   <div class="guideText">${chapters.map(({id,title,body},i)=>`<section class="prose" id="${id}">
    <h2><span aria-hidden="true">${String(i+1).padStart(2,'0')}</span>${title}</h2>
    ${body}
   </section>`).join('')}</div>
  </div>`+cont('risveglio','prima-luce','Il tuo primo Risveglio in Lumina');
};
