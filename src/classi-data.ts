export interface ClassIntro {
  eyebrow: string;
  titolo: string;
  epithet: string;
  paragrafi: readonly string[];
}

export interface CultureEntry {
  id: string;
  nome: string;
  tag: string;
  img: string | null;
  titolo: string;
  sub: string;
  paragrafi: readonly string[];
  tratti: readonly string[];
  equip: string;
}

export interface ClassEntry {
  id: string;
  nome: string;
  glyph: string;
  sub: string;
  hero: { eyebrow: string; titolo: string; deck: string };
  heroImg: string | null;
  introImg: string | null;
  intro: ClassIntro;
  cultureLabel: string;
  cultureSub: string;
  culture: readonly CultureEntry[];
  disabled?: boolean;
}

export const LUMINA_CLASSI: readonly ClassEntry[] = [
  {
    id: 'combattente',
    nome: 'Combattente',
    glyph: '⚔',
    sub: 'Forza e Disciplina',
    hero: {
      eyebrow: 'Compendio · Forza e Disciplina',
      titolo: 'Il Combattente',
      deck: 'Là dove gli altri esitano, lui avanza. La battaglia è il suo mestiere; il modo in cui la combatte, la sua scelta.',
    },
    heroImg: '/assets/classi/hero-combattente.webp',
    introImg: '/assets/classi/combattente-hero.webp',
    intro: {
      eyebrow: 'La Prima Via',
      titolo: 'Forgiati nella prova, temprati dal sangue',
      epithet: 'Chi forgia il proprio nome con il proprio braccio',
      paragrafi: [
        'Nelle terre di Lumina ogni casata ha avuto bisogno di chi sapesse battersi, e ogni villaggio ha conosciuto una voce che dicesse: "io resterò sull\'uscio, voi passerete". Il combattente è erede di quella voce.',
        'È una vocazione che si manifesta presto, di solito al primo lutto, o al primo torto subito da chi non poteva difendersi. Le strade che portano allo scontro sono tante quante le ferite di queste terre: c\u2019è chi giura fedeltà a un casato e indossa un blasone, chi vende il proprio braccio e custodisce un codice tutto suo, chi piega il proprio corpo a una disciplina e ne fa l\u2019unica arma di cui ha bisogno, chi si addestra fra le rovine e impara a battersi al buio.',
      ],
    },
    cultureLabel: 'Cultura del Combattente',
    cultureSub: 'Da quale terra sono venute le tue gesta?',
    culture: [
      {
        id: 'cavaliere',
        nome: 'Cavaliere',
        tag: 'Cavaliere della Prima Luce',
        img: '/assets/classi/combattente-cavaliere.webp',
        titolo: 'Cavaliere',
        sub: 'Difensore del Vascello',
        paragrafi: [
          "Addestrati nei magnifici cortili di marmo bianco di Xandria, questi fieri guerrieri sono l'incarnazione marziale della fede e dell'onore. Indossano pesanti armature scintillanti e combattono con lo stile nobile e inossidabile benedetto da Xandros, il Dio della Giustizia. Profondamente convinti che Lumina sia il sacro Vascello della Grazia forgiato per elevare i giusti, affrontano il campo di battaglia per proteggere i deboli e respingere i nemici della luce.",
          'Specialisti del combattimento corazzato, maestri indiscussi delle parate con lo scudo e di letali colpi di spada, sono veri baluardi di giustizia capaci di ispirare i propri alleati. La scelta ideale per chi desidera incarnare il cavaliere eroico e puro.',
        ],
        tratti: ['Armatura benedetta', 'Spada e scudo', 'Baluardo di giustizia'],
        equip: "Armatura xandriana scintillante · Scudo della Prima Luce · Spada d'ordinanza",
      },
      {
        id: 'monaco-guerriero',
        nome: 'Monaco Guerriero',
        tag: 'Discepolo del Peso',
        img: '/assets/classi/combattente-monaco.webp',
        titolo: 'Monaco Guerriero',
        sub: "Asceta dell'Inerzia",
        paragrafi: [
          "Nei letali Canyon del Peso a est, l'anomalia gravitazionale primordiale di Vhra paralizza i muscoli e rende ogni movimento estenuante. Mentre i Forgiati affrontano questo letargo sigillandosi in corazze di Ferro Sordo, questi asceti scelgono la via della disciplina assoluta: addestrano i loro corpi privi di armatura a sopportare e dominare lo schiacciamento gravitazionale.",
          "Quando combattono al di fuori dei Canyon, i loro corpi liberati dalla pressione si muovono a velocità innaturale, rendendo i loro colpi a mani nude capaci di frantumare scudi e ossa. Perfetti per chi ama dominare il corpo a corpo nudo e crudo con forza d'impatto letale.",
        ],
        tratti: ['Punti Spirito', 'Mobilità assoluta', 'Raffica di colpi'],
        equip: 'Fasce da impatto · Vesti rituali rinforzate · Talismano del respiro',
      },
      {
        id: 'barbaro',
        nome: 'Barbaro',
        tag: 'Guerriero della Cenere · Nato-Fuori',
        img: '/assets/classi/combattente-barbaro.webp',
        titolo: 'Barbaro',
        sub: 'Forza della carne, Sangue Rosso',
        paragrafi: [
          "Lontano dalla luce accecante e dalle bugie di Xandria, ai confini estremi del mondo dove la terra stessa esita tra l'esistere e il nulla, non c'è spazio per la civiltà. Questi guerrieri provengono “da fuori”, dalle desolate e inospitali lande della Costa di Cenere o dai crinali oscuri della Corona Sorda. Considerati selvaggi dal Dogma, hanno imparato a sopravvivere dove la realtà collassa.",
          "Non indossano corazze di metallo, che ai confini del mondo perdono il loro Vincolo magico e si sgretolano in polvere, ma si affidano unicamente alla densità della vera carne e al Sangue Rosso, l'unica biologia abbastanza cruda e primordiale da resistere all'annullamento. In battaglia sono forze della natura inarrestabili: la scelta ideale per chi vuole dominare il combattimento con furia spietata, sfondando i ranghi nemici con pura potenza fisica e istinto di sopravvivenza.",
        ],
        tratti: ['Vitalità primordiale', 'Furia inarrestabile', 'Sangue Rosso'],
        equip: 'Ascia di selce massiccia · Pelli grezze della Cenere · Totem di Sangue Rosso',
      },
      {
        id: 'ladro',
        nome: 'Ladro / Assassino',
        tag: 'Lama dei Bassifondi',
        img: '/assets/classi/combattente-ladro.webp',
        titolo: 'Ladro / Assassino',
        sub: 'Sussurro del Marmo',
        paragrafi: [
          "Sotto l'accecante e sfarzosa perfezione di Xandria si nasconde un nido di vipere intessuto d'oro, dove un passo falso nei corridoi della politica può rivelarsi più letale della lama di un demone. Eppure, la vera oscurità riposa ancora più in basso: sotto le piazze immacolate si estende l'orrendo labirinto di ferro e roccia del cratere di Vhrant, l'abisso dimenticato dove la Chiesa seppellisce i propri orrori.",
          "È in questi bassifondi e nelle ombre dei palazzi che prosperano le Ombre: ladri, spie e sicari su commissione che sopravvivono grazie all'ingegno. Addestrati a muoversi dove la luce di Syrax non arriva, rifiutano il metallo rumoroso per affidarsi a passi felpati, veleni e lame corte. Sfuggono costantemente ai Mastini dell'Inquisizione rubando ricchezze e segreti. La classe perfetta per chi ama il gioco furtivo, l'elusione, i danni critici e il brivido di interpretare un antieroe astuto che si arricchisce alle spalle dei tiranni.",
        ],
        tratti: ['Passi felpati', 'Veleni e lame corte', 'Colpo alle spalle'],
        equip: 'Mantello dei bassifondi · Pugnali gemelli · Grimaldelli',
      },
      {
        id: 'mercenario',
        nome: 'Mercenario',
        tag: 'Spada Libera di Xandria',
        img: '/assets/classi/combattente-mercenario.webp',
        titolo: 'Mercenario',
        sub: 'Mercenario del Marmo · Lama a Contratto',
        paragrafi: [
          "Sotto la sfarzosa perfezione del suo marmo bianco, Xandria nasconde la sua vera natura: un letale nido di vipere intessuto d'oro, in cui fazioni minori, gilde mercantili e nobili decaduti complottano costantemente nell'ombra.",
          "Le Spade Libere sono guerrieri veterani e opportunisti che hanno rifiutato il Dogma per abbracciare l'indipendenza. Non si inginocchiano davanti al fanatismo dell'Inquisizione e dei suoi Mastini, né servono ciecamente l'Icore dorato degli Integri. Prestano invece la loro pesante armatura e la loro lama al miglior offerente, arricchendosi nei torbidi corridoi della politica o accettando contratti spietati. La scelta ideale per chi desidera un combattente solido e corazzato, maestro delle armi pesanti, ma preferisce interpretare un cinico antieroe pragmatico, senza padroni e padrone unicamente del proprio destino.",
        ],
        tratti: ['Armatura pesante', 'Lama a contratto', 'Tattica veterana'],
        equip: 'Armatura pesante senza blasone · Spadone · Bisaccia di monete',
      },
    ],
  },
  {
    id: 'esploratore',
    nome: 'Esploratore',
    glyph: '✦',
    sub: 'la Via del Sentiero',
    disabled: true,
    hero: {
      eyebrow: 'Compendio · la Via del Sentiero',
      titolo: "L'Esploratore",
      deck: "Le mappe del reame finiscono prima del reame stesso. È in quel vuoto che vive l'esploratore.",
    },
    heroImg: '/assets/classi/img-esploratore.png',
    introImg: '/assets/classi/img-esploratore.png',
    intro: {
      eyebrow: 'La Seconda Via',
      titolo: 'Là dove la mappa si fa bianca',
      epithet: 'Chi misura il mondo coi propri passi',
      paragrafi: [
        "Non è il viaggio a definirlo, ma il ritorno: l'esploratore è chi torna, e portando con sé un dettaglio in più: una pianta sconosciuta, il nome corretto di un fiume, la posizione di un guado che si apre solo alla luna calante. Il suo mestiere è fare del bianco un disegno, e del disegno una via che altri potranno percorrere senza morire.",
        "Cammina leggero, dorme poco, mangia ciò che il bosco gli concede. Non disprezza le città, ma vi resta poco; le tetti delle locande gli pesano come elmi troppo stretti. Quando una porta si chiude alle sue spalle, ne sceglie subito un'altra da varcare.",
      ],
    },
    cultureLabel: "Cultura dell'Esploratore",
    cultureSub: 'Quale orizzonte ti ha cresciuto?',
    culture: [
      {
        id: 'guardaboschi',
        nome: 'Guardaboschi',
        tag: 'dei Boschi Antichi',
        img: '/assets/classi/img-esploratore.png',
        titolo: 'Guardaboschi',
        sub: 'Voce dei sentieri dimenticati',
        paragrafi: [
          "Cresciuto fra le radici antiche, conosce ogni voce della foresta: il richiamo del corvo prima del temporale, il passo del lupo a tre giorni di distanza, l'odore del fuoco di un campo nemico portato dal vento. I villaggi di confine lo cercano come si cerca un padre tornato di rado: per chiedergli notizie del mondo, per affidargli un messaggio, per implorarlo di guidarli oltre il passo prima dell'inverno.",
          'Non è un uomo di città. La sala del trono lo mette a disagio, le sue spalle sembrano attendere un cielo aperto.',
        ],
        tratti: ['Lettura del bosco', 'Arco lungo', 'Guida fra i passi'],
        equip: 'Arco lungo di tasso · Mantello cangiante · Coltello da scuoiatore',
      },
      {
        id: 'cartografo',
        nome: 'Cartografo Errante',
        tag: 'delle Marche Esterne',
        img: null,
        titolo: 'Cartografo Errante',
        sub: 'Tracciare ciò che il regno ancora non sa di possedere',
        paragrafi: [
          "Per il Cartografo Errante una terra non esiste finché non è disegnata. Porta con sé pergamene, inchiostri, sestanti improvvisati e un'ostinazione che molti chiamano ossessione. Le città lo accolgono volentieri: un giorno, le sue mappe valgono campagne militari e fortune commerciali.",
          'Ma è nelle terre di nessuno che si sente vivo, là dove la matita morde la pergamena per la prima volta su una linea che nessun occhio del reame ha ancora visto.',
        ],
        tratti: ['Cartografia', 'Misura del cielo', 'Memoria visiva'],
        equip: "Tavoletta da campo · Sestante d'ottone · Diario rilegato in cuoio",
      },
      {
        id: 'tombarolo',
        nome: 'Tombarolo',
        tag: 'dei Sotterranei Dimenticati',
        img: '/assets/classi/img-cacciatrice.png',
        titolo: 'Tombarolo',
        sub: 'Chi scende dove il regno non scende',
        paragrafi: [
          "Sotto il reame ne giace un altro, più antico: cripte, mausolei, gallerie scavate per ragioni che nessuno ricorda. Il tombarolo è chi scende. Non è ladro; distingue, con cura quasi religiosa, ciò che è dei morti e ciò che è soltanto dimenticato. Conosce il peso dell'aria nelle gallerie chiuse, il respiro corto delle camere sigillate, il rumore della pietra che tradisce un passaggio falso.",
          'Porta una torcia di sego che si accende a fatica, perché là sotto, ad accendersi troppo in fretta, ci si trova accanto qualcosa che non si voleva svegliare.',
        ],
        tratti: ['Trappole e serrature', 'Memoria architettonica', 'Sangue freddo'],
        equip: 'Torcia di sego · Grimaldelli · Corda annodata di trenta passi',
      },
    ],
  },
  {
    id: 'studioso',
    nome: 'Studioso',
    glyph: '✧',
    sub: 'la Via della Conoscenza',
    disabled: true,
    hero: {
      eyebrow: 'Compendio · la Via della Conoscenza',
      titolo: 'Lo Studioso',
      deck: 'Il reame ha più cose dimenticate che cose ricordate. Lo studioso è chi si è messo in testa di colmare la differenza.',
    },
    heroImg: null,
    introImg: null,
    intro: {
      eyebrow: 'La Terza Via',
      titolo: 'Il sapere è la più paziente delle armi',
      epithet: 'Chi traduce il mondo in parola',
      paragrafi: [
        'Lo studioso non si misura con i bracci né con i passi: si misura con la pazienza. Vive nei chiostri, nelle biblioteche minori delle città di provincia, nei laboratori dove si distillano sostanze che hanno nomi più antichi di chi li pronuncia. La sua arma è la parola, scritta o detta, e la parola, chiunque abbia governato lo sa, è la più tagliente delle lame.',
        "Non si pensi però che lo studioso sia un uomo di pace. Conosce nomi che, pronunciati nell'ordine giusto, schiantano una porta; conosce miscele che bruciano la pietra; conosce, in certe sue forme più segrete, sigilli che il reame non vorrebbe sapessero ancora pronunciare.",
      ],
    },
    cultureLabel: 'Cultura dello Studioso',
    cultureSub: 'A quale tomo hai giurato fedeltà?',
    culture: [
      {
        id: 'arcanista',
        nome: 'Arcanista',
        tag: 'delle Torri di Vetro',
        img: null,
        titolo: 'Arcanista',
        sub: "Chi misura l'ignoto in formule",
        paragrafi: [
          "L'Arcanista appartiene a una delle Torri di Vetro, istituzioni autorizzate dal reame a studiare ciò che i comuni mortali chiamano magia, e che gli Arcanisti chiamano, più sobriamente, leggi sottili. Ogni Torre ha un suo lessico, un suo metodo, una sua sfumatura di follia.",
          "L'Arcanista non lancia incantesimi: scrive equazioni di realtà, e se l'equazione è scritta correttamente, la realtà obbedisce. Quando sbaglia, la realtà obbedisce comunque. Per questo gli Arcanisti studiano molto, e molto poco improvvisano.",
        ],
        tratti: ['Sigilli e formule', 'Memoria delle Torri', 'Dottrina sottile'],
        equip: "Tomo personale rilegato · Stilo d'argento · Inchiostro di galla",
      },
      {
        id: 'erudito',
        nome: 'Erudito',
        tag: 'delle Biblioteche Minori',
        img: null,
        titolo: 'Erudito',
        sub: 'Chi sa quasi tutto, e onestamente lo dichiara',
        paragrafi: [
          "L'Erudito non aspira al potere arcano: gli basta sapere, e sapere bene. Cresciuto fra gli scaffali di una biblioteca minore, conosce la storia del reame meglio di chi lo governa, le leggi meglio di chi le applica, le stelle meglio di chi le naviga.",
          'È spesso ricercato dalle corti come consigliere, dai mercanti come perito, dai mercenari come traduttore di lettere strappate al nemico. Detesta soltanto due cose: i libri rilegati male, e chi cita a memoria sbagliando.',
        ],
        tratti: ['Memoria enciclopedica', 'Lingue del reame', 'Diplomazia'],
        equip: "Borsa di pergamene · Lente d'ingrandimento · Sigillo di scrivano",
      },
      {
        id: 'alchimista',
        nome: 'Alchimista',
        tag: 'dei Laboratori di Quartiere',
        img: null,
        titolo: 'Alchimista',
        sub: 'La materia, paziente, parla a chi sa ascoltarla',
        paragrafi: [
          "L'Alchimista lavora nelle retrobotteghe dei quartieri commerciali, in laboratori che sanno di zolfo, di erbe secche, di metalli surriscaldati. Non promette miracoli: vende decotti, unguenti, qualche fuoco che brucia più a lungo del normale e qualche polvere che, a metterne abbastanza in una serratura, la apre senza chiave.",
          "È un mestiere onesto solo a metà: l'altra metà è una lunga conversazione, mai del tutto detta, con la materia. E la materia, quando le si dà ascolto abbastanza a lungo, restituisce favori che nessuna magia oserebbe nominare.",
        ],
        tratti: ['Decotti e veleni', 'Fuochi controllati', 'Pratica di laboratorio'],
        equip: "Borsa d'erbe · Alambicco da viaggio · Manuale di reagenti",
      },
    ],
  },
  {
    id: 'lavoratore',
    nome: 'Lavoratore',
    glyph: '⚒',
    sub: 'la Via del Mestiere',
    disabled: true,
    hero: {
      eyebrow: 'Compendio · la Via del Mestiere',
      titolo: 'Il Lavoratore',
      deck: 'Il reame non si regge sui re, ma sulle mani che ne tengono in piedi le mura, le messi, i forni, le navi.',
    },
    heroImg: null,
    introImg: null,
    intro: {
      eyebrow: 'La Quarta Via',
      titolo: 'La mano che tiene in piedi il regno',
      epithet: 'Chi piega la materia al volere paziente del mestiere',
      paragrafi: [
        "Si dice spesso che il lavoratore sia la più umile delle classi. È un errore di chi non ha mai visto cadere un ponte, una raccolta, un raccolto. Il lavoratore è la classe sulla quale tutte le altre poggiano: senza il fabbro la lama non c'è, senza il contadino l'esercito non mangia, senza il marinaio le coste sono soltanto un confine senza mondo dietro.",
        "Non cerca gloria, non firma trattati, non recita formule. Eppure, fra una generazione e l'altra, è proprio nelle mani del lavoratore che il reame si trasmette: una bottega che passa di padre in figlia, un sapere che si insegna senza scuola, un attrezzo che dura tre vite.",
      ],
    },
    cultureLabel: 'Cultura del Lavoratore',
    cultureSub: 'Quale mestiere ti ha cresciuto le mani?',
    culture: [
      {
        id: 'fabbro',
        nome: 'Fabbro',
        tag: 'delle Fucine del Quartiere',
        img: null,
        titolo: 'Fabbro',
        sub: 'Il ferro non mente a chi sa sentirlo',
        paragrafi: [
          "Il fabbro lavora alla forgia da quando aveva l'altezza dell'incudine. Sa riconoscere la qualità del ferro al colore del taglio, e quella dell'acciaio al suono che fa sotto il martello. Le sue mani sono callose, segnate, ma sorprendentemente delicate quando si tratta di lavoro fine.",
          'In tempo di pace forgia attrezzi e serrature; in tempo di guerra, lame. Conosce ogni cavaliere e ogni mercenario del distretto perché, prima o poi, sono passati dalla sua bottega, e si sa, si torna sempre dal fabbro che ti ha aggiustato la prima spada.',
        ],
        tratti: ['Forgia e tempra', 'Riparazione', 'Conoscenza del ferro'],
        equip: "Martello da forgia · Grembiule di cuoio bruciato · Pinze d'ordinanza",
      },
      {
        id: 'mercante',
        nome: 'Mercante',
        tag: 'delle Vie di Carovana',
        img: null,
        titolo: 'Mercante',
        sub: "Il valore non è nell'oggetto, ma nel suo viaggio",
        paragrafi: [
          'Il mercante conosce strade che le mappe non disegnano e prezzi che i trattati non fissano. Cresciuto fra carovane, banchine, dogane e taverne di confine, ha imparato presto che ogni merce vale due cose: ciò che pesa e ciò che rappresenta. Chi sa leggere la seconda colonna del libro mastro fa fortuna; gli altri falliscono.',
          'Non è un uomo di guerra, ma sa difendere il proprio carico. E sa, soprattutto, che una parola data al mercato vale più di un sigillo regale: chi tradisce un mercante perde, in una sola sera, tutte le rotte del reame.',
        ],
        tratti: ['Negoziazione', 'Lingue dei mercati', 'Stima del valore'],
        equip: 'Bilancia da viaggio · Borsa con pesi calibrati · Libro mastro',
      },
      {
        id: 'contadino',
        nome: 'Contadino',
        tag: 'delle Marche Coltivate',
        img: null,
        titolo: 'Contadino',
        sub: 'La terra ricorda chi la rispetta',
        paragrafi: [
          'Il contadino è la spina dorsale del reame e il primo a saperlo. Cresciuto fra solchi, semine e raccolti, conosce le stagioni meglio di qualsiasi astrologo, il tempo meglio di qualsiasi sacerdote. Ha imparato a leggere il cielo non in cerca di presagi ma di pioggia.',
          "Quando il reame è in pace, lavora; quando è in guerra, è il primo a pagare e l'ultimo a essere ringraziato. Eppure, anno dopo anno, i suoi figli tornano alla terra, perché c'è una verità che il contadino conosce e che gli altri imparano tardi: che il pane, alla fine, lo si deve sempre a qualcuno con le mani sporche.",
        ],
        tratti: ['Lettura del cielo', 'Forza paziente', 'Memoria dei raccolti'],
        equip: 'Falcetto · Bisaccia di sementi · Stivali di cuoio cotto',
      },
      {
        id: 'marinaio',
        nome: 'Marinaio',
        tag: 'dei Porti del Reame',
        img: null,
        titolo: 'Marinaio',
        sub: "Il vento decide, l'uomo lo asseconda",
        paragrafi: [
          'Il marinaio appartiene a una delle compagnie portuali del reame: traffica fra le coste, le isole esterne, i porti franchi. Conosce le correnti come un cavaliere conosce le strade, e sa nominare i venti con la stessa precisione con cui un cortigiano nomina i casati.',
          'In mare il rango si fa labile: un timoniere abile vale più di un capitano fortunato, e il giovane mozzo che ha visto la tempesta tre volte parla con una voce che gli anziani ascoltano. Il marinaio non teme la morte in acqua: teme di morire a terra, in un letto asciutto.',
        ],
        tratti: ['Navigazione', 'Nodi e cordami', 'Lettura dei venti'],
        equip: 'Coltello da nodo · Bussola scheggiata · Tatuaggio del primo viaggio',
      },
    ],
  },
];
