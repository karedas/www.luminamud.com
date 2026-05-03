export interface ClassIntro {
  eyebrow: string;
  titolo: string;
  epithet: string;
  paragrafi: readonly string[];
}

export interface DisciplinaEntry {
  nome: string;
  descrizione: string;
}

export interface CultureEntry {
  id: string;
  nome: string;
  tag: string;
  img: string | null;
  titolo: string;
  sub: string;
  paragrafi: readonly string[];
  tratti?: readonly string[];
  spawn?: string;
  modificatori?: string;
  skills?: string;
  lingue?: string;
  reputazioni?: string;
  disciplinaIniziale?: DisciplinaEntry;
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
      deck: 'Là dove gli altri esitano, lui avanza. La battaglia è il suo mestiere ma è il modo in cui la combatte ad essere la sua scelta.',
    },
    heroImg: '/assets/classi/combattente-hero.webp',
    introImg: '/assets/classi/combattente-intro.webp',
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
        sub: "Lama del Trono d'Oro",
        paragrafi: [
          "Addestrati nei magnifici cortili di marmo bianco di Xandria, questi fieri guerrieri sono l'incarnazione marziale della fede e dell'onore. Indossano pesanti armature scintillanti e combattono con lo stile nobile e inossidabile benedetto da Xandros, il Dio della Giustizia. Profondamente convinti che Lumina sia il sacro Vascello della Grazia forgiato per elevare i giusti, affrontano il campo di battaglia per proteggere i deboli e respingere i nemici della luce.",
          'Specialisti del combattimento corazzato, maestri indiscussi delle parate con lo scudo e di letali colpi di spada, sono veri baluardi di giustizia capaci di ispirare i propri alleati. La scelta ideale per chi desidera incarnare il cavaliere eroico e puro.',
        ],
        tratti: ['Voto a Xandros', 'Codice inossidabile', 'Stendardo del Trono'],
        spawn: 'La caserma dei Cavalieri della Prima Luce, Xandria',
        modificatori: 'Forza · Carisma',
        skills: 'Spada lunga · Scudo · Cavalcatura',
        lingue: 'Xandrese aulico · Volgare',
        reputazioni: "Fedele al Trono d'Oro · Inviso alle Ombre di Vhrant",
        equip: "Armatura Xandariana · Scudo della Prima Luce · Spada d'ordinanza",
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
        tratti: ['Voto del Peso', 'Carne ferrigna', 'Rinuncia al metallo'],
        spawn: 'Un eremo monastico nei Canyon del Peso',
        modificatori: 'Costituzione · Saggezza',
        skills: 'Combattimento disarmato · Disciplina del corpo',
        lingue: 'Volgare',
        reputazioni: 'Rispettato dai discepoli del Peso · Estraneo agli Integri',
        equip: 'Fasce da impatto · Vesti rituali rinforzate · Talismano del respiro',
      },
      {
        id: 'barbaro',
        nome: 'Barbaro',
        tag: 'Guerriero della Cenere',
        img: '/assets/classi/combattente-barbaro.webp',
        titolo: 'Barbaro',
        sub: 'Forza della carne, Sangue Rosso',
        paragrafi: [
          "Lontano dalla luce accecante e dalle bugie di Xandria, ai confini estremi del mondo dove la terra stessa esita tra l'esistere e il nulla, non c'è spazio per la civiltà. Questi guerrieri provengono “da fuori”, dalle desolate e inospitali lande della Costa di Cenere o dai crinali oscuri della Corona Sorda. Considerati selvaggi dal Dogma, hanno imparato a sopravvivere dove la realtà collassa.",
          "Non indossano corazze di metallo, che ai confini del mondo perdono il loro Vincolo magico e si sgretolano in polvere, ma si affidano unicamente alla densità della vera carne e al Sangue Rosso, l'unica biologia abbastanza cruda e primordiale da resistere all'annullamento. In battaglia sono forze della natura inarrestabili: la scelta ideale per chi vuole dominare il combattimento con furia spietata, sfondando i ranghi nemici con pura potenza fisica e istinto di sopravvivenza.",
        ],
        tratti: ['Vitalità primordiale', 'Furia inarrestabile', 'Sangue Rosso'],
        spawn: 'Un accampamento delle tribù sulla Costa di Cenere',
        modificatori: 'Forza · Costituzione',
        skills: 'Ascia · Sopravvivenza',
        lingue: 'Lingua della Cenere · Volgare basico',
        reputazioni: 'Rispettato dalle tribù della Cenere · Considerato selvaggio dal Dogma',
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
        tratti: ["Vita d'ombra", 'Lingua del veleno', 'Cinico del Marmo'],
        spawn: 'Un vicolo dei bassifondi di Vhrant',
        modificatori: 'Destrezza · Intelligenza',
        skills: 'Pugnale · Furtività · Veleni',
        lingue: 'Volgare · Gergo di Vhrant',
        reputazioni: 'Tollerato dalle Ombre di Vhrant · Cacciato dai Mastini di Xandros',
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
        tratti: ['Rifiuto del Dogma', 'Lama a contratto', 'Senza padroni'],
        spawn: "Un'osteria della Spada Libera, quartiere mercantile di Xandria",
        modificatori: 'Forza · Saggezza',
        skills: 'Spada lunga · Tattica · Sopravvivenza',
        lingue: 'Volgare · Xandrese aulico',
        reputazioni: "Cercato dai signori di guerra · Diffidato dal Trono d'Oro",
        equip: 'Armatura pesante senza blasone · Spadone · Bisaccia di monete',
      },
    ],
  },
  {
    id: 'esploratore',
    nome: 'Esploratore',
    glyph: '✦',
    sub: 'la Via del Sentiero',
    hero: {
      eyebrow: 'Compendio · la Via del Sentiero',
      titolo: "L'Esploratore",
      deck: "Le mappe del reame finiscono prima del reame stesso. È in quel vuoto che vive l'esploratore.",
    },
    heroImg: '/assets/classi/esploratore-hero.webp',
    introImg: '/assets/classi/esploratore-intro.webp',
    intro: {
      eyebrow: 'La Seconda Via',
      titolo: 'Là dove la mappa si fa bianca',
      epithet: 'Chi misura il mondo coi propri passi',
      paragrafi: [
        "Non è il viaggio a definirlo, ma il ritorno: l'esploratore è chi torna, e portando con sé un dettaglio in più, una pianta sconosciuta, il nome corretto di un fiume, la posizione di un guado che si apre solo alla luna calante. Il suo mestiere è fare del bianco un disegno, e del disegno una via che altri potranno percorrere senza morire.",
        "La Chiesa lo guarda male: chi cammina ai bordi del reame, dicono i Mastini di Xandros, finisce sempre per servire Khor-Ael. L'esploratore lo sa, e impara presto a dire bugie utili: un nome falso al gabelliere, una rotta diversa al cappellano. Ciò che porta indietro è suo soltanto: la mappa, il dettaglio, la paura.",
      ],
    },
    cultureLabel: "Cultura dell'Esploratore",
    cultureSub: 'Quale orizzonte ti ha cresciuto?',
    culture: [
      {
        id: 'cacciatore',
        nome: 'Cacciatore',
        tag: 'delle Marche Selvagge',
        img: '/assets/classi/esploratore-cacciatore.webp',
        titolo: 'Cacciatore',
        sub: 'Coltello del bosco',
        paragrafi: [
          "Vive ai margini dei villaggi, dove finiscono i campi coltivati e cominciano i sentieri di belva. Caccia per pelli e per carne, mette trappole prima dell'alba, conosce passaggi che le carovane ignorano e sentieri che d'inverno si chiudono. I villaggi di confine lo cercano per le sue scorte e perché conosce, meglio di chiunque, il momento esatto in cui il bosco diventa pericoloso.",
          'Non disprezza la città ma ne diffida: il prezzo di un pasto al taverniere costa sempre più di un coniglio preso al laccio. Sa che certe bestie, sotto la luna giusta, smettono di essere bestie, e sa quando è tempo di smettere di cacciarle e tornare a casa.',
        ],
        tratti: ['Mano paziente', 'Estraneo alle città', 'Diffidente per mestiere'],
        spawn: 'Una capanna di cacciatori al margine dei villaggi di confine',
        modificatori: 'Destrezza · Saggezza',
        skills: 'Tracciatura · Trappole · Sopravvivenza',
        lingue: 'Volgare',
        reputazioni: 'Atteso dai villaggi di confine · Diffidato dalla Chiesa di Xandros',
        equip: 'Coltello da scuoiatore · Lacci e tagliole · Mantello cangiante',
      },
      {
        id: 'cartografo',
        nome: 'Cartografo Errante',
        tag: 'delle Marche Esterne',
        img: '/assets/classi/esploratore-cartografo.webp',
        titolo: 'Cartografo Errante',
        sub: 'Tracciare ciò che il regno ancora non sa di possedere',
        paragrafi: [
          "Per il Cartografo Errante una terra non esiste finché non è disegnata. Porta con sé pergamene, inchiostri, sestanti improvvisati e un'ostinazione che molti chiamano ossessione. I mercanti di Xandria gli affidano commesse, e le sue mappe valgono campagne militari e fortune commerciali. Ma fra le sue carte ce ne sono sempre alcune che non mostra mai, perché tracciano luoghi che la Chiesa preferirebbe inesistenti.",
          'È in quelle, nelle terre di nessuno, che si sente vivo: là dove la matita morde la pergamena per la prima volta su una linea che nessun occhio del reame ha ancora visto, e che forse non dovrebbe.',
        ],
        tratti: ['Ossessione del bianco', 'Mano sul vergine', 'Misura ostinata'],
        spawn: 'Bottega del Maestro Cartografo, Quartiere delle Pergamene · Xandria',
        modificatori: 'Intelligenza · Saggezza',
        skills: 'Cartografia · Astronomia · Diplomazia',
        lingue: 'Volgare · Xandrese aulico',
        reputazioni: "Cercato dai mercanti di Xandria · Sospettato dai Mastini dell'Inquisizione",
        equip: "Tavoletta da campo · Sestante d'ottone · Diario rilegato in cuoio",
      },
      {
        id: 'tombarolo',
        nome: 'Tombarolo',
        tag: 'dei Sotterranei Dimenticati',
        img: '/assets/classi/esploratore-tombarolo.webp',
        titolo: 'Tombarolo',
        sub: 'Chi scende dove il regno non scende',
        paragrafi: [
          "Sotto il reame ne giace un altro, più antico: cripte, mausolei, gallerie scavate per ragioni che nessuno ricorda, e altre più recenti, scavate per ragioni che la Chiesa nega di ricordare. Il tombarolo è chi scende. Non è ladro; distingue, con cura quasi religiosa, ciò che è dei morti e ciò che è soltanto dimenticato. Conosce il peso dell'aria nelle gallerie chiuse, il respiro corto delle camere sigillate, il rumore della pietra che tradisce un passaggio falso.",
          'Porta una torcia di sego che si accende a fatica. Là sotto, fra le rovine di Morvanya, sotto i vicoli di Vhrant, nei pozzi che dovrebbero essere stati murati, ad accendersi troppo in fretta ci si trova accanto qualcosa che non si voleva svegliare.',
        ],
        tratti: ['Soglia dei sotterranei', 'Rispetto dei morti', 'Sangue freddo'],
        spawn: 'Un cunicolo nascosto sotto i vicoli di Vhrant',
        modificatori: 'Destrezza · Costituzione',
        skills: 'Furtività · Scassinare · Architettura',
        lingue: 'Volgare · Gergo di Vhrant',
        reputazioni: 'Tollerato dai bassifondi di Vhrant · Cacciato dalla Chiesa',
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
