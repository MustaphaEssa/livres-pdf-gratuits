// Alessandro Manzoni, « I promessi sposi » (édition définitive, 1840-1842). Les pages sont celles du PDF du site.
// Les pages 2 à 28 sont une étude de Scherillo, hors du roman.
import type { StudyPath } from "./study-paths";

export const I_PROMESSI_SPOSI: StudyPath = {
  lang: "it",
  bookSlug: "i-promessi-sposi-alessandro-manzoni",
  title: "I promessi sposi",
  author: "Alessandro Manzoni",
  year: 1840,
  exam: "Liceo, primo biennio; MATSEC Advanced 2027",
  theme: "Gli umili, il potere e la Provvidenza",
  source: {
    label: "Indicazioni nazionali, D.M. 211 del 2010",
    url: "https://it.wikisource.org/wiki/D.M._7_ottobre_2010,_n._211/Liceo_Classico",
  },
  metaTitle: "I promessi sposi: riassunto, quiz, personaggi e analisi",
  metaDescription:
    "I promessi sposi di Manzoni: piano di lettura dei 38 capitoli, riassunto, quiz di 20 domande con la pagina, citazioni, personaggi, analisi e scheda.",
  lead: "Segui Renzo e Lucia dal matrimonio impedito fino alla fine della peste. Ogni risposta rimanda alla pagina esatta. Nel PDF il romanzo comincia a pagina 29: prima c'è uno studio sull'autore. Per l'esame di Malta servono brani dei capitoli I, VIII e XXI.",
  unit: { one: "Capitolo", many: "Capitoli" },
  unitNames: [
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX",
    "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX", "XXXI", "XXXII", "XXXIII", "XXXIV", "XXXV", "XXXVI", "XXXVII", "XXXVIII",
  ],
  chapterPages: [
    31, 41, 49, 58, 66, 74, 83, 94, 105, 116, 128, 138, 145, 153, 162, 172, 181, 189, 198,
    206, 213, 222, 228, 238, 252, 260, 268, 276, 287, 295, 302, 312, 321, 333, 344, 352, 364, 371,
  ],
  lastPage: 380,
  parts: [
    {
      title: "Il matrimonio impedito",
      from: 1,
      to: 8,
      summary:
        "Due bravi di don Rodrigo vietano a don Abbondio di sposare Renzo e Lucia. Il curato ha paura e trova scuse. Renzo chiede aiuto a un avvocato, che lo caccia. Fra Cristoforo affronta don Rodrigo senza successo. Una notte i due giovani provano a sposarsi di sorpresa, mentre i bravi cercano di rapire Lucia. Tutto fallisce, e i due devono lasciare il paese.",
      points: [
        "Don Abbondio obbedisce per paura.",
        "La giustizia ufficiale sta dalla parte dei potenti.",
        "L'addio ai monti chiude la prima parte.",
      ],
    },
    {
      title: "La monaca di Monza e i tumulti di Milano",
      from: 9,
      to: 17,
      summary:
        "Lucia e Agnese trovano rifugio in un monastero a Monza, presso Gertrude, costretta dalla famiglia a farsi monaca. Renzo va a Milano e arriva nel giorno della rivolta per il pane. Parla troppo in piazza e all'osteria, e viene arrestato. Riesce a scappare, attraversa l'Adda e raggiunge il cugino Bortolo nella terra di Bergamo.",
      points: [
        "Gertrude è vittima e poi colpevole.",
        "La folla può passare presto dalla fame alla violenza.",
        "Renzo impara a proprie spese a essere prudente.",
      ],
    },
    {
      title: "Il rapimento e la conversione",
      from: 18,
      to: 24,
      summary:
        "Don Rodrigo fa allontanare fra Cristoforo e chiede aiuto a un signore potentissimo, l'innominato. Lucia è rapita e portata al suo castello. La sua preghiera e la sua paura commuovono perfino il Nibbio. L'innominato passa una notte terribile, pensa al suicidio, poi sente le campane. Incontra il cardinale Federigo, cambia vita e libera Lucia.",
      points: [
        "Lucia, prigioniera, fa voto di non sposarsi.",
        "Una parola di misericordia mette in crisi l'innominato.",
        "La conversione è il centro morale del romanzo.",
      ],
    },
    {
      title: "Il cardinale, la fame e la guerra",
      from: 25,
      to: 30,
      summary:
        "Il cardinale rimprovera don Abbondio perché non ha celebrato il matrimonio. Lucia è accolta a Milano da donna Prassede e don Ferrante. Renzo è lontano e non capisce perché Lucia voglia rinunciare a lui. La carestia peggiora. Arrivano i soldati tedeschi, che saccheggiano i paesi. Don Abbondio, Perpetua e Agnese si rifugiano nel castello dell'innominato.",
      points: [
        "Don Abbondio non sa rispondere al cardinale.",
        "Il narratore spiega le cause della carestia.",
        "Il castello del male è diventato un rifugio.",
      ],
    },
    {
      title: "La peste, il perdono e le nozze",
      from: 31,
      to: 38,
      summary:
        "La peste entra a Milano. Molti negano il male, poi danno la colpa agli untori. Don Rodrigo si ammala e il Griso lo tradisce. Renzo, guarito, cerca Lucia e la trova nel lazzeretto. Fra Cristoforo lo spinge a perdonare don Rodrigo e scioglie Lucia dal voto. Il frate muore di peste. Renzo e Lucia si sposano e vanno a vivere nel Bergamasco.",
      points: [
        "La paura produce false accuse.",
        "Il perdono di Renzo viene prima del ritrovamento di Lucia.",
        "Il finale parla di guai e di fiducia in Dio.",
      ],
    },
  ],
  quiz: [
    { question: "Che cosa ordinano i bravi a don Abbondio?", options: ["Di non celebrare il matrimonio", "Di lasciare il paese", "Di arrestare Renzo"], answer: 0, proof: "*questo matrimonio non s'ha da fare*, nè domani, nè mai.", page: 35 },
    { question: "Com'è il carattere di don Abbondio?", options: ["Coraggioso", "Pauroso", "Violento"], answer: 1, proof: "non era nato *con un cuor di leone*.", page: 36 },
    { question: "Che cosa irrita Renzo nel discorso del curato?", options: ["Le sue risate", "Il suo silenzio", "Le parole in latino"], answer: 2, proof: "Che vuol ch'io faccia del suo *latinorum*?", page: 43 },
    { question: "Che cosa porta Renzo all'avvocato?", options: ["Quattro capponi", "Un sacco di farina", "Una collana d'oro"], answer: 0, proof: "Pigliate *quei quattro capponi*, poveretti!", page: 51 },
    { question: "Quale colpa confessa fra Cristoforo al gentiluomo?", options: ["Un furto", "Un omicidio", "Una bugia"], answer: 1, proof: "io sono *l'omicida di suo fratello*.", page: 64 },
    { question: "Quale proposta di don Rodrigo fa arrabbiare fra Cristoforo?", options: ["Dare denaro al convento", "Mandare Renzo in guerra", "Mettere Lucia sotto la sua protezione"], answer: 2, proof: "la consigli di venire a mettersi *sotto la mia protezione*.", page: 76 },
    { question: "Come impedisce don Abbondio a Lucia di finire la formula?", options: ["Le butta un tappeto sulla testa", "Chiude la porta", "Suona la campana"], answer: 0, proof: "le aveva buttato sgarbatamente *il tappeto sulla testa* e sul viso", page: 96 },
    { question: "Che cosa saluta Lucia dalla barca?", options: ["La città di Milano", "I monti del suo paese", "Il mare"], answer: 1, proof: "*Addio, monti* sorgenti dall'acque, ed elevati al cielo", page: 105 },
    { question: "Come riassume il narratore la caduta di Gertrude?", options: ["La sventurata fuggì", "La sventurata pianse", "La sventurata rispose"], answer: 2, proof: "*La sventurata rispose*.", page: 126 },
    { question: "Che cosa grida la folla davanti al forno?", options: ["Pane!", "Guerra!", "Libertà!"], answer: 0, proof: "«*Pane! pane!* aprite! aprite!»", page: 141 },
    { question: "Che cosa dice Renzo prima di dare ai poveri gli ultimi soldi?", options: ["Che tornerà domani", "Che c'è la Provvidenza", "Che non ha fame"], answer: 1, proof: "«*La c'è la Provvidenza*!» disse Renzo", page: 187 },
    { question: "Che cosa ha provato il Nibbio per Lucia?", options: ["Odio", "Invidia", "Compassione"], answer: 2, proof: "M'ha fatto *troppa compassione*.", page: 214 },
    { question: "Con quale idea Lucia prega l'innominato?", options: ["Dio perdona per un'opera di misericordia", "Don Rodrigo la pagherà", "Renzo verrà a liberarla"], answer: 0, proof: "*Dio perdona tante cose*, per un'opera di misericordia!", page: 216 },
    { question: "Che cosa promette Lucia alla Madonna?", options: ["Di andare a Roma", "Di non sposarsi", "Di perdonare il curato"], answer: 1, proof: "e *fo voto a voi di rimaner vergine*", page: 219 },
    { question: "Secondo il cardinale, qual è la buona nuova dell'innominato?", options: ["Ha vinto una causa", "Lucia è già partita", "Dio gli ha toccato il cuore"], answer: 2, proof: "Che *Dio v'ha toccato il cuore*, e vuol farvi suo", page: 230 },
    { question: "Come si difende don Abbondio davanti al cardinale?", options: ["Dice che il coraggio non si può dare da soli", "Dice che era malato", "Dice che non sapeva nulla"], answer: 0, proof: "*Il coraggio*, uno non se lo può dare.", page: 259 },
    { question: "Che cosa scopre don Rodrigo sul suo corpo?", options: ["Una ferita di spada", "Un bubbone", "Una bruciatura"], answer: 1, proof: "vide *un sozzo bubbone* d'un livido paonazzo.", page: 323 },
    { question: "Come si chiama la bambina che la madre mette sul carro?", options: ["Maria", "Tecla", "Cecilia"], answer: 2, proof: "«*addio, Cecilia*! riposa in pace!", page: 339 },
    { question: "Che cosa fa fra Cristoforo per Lucia nel lazzeretto?", options: ["La scioglie dal voto", "La sposa con Renzo", "La manda a Roma"], answer: 0, proof: "*vi dichiaro sciolta dal voto* di verginità", page: 362 },
    { question: "Secondo il finale, che cosa rende più dolci i guai?", options: ["La ricchezza", "La fiducia in Dio", "La vendetta"], answer: 1, proof: "*la fiducia in Dio li raddolcisce*, e li rende utili per una vita migliore.", page: 380 },
  ],
  quotes: [
    { start: "Quel ramo del lago di Como,", end: "che volge a mezzogiorno,", theme: "Il paese", use: "Per l'inizio: il narratore parte da un luogo reale e preciso.", page: 31 },
    { start: "questo matrimonio non s'ha da fare,", end: "nè domani, nè mai.", theme: "Il potere", use: "Per mostrare la prepotenza che fa partire la storia.", page: 35 },
    { start: "come un vaso di terra cotta,", end: "costretto a viaggiare in compagnia di molti vasi di ferro.", theme: "La paura", use: "Per spiegare don Abbondio, debole in una società violenta.", page: 37 },
    { start: "Addio, monti sorgenti dall'acque,", end: "ed elevati al cielo;", theme: "Il paese", use: "Per il dolore di chi deve lasciare la propria casa.", page: 105 },
    { start: "non turba mai la gioia de' suoi figli,", end: "se non per prepararne loro una più certa e più grande.", theme: "La Provvidenza", use: "Per la fiducia di Lucia in Dio, anche nel dolore.", page: 105 },
    { start: "La sventurata", end: "rispose.", theme: "La colpa", use: "Per la brevità con cui Manzoni racconta la caduta di Gertrude.", page: 126 },
    { start: "Dio perdona tante cose,", end: "per un'opera di misericordia!", theme: "Il perdono", use: "Per la frase che mette in crisi l'innominato.", page: 216 },
    { start: "Il coraggio,", end: "uno non se lo può dare.", theme: "La paura", use: "Per la difesa di don Abbondio, comica e triste.", page: 259 },
    { start: "il buon senso c'era; ma se ne stava nascosto,", end: "per paura del senso comune.", theme: "La folla", use: "Per spiegare come nasce la caccia agli untori.", page: 321 },
    { start: "i guai vengono bensì spesso,", end: "perchè ci si è dato cagione;", theme: "La Provvidenza", use: "Per introdurre la conclusione di Renzo e Lucia.", page: 380 },
  ],
  oral: [
    {
      question: "Don Abbondio è soltanto un personaggio comico?",
      hints: [
        { label: "La comicità", text: "Usa il tappeto per difendersi da un matrimonio.", page: 96 },
        { label: "La spiegazione", text: "Si sente un vaso di terra cotta tra vasi di ferro.", page: 37 },
        { label: "Il giudizio", text: "Il cardinale gli ricorda il dovere di amare.", page: 260 },
      ],
    },
    {
      question: "Come avviene la conversione dell'innominato?",
      hints: [
        { label: "La parola di Lucia", text: "Gli parla del perdono di Dio.", page: 216 },
        { label: "La notte", text: "Ripensa alla sua vita e prende una pistola.", page: 220 },
        { label: "L'incontro", text: "Il cardinale lo accoglie come un amico.", page: 230 },
      ],
    },
    {
      question: "Che cosa impara Renzo nel romanzo?",
      hints: [
        { label: "La prudenza", text: "Racconta gli errori fatti nei tumulti e all'osteria.", page: 380 },
        { label: "Il perdono", text: "Davanti a fra Cristoforo rinuncia alla vendetta.", page: 351 },
        { label: "La generosità", text: "Dà i suoi ultimi soldi a una famiglia affamata.", page: 187 },
      ],
    },
    {
      question: "Come racconta Manzoni la peste?",
      hints: [
        { label: "La folla", text: "Chiunque può essere accusato di essere un untore.", page: 314 },
        { label: "La ragione", text: "Il buon senso resta nascosto per paura.", page: 321 },
        { label: "La pietà", text: "La madre di Cecilia mantiene la sua dignità.", page: 339 },
      ],
    },
  ],
  sheet: {
    story:
      "In Lombardia, tra il 1628 e il 1630, don Rodrigo impedisce le nozze di Renzo e Lucia. I due devono fuggire e si separano. Lucia è rapita, ma l'innominato si converte e la libera. Renzo finisce nei tumulti di Milano e poi scappa nel Bergamasco. Dopo la peste i due si ritrovano nel lazzeretto e si sposano.",
    people: [
      { name: "Renzo Tramaglino", text: "filatore di seta, onesto e impulsivo" },
      { name: "Lucia Mondella", text: "promessa sposa, mite e piena di fede" },
      { name: "Don Abbondio", text: "curato pauroso, che pensa a salvarsi" },
      { name: "Don Rodrigo", text: "signore prepotente, che vuole Lucia" },
      { name: "Fra Cristoforo", text: "frate coraggioso, con un omicidio nel passato" },
      { name: "L'innominato", text: "signore temuto che cambia vita" },
      { name: "Gertrude", text: "la monaca di Monza, costretta al convento" },
    ],
    themes: [
      { name: "La Provvidenza", text: "Dio non toglie i guai, ma dà loro un senso" },
      { name: "Giustizia e potere", text: "le leggi non proteggono i deboli" },
      { name: "Gli umili nella storia", text: "due contadini al centro di un romanzo storico" },
      { name: "Il perdono", text: "fra Cristoforo, l'innominato, Renzo" },
    ],
    quotes: [1, 3, 4, 6, 8],
    passages: [
      { name: "L'incontro con i bravi", page: 35 },
      { name: "L'addio ai monti", page: 105 },
      { name: "La notte dell'innominato", page: 220 },
      { name: "La madre di Cecilia", page: 339 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contesto",
        paragraphs: [
          "Manzoni pubblica il romanzo una prima volta nel 1827. Poi lo corregge per avvicinarlo al fiorentino parlato dalle persone colte e lo ripubblica tra il 1840 e il 1842. Questa scelta ha avuto un grande peso nella storia della lingua italiana.",
          "La storia è ambientata nella Lombardia del Seicento, sotto il governo spagnolo. Carestia, guerra e peste sono fatti veri. Parlando di un passato dominato da stranieri, il romanzo faceva pensare anche all'Italia dell'Ottocento.",
        ],
      },
      {
        title: "Costruzione",
        paragraphs: [
          "Nell'introduzione il narratore finge di aver trovato un manoscritto del Seicento e di riscriverlo in una lingua moderna. Questa finzione gli permette di commentare i fatti con ironia, come quando parla ai suoi venticinque lettori.",
          "I due protagonisti restano separati per gran parte del libro. Ognuno attraversa un mondo diverso: Lucia i luoghi chiusi del potere, Renzo la città, la strada e la folla. La peste li riunisce.",
        ],
      },
      {
        title: "Idee e stile",
        paragraphs: [
          "Manzoni mescola personaggi inventati e storici, come il cardinale Federigo Borromeo. Dà importanza agli umili, di cui la storia ufficiale di solito non parla.",
          "L'ironia smaschera i potenti e anche le debolezze di tutti. Nei momenti più gravi, invece, lo stile diventa semplice e sobrio, come nella scena della madre di Cecilia.",
        ],
      },
    ],
    passages: [
      { title: "Il palazzo di don Rodrigo", quote: "pareva un feroce che, ritto nelle tenebre, in mezzo a una compagnia d'addormentati, vegliasse, meditando un delitto.", comment: "La similitudine trasforma l'edificio in un assassino. Lucia, dalla barca, vede il pericolo nel paesaggio.", page: 104 },
      { title: "Il silenzio dopo la risposta", quote: "La sventurata rispose.", comment: "Tre parole bastano. L'aggettivo esprime pietà, il verbo dice la colpa. Il resto è lasciato al lettore.", page: 126 },
      { title: "La vita passata", quote: "di sangue in sangue, di scelleratezza in scelleratezza", comment: "La ripetizione segue il pensiero dell'innominato, che torna indietro anno dopo anno e non trova riposo.", page: 220 },
      { title: "La madre di Cecilia", quote: "gli occhi non davan lacrime, ma portavan segno d'averne sparse tante", comment: "Il dolore è mostrato con misura, senza grida. Per questo Renzo, e anche il monatto, provano rispetto.", page: 339 },
    ],
    questions: [
      { question: "Analizza il ruolo della Provvidenza nel romanzo.", plan: ["La fede di Lucia: l'addio ai monti.", "La conversione dell'innominato e il perdono.", "Il finale: i guai arrivano anche agli innocenti."] },
      { question: "In che modo Manzoni critica la giustizia del Seicento?", plan: ["Le gride sono molte e inutili.", "L'avvocato aiuta i potenti, non Renzo.", "Il processo della folla contro gli untori."] },
      { question: "Confronta fra Cristoforo e don Abbondio.", plan: ["Due uomini di Chiesa davanti alla prepotenza.", "Coraggio e colpa da riparare contro paura e prudenza.", "Il modello del cardinale: amare significa rischiare."] },
    ],
  },
  checked: "2027-01-01",
};
