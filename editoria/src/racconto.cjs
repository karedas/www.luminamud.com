// Scenes are in reading order. An earlier decision can change a later line or action.
module.exports = ({img,link,eyebrow,ic}) => {
 const clue = {
  ink:'Ti brucia il pollice, ancora sporco d’inchiostro. La ragazza fra la folla sta strofinando lo stesso dito.',
  cup:'Dal bordo della coppa cade una goccia sul lasciapassare. Una lettera del tuo nome si scioglie. Forse la stessa acqua funzionerebbe sul registro.',
  quill:'Sui gradini deserti del Palazzo senti di nuovo quel raschio. La ragazza al banco ha un’esitazione. Ricordi il piede fermo sulla soglia, subito dopo che l’eco le aveva detto di aspettare.'
 };
 const scenes = [
  {
   id:'start', title:'La seconda Mira', art:'guard',
   body:[
    '«Tienimi il posto. Vado a prenderti qualcosa da mangiare.»',
    'È la prima persona che ti ha fatto ridere da quando ti sei svegliato sul marmo del Tempio della Prima Luce. Si chiama Mira. Del suo passato ricorda quanto te del tuo. Niente.',
    'La guardi uscire fra i battenti di bronzo. Il Custode con la maschera d’oro tira una riga sul suo nome.',
    'Una mano ti stringe il braccio.',
    '«Ho cambiato idea», dice Mira, ancora seduta accanto a te. «Usciamo insieme?»',
    'Ci sono due Mira e un solo nome sul registro. Prima che il Custode chiuda il registro hai il tempo di cercare un solo indizio.'
   ],
   choices:[
    ['ink','Controllo il nome che il Custode ha appena cancellato.'],
    ['cup','Guardo il riflesso di Mira nella coppa del rito.'],
    ['quill','Alla porta ho sentito dei passi. Mi chino ad ascoltare.']
   ]
  },
  {
   id:'ink', title:'Due firme', art:'controluce',
   body:[
    'Sollevi il foglio verso la finestra. Sotto la riga d’inchiostro ci sono due firme identiche, fino alla macchia lasciata dal pennino sulla prima gamba della M.',
    'Mira si sporge. «Io ho firmato una volta sola.»',
    'Passi il pollice sulla macchia ancora fresca. Dalla piazza viene un grido. Per un istante sul foglio, dove hai strofinato, vedi battere una piccola vena.'
   ],
   choices:[
    ['watch','Mostro al Custode la vena che pulsa nella carta.'],
    ['pact','Mostro a Mira la macchia sul mio pollice e rimetto a posto il foglio.']
   ]
  },
  {
   id:'cup', title:'L’acqua del rito', art:'coppa',
   body:[
    'Nell’acqua vedi il volto di Mira accanto al tuo. Inclini la coppa verso la porta. Sulla soglia la ragazza che è appena uscita si volta a guardarvi.',
    'Nella coppa, al suo posto, si è fermato qualcosa di alto e magro. Per passare sotto l’arco ha dovuto piegarsi in due.',
    'Mira ti prende la mano per tenerla ferma. La cosa ha cominciato a fiutare l’aria.'
   ],
   choices:[
    ['watch','Porgo la coppa al Custode. «Guardate chi avete lasciato uscire.»'],
    ['pact','Affido la coppa a Mira. «Tienila puntata sulla porta.»']
   ]
  },
  {
   id:'quill', title:'L’eco sotto il marmo', art:'sussurro',
   body:[
    'Appoggi l’orecchio al pavimento. Sotto i passi di chi entra e di chi esce senti un raschiare lento, come di unghie sulla pietra. Si ferma quando Mira trattiene il fiato.',
    'Il pennino del Custode cade a terra. Allunghi una mano per raccoglierlo. «Aspetta», sussurra Mira. Da sotto il marmo torna la stessa parola. La ragazza sulla soglia si ferma con un piede ancora sollevato.',
    'La ragazza rimane immobile finché da sotto la lastra non arriva un nuovo raschio. Tu e Mira vi guardate. Nessuno dei due osa dire altro.'
   ],
   choices:[
    ['watch','Chiedo al Custode di ascoltare la voce sotto i nostri piedi.'],
    ['pact','Faccio segno a Mira di tacere. Le scrivo sul palmo ciò che ho sentito.']
   ]
  },
  {
   id:'watch', title:'La sentinella', art:'varco',
   body:[
    'Il Custode ti crede. Chiama una sentinella e le ordina di scortarvi. Poi prende il registro e lo chiude a chiave.',
    '«Al tramonto, se non la troviamo, verranno a prendere la tua amica. Sul registro Mira è già uscita. A chi vuoi che credano?»',
    'Fuori, un venditore di focacce si china a servire una ragazza. Riconosci il vestito di Mira. La sentinella aspetta un tuo cenno.',
    clue
   ],
   choices:[
    ['crowd','Chiedo alla sentinella di aprirci la strada fra la folla.'],
    ['bait','Prendo una moneta. Voglio attirare la creatura lontano dal banco.'],
    ['door','Faccio chiudere la porta. Prima voglio riaprire quel registro.']
   ]
  },
  {
   id:'pact', title:'La parola d’ordine di Mira', art:'varco',
   body:[
    'Lasciate che il Custode si occupi del prossimo Risorto. Mentre vi avviate verso la porta, Mira ti trattiene per la manica.',
    '«Se ci perdiamo, ti chiederò che cosa ti devo.» Ti mette in mano una moneta. «La risposta è che sei tu a dovermi una focaccia.»',
    'Sui gradini vi arriva il profumo del pane caldo. Davanti al banco del fornaio c’è già una ragazza col vestito di Mira. Sta contando le monete.',
    clue
   ],
   choices:[
    ['crowd','Lascio che sia Mira ad avvicinarsi. Io tengo d’occhio la piazza.'],
    ['bait','Faccio rotolare la moneta verso i gradini deserti del Palazzo.'],
    ['door','Torno di nascosto al registro. Voglio scoprire chi è uscito prima di noi.']
   ]
  },
  {
   id:'crowd', title:'Il passaggio della Regina', art:'inchino',
   body:[
    'Uno squillo di tromba. Al passaggio di Krys-Thea la piazza intera si inginocchia. Per un istante perdi di vista le due ragazze.',
    {watch:'La sentinella si fa largo con l’asta della lancia. Quando ti raggiunge ha una ragazza per ciascuna mano. «Quale delle due devo lasciar andare?»',
     pact:'Le ritrovi dietro il banco. Una ti chiede che cosa ti deve. L’altra, alle sue spalle, muove le labbra insieme a lei.'},
    {ink:'Sulla mano di una delle due vedi una ferita a forma di M, proprio dove hai strofinato la firma.',
     cup:'Nell’acqua di una fontana vedi un corpo smisurato piegato sopra il fornaio. Gli artigli gli sfiorano la gola.',
     quill:'Una delle due respira con un battito di ritardo. Ora senti quel raschio anche sotto il banco del fornaio.'}
   ],
   choices:[
    ['rescue','Prendo per mano la vera Mira e la porto via finché sono tutti in ginocchio.'],
    ['alarm','Avverto il fornaio e indico la creatura davanti a tutti.'],
    ['thread','Premo il pollice sporco d’inchiostro sulla M ferita.','ink']
   ]
  },
  {
   id:'bait', title:'Il prezzo di un nome', art:'moneta',
   body:[
    {watch:'Chiedi alla sentinella di restare con Mira. Fai rimbalzare la moneta sui gradini di marmo. La ragazza al banco gira il capo di scatto e si avvicina.',
     pact:'Mira si ripara dietro una colonna. La moneta batte tre volte sul marmo. Al terzo rintocco la ragazza al banco è già davanti a te.'},
    'La raccogli. L’oro scotta. La ragazza tende la mano e a ogni gradino che sale il suo viso assomiglia un po’ meno a quello di Mira.',
    '«Dammi il tuo nome e le restituisco il suo.»',
    {ink:'Le dita ti cercano il polso, come se volessero guidare la tua mano a firmare.',
     cup:'Sul metallo lucido si riflette la stessa bocca che hai visto nella coppa. Fra i denti tiene un lembo di carta.',
     quill:'Sotto il marmo la voce ripete la proposta. Ricordi come si è fermata sulla soglia. Hai il tempo di un respiro per provare a farle ripetere un ordine diverso.'}
   ],
   choices:[
    ['trade','Le dico il nome che il Custode mi ha dato stamattina.'],
    ['hunt','Lancio la moneta nel vicolo e la seguo per vedere dove si rifugia.'],
    ['answer','Prima che la voce sotto il marmo risponda, sussurro «Mostrami il tuo volto».','quill']
   ]
  },
  {
   id:'door', title:'L’elenco dei dispersi',
   body:[
    {watch:'La sentinella sbarra il portone e porge la mano al Custode. «La chiave.» Lui esita. Poi obbedisce.',
     pact:'Mira chiede al Custode di ripeterle il giuramento. Appena lui si volta, sfili il registro da sotto il suo gomito.'},
    'Sfogli le pagine a ritroso. Decine di nomi compaiono due volte. In fondo a ogni pagina, nella stessa grafia minuta, trovi annotato un indirizzo lungo il canale.',
    {ink:'Avvicini i fogli alla finestra. Sotto ogni coppia di firme pulsa una vena sottile.',
     cup:'Inumidisci con l’acqua della coppa il margine del foglio. Le seconde firme si piegano tutte insieme, come steli d’erba al vento.',
     quill:'Provi a leggere il primo nome a mezza voce. Da sotto la lastra qualcuno risponde. «Sono ancora qui.»'}
   ],
   choices:[
    ['record','Porto il registro alle famiglie di chi è scomparso.'],
    ['free','Raschio via la seconda firma di Mira, anche se rischio di perdere la prova.'],
    ['rain','Verso l’acqua della coppa su tutte le firme doppie.','cup']
   ]
  },
  {
   id:'thread',title:'Il filo nero',
   body:[
    'Dalla ferita si tende un filo nero. Lo tiri piano, come faresti con una spina. La ragazza si disfa fra le tue mani e sul selciato rimane un groviglio d’inchiostro.',
    {watch:'La sentinella vorrebbe reciderlo con la spada. Mira le ferma la mano. «Guardate dove va.»',
     pact:'Mira prende la matassa fra le mani e comincia ad avvolgerla. Il filo si tende e la trascina di un passo.'},
    'Lo seguite a ritroso fra i banchi del mercato, su per i gradini del Tempio. L’altro capo è cucito all’orlo della veste del Custode.'
   ]
  },
  {
   id:'answer',title:'La voce dei dispersi',
   body:[
    'La voce sotto il marmo ripete le tue parole. La ragazza si afferra il viso con entrambe le mani. Prova a lasciare la presa, ma le dita continuano a tirare. Il volto di Mira viene via come un guanto bagnato.',
    'Sotto c’è quello di un vecchio. Poi una bambina, un uomo con un occhio solo, un soldato. Tanti volti che si affacciano a turno per gridare il proprio nome.',
    {watch:'La sentinella riconosce suo padre. Getta a terra la lancia e gli va incontro.',
     pact:'Mira ti afferra la mano e ci scrive col dito, come hai fatto tu nel Tempio. «Aiutami a ricordare i nomi.»'}
   ]
  },
  {
   id:'rain',title:'La scala sotto il Tempio',
   body:[
    'L’acqua corre lungo le righe. Le seconde firme si staccano dalla carta e si torcono come vermi. Da sotto il pavimento si alza un coro di colpi.',
    {watch:'La sentinella infila la punta della lancia fra due lastre. Fate leva insieme.',
     pact:'Mira dimentica il giuramento e si getta in ginocchio. Insieme sollevate la prima lastra.'},
    'Una donna si aggrappa al tuo polso. Dietro di lei, lungo una scala che si perde nel buio, aspettano decine di persone. Ognuna stringe un lasciapassare.'
   ]
  },
  {
   id:'rescue',title:'Un posto a tavola',
   body:[
    'Mira ti segue fino alla locanda. Le tremano le mani così forte che devi spezzarle il pane. Quando le torna la voce, la prima cosa che fa è chiedere all’oste un lavoro.',
    {watch:'La sentinella vi raggiunge al tramonto. Si toglie l’elmo. «Se mi chiedono dove siete andati, dirò che vi ho persi al mercato.»',
     pact:'«Che cosa ti devo?» chiede Mira. Stavolta aspetta che sia tu a rispondere. Le passi l’altra metà del pane.'},
    'Avete trovato un tetto per la notte. Dalla finestra vedi l’altra Mira attraversare la piazza al braccio del fornaio.'
   ]
  },
  {
   id:'alarm',title:'La creatura sul Palazzo',
   body:[
    'Il fornaio si getta a terra. Dove un attimo prima c’era una ragazza, quattro zampe troppo lunghe scavalcano il banco e si arrampicano sulla facciata del Palazzo.',
    {watch:'La sentinella resta al vostro fianco. Davanti al Cancelliere giura di aver visto la creatura e fa mettere a verbale il nome di Mira.',
     pact:'Quando la folla comincia a chiedere quante altre ce ne siano come lei, Mira fa un passo indietro. Hai salvato il fornaio, ma ora devi proteggerla dai suoi vicini.'},
    'Quella sera il fornaio bussa alla tua porta con una pagnotta ancora calda. Vuole sapere se la cosa che hai visto può prendere anche il volto di sua moglie.'
   ]
  },
  {
   id:'trade',title:'Un nome in prestito',
   body:[
    'La ragazza ripete il tuo nome. Per un istante ti guardi negli occhi. Poi la creatura scende le scale con la tua faccia.',
    {watch:'La sentinella la lascia passare. Quando provi a seguirla, ti punta la lancia al petto. È Mira a mettersi fra voi due.',
     pact:'Mira esce da dietro la colonna. Guarda prima te, poi la figura che si allontana. «Che cosa ti devo?» Ti viene da ridere per il sollievo. «Sono io che ti devo una focaccia.»'},
    'Al Tempio il Custode riconosce di nuovo Mira. A te chiede di aspettare fuori. Qualcuno ha già ritirato il tuo lasciapassare.'
   ]
  },
  {
   id:'hunt',title:'La casa sul canale',
   body:[
    'La creatura raccoglie la moneta e corre a quattro zampe lungo il canale. Sotto un arco si infila in una casa murata. Passa dove a te entrerebbe a stento una mano.',
    {watch:'Ti raggiungono Mira e la sentinella. La guardia traccia con il gesso il segno della sua compagnia sul muro. Tornerete all’alba con i picconi.',
     pact:'Mira ti raggiunge trafelata. Ti lega un capo della sua cintura al polso e si annoda l’altro al proprio. «Adesso possiamo anche perderci.»'},
    'Dall’interno viene il tintinnio di una moneta che cade. Poi un’altra. Poi tante da coprire lo scroscio dell’acqua.'
   ]
  },
  {
   id:'record',title:'I nomi sul molo',
   body:[
    'Sul molo leggi il registro ad alta voce. Al quinto nome un pescatore alza la mano. All’ottavo una donna scoppia in lacrime. Quando arrivi all’ultima pagina siete in trenta.',
    {watch:'La sentinella si offre di condurvi all’indirizzo sul canale. Per la prima volta da quando l’hai incontrata, Mira cammina a testa alta.',
     pact:'Dal Tempio suona l’allarme per il furto. Il pescatore vi fa salire sulla sua barca e taglia gli ormeggi. Ora siete ricercati, ma sapete dove andare.'}
   ]
  },
  {
   id:'free',title:'Una sola firma',
   body:[
    'Appena la seconda firma sparisce dalla carta, dalla piazza arriva un tonfo. Poi senti il fornaio gridare. «È sparita! È rimasto solo il vestito!»',
    {watch:'Il Custode ti strappa di mano il registro e lo getta nel braciere. La sentinella fa in tempo a salvare una pagina. Ci sono altri sei nomi.',
     pact:'Mira si affretta a copiare l’indirizzo sul palmo della tua mano. Poi rimetti a posto il registro. Il Custode sta ancora recitando le ultime parole del giuramento.'},
    'Questa volta, quando Mira esce dal Tempio, vai con lei.'
   ]
  }
 ];
 const paragraph = line => typeof line==='string'
  ? `<p>${line}</p>`
  : Object.entries(line).map(([id,text])=>`<p hidden data-after="${id}">${text}</p>`).join('');
 const ending = `<aside class="afterword" hidden>
   <h3>E se foste in gioco?</h3>
   <p>Le scelte guidate finiscono qui. In Lumina, per continuare la scena, potresti scrivere nella riga di comando una frase come questa.</p>
   ${paragraph({
    rescue:'<code>di Mira, guarda fuori. Il fornaio è in pericolo.</code>',
    alarm:'<code>di Quando avete visto vostra moglie per l’ultima volta?</code>',
    trade:'<code>di Mira, dobbiamo trovare chi mi ha preso il nome prima che faccia danni.</code>',
    hunt:'<code>di Ho sentito cadere altre monete. C’è qualcuno là dentro?</code>',
    record:'<code>di Chi di voi conosce quella casa sul canale?</code>',
    free:'<code>di Fornaio, vi ricordate cosa vi ha detto la ragazza?</code>',
    answer:'<code>di Parlate uno alla volta. Vi ascolto.</code>',
    thread:'<code>di Custode, vi siete accorto di quello che avete cucito alla veste?</code>',
    rain:'<code>di Datemi una mano, qui sotto ci sono altre persone!</code>'
   })}
   <p>Con <code>di</code> fai parlare il tuo personaggio. Ogni parola dopo il comando è tua. Se a interpretare Mira fosse un’altra giocatrice, toccherebbe a lei decidere come risponderti.</p>
   ${link('gioco','Scopri come si gioca','btn gold')}
   <button type="button" data-restart>Ricomincia il racconto</button>
  </aside>`;
 function scene({id,title,art,body,choices}){
  const first=id==='start';
  const illustration=art?`<figure>${img(art,'',first).replace('loading="lazy"','fetchpriority="low"')}</figure>`:'';
  const heading=first
   ? `<div class="opening">${illustration}<div>${eyebrow('Prologo · Racconto a scelte')}<h1 tabindex="-1">${title}</h1></div></div>`
   : `${choices?'':eyebrow('Epilogo')}<h2 tabindex="-1">${title}</h2>${illustration}`;
  return `<section data-part="${id}"${first?'':' hidden'}>
   ${heading}
   <div class="telling">${body.map(paragraph).join('')}</div>
${choices?`<div class="decisions" role="group" aria-label="Come prosegui?">
    ${choices.map(([next,text,requires])=>`<button type="button" data-next="${next}"${requires?` hidden data-after="${requires}"`:''}>${ic('quill')}<span>${text}</span></button>`).join('')}
   </div>
   <div class="spoken" hidden>${ic('quill')}<em></em><button type="button" data-revise>Cambia scelta</button></div>`:''}
  </section>`;
 }
 return `<article class="prologue">${scenes.map(scene).join('')}${ending}
  <noscript>Per proseguire il racconto attiva JavaScript oppure leggi ${link('risveglio','Il Risveglio')}.</noscript>
 </article>`;
};
