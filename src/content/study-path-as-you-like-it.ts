import type { StudyPath } from "./study-paths";

export const AS_YOU_LIKE_IT: StudyPath = {
  lang: "en",
  bookSlug: "as-you-like-it-william-shakespeare",
  title: "As You Like It",
  author: "William Shakespeare",
  year: 1599,
  exam: "VCE English (Victoria, Australia)",
  theme: "A comedy on the VCE 2027 text list",
  metaTitle: "As You Like It revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Shakespeare's As You Like It: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the comedy scene by scene, check that you have understood it and practise for your essay. Every answer takes you to the right page of the play.",
  unit: { one: "Scene", many: "Scenes" },
  unitNames: [
    "1.1", "1.2", "1.3",
    "2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7",
    "3.1", "3.2", "3.3", "3.4", "3.5",
    "4.1", "4.2", "4.3",
    "5.1", "5.2", "5.3", "5.4",
  ],
  chapterPages: [2, 5, 11, 13, 14, 15, 16, 18, 19, 19, 22, 22, 30, 32, 33, 35, 39, 39, 42, 44, 46, 47],
  lastPage: 51,
  parts: [
    {
      title: "Two quarrels between brothers",
      units: [1, 2, 3],
      summary:
        "Orlando is mistreated by his elder brother Oliver. At court, where Duke Frederick has driven out his own brother, Orlando beats the wrestler Charles and falls in love with Rosalind, the banished Duke's daughter. Frederick then banishes her. She leaves with his daughter Celia and the clown Touchstone.",
      points: [
        "Both plots begin with a brother who takes what belongs to another.",
        "Rosalind and Orlando can hardly speak to each other when they first meet.",
        "Celia chooses friendship over her own father.",
      ],
    },
    {
      title: "Into the Forest of Arden",
      units: [4, 5, 6, 7, 8, 9, 10],
      summary:
        "The banished Duke finds peace in the forest. Orlando flees with old Adam. Rosalind, dressed as a young man called Ganymede, and Celia, as Aliena, buy a shepherd's cottage. Orlando asks the Duke for food for Adam and is welcomed. Jaques speaks of the seven ages of man.",
      points: [
        "The forest is cold and hard, but more honest than the court.",
        "Jaques watches others and finds reasons to be melancholy.",
        "Orlando learns that courtesy gets more than force.",
      ],
    },
    {
      title: "Poems and lessons in love",
      units: [11, 12, 13, 14, 15],
      summary:
        "Orlando hangs love poems on the trees. As Ganymede, Rosalind offers to cure him of love: he must woo \"him\" as if he were Rosalind. Touchstone courts Audrey, and Silvius sighs for Phebe, who falls in love with Ganymede.",
      points: [
        "Rosalind tests Orlando while hiding her own feelings.",
        "Three couples show three ways of loving.",
        "The disguise gives a woman a freedom of speech.",
      ],
    },
    {
      title: "Wooing and its tests",
      units: [16, 17, 18],
      summary:
        "Rosalind mocks romantic poses and plays a mock wedding with Orlando. He is late for the next meeting: Oliver arrives with a bloody cloth and tells how Orlando saved him from a snake and a lioness. Rosalind faints.",
      points: [
        "Rosalind says that nobody has really died of love.",
        "Orlando's choice to save his enemy brother changes Oliver.",
        "The fainting nearly gives the disguise away.",
      ],
    },
    {
      title: "Four weddings",
      units: [19, 20, 21, 22],
      summary:
        "Oliver and Celia fall in love at once. Rosalind promises to solve every difficulty. She returns as herself with Hymen, god of marriage: four couples are united. News comes that Duke Frederick has turned to religion and given back the dukedom. Jaques goes away, and Rosalind speaks the epilogue.",
      points: [
        "The knots are untied all at once.",
        "Jaques stays outside the general joy.",
        "The epilogue reminds the audience that they are watching a play.",
      ],
    },
  ],
  quiz: [
    {
      question: "What does Orlando complain that his brother denies him?",
      options: ["An education fit for a gentleman", "A horse and a sword", "A place at court"],
      answer: 0,
      page: 3,
      proof: `mines my gentility with *my education*`,
    },
    {
      question: "Whom does Orlando wrestle?",
      options: ["Oliver", "Charles", "Le Beau"],
      answer: 1,
      page: 5,
      proof: `your younger brother *Orlando* hath a disposition to come in disguised against me to try a fall`,
    },
    {
      question: "What does Rosalind give Orlando after the match?",
      options: ["A ring", "A letter", "A chain from her neck"],
      answer: 2,
      page: 10,
      proof: `ROSALIND. Gentleman, [_*Giving him a chain from her neck*_.]`,
    },
    {
      question: "Under what name does Rosalind disguise herself?",
      options: ["Ganymede", "Aliena", "Cesario"],
      answer: 0,
      page: 13,
      proof: `And therefore look you call me *Ganymede*.`,
    },
    {
      question: "What name does Celia take?",
      options: ["Phebe", "Aliena", "Audrey"],
      answer: 1,
      page: 13,
      proof: `No longer Celia, but *Aliena*.`,
    },
    {
      question: "To what does the banished Duke compare adversity?",
      options: ["A winter storm", "A heavy chain", "A toad with a jewel in its head"],
      answer: 2,
      page: 14,
      proof: `Which, *like the toad*, ugly and venomous, Wears yet a precious jewel in his head`,
    },
    {
      question: "What does the old servant Adam offer Orlando?",
      options: ["His savings", "His house", "His sword"],
      answer: 0,
      page: 15,
      proof: `I have *five hundred crowns*`,
    },
    {
      question: "Whom does Jaques say he met in the forest?",
      options: ["A hermit", "A fool", "A king"],
      answer: 1,
      page: 19,
      proof: `*I met a fool* i’ th’ forest`,
    },
    {
      question: "According to Jaques, how many ages does a man's life have?",
      options: ["Three", "Five", "Seven"],
      answer: 2,
      page: 21,
      proof: `His acts being *seven ages*.`,
    },
    {
      question: "Where does Orlando put his verses?",
      options: ["On trees", "Under Rosalind's door", "In a book"],
      answer: 0,
      page: 23,
      proof: `*Hang there, my verse*, in witness of my love.`,
    },
    {
      question: "What does Ganymede offer to do for Orlando?",
      options: ["Find Rosalind", "Cure him of love", "Teach him to write"],
      answer: 1,
      page: 30,
      proof: `I would *cure you*, if you would but call me Rosalind`,
    },
    {
      question: "Whom does Touchstone wish to marry?",
      options: ["Phebe", "Celia", "Audrey"],
      answer: 2,
      page: 30,
      proof: `Come apace, good *Audrey*.`,
    },
    {
      question: "With whom does Phebe fall in love?",
      options: ["Ganymede", "Silvius", "Orlando"],
      answer: 0,
      page: 34,
      proof: `Think not I love him, though I ask for him.`,
    },
    {
      question: "What does Rosalind say about men who die for love?",
      options: ["It happens every day", "Men have died, but not for love", "Only poets die so"],
      answer: 1,
      page: 37,
      proof: `Men have died from time to time and worms have eaten them, *but not for love.*`,
    },
    {
      question: "Who plays the priest in the mock wedding?",
      options: ["Jaques", "Touchstone", "Celia"],
      answer: 2,
      page: 37,
      proof: `Come, sister, *you shall be the priest* and marry us.`,
    },
    {
      question: "Which animal had Orlando to fight to save his brother?",
      options: ["A lioness", "A bear", "A wolf"],
      answer: 0,
      page: 41,
      proof: `Made him give battle to *the lioness*`,
    },
    {
      question: "How does Rosalind react on seeing the bloody napkin?",
      options: ["She laughs", "She faints", "She leaves the forest"],
      answer: 1,
      page: 42,
      proof: `[_*Rosalind faints.*_]`,
    },
    {
      question: "Which god appears to unite the couples?",
      options: ["Cupid", "Jupiter", "Hymen"],
      answer: 2,
      page: 49,
      proof: `Enter *Hymen*, Rosalind in woman’s clothes`,
    },
    {
      question: "What becomes of Duke Frederick?",
      options: ["He turns to a religious life", "He is killed in battle", "He is imprisoned"],
      answer: 0,
      page: 50,
      proof: `meeting with an old *religious man*`,
    },
    {
      question: "Who speaks the epilogue?",
      options: ["Jaques", "Rosalind", "The Duke"],
      answer: 1,
      page: 50,
      proof: `It is not the fashion to see *the lady the epilogue*`,
    },
  ],
  quotes: [
    { start: "and fleet the time carelessly,", end: "as they did in the golden world.", page: 5, theme: "Nature and court", use: "For the dream of a golden age in the forest." },
    { start: "Sweet are the uses of adversity,", end: "Which, like the toad, ugly and venomous, Wears yet a precious jewel in his head", page: 14, theme: "Nature and court", use: "For the Duke's way of turning exile into a lesson." },
    { start: "All the world’s a stage,", end: "And all the men and women merely players", page: 21, theme: "Time and theatre", use: "For life seen as a series of roles." },
    { start: "Under the greenwood tree,", end: "Who loves to lie with me", page: 18, theme: "Nature and court", use: "For the songs of the forest." },
    { start: "Blow, blow, thou winter wind,", end: "Thou art not so unkind As man’s ingratitude.", page: 22, theme: "Ingratitude", use: "For the comparison of weather and human cruelty." },
    { start: "Love is merely a madness,", end: "and, I tell you, deserves as well a dark house and a whip as madmen do", page: 29, theme: "Love", use: "For Rosalind's mockery of love, while she is in love." },
    { start: "Men have died from time to time", end: "and worms have eaten them, but not for love.", page: 37, theme: "Love", use: "For Rosalind's realism." },
    { start: "Why then,", end: "can one desire too much of a good thing?", page: 37, theme: "Love", use: "For the playfulness of the mock wedding." },
    { start: "Who ever loved", end: "that loved not at first sight?", page: 34, theme: "Love", use: "For Phebe's sudden passion." },
    { start: "The fool doth think he is wise,", end: "but the wise man knows himself to be a fool", page: 43, theme: "Folly", use: "For wisdom and folly, a theme of Touchstone and Jaques." },
  ],
  oral: [
    {
      question: "How is the forest different from the court?",
      hints: [
        { label: "The court", text: "A usurper banishes people without reason.", page: 12 },
        { label: "The Duke", text: "He finds lessons in trees and brooks.", page: 14 },
        { label: "Hard reality", text: "The shepherd does not own what he looks after.", page: 17 },
      ],
    },
    {
      question: "What does the disguise allow Rosalind to do?",
      hints: [
        { label: "Protection", text: "Two women travel more safely.", page: 13 },
        { label: "Teaching", text: "She offers to cure Orlando.", page: 30 },
        { label: "Control", text: "She promises to solve all the love knots.", page: 45 },
      ],
    },
    {
      question: "What kinds of love does the play compare?",
      hints: [
        { label: "Courtly", text: "Silvius suffers and begs.", page: 17 },
        { label: "Earthy", text: "Touchstone wants Audrey.", page: 30 },
        { label: "Sudden", text: "Celia and Oliver love at first sight.", page: 44 },
      ],
    },
    {
      question: "What is Jaques's role in a comedy?",
      hints: [
        { label: "Melancholy", text: "He weeps over a wounded deer.", page: 14 },
        { label: "Philosophy", text: "He describes the seven ages.", page: 21 },
        { label: "Refusal", text: "He will not join the dancing.", page: 50 },
      ],
    },
  ],
  sheet: {
    story:
      "Banished from court, Rosalind goes to the Forest of Arden disguised as a young man, with her cousin Celia. There she meets Orlando, also a fugitive, and teaches him how to love while testing him. The play ends with four marriages and the return of the rightful Duke.",
    people: [
      { name: "Rosalind", text: "daughter of the banished Duke, disguised as Ganymede" },
      { name: "Celia", text: "her cousin and friend, disguised as Aliena" },
      { name: "Orlando", text: "a young man wronged by his brother" },
      { name: "Oliver", text: "Orlando's elder brother, who changes" },
      { name: "Duke Senior and Duke Frederick", text: "the banished Duke and his usurping brother" },
      { name: "Touchstone", text: "the court fool" },
      { name: "Jaques", text: "a melancholy lord" },
      { name: "Silvius and Phebe", text: "a shepherd and the shepherdess he loves" },
    ],
    themes: [
      { name: "Love", text: "mocked, tested and finally celebrated" },
      { name: "Court and country", text: "ambition against simple life" },
      { name: "Disguise and gender", text: "playing a part to speak truly" },
      { name: "Time", text: "the ages of life and the passing day" },
    ],
    quotes: [1, 2, 5, 6, 8],
    passages: [
      { name: "The wrestling match", page: 9 },
      { name: "The Duke in the forest", page: 14 },
      { name: "The seven ages", page: 21 },
      { name: "The cure for love", page: 30 },
      { name: "The mock wedding", page: 37 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Shakespeare probably wrote the play around 1599. It was printed in the First Folio of 1623.",
          "The story comes from Rosalynde, a prose romance by Thomas Lodge published in 1590. Jaques and Touchstone are Shakespeare's additions.",
          "It belongs to the pastoral tradition, in which people of the court find a simpler life among shepherds. The play enjoys this dream and also laughs at it.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "The first act is short, tense and set at court. Then the forest opens a long space where little happens and much is said.",
          "Several love stories run side by side and comment on each other.",
          "The ending is deliberately quick and improbable, like a masque.",
        ],
      },
      {
        title: "Language",
        paragraphs: [
          "Much of the play is in prose, especially Rosalind's witty conversations.",
          "Songs and poems, some of them deliberately bad, play with the conventions of love poetry.",
          "Characters often debate in pairs: court and country, fortune and nature, love and reason.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Rosalind leads the play: she is in love and clear-sighted at the same time.",
          "Orlando is strong, generous and at first tongue-tied; he grows through patience and forgiveness.",
          "Touchstone and Jaques each stand back and criticise, one by joking, the other by sighing.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "On Shakespeare's stage a boy played Rosalind, who plays Ganymede, who plays Rosalind. The epilogue draws attention to these layers.",
          "Arden has often been read as a place of freedom, yet it has winter, property and hunting: pastoral ease is questioned from inside.",
          "Critics ask whether the final order limits Rosalind's freedom or crowns it: she gives herself to her father and to her husband, on terms that she has arranged.",
        ],
      },
    ],
    passages: [
      {
        title: "Sweet are the uses of adversity",
        page: 14,
        quote: "Finds tongues in trees, books in the running brooks, Sermons in stones, and good in everything.",
        comment:
          "The Duke reads nature as a book that teaches. The harmony of the line shows how much he wants to accept his exile.",
      },
      {
        title: "Seven ages",
        page: 21,
        quote: "And one man in his time plays many parts",
        comment:
          "Jaques turns life into a set of theatrical roles. The speech is followed at once by Orlando carrying old Adam, who answers its bleakness with care.",
      },
      {
        title: "Love is a madness",
        page: 29,
        quote: "Love is merely a madness",
        comment:
          "Rosalind speaks as a sceptical young man. The audience knows that she is describing her own state.",
      },
      {
        title: "Too much of a good thing",
        page: 37,
        quote: "can one desire too much of a good thing?",
        comment:
          "In the mock wedding, play and truth mix: Rosalind hears the words of marriage she really wants to hear.",
      },
      {
        title: "The epilogue",
        page: 50,
        quote: "If it be true that good wine needs no bush",
        comment:
          "Rosalind steps out of the story to ask for applause. The proverb about the sign of a wine shop begins a playful bargain with the audience.",
      },
    ],
    questions: [
      {
        question: "Is the Forest of Arden a paradise?",
        plan: [
          "Yes: exiles find friendship, freedom and love.",
          "No: there is cold, hunger, danger and hired labour.",
          "It is a place of testing more than of perfection, and most characters leave it.",
        ],
      },
      {
        question: "Is Rosalind the author of the happy ending?",
        plan: [
          "She chooses her disguise and directs the lovers.",
          "Chance and conversions also solve problems she could not.",
          "She controls love; fortune settles politics.",
        ],
      },
      {
        question: "Does the play mock love or celebrate it?",
        plan: [
          "Poems, sighs and poses are laughed at.",
          "Loyalty, patience and forgiveness are rewarded.",
          "Mockery removes false love and leaves a more solid one.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
