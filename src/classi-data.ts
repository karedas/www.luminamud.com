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
    sub: 'la Via della Forza',
    hero: {
      eyebrow: 'Compendio · la Via della Forza',
      titolo: 'Il Combattente',
      deck: 'Là dove gli altri esitano, lui avanza. La battaglia è il suo mestiere ma è il modo in cui la combatte ad essere la sua scelta.',
    },
    heroImg: '/assets/classi/combattente-hero.webp?v=2',
    introImg: '/assets/classi/combattente-intro.webp?v=2',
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
        img: '/assets/classi/combattente-cavaliere.webp?v=2',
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
        img: '/assets/classi/combattente-monaco.webp?v=2',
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
        img: '/assets/classi/combattente-barbaro.webp?v=2',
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
        img: '/assets/classi/combattente-ladro.webp?v=2',
        titolo: 'Ladro / Assassino',
        sub: 'Sussurro del Marmo',
        paragrafi: [
          "Sotto l'accecante e sfarzosa perfezione di Xandria si nasconde un nido di vipere intessuto d'oro, dove un passo falso nei corridoi della politica può rivelarsi più letale della lama di un demone. Eppure, la vera oscurità riposa ancora più in basso: sotto le piazze immacolate si estende l'orrendo labirinto di ferro e roccia del cratere di Vhrant, l'abisso dimenticato dove la Chiesa seppellisce i propri orrori.",
          "È in questi bassifondi e nelle ombre dei palazzi che prosperano le Ombre: ladri, spie e sicari su commissione che sopravvivono grazie all'ingegno. Addestrati a muoversi dove la luce di Syrax non arriva, rifiutano il metallo rumoroso per affidarsi a passi felpati, veleni e lame corte. Sfuggono costantemente ai Mastini dell'Inquisizione rubando ricchezze e segreti. La vocazione perfetta per chi ama il gioco furtivo, l'elusione, i danni critici e il brivido di interpretare un antieroe astuto che si arricchisce alle spalle dei tiranni.",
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
        img: '/assets/classi/combattente-mercenario.webp?v=2',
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
    heroImg: '/assets/classi/esploratore-hero.webp?v=2',
    introImg: '/assets/classi/esploratore-intro.webp?v=2',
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
        img: '/assets/classi/esploratore-cacciatore.webp?v=2',
        titolo: 'Cacciatore',
        sub: 'Coltello del bosco',
        paragrafi: [
          "Vive ai margini dei villaggi, dove finiscono i campi coltivati e cominciano i sentieri di belva. Caccia per pelli e per carne, mette trappole prima dell'alba, conosce passaggi che le carovane ignorano e sentieri che d'inverno si chiudono. I villaggi di confine lo cercano per le sue scorte e perché conosce, meglio di chiunque, il momento esatto in cui il bosco diventa pericoloso.",
          'Non disprezza la città ma ne diffida: il prezzo di un pasto al taverniere costa sempre più di un coniglio preso al laccio. Sa che certe bestie, sotto la luna giusta, smettono di essere bestie, e sa quando è tempo di smettere di cacciarle e tornare a casa.',
        ],
        tratti: ['Lettura del bosco', 'Estraneo alle città', 'Diffidente per mestiere'],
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
        img: '/assets/classi/esploratore-cartografo.webp?v=2',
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
        img: '/assets/classi/esploratore-tombarolo.webp?v=2',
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
    hero: {
      eyebrow: 'Compendio · la Via della Conoscenza',
      titolo: 'Lo Studioso',
      deck: 'Il reame ha più cose dimenticate che cose ricordate. C’è chi si è messo in testa di colmare la differenza.',
    },
    heroImg: '/assets/classi/studioso-hero.webp?v=2',
    introImg: '/assets/classi/studioso-intro.webp?v=2',
    intro: {
      eyebrow: 'La Terza Via',
      titolo: 'Il sapere è la più paziente delle armi',
      epithet: 'Chi traduce il mondo in parola',
      paragrafi: [
        'Lo studioso non si misura con le braccia né con i passi: si misura con la pazienza. Vive nei chiostri nascosti, negli archivi clandestini dei grandi Terrazzamenti o nelle biblioteche dimenticate di Morvanya, in laboratori dove si distillano sostanze che hanno nomi più antichi di chi li pronuncia. La sua arma è la parola, scritta o detta, e la parola, chiunque abbia governato Xandria lo sa, taglia più a fondo di qualunque acciaio.',
        "Non si pensi però che lo studioso sia un uomo di pace. Conosce antiche sillabe che, pronunciate nell'ordine giusto, schiantano una porta; conosce miscele e polveri che bruciano la nuda pietra; conosce, in certe sue forme più segrete, sigilli e glifi che il Dogma preferirebbe sepolti sotto il marmo bianco. Sotto il finto marmo immacolato di Xandria giacciono millenni di storia e orrori che il reame ha smesso di nominare; lo studioso è chi prova, riga dopo riga, a cucirne i lembi. Ed è per questo che, di studiosi vecchi, se ne contano pochi.",
      ],
    },
    cultureLabel: 'Cultura dello Studioso',
    cultureSub: 'A quale tomo hai giurato fedeltà?',
    culture: [
      {
        id: 'eretico',
        nome: 'Eretico',
        tag: 'delle Rovine di Morvanya',
        img: '/assets/classi/studioso-eretico.webp?v=2',
        titolo: "L'Eretico",
        sub: 'Chi seziona le menzogne del mondo',
        paragrafi: [
          "L'Eretico non si misura con le braccia né con i passi: si misura con la pazienza e con i segreti che riesce a nascondere. Vive nei chiostri clandestini, nei bassifondi dei grandi Terrazzamenti o nelle rovine dimenticate di Morvanya, fuggendo costantemente dallo sguardo spietato dell'Inquisizione.",
          "Egli sa che la magia non è un potere per i mortali, ma un orrore cosmico da cui difendersi. La sua arma non è l'incanto, ma la comprensione di un mondo che cerca di ucciderti: mentre gli altri si affidano al freddo acciaio, l'Eretico sa distillare miscele che bruciano la nuda pietra e sa sfruttare il peso dei Frammenti Sordi per proteggere la propria carne dalla mutazione. Soprattutto, è l'unico in grado di decifrare i glifi della lingua proibita Shri-khor, decodificando steli e segreti che il Dogma preferirebbe dimenticati. Sotto il finto marmo di Xandria giacciono millenni di storia che il reame ha smesso di nominare; l'Eretico è chi prova, riga dopo riga, a cucirne i lembi. Per questo cambia nome più spesso di quanto cambi inchiostro.",
        ],
        tratti: ['Lettura dello Shri-khor', 'Doppia identità', 'Difese contro la mutazione'],
        spawn: 'Un cunicolo di studio nelle rovine di Morvanya',
        modificatori: 'Intelligenza · Saggezza',
        skills: 'Decifrazione · Distillazione · Furtività',
        lingue: 'Volgare · Xandrese aulico · Shri-khor cifrato',
        reputazioni: "Cacciato dai Mastini dell'Inquisizione · Cercato dai dissidenti del reame",
        equip:
          'Codex personale cifrato in Shri-khor · Talismano di Frammento Sordo · Boccette di reagenti caustici',
      },
      {
        id: 'erudito',
        nome: 'Erudito',
        tag: 'delle Biblioteche Minori',
        img: '/assets/classi/studioso-erudito.webp?v=2',
        titolo: "L'Erudito",
        sub: 'Chi sa quasi tutto, e onestamente lo dichiara',
        paragrafi: [
          "L'Erudito non aspira al potere arcano: gli basta sapere, e sapere bene. Cresciuto fra gli scaffali di una biblioteca clandestina, conosce la storia del reame meglio di chi lo governa, le leggi meglio di chi le applica, le letali correnti del Bacino di Xandros meglio di chi le naviga. Sa che fra il 1315 e il 2800 d.L. mancano molti più anni di quelli che la Chiesa ammette di aver dimenticato, e ha imparato a non dirlo ad alta voce.",
          "È spesso ricercato nei bassifondi dei Terrazzamenti come consigliere, dai contrabbandieri come perito, dai mercenari come traduttore di antiche steli strappate al nemico. Detesta soltanto due cose: i libri rilegati male, e chi cita a memoria sbagliando. In questo reame, cita male un antico nome al momento sbagliato, e i Mensor scenderanno dalle loro Guglie per verificare cos'altro ricordi.",
        ],
        tratti: ['Memoria enciclopedica', 'Lingue del reame', 'Diplomazia'],
        spawn: 'Una biblioteca clandestina nei bassifondi di un Terrazzamento',
        modificatori: 'Intelligenza · Carisma',
        skills: 'Storia · Diritto · Filologia',
        lingue: 'Volgare · Xandrese aulico · Lingue di confine',
        reputazioni: 'Cercato dai contrabbandieri e dai bassifondi · Inviso ai Mensor',
        equip: "Borsa di pergamene · Lente d'ingrandimento · Sigillo di scrivano",
      },
      {
        id: 'alchimista',
        nome: 'Alchimista',
        tag: 'dei Laboratori Clandestini',
        img: '/assets/classi/studioso-alchimista.webp?v=2',
        titolo: "L'Alchimista",
        sub: 'La materia, paziente, parla a chi sa ascoltarla',
        paragrafi: [
          "L'Alchimista lavora nelle retrobotteghe più fumose dei Quartieri Operai di Xandria o nei bassifondi dei Terrazzamenti, in laboratori clandestini che sanno di zolfo, di erbe secche, di metalli surriscaldati e, se si è abbastanza fortunati da procurarsene una scaglia, di Frammenti Sordi estratti dalla Corona. Non promette miracoli: vende decotti, unguenti, qualche fuoco chimico che brucia più a lungo del normale e polveri corrosive che, a metterne abbastanza in una serratura, la aprono senza chiave.",
          "È un mestiere onesto solo a metà: l'altra metà è una lunga conversazione, mai del tutto detta, con la materia. E la materia, quando le si dà ascolto abbastanza a lungo, restituisce favori che nessuna magia divina oserebbe nominare: la stasi inerte della pietra di Vhra per respingere le mutazioni, o la letale distillazione dei tremori della piaga di Zul. È esattamente per questo che la bottega del buon alchimista ha sempre due uscite: una per i clienti, e una per i Mastini di Xandros.",
        ],
        tratti: ['Decotti e veleni', 'Fuochi controllati', 'Pratica di laboratorio'],
        spawn: 'Un laboratorio clandestino nei Quartieri Operai di Xandria',
        modificatori: 'Intelligenza · Destrezza',
        skills: 'Alchimia · Erboristeria · Veleni',
        lingue: 'Volgare · Xandrese aulico',
        reputazioni: "Stimato dai farmacopei e dai contrabbandieri · Sorvegliato dall'Inquisizione",
        equip: "Borsa d'erbe · Alambicco da viaggio · Manuale di reagenti",
      },
    ],
  },
  {
    id: 'artigiano',
    nome: 'Artigiano',
    glyph: '⚒',
    sub: 'la Via del Mestiere',
    hero: {
      eyebrow: 'Compendio · la Via del Mestiere',
      titolo: "L'Artigiano",
      deck: "Il reame ha tanti re quanti ne ricordi, ma le sue mani restano sempre le stesse: l'incudine, il vomere, la pialla, il telaio.",
    },
    heroImg: '/assets/classi/artigiano-hero.webp?v=1',
    introImg: '/assets/classi/artigiano-intro.webp?v=1',
    intro: {
      eyebrow: 'La Quarta Via',
      titolo: 'Le mani che plasmano il reame',
      epithet: 'Chi piega la materia al volere paziente del mestiere',
      paragrafi: [
        "L'artigiano non firma trattati né recita formule. Eppure il reame, fra una generazione e l'altra, passa di mano in mano nelle sue: senza il fabbro la lama non taglia, senza il contadino l'esercito non mangia, senza il falegname il santuario non sta in piedi, senza il tessitore la corte non veste.",
        'La sua è la più paziente delle vie. Una bottega che si tramanda di padre in figlia, un Albo che giura di non rompere la qualità del proprio mestiere, un sapere delle materie che si insegna senza scuola, un attrezzo che dura tre vite. I re cambiano; le mani restano.',
      ],
    },
    cultureLabel: "Cultura dell'Artigiano",
    cultureSub: 'Quale mestiere ti ha cresciuto le mani?',
    culture: [
      {
        id: 'procacciatore',
        nome: 'Procacciatore',
        tag: 'delle Marche e delle Pendici',
        img: '/assets/classi/artigiano-procacciatore.webp?v=1',
        titolo: 'Procacciatore',
        sub: 'La materia non si fa, si trova',
        paragrafi: [
          'Il procacciatore vive là dove la materia ancora dorme nella sua forma grezza: il filone di ferro nel ventre della pietra, il rovere maturo che non sa ancora di essere una porta, la spiga che non sa ancora di essere pane, il vello che non sa ancora di essere mantello. Sa riconoscere il momento in cui la natura concede e quello in cui non concede; conosce il fianco della collina, la fila degli alberi, il banco di pesci, il versante dove la lana si raccoglie meglio.',
          "Non firma le opere, non le fa. Ma ogni opera che esce da una bottega di Xandria comincia da uno come lui, che è uscito all'alba con una scure, una rete, un piccone o un falcetto, ed è tornato con qualcosa che prima non c'era nel reame ordinato. È uno dei mestieri più anziani del Dogma: tanto antico che a Xandros lo si ringrazia con una formula a parte.",
          'Al risveglio sceglierai il tuo ramo (cavatore, boscaiolo, contadino, pescatore o raccoglitore). Da quella scelta dipendono strumenti, vesti, luoghi del lavoro e parte delle skill iniziali.',
        ],
        tratti: ['Conoscenza dei luoghi', 'Senso del raccolto', 'Lettura della natura'],
        spawn: 'Una capanna ai margini delle Marche Coltivate',
        modificatori: 'Costituzione · Saggezza',
        skills: 'Sopravvivenza · Riconoscere materiali (più una skill dal ramo scelto)',
        lingue: 'Volgare',
        reputazioni: "Iscritto all'Albo dei Procacciatori",
        equip: 'Scure da boscaiolo · Picozza · Falcetto',
      },
      {
        id: 'artefice',
        nome: 'Artefice',
        tag: 'delle Botteghe del Quartiere',
        img: '/assets/classi/artigiano-artefice.webp?v=1',
        titolo: 'Artefice',
        sub: 'La materia obbedisce a chi la conosce',
        paragrafi: [
          "L'artefice prende la materia grezza che il procacciatore gli ha portato e la piega col fuoco, col martello, con la pialla, con la spola, con la ruota del vasaio, con il telaio. Sa riconoscere la qualità del ferro al colore del taglio, quella del legno al peso, quella della lana al filo, quella della pietra al rumore che fa quando la si batte. Le sue mani sono callose, segnate, ma sorprendentemente precise quando si tratta di lavoro fine.",
          "Ogni quartiere di Xandria ha il suo Albo, e ogni Albo ha il suo patrono, le sue feste, il suo sigillo. Entrare nell'Albo significa giurare a una qualità minima e a un prezzo equo; uscirne significa, di solito, non lavorare più nella stessa città. È il mestiere su cui poggia la civiltà materiale del reame, e l'artefice lo sa: senza la sua bottega una lama non taglia, un santuario non sta in piedi, una corte non veste.",
          'Al risveglio sceglierai il tuo ramo (fabbro, falegname, tessitore, vasaio, orafo o conciatore). Da quella scelta dipendono strumenti, vesti, bottega e parte delle skill iniziali.',
        ],
        tratti: ['Fermezza del polso', 'Conoscenza dei materiali', 'Cura del particolare'],
        spawn: 'Una bottega del quartiere artigiano di Xandria',
        modificatori: 'Destrezza · Costituzione',
        skills: 'Riparazione · Stima della qualità (più una skill dal ramo scelto)',
        lingue: 'Volgare · Xandrese aulico',
        reputazioni: 'Stimato dalla guarnigione di quartiere',
        equip: 'Strumenti del proprio mestiere · Grembiule di cuoio · Quaderno dei modelli',
      },
      {
        id: 'mercante',
        nome: 'Mercante',
        tag: 'delle Vie di Carovana',
        img: '/assets/classi/artigiano-mercante.webp?v=1',
        titolo: 'Mercante',
        sub: "Il valore non è nell'oggetto, ma nel suo viaggio",
        paragrafi: [
          'Il mercante conosce strade che le mappe non disegnano e prezzi che i trattati non fissano. Cresciuto fra carovane, banchine, dogane e taverne di confine, ha imparato presto che ogni merce vale due cose: ciò che pesa e ciò che rappresenta. Chi sa leggere la seconda colonna del libro mastro fa fortuna; gli altri falliscono.',
          'Non è un uomo di guerra, ma sa difendere il proprio carico. E sa, soprattutto, che una parola data al mercato vale più di un sigillo regale: chi tradisce un mercante perde, in una sola sera, tutte le rotte del reame.',
        ],
        tratti: ['Negoziazione', 'Memoria delle rotte', 'Stima del valore'],
        spawn: 'Una taverna di confine sulle Vie di Carovana',
        modificatori: 'Carisma · Intelligenza',
        skills: 'Negoziazione · Stima del valore · Diplomazia',
        lingue: 'Volgare · Xandrese aulico · Lingue di confine',
        reputazioni: "Iscritto all'Albo dei Mercanti",
        equip:
          'Bilancia da viaggio · Borsa con pesi calibrati · Libro mastro · Sacchetto capiente di monete',
      },
    ],
  },
];
