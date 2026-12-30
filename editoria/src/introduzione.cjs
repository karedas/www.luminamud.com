module.exports = ({pages,labels,pics,link,splash,indexLinks,text,art,cont}) => {
 labels.introduzione = 'Introduzione';
 pics.auron = 'L’Ascensione d’Oro dipinta nel Tempio. Una strada di luci sale dalle rovine verso le valli di Lumina.';
 pics.loggia = 'Dalla loggia del Tempio, il corteo reale sulle scale di Xandria e le vele del Bacino di Xandros';
 pics.pergamena = 'Una goccia d’inchiostro cade dal pennino sulla pergamena del giuramento';
 const chapter = (id, title, ...paragraphs) => text(title, paragraphs.join('|'), id);

 pages.introduzione =
  splash('introduzione','auron','Il Reame di Lumina',
   '«Aelonis, tienila addormentata ancora un poco.» Quando apri gli occhi, la donna che ha pronunciato quelle parole ti sta guardando. «Quanto hai sentito?»') +
  indexLinks({auron:'Il risveglio',eterni:'I Sette Eterni',capitale:'Xandria',giuramento:'I segnali dal lago'}) +
  chapter('auron','Auron, il Padre Fondatore',
   'Vorresti risponderle, ma hai la gola così secca che ti esce appena un soffio. La donna ti aiuta a bere. Ha due dita fasciate e regge la coppa con entrambe le mani. Quando arriva il sacerdote, si ritira in fondo alla sala.',
   '«Dove sono?»',
   '«A Xandria, nel Tempio della Prima Luce. Io sono uno dei Custodi. E tu, come ti chiami?»',
   'La domanda ti fa sorridere. Poi, mentre lui aspetta, provi a ricordare la casa in cui hai vissuto, la strada che hai percorso per arrivare qui, una voce che ti abbia chiamato per nome anche una volta sola.',
   `Il Custode ti lega al polso un filo rosso. «È così per tutti i Pellegrini, al ${link('risveglio','Risveglio')}.» Ti racconta che ${link('sira','Sira')}, la Donatrice di Vita, ti ha restituito un corpo. I dolori e le colpe della vita passata se ne sono andati insieme ai ricordi. Nel Tempio chiamano questa grazia <em>Tabula Rasa</em>.`,
   'Sopra i letti corre un affresco. Al lume delle lampade distingui i tetti in fiamme di una città e una folla che ne esce a piedi. Un uomo porta sulle spalle il padre anziano. Davanti a loro una strada d’oro sale fra le nubi.',
   '«Dove vanno?»',
   '«Qui. Furono i primi a mettere piede a Lumina.»',
   'È il mito dell’<em>Ascensione d’Oro</em>. Quando il mondo antico era ormai prossimo alla fine, Auron, il dio che i Pellegrini chiamano Padre Fondatore, ebbe pietà dei giusti. Li condusse fuori dalle rovine e creò per loro il Reame di Lumina.',
   'Segui la strada fino al punto in cui l’oro si confonde con la luce delle lampade. Ti sembra di scorgervi una figura. Chiedi al Custode se qualcuno abbia mai visto il volto di Auron.',
   '«Se qualcuno lo vide, nessuno se lo ricorda.»') +
  chapter('eterni','Le tre preghiere taciute',
   `Al primo rintocco le porte del cortile si aprono. Oltre i tetti, fra due montagne, si erge una delle ${link('le-lance','Sette Lance')}. Per quanto pieghi indietro la testa, non riesci a vederne la cima. Il Custode ti racconta che Auron chiamò sette divinità a difesa del Reame contro l’Oscurità Esterna. In ciascuna Lancia prese forma uno degli Eterni.`,
   'Una voce intona il canto del mattino e altre centinaia la seguono. A Xandros chiedono giustizia, a Syrax che il sole si levi ancora. Quando invocano Vhrant, i bambini depongono sul marmo i sassolini lisci che hanno portato da casa. Alla strofa di Sira il Custode alza la tua coppa e ti invita a rendere grazie.',
   'Restano tre rintocchi. Ogni volta il coro prende fiato. Ogni volta, nel cortile, senti soltanto il battere delle ali dei colombi.',
   '«Per chi erano gli ultimi tre?»',
   'Il Custode aspetta che i bambini si allontanino. «Per le Ombre della Discordia. Per Mnemora, che ci ruba i ricordi. Per Khor-Ael, che tradì il Padre. E per Aelonis, la Silenziosa, signora del gelo e dei segreti.»',
   'Riconosci l’ultimo nome. Dalla porta la donna con la mano fasciata ti fa cenno di tacere.',
   '«Se è Mnemora a rubarci i ricordi, perché ringraziamo Sira di averceli tolti?»',
   'Il Custode si prende il tempo di asciugare la coppa, anche all’interno. Poi ti accompagna alla loggia in silenzio.') +
  art('loggia','Dalla loggia del Tempio della Prima Luce, il corteo reale scende verso il Bacino di Xandros.','wide') +
  chapter('capitale','Il passaggio della Regina',
   `Ai tuoi piedi ${link('xandria','Xandria')} scende per terrazze di marmo bianco fino al ${link('bacino','Bacino di Xandros')}. Molto al di sopra degli alberi delle navi, così in alto che per un momento li prendi per uccelli, nuotano centinaia di pesci d’argento. Il vento spinge verso la città un’intera sfera d’acqua marina.`,
   'Tendi il braccio per indicarla alla donna. È già in ginocchio. Lo sono tutti, dal Custode al tuo fianco fino ai pescivendoli sugli ultimi gradini del porto.',
   'In cima allo scalone è apparsa Krys-Thea II, Regina di Lumina. Sotto il velo scuro, la maschera d’oro le copre il viso fino al mento. La seguono gli Integri, i nobili che rivendicano il diritto di governare in virtù dell’Icore dorato che scorre nelle loro vene.',
   'Due uomini col sigillo di Xandros risalgono il portico. Uno si china a raccogliere il guanto della donna. «È vostro?» Lei annuisce. Quando lui glielo porge, la mano fasciata ti stringe il ginocchio fino a farti male.',
   '«I Mastini», ti sussurra quando sono lontani. «Gli inquisitori della Regina. Se uno di loro mi avesse sentita invocare Aelonis, adesso sarei in catene.»',
   '«A chi ti riferivi, stamattina? Chi deve restare addormentata?»',
   '«Alla serpe.» Guarda le cime innevate a nord della città. «Mia figlia è ancora sul lago.»') +
  chapter('giuramento','Due lampi sul Gelo Silente',
   `Da vent’anni la donna guida le spedizioni sul ${link('gelo','Gelo Silente')}. Lassù, ti racconta, puoi vedere una valanga travolgere un bosco senza udire lo schianto di un solo albero. Sul lago ci si lega alla stessa corda. Uno strappo per fermarsi, due per riprendere il cammino.`,
   'Quest’anno il disgelo ha scoperto una scala nella parete del ghiacciaio. Sull’ultimo gradino arde un braciere. Lei e sua figlia hanno provato a raggiungerlo.',
   '«A metà strada mia figlia ha abbassato la lanterna. Sotto i suoi piedi si è aperto un occhio azzurro. Quando ha spostato la luce, l’occhio l’ha seguita.» La donna ti mostra le due dita fasciate. «Poi il ghiaccio ha ceduto sotto di me. Ho dovuto tagliare la corda o l’avrei tirata giù con me.»',
   '«I pescatori mi hanno tirata fuori con le reti. Quando mi sono svegliata, uno di loro stava asciugando la lanterna di mia figlia. Gli ho chiesto dove fosse mia figlia. Ha girato la lanterna e si è rimesso a strofinare il vetro già asciutto.»',
   '«Vengo qui ogni mattina a vedere chi si risveglia. Oggi, mentre ti portavano nella sala, è arrivato un messaggio dal lago.»',
   'Ti prende il polso. Due strette, una pausa. Altre due. «Da quattro notti, appena accendono i lumi del molo, qualcuno scherma la fiamma del braciere. Due lampi alla volta. Sai cosa vuol dire?»',
   '«Avanti.»',
   'Per la prima volta da quando la conosci, sorride.',
   '«Domani all’alba salpo per il Nord. Cerco qualcuno che sappia reggersi sul ghiaccio con una lanterna in mano. Finché la serpe seguirà la luce, avrò il tempo di raggiungere la scala.»',
   'Dal cortile ti chiamano per il Giuramento. Prima di uscire dal Tempio dovrai promettere fedeltà al Trono d’Oro e alle Sette Luci. Il Custode ha già scritto sulla pergamena il nome che porterai a Xandria.',
   'La donna fa per andarsene, poi si volta. «Se domani vieni al porto, di chi devo chiedere?»',
   '«Aspettami qui. Tra un momento lo saprò anch’io.»') +
  `<aside class="note"><span class="kicker">Oltre il Tempio</span><p>In Lumina, dietro quella guida potrebbe esserci un’altra giocatrice. Le parole che le rivolgi le scrivi tu. Se domani all’alba vi ritroverete al porto, sarà perché vi siete dati appuntamento.</p>${link('gioco','Come si gioca →','reading')}</aside>` +
  cont('prologo','pergamena','Il giuramento · Racconto a scelte');
};
