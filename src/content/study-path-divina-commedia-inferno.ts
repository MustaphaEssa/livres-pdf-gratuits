// Dante, « Divina Commedia : Inferno ». Les pages sont celles du PDF du site (l'Enfer va de la page 2 à la page 84).
import type { StudyPath } from "./study-paths";

export const DIVINA_COMMEDIA_INFERNO: StudyPath = {
  lang: "it",
  bookSlug: "la-divina-commedia-di-dante-dante-alighieri",
  title: "Divina Commedia: Inferno",
  author: "Dante Alighieri",
  year: 1321,
  exam: "Liceo, secondo biennio e quinto anno; MATSEC Advanced 2027",
  theme: "Il viaggio dalla selva oscura alle stelle",
  source: {
    label: "Indicazioni nazionali, D.M. 211 del 2010",
    url: "https://it.wikisource.org/wiki/D.M._7_ottobre_2010,_n._211/Liceo_Classico",
  },
  metaTitle: "Inferno di Dante: riassunto dei canti, quiz e analisi",
  metaDescription:
    "Inferno di Dante: piano di lettura dei 34 canti, riassunto, quiz di 20 domande con la pagina, citazioni, analisi dei passi famosi e scheda finale.",
  lead: "Scendi con Dante e Virgilio dalla selva fino a Lucifero, canto per canto. Ogni risposta rimanda alla pagina esatta. Per l'esame di Malta i canti da preparare, in parte, sono I, III, V, XXVI e XXXIII.",
  unit: { one: "Canto", many: "Canti" },
  unitNames: [
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII",
    "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX", "XXXI", "XXXII", "XXXIII", "XXXIV",
  ],
  chapterPages: [2, 4, 6, 9, 11, 14, 16, 18, 21, 23, 25, 27, 30, 32, 35, 37, 39, 42, 44, 46, 49, 51, 54, 56, 59, 62, 64, 66, 69, 71, 74, 76, 79, 82],
  lastPage: 84,
  parts: [
    {
      title: "La selva, la porta e i primi cerchi",
      from: 1,
      to: 5,
      summary:
        "Dante si è perso in una selva oscura. Tre belve gli sbarrano la strada: una lonza, un leone e una lupa. Arriva Virgilio, mandato da Beatrice, e si offre come guida. I due passano la porta dell'Inferno, vedono gli ignavi e Caronte, poi il Limbo. Nel secondo cerchio Francesca racconta il suo amore per Paolo, e Dante sviene.",
      points: [
        "Il viaggio nasce da una crisi e da un aiuto.",
        "Gli ignavi non sono accolti nemmeno dall'Inferno.",
        "Dante prova pietà per Paolo e Francesca.",
      ],
    },
    {
      title: "Dai golosi agli eretici",
      from: 6,
      to: 11,
      summary:
        "Sotto una pioggia fredda e sporca i golosi sono tormentati da Cerbero. Ciacco parla delle divisioni di Firenze. Seguono avari e prodighi, poi gli iracondi nella palude. I diavoli chiudono le porte della città di Dite, ma un messo del cielo le apre. Tra le tombe infuocate degli eretici Dante parla con Farinata e con Cavalcante. Virgilio spiega l'ordine dell'Inferno.",
      points: [
        "Ciacco indica tre vizi di Firenze.",
        "Farinata resta fiero anche nella pena.",
        "La frode è più grave della violenza.",
      ],
    },
    {
      title: "I violenti",
      from: 12,
      to: 17,
      summary:
        "Nel settimo cerchio sono puniti i violenti. Chi ha fatto violenza al prossimo è immerso nel sangue bollente. I suicidi sono diventati alberi: uno di loro, Pier della Vigna, racconta la sua storia. Sulla sabbia infuocata Dante ritrova il suo maestro Brunetto Latini. Il mostro Gerione porta i due poeti più in basso.",
      points: [
        "La violenza può essere contro gli altri, contro sé o contro Dio.",
        "Pier della Vigna difende la sua fedeltà.",
        "Dante parla a Brunetto con affetto e rispetto.",
      ],
    },
    {
      title: "Malebolge, il regno della frode",
      from: 18,
      to: 30,
      summary:
        "L'ottavo cerchio è diviso in dieci fosse, le bolge. Dante vede, tra gli altri, i seduttori, gli adulatori, i papi simoniaci a testa in giù, gli indovini, i ladri trasformati in serpenti. In una fiamma a due punte Ulisse racconta il suo ultimo viaggio. Più avanti Bertram dal Bornio porta in mano la propria testa. Alla fine ci sono i falsari.",
      points: [
        "Dante accusa i papi che hanno venduto le cose sacre.",
        "Ulisse è grande e colpevole nello stesso tempo.",
        "Bertram nomina la legge del contrapasso.",
      ],
    },
    {
      title: "Il ghiaccio, Ugolino e Lucifero",
      from: 31,
      to: 34,
      summary:
        "Oltre i giganti si apre il lago gelato di Cocito, dove stanno i traditori. Il conte Ugolino rode il capo dell'arcivescovo Ruggieri e racconta la morte dei figli nella torre. Al centro della terra Lucifero ha tre facce e mastica Giuda, Bruto e Cassio. Virgilio porta Dante lungo il corpo di Lucifero. I due escono e rivedono le stelle.",
      points: [
        "Il fondo dell'Inferno è di ghiaccio, non di fuoco.",
        "Il racconto di Ugolino unisce odio e dolore.",
        "L'ultima parola della cantica è stelle.",
      ],
    },
  ],
  quiz: [
    { question: "Dove si ritrova Dante all'inizio?", options: ["In una selva oscura", "In una città in guerra", "Su una nave"], answer: 0, proof: "mi ritrovai per una *selva oscura*", page: 2 },
    { question: "Quale animale, magro e pieno di brame, gli toglie la speranza?", options: ["La lonza", "La lupa", "Il leone"], answer: 1, proof: "Ed *una lupa*, che di tutte brame sembiava carca", page: 2 },
    { question: "Come chiama Dante Virgilio?", options: ["Padre e re", "Amico e fratello", "Maestro e autore"], answer: 2, proof: "Tu se’ *lo mio maestro e ’l mio autore*", page: 3 },
    { question: "Chi ha mandato Virgilio in aiuto di Dante?", options: ["Beatrice", "Caronte", "Farinata"], answer: 0, proof: "I’ son *Beatrice* che ti faccio andare", page: 5 },
    { question: "Che cosa deve lasciare chi entra nell'Inferno?", options: ["Ogni ricchezza", "Ogni speranza", "Ogni ricordo"], answer: 1, proof: "*Lasciate ogne speranza*, voi ch’intrate", page: 7 },
    { question: "Chi sono gli ignavi?", options: ["Persone che hanno rubato", "Persone morte in guerra", "Persone vissute senza infamia e senza lode"], answer: 2, proof: "coloro che visser *sanza ’nfamia e sanza lodo*", page: 7 },
    { question: "Chi raccoglie le anime sulla riva dell'Acheronte?", options: ["Caronte", "Minosse", "Cerbero"], answer: 0, proof: "*Caron dimonio*, con occhi di bragia loro accennando, tutte le raccoglie", page: 8 },
    { question: "Come fa Minosse a indicare il cerchio di ogni anima?", options: ["Lo scrive su una porta", "Avvolge la coda attorno a sé", "Suona una tromba"], answer: 1, proof: "*cignesi con la coda* tante volte quantunque gradi vuol che giù sia messa", page: 12 },
    { question: "Quale pena subiscono i lussuriosi?", options: ["Sono immersi nel sangue", "Camminano sulla sabbia", "Sono trascinati da una bufera"], answer: 2, proof: "*La bufera infernal*, che mai non resta, mena li spirti con la sua rapina", page: 12 },
    { question: "Che cosa ha fatto nascere l'amore tra Paolo e Francesca?", options: ["Un libro", "Una lettera", "Un ballo"], answer: 0, proof: "*Galeotto fu ’l libro* e chi lo scrisse", page: 14 },
    { question: "Quali sono, secondo Ciacco, i vizi di Firenze?", options: ["Gola, ira e pigrizia", "Superbia, invidia e avarizia", "Paura, odio e menzogna"], answer: 1, proof: "*superbia, invidia e avarizia* sono le tre faville c’hanno i cuori accesi", page: 15 },
    { question: "Che cosa ha fatto Farinata per Firenze?", options: ["L'ha venduta", "L'ha costruita", "L'ha difesa da solo"], answer: 2, proof: "colui che *la difesi a viso aperto*", page: 24 },
    { question: "Perché la frode dispiace di più a Dio?", options: ["È un male proprio dell'uomo", "È il peccato più antico", "Fa morire più persone"], answer: 0, proof: "Ma perché *frode è de l’uom proprio male*, più spiace a Dio", page: 26 },
    { question: "In che cosa sono trasformati i suicidi?", options: ["In pietre", "In sterpi", "In serpenti"], answer: 1, proof: "Uomini fummo, e *or siam fatti sterpi*", page: 30 },
    { question: "Chi è il maestro che Dante ritrova sulla sabbia infuocata?", options: ["Pier della Vigna", "Bertram dal Bornio", "Brunetto Latini"], answer: 2, proof: "Siete voi qui, *ser Brunetto*?", page: 35 },
    { question: "Con chi il papa simoniaco confonde Dante?", options: ["Con Bonifazio", "Con Virgilio", "Con Costantino"], answer: 0, proof: "se’ tu già costì ritto, *Bonifazio*?", page: 45 },
    { question: "Per che cosa sono fatti gli uomini, secondo Ulisse?", options: ["Per la guerra e la gloria", "Per la virtù e la conoscenza", "Per la casa e la famiglia"], answer: 1, proof: "fatti non foste a viver come bruti, ma *per seguir virtute e canoscenza*", page: 64 },
    { question: "Quale parola usa Bertram dal Bornio per la legge delle pene?", options: ["Giudizio", "Vendetta", "Contrapasso"], answer: 2, proof: "Così s’osserva in me *lo contrapasso*", page: 69 },
    { question: "Chi è il dannato che rode il capo dell'arcivescovo Ruggieri?", options: ["Il conte Ugolino", "Frate Alberigo", "Branca Doria"], answer: 0, proof: "Tu dei saper ch’i’ fui *conte Ugolino*, e questi è l’arcivescovo Ruggieri", page: 79 },
    { question: "Che cosa vedono Dante e Virgilio quando escono?", options: ["Il mare", "Le stelle", "La selva"], answer: 1, proof: "E quindi uscimmo *a riveder le stelle*.", page: 84 },
  ],
  quotes: [
    { start: "Nel mezzo del cammin di nostra vita", end: "mi ritrovai per una selva oscura,", theme: "Il viaggio", use: "Per spiegare che il viaggio riguarda Dante e tutti noi: «nostra vita».", page: 2 },
    { start: "Per me si va ne la città dolente,", end: "per me si va ne l’etterno dolore,", theme: "Il viaggio", use: "Per mostrare la forza della ripetizione sulla porta.", page: 6 },
    { start: "non ragioniam di lor,", end: "ma guarda e passa", theme: "Giustizia", use: "Per il disprezzo verso chi non ha mai scelto.", page: 7 },
    { start: "Amor, ch’a nullo amato", end: "amar perdona,", theme: "Amore", use: "Per il modo in cui Francesca giustifica la sua passione.", page: 13 },
    { start: "Nessun maggior dolore", end: "che ricordarsi del tempo felice ne la miseria", theme: "Amore", use: "Per parlare della memoria come sofferenza.", page: 14 },
    { start: "com’ avesse l’inferno", end: "a gran dispitto.", theme: "Grandezza", use: "Per descrivere la fierezza di Farinata.", page: 23 },
    { start: "ingiusto fece me", end: "contra me giusto.", theme: "Giustizia", use: "Per spiegare la contraddizione del suicidio di Pier della Vigna.", page: 31 },
    { start: "fatti non foste a viver come bruti,", end: "ma per seguir virtute e canoscenza", theme: "Conoscenza", use: "Per il desiderio umano di sapere, nel discorso di Ulisse.", page: 64 },
    { start: "Poscia, più che ’l dolor,", end: "poté ’l digiuno", theme: "Dolore", use: "Per un verso ambiguo, discusso da molti lettori.", page: 80 },
    { start: "E quindi uscimmo", end: "a riveder le stelle.", theme: "Il viaggio", use: "Per il ritorno alla luce e alla speranza.", page: 84 },
  ],
  oral: [
    {
      question: "Come cambia la pietà di Dante lungo l'Inferno?",
      hints: [
        { label: "All'inizio", text: "Dopo il racconto di Francesca cade svenuto.", page: 14 },
        { label: "A metà", text: "Davanti a Pier della Vigna non riesce a parlare per la pietà.", page: 31 },
        { label: "Alla fine", text: "Non apre gli occhi a frate Alberigo, e ne è convinto.", page: 81 },
      ],
    },
    {
      question: "Che cos'è il contrapasso? Spiegalo con tre esempi.",
      hints: [
        { label: "I lussuriosi", text: "In vita si sono fatti trascinare, ora li trascina la bufera.", page: 12 },
        { label: "I suicidi", text: "Hanno rifiutato il corpo e non lo riavranno mai davvero.", page: 31 },
        { label: "Bertram dal Bornio", text: "Ha diviso padre e figlio, perciò la sua testa è divisa dal corpo.", page: 69 },
      ],
    },
    {
      question: "Ulisse è un eroe o un peccatore?",
      hints: [
        { label: "La colpa", text: "È punito per i suoi inganni, come il cavallo di Troia.", page: 63 },
        { label: "L'eroe", text: "Invita i compagni a cercare virtù e conoscenza.", page: 64 },
        { label: "Il limite", text: "Chiama il viaggio un folle volo, e la nave affonda.", page: 64 },
      ],
    },
    {
      question: "Qual è il ruolo di Virgilio?",
      hints: [
        { label: "La guida", text: "Propone a Dante un altro viaggio e lo accompagna.", page: 4 },
        { label: "L'autorità", text: "Fa tacere Caronte con una formula solenne.", page: 8 },
        { label: "La spiegazione", text: "Insegna come sono ordinati i peccati.", page: 26 },
      ],
    },
  ],
  sheet: {
    story:
      "Smarrito in una selva, Dante è salvato da Virgilio, mandato da Beatrice. Insieme attraversano i nove cerchi dell'Inferno, dove ogni peccato ha la sua pena. Dante ascolta, tra gli altri, Francesca, Farinata, Pier della Vigna, Brunetto, Ulisse e Ugolino. In fondo vede Lucifero nel ghiaccio. Poi esce e rivede le stelle.",
    people: [
      { name: "Dante", text: "poeta e personaggio, rappresenta anche ogni uomo" },
      { name: "Virgilio", text: "poeta latino, guida e maestro" },
      { name: "Beatrice", text: "la donna amata, che chiede aiuto per Dante" },
      { name: "Francesca", text: "racconta l'amore che l'ha portata alla morte" },
      { name: "Farinata", text: "capo ghibellino, fiero e legato a Firenze" },
      { name: "Ulisse", text: "l'eroe che ha superato i limiti posti all'uomo" },
      { name: "Ugolino", text: "padre e traditore, morto di fame con i figli" },
    ],
    themes: [
      { name: "Il viaggio", text: "dallo smarrimento alla luce" },
      { name: "La giustizia", text: "ogni pena corrisponde alla colpa" },
      { name: "L'amore", text: "forza che nobilita e che può perdere" },
      { name: "La politica", text: "Firenze divisa e la Chiesa corrotta" },
    ],
    quotes: [0, 3, 4, 7, 9],
    passages: [
      { name: "La porta dell'Inferno", page: 6 },
      { name: "Paolo e Francesca", page: 13 },
      { name: "Il discorso di Ulisse", page: 64 },
      { name: "Il racconto di Ugolino", page: 80 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contesto",
        paragraphs: [
          "Dante scrive la Commedia negli anni dell'esilio, dopo il 1302, e la finisce poco prima della morte, nel 1321. Il viaggio è immaginato nella primavera del 1300. L'esilio spiega la presenza continua di Firenze e delle sue lotte.",
          "Dante la chiama Commedia perché comincia male e finisce bene, e perché usa il volgare. L'aggettivo Divina è stato aggiunto più tardi dai lettori e dagli editori.",
        ],
      },
      {
        title: "Struttura",
        paragraphs: [
          "L'opera ha tre cantiche e cento canti. L'Inferno ne conta trentaquattro: il primo fa da introduzione a tutto il poema. I versi sono endecasillabi in terzine incatenate: il verso centrale di ogni terzina rima con la terzina che segue.",
          "L'Inferno è una voragine divisa in nove cerchi. Più si scende, più il peccato è grave. Prima si trova chi non si è saputo controllare, poi i violenti, poi chi ha ingannato e infine chi ha tradito.",
        ],
      },
      {
        title: "Lingua e stile",
        paragraphs: [
          "Dante mescola toni molto diversi: dolce con Francesca, duro e basso in Malebolge, solenne con Ulisse. La lingua cambia secondo il luogo e il peccato.",
          "Le similitudini vengono dalla vita comune: le colombe, le foglie d'autunno, il vecchio sarto che infila l'ago. Aiutano il lettore a vedere un mondo che nessuno conosce.",
        ],
      },
    ],
    passages: [
      { title: "Le anime come foglie", quote: "Come d’autunno si levan le foglie l’una appresso de l’altra", comment: "Le anime scendono nella barca una dopo l'altra. L'immagine semplice fa sentire il numero dei dannati e la loro fragilità.", page: 8 },
      { title: "La lettura interrotta", quote: "quel giorno più non vi leggemmo avante", comment: "Francesca si ferma prima di dire tutto. Il silenzio dice più delle parole e coinvolge anche chi legge.", page: 14 },
      { title: "Il limite di Ulisse", quote: "de’ remi facemmo ali al folle volo", comment: "I remi diventano ali: la metafora è splendida. L'aggettivo folle, però, giudica già l'impresa.", page: 64 },
      { title: "Lucifero", quote: "Lo ’mperador del doloroso regno da mezzo ’l petto uscia fuor de la ghiaccia", comment: "Lucifero ha un titolo da sovrano, ma è bloccato nel ghiaccio. Il male, in fondo, è immobile e impotente.", page: 82 },
    ],
    questions: [
      { question: "Analizza il canto V: in che modo Francesca racconta la sua storia?", plan: ["Il linguaggio dell'amore cortese e la ripetizione di Amor.", "Il ruolo del libro e la responsabilità.", "La reazione di Dante: pietà e turbamento."] },
      { question: "Confronta Farinata e Ugolino come figure del mondo politico.", plan: ["Farinata: fierezza e amore per Firenze.", "Ugolino: tradimento, odio e dolore di padre.", "Il giudizio di Dante sulle città divise."] },
      { question: "Commenta la funzione del canto I nel poema.", plan: ["Lo smarrimento: la selva e le tre belve.", "L'aiuto: Virgilio e la ragione.", "L'annuncio dei tre regni."] },
    ],
  },
  checked: "2027-01-01",
};
