// Giacomo Leopardi, « Canti » : sept poèmes, dont les trois de l'examen de Malte. Les pages sont celles du PDF du site.
import type { StudyPath } from "./study-paths";

export const CANTI_LEOPARDI: StudyPath = {
  lang: "it",
  bookSlug: "i-canti-giacomo-leopardi",
  title: "Canti",
  author: "Giacomo Leopardi",
  year: 1831,
  exam: "MATSEC Advanced 2027, italiano",
  theme: "L'infinito, il ricordo e le illusioni",
  source: {
    label: "programma AM Italian 2027, Università di Malta (PDF)",
    url: "https://www.um.edu.mt/media/um/docs/directorates/matsec/syllabi/2027/am/Syllabus-AM20Italian2027.pdf",
  },
  metaTitle: "Canti di Leopardi: L'infinito, A Silvia, quiz e analisi",
  metaDescription:
    "Sette Canti di Leopardi, da L'infinito a Il sabato del villaggio: lettura guidata, quiz di 20 domande con la pagina, citazioni, analisi e scheda.",
  lead: "Leggi sette poesie di Leopardi, una alla volta, con calma. L'infinito, A Silvia e Il sabato del villaggio sono quelle dell'esame di Malta; le altre quattro aiutano a capirle. Ogni risposta rimanda alla pagina esatta.",
  unit: { one: "Poesia", many: "Poesie" },
  unitNames: [
    "L'infinito",
    "La sera del dì di festa",
    "Alla luna",
    "A Silvia",
    "Canto notturno di un pastore errante dell'Asia",
    "La quiete dopo la tempesta",
    "Il sabato del villaggio",
  ],
  chapterPages: [16, 16, 16, 24, 26, 27, 28],
  chapterEnds: [16, 16, 16, 24, 27, 27, 28],
  lastPage: 28,
  parts: [
    {
      title: "L'infinito",
      from: 1,
      to: 1,
      summary:
        "Il poeta è seduto su un colle solitario. Una siepe gli nasconde gran parte dell'orizzonte. Proprio perché non vede, immagina spazi senza fine e un silenzio profondo. Poi sente il vento tra le piante e pensa al tempo: l'eterno, le epoche passate, il presente. Il suo pensiero si perde in questa immensità, e perdersi è dolce.",
      points: [
        "Il limite della siepe accende l'immaginazione.",
        "Si passa dall'infinito dello spazio a quello del tempo.",
        "Il naufragio finale è un piacere, non una paura.",
      ],
    },
    {
      title: "Il ricordo sotto la luna",
      from: 2,
      to: 3,
      summary:
        "Nella notte dopo una festa il poeta pensa alla donna che dorme e non sa del suo amore. Il canto di un artigiano gli ricorda che tutto passa, anche la gloria dei popoli antichi. In Alla luna torna dopo un anno sullo stesso colle. Era triste allora e lo è ancora, ma ricordare gli dà comunque un po' di piacere.",
      points: [
        "La notte è calma, il cuore no.",
        "Un canto lontano fa sentire il tempo che passa.",
        "Il ricordo consola anche quando è triste.",
      ],
    },
    {
      title: "A Silvia",
      from: 4,
      to: 4,
      summary:
        "Il poeta parla a Silvia, una ragazza morta giovane. La ricorda mentre tesseva e cantava, in un maggio profumato. Lui lasciava i libri per ascoltarla. Tutti e due speravano molto dalla vita. La malattia ha ucciso Silvia, e la verità ha ucciso la speranza del poeta. Egli accusa la natura, che non mantiene le promesse.",
      points: [
        "Silvia è una persona e anche un simbolo.",
        "La natura inganna i suoi figli.",
        "Silvia e la speranza cadono insieme.",
      ],
    },
    {
      title: "Le domande del pastore",
      from: 5,
      to: 5,
      summary:
        "Un pastore dell'Asia interroga la luna: a che serve la vita? Paragona l'uomo a un vecchio che corre con un peso sulle spalle e finisce in un abisso. Pensa che la luna conosca il perché delle cose. Invidia il gregge, che non conosce la noia. Alla fine dubita, ma conclude che nascere è forse una sventura per tutti.",
      points: [
        "Un uomo semplice pone le domande più grandi.",
        "La luna resta muta.",
        "La noia è la pena propria dell'uomo.",
      ],
    },
    {
      title: "Il piacere e l'attesa",
      from: 6,
      to: 7,
      summary:
        "Dopo la tempesta il paese riprende a vivere e tutti si rallegrano. Il poeta osserva che questo piacere è soltanto la fine di una paura. Nel Sabato del villaggio tutti si preparano alla festa: una ragazza con i fiori, una vecchia che ricorda, i fanciulli, gli artigiani. Il giorno più bello è l'attesa, perché la domenica porterà noia.",
      points: [
        "Il piacere nasce dal dolore che finisce.",
        "Il sabato vale più della domenica.",
        "La giovinezza è come il sabato della vita.",
      ],
    },
  ],
  quiz: [
    { question: "Quale luogo è sempre stato caro al poeta, in L'infinito?", options: ["Un colle solitario", "Una piazza", "La riva del mare"], answer: 0, proof: "Sempre caro mi fu *quest'ermo colle*", page: 16 },
    { question: "Che cosa impedisce al poeta di vedere l'orizzonte?", options: ["La nebbia", "Una siepe", "Un muro"], answer: 1, proof: "E *questa siepe*, che da tanta parte Dell'ultimo orizzonte il guardo esclude.", page: 16 },
    { question: "Quale suono fa passare il pensiero dal silenzio al tempo?", options: ["Le campane", "Un canto", "Il vento tra le piante"], answer: 2, proof: "E come *il vento Odo stormir* tra queste piante", page: 16 },
    { question: "Come si sente il poeta alla fine di L'infinito?", options: ["Perdersi gli è dolce", "Ha paura", "È arrabbiato"], answer: 0, proof: "E il *naufragar m'è dolce* in questo mare.", page: 16 },
    { question: "Che cosa fa la donna in La sera del dì di festa?", options: ["Canta", "Dorme", "Balla"], answer: 1, proof: "*Tu dormi*, che t'accolse agevol sonno Nelle tue chete stanze", page: 16 },
    { question: "Chi canta per la via, tornando a casa tardi?", options: ["Un soldato", "Un pastore", "Un artigiano"], answer: 2, proof: "Odo non lunge *il solitario canto Dell'artigian*", page: 16 },
    { question: "In Alla luna, che cosa dà un po' di gioia al poeta?", options: ["Il ricordo", "Il viaggio", "La festa"], answer: 0, proof: "E pur mi giova *La ricordanza*", page: 16 },
    { question: "In quale mese il poeta ricorda Silvia?", options: ["Gennaio", "Maggio", "Ottobre"], answer: 1, proof: "Era *il maggio odoroso*", page: 24 },
    { question: "Che cosa lasciava il poeta per ascoltare Silvia?", options: ["Il lavoro nei campi", "Le feste", "Gli studi e le carte"], answer: 2, proof: "Io gli studi leggiadri Talor lasciando e *le sudate carte*", page: 24 },
    { question: "Chi accusa il poeta di non mantenere le promesse?", options: ["La natura", "Silvia", "Il padre"], answer: 0, proof: "*O natura, o natura*, Perché non rendi poi Quel che prometti allor?", page: 24 },
    { question: "Come è morta Silvia?", options: ["In un incidente", "Per una malattia", "In mare"], answer: 1, proof: "Da *chiuso morbo* combattuta e vinta, Perivi, o tenerella.", page: 24 },
    { question: "Quando cade la speranza del poeta?", options: ["Quando parte", "Quando Silvia si sposa", "Quando appare la verità"], answer: 2, proof: "*All'apparir del vero* Tu, misera, cadesti", page: 24 },
    { question: "A chi parla il pastore errante?", options: ["Alla luna", "Al sole", "Al vento"], answer: 0, proof: "Che fai tu, *luna*, in ciel? dimmi, che fai.", page: 26 },
    { question: "A chi è paragonata la vita dell'uomo?", options: ["A un bambino che gioca", "A un vecchio malato che porta un peso", "A un re senza regno"], answer: 1, proof: "*Vecchierel bianco, infermo*, Mezzo vestito e scalzo, Con gravissimo fascio in su le spalle", page: 26 },
    { question: "Perché il pastore invidia il suo gregge?", options: ["Perché mangia bene", "Perché è numeroso", "Perché non prova noia"], answer: 2, proof: "Ma più perchè giammai *tedio non provi*.", page: 27 },
    { question: "Qual è la conclusione del pastore sul giorno della nascita?", options: ["È funesto", "È felice", "È misterioso"], answer: 0, proof: "*È funesto* a chi nasce il dì natale.", page: 27 },
    { question: "Da che cosa nasce il piacere, in La quiete dopo la tempesta?", options: ["Dalla ricchezza", "Dall'affanno che finisce", "Dall'amicizia"], answer: 1, proof: "*Piacer figlio d'affanno*", page: 27 },
    { question: "Che cosa porta in mano la donzelletta?", options: ["Un libro", "Una lucerna", "Rose e viole"], answer: 2, proof: "Un mazzolin *di rose e di viole*", page: 28 },
    { question: "Chi lavora di notte per finire prima dell'alba?", options: ["Il legnaiuolo", "Lo zappatore", "La vecchierella"], answer: 0, proof: "odi la sega *Del legnaiuol*, che veglia", page: 28 },
    { question: "Che cosa porterà la domenica, secondo il poeta?", options: ["Gioia e musica", "Tristezza e noia", "Pioggia e vento"], answer: 1, proof: "Diman *tristezza e noia* Recheran l'ore", page: 28 },
  ],
  quotes: [
    { start: "Sempre caro mi fu", end: "quest'ermo colle,", theme: "L'infinito", use: "Per il punto di partenza: un luogo reale e solitario.", page: 16 },
    { start: "Così tra questa Immensità", end: "s'annega il pensier mio;", theme: "L'infinito", use: "Per spiegare come il pensiero si perde nell'infinito.", page: 16 },
    { start: "E il naufragar", end: "m'è dolce in questo mare.", theme: "L'infinito", use: "Per l'unione di due idee opposte: naufragio e dolcezza.", page: 16 },
    { start: "A pensar come tutto", end: "al mondo passa,", theme: "Il tempo", use: "Per il sentimento del tempo che cancella ogni cosa.", page: 16 },
    { start: "Silvia, rimembri ancora", end: "Quel tempo della tua vita mortale,", theme: "Il ricordo", use: "Per l'inizio in forma di dialogo con una persona morta.", page: 24 },
    { start: "Perché non rendi poi", end: "Quel che prometti allor?", theme: "La natura", use: "Per l'accusa alla natura che illude i giovani.", page: 24 },
    { start: "Se la vita è sventura,", end: "Perchè da noi si dura?", theme: "Il dolore", use: "Per la domanda più radicale del pastore.", page: 26 },
    { start: "Uscir di pena", end: "È diletto fra noi.", theme: "Il piacere", use: "Per la teoria del piacere come fine di un dolore.", page: 27 },
    { start: "Questo di sette è", end: "il più gradito giorno,", theme: "Il piacere", use: "Per mostrare che l'attesa vale più della festa.", page: 28 },
    { start: "Cotesta età fiorita", end: "È come un giorno d'allegrezza pieno,", theme: "La giovinezza", use: "Per il paragone tra il sabato e la giovinezza.", page: 28 },
  ],
  oral: [
    {
      question: "Come nasce l'idea di infinito nella poesia L'infinito?",
      hints: [
        { label: "L'ostacolo", text: "La siepe chiude la vista e fa lavorare la mente.", page: 16 },
        { label: "Lo spazio e il silenzio", text: "Il poeta immagina spazi interminati e una quiete profonda.", page: 16 },
        { label: "Il tempo", text: "Il vento gli fa pensare all'eterno e alle stagioni morte.", page: 16 },
      ],
    },
    {
      question: "Che cosa rappresenta Silvia?",
      hints: [
        { label: "La ragazza", text: "Canta e tesse, contenta del suo futuro.", page: 24 },
        { label: "La speranza", text: "Il poeta chiama la speranza cara compagna della sua età nova.", page: 24 },
        { label: "La caduta", text: "All'apparire del vero tutte e due spariscono.", page: 24 },
      ],
    },
    {
      question: "Perché il sabato è più bello della domenica?",
      hints: [
        { label: "Le persone", text: "Ognuno si prepara con gioia alla festa.", page: 28 },
        { label: "La delusione", text: "La domenica porterà tristezza e noia.", page: 28 },
        { label: "Il consiglio", text: "Il poeta invita il fanciullo a godere la sua età.", page: 28 },
      ],
    },
    {
      question: "Qual è l'immagine della natura in Leopardi?",
      hints: [
        { label: "Ingannatrice", text: "Promette molto ai giovani e non mantiene.", page: 24 },
        { label: "Muta", text: "La luna non risponde alle domande del pastore.", page: 26 },
        { label: "Ironia", text: "Il poeta la chiama cortese, ma i suoi doni sono pene.", page: 27 },
      ],
    },
  ],
  sheet: {
    story:
      "In queste sette poesie Leopardi parte da cose semplici: un colle, una siepe, la luna, una ragazza che canta, un paese prima della festa. Da lì arriva a domande grandi: il tempo, la felicità, la natura, il dolore. L'immaginazione e il ricordo consolano; la verità, invece, fa cadere le illusioni.",
    people: [
      { name: "Il poeta", text: "guarda, ricorda e riflette in prima persona" },
      { name: "Silvia", text: "ragazza morta giovane, immagine della speranza" },
      { name: "La luna", text: "ascolta, ma non risponde" },
      { name: "Il pastore errante", text: "uomo semplice che cerca il senso della vita" },
      { name: "La donzelletta", text: "la giovinezza che aspetta la festa" },
      { name: "La vecchierella", text: "il ricordo di una giovinezza passata" },
    ],
    themes: [
      { name: "L'infinito", text: "nasce dall'immaginazione, non dalla vista" },
      { name: "Il ricordo", text: "dolce anche quando è triste" },
      { name: "La natura", text: "promette e non mantiene" },
      { name: "Il piacere", text: "attesa, oppure fine di un dolore" },
    ],
    quotes: [0, 2, 4, 5, 8],
    passages: [
      { name: "L'infinito, per intero", page: 16 },
      { name: "L'accusa alla natura in A Silvia", page: 24 },
      { name: "Il vecchierel bianco", page: 26 },
      { name: "La fine del Sabato", page: 28 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contesto",
        paragraphs: [
          "Leopardi nasce a Recanati, nelle Marche, nel 1798 e muore a Napoli nel 1837. L'infinito è del 1819, quando ha ventun anni. A Silvia è del 1828; Il sabato del villaggio e La quiete dopo la tempesta sono del 1829.",
          "La raccolta intitolata Canti esce nel 1831 e poi, più ampia, nel 1835. Un'edizione curata dall'amico Antonio Ranieri esce nel 1845, dopo la morte del poeta.",
        ],
      },
      {
        title: "Idee",
        paragraphs: [
          "Per Leopardi l'uomo desidera un piacere infinito, ma la realtà gli dà solo piaceri limitati. Per questo l'immaginazione, il ricordo e l'attesa sono più dolci di ciò che si possiede.",
          "Nei primi anni la natura è soprattutto una madre che dona illusioni. Più tardi diventa indifferente o nemica. A Silvia mostra bene questo passaggio.",
        ],
      },
      {
        title: "Lingua e metrica",
        paragraphs: [
          "L'infinito è scritto in quindici endecasillabi senza rima. I versi continuano spesso nel verso successivo: questo procedimento, l'enjambement, dà un senso di spazio che non finisce.",
          "In A Silvia e nelle poesie del paese il poeta usa la canzone libera, con versi di sette e di undici sillabe e rime senza schema fisso. Parole antiche, come donzelletta, stanno accanto a scene quotidiane.",
        ],
      },
    ],
    passages: [
      { title: "L'immaginazione", quote: "Ma sedendo e mirando, interminati Spazi di là da quella, e sovrumani Silenzi, e profondissima quiete Io nel pensier mi fìngo", comment: "Le parole lunghe rallentano la lettura. Il verbo fingere significa qui immaginare: l'infinito è una creazione della mente.", page: 16 },
      { title: "Gli occhi di Silvia", quote: "Negli occhi tuoi ridenti e fuggitivi", comment: "I due aggettivi uniscono la gioia e il pudore. Fuggitivi fa anche presentire che questa bellezza durerà poco.", page: 24 },
      { title: "Il gesto finale", quote: "La fredda morte ed una tomba ignuda Mostravi di lontano.", comment: "La speranza, caduta, indica con la mano la morte. Il tono resta calmo, ma l'immagine è durissima.", page: 24 },
      { title: "L'avviso al fanciullo", quote: "Altro dirti non vo'; ma la tua festa Ch'anco tardi a venir non ti sia grave.", comment: "Il poeta non spiega tutta la verità al ragazzo. Il silenzio è un gesto di tenerezza.", page: 28 },
    ],
    questions: [
      { question: "Analizza L'infinito: dal luogo reale allo spazio della mente.", plan: ["Il colle e la siepe, elementi concreti.", "Le parole dell'immensità e il ritmo dei versi.", "Il naufragio dolce come conclusione."] },
      { question: "Confronta A Silvia e Il sabato del villaggio sul tema della giovinezza.", plan: ["In tutte e due la giovinezza è attesa.", "In A Silvia la delusione è raccontata.", "Nel Sabato la delusione è solo annunciata, con delicatezza."] },
      { question: "Spiega che cos'è il piacere per Leopardi.", plan: ["Il piacere come fine del dolore: La quiete.", "Il piacere come attesa: Il sabato.", "La consolazione del ricordo e dell'immaginazione."] },
    ],
  },
  checked: "2027-01-01",
};
