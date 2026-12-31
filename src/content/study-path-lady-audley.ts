import type { StudyPath } from "./study-paths";

export const LADY_AUDLEYS_SECRET: StudyPath = {
  lang: "en",
  bookSlug: "lady-audley-s-secret",
  title: "Lady Audley's Secret",
  author: "Mary Elizabeth Braddon",
  year: 1862,
  exam: "VCE English (Victoria, Australia)",
  theme: "A novel studied for VCE English",
  metaTitle: "Lady Audley's Secret revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Mary Elizabeth Braddon's Lady Audley's Secret: a chapter-by-chapter reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the novel chapter by chapter, check that you have understood it and practise for your essay. Every answer takes you to the right page.",
  unit: { one: "Chapter", many: "Chapters" },
  unitNames: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX", "XXXI", "XXXII", "XXXIII", "XXXIV", "XXXV", "XXXVI", "XXXVII", "XXXVIII", "XXXIX", "XL", "XLI"],
  chapterPages: [2, 8, 15, 19, 22, 26, 30, 37, 44, 49, 52, 55, 59, 63, 68, 75, 80, 84, 88, 96, 101, 109, 117, 122, 127, 136, 144, 151, 157, 168, 176, 185, 196, 205, 214, 222, 228, 234, 244, 252, 258],
  lastPage: 259,
  parts: [
    {
      title: "A new Lady Audley",
      from: 1,
      to: 8,
      summary:
        "Lucy Graham, a charming governess, marries the rich widower Sir Michael Audley. George Talboys returns from the Australian gold diggings and learns from The Times that his young wife Helen is dead. His friend Robert Audley, an idle barrister, takes him to Audley Court, where George suddenly disappears.",
      points: [
        "Two stories seem unconnected at first.",
        "Lady Audley's past is hidden.",
        "A disappearance starts the inquiry.",
      ],
    },
    {
      title: "Robert investigates",
      from: 9,
      to: 19,
      summary:
        "Robert cannot accept that George has simply left. He questions witnesses, gathers letters and notes each clue, and begins to suspect his uncle's wife.",
      points: [
        "The idle man finds a purpose.",
        "Small clues are collected methodically.",
        "Suspicion reaches the family.",
      ],
    },
    {
      title: "The trail",
      from: 20,
      to: 29,
      summary:
        "Helped by Clara, George's sister, Robert follows the trail of Helen's past. He discovers that the grave at Ventnor cannot be trusted and that Helen Talboys and Lucy Graham may be one person. Lady Audley tries to stop him.",
      points: [
        "Clara gives Robert new energy.",
        "A false death lies at the centre.",
        "The hunter and the hunted watch each other.",
      ],
    },
    {
      title: "Fire and confession",
      from: 30,
      to: 36,
      summary:
        "Lady Audley sets fire to the Castle Inn, where Robert is staying with the blackmailer Luke Marks. Robert survives and confronts her. She confesses that she was George's wife and says she killed him, pleading madness.",
      points: [
        "Desperation leads to violence.",
        "The confession changes the reader's judgment.",
        "Madness is offered as an explanation.",
      ],
    },
    {
      title: "Punishment and peace",
      from: 37,
      to: 41,
      summary:
        "A doctor arranges for Lady Audley to be shut in a maison de santé in Belgium. The dying Luke reveals that George survived the fall into the well. George returns; Robert marries Clara, and news comes that 'Madame Taylor' has died.",
      points: [
        "The family avoids a public trial.",
        "George is alive.",
        "The ending restores order at a price.",
      ],
    },
  ],
  quiz: [
    {
      question: "What work did Lucy Graham do before marrying Sir Michael?",
      options: ["Governess", "Nurse", "Actress"],
      answer: 0,
      page: 4,
      proof: `as a *governess* in the family of a surgeon`,
    },
    {
      question: "How old is Sir Michael Audley at the start?",
      options: ["Thirty-six", "Fifty-six", "Seventy"],
      answer: 1,
      page: 3,
      proof: `Sir Michael Audley was *fifty-six years of age*`,
    },
    {
      question: "What stands half hidden at the end of the lime-tree walk?",
      options: ["A chapel", "A statue", "An old well"],
      answer: 2,
      page: 3,
      proof: `stood the rusty wheel of that *old well*`,
    },
    {
      question: "What is Robert Audley supposed to be?",
      options: ["A barrister", "A doctor", "A soldier"],
      answer: 0,
      page: 19,
      proof: `Robert Audley was supposed to be a *barrister*`,
    },
    {
      question: "Where has George Talboys been searching for gold?",
      options: ["California", "Australia", "India"],
      answer: 1,
      page: 13,
      proof: `talk of the *Australian gold-diggings*`,
    },
    {
      question: "Where did the announced Helen Talboys die?",
      options: ["At Audley Court", "In London", "At Ventnor"],
      answer: 2,
      page: 22,
      proof: `at *Ventnor*, Isle of Wight, Helen Talboys, aged 22`,
    },
    {
      question: "Who is Lady Audley's maid?",
      options: ["Phoebe", "Alicia", "Clara"],
      answer: 0,
      page: 16,
      proof: `a simple country girl, called *Phoebe*`,
    },
    {
      question: "What kind of painter made the portrait of Lady Audley?",
      options: ["An Impressionist", "A pre-Raphaelite", "A Dutch master"],
      answer: 1,
      page: 43,
      proof: `No one but a *pre-Raphaelite* would have so exaggerated`,
    },
    {
      question: "What did the portrait give my lady the aspect of?",
      options: ["A saint", "A child", "A beautiful fiend"],
      answer: 2,
      page: 43,
      proof: `something of the aspect of a *beautiful fiend*`,
    },
    {
      question: "What does Lady Audley tell Robert he has conquered?",
      options: ["A mad woman", "A queen", "A liar"],
      answer: 0,
      page: 206,
      proof: `You have conquered—a *MAD WOMAN!*`,
    },
    {
      question: "What reason does she give for killing George?",
      options: ["Money", "Because she is mad", "Jealousy"],
      answer: 1,
      page: 207,
      proof: `I killed him because *I AM MAD!*`,
    },
    {
      question: "Where is Lady Audley sent?",
      options: ["A London prison", "Australia", "A maison de santé in Belgium"],
      answer: 2,
      page: 227,
      proof: `excellent *maison de santé* in`,
    },
    {
      question: "In which town is that house?",
      options: ["Villebrumeuse", "Brompton", "Southampton"],
      answer: 0,
      page: 227,
      proof: `the town of *Villebrumeuse*`,
    },
    {
      question: "What does she say Robert has brought her to?",
      options: ["A new life", "A living grave", "A trial"],
      answer: 1,
      page: 232,
      proof: `have brought me to a *living grave*`,
    },
    {
      question: "What does Robert cry when he learns the truth from Luke?",
      options: ["George is dead!", "I am ruined!", "George Talboys is alive!"],
      answer: 2,
      page: 246,
      proof: `*George Talboys is alive!*`,
    },
    {
      question: "Where did George go instead of returning to Australia?",
      options: ["New York", "Paris", "Calcutta"],
      answer: 0,
      page: 257,
      proof: `had gone to *New York*`,
    },
    {
      question: "Who is George's sister?",
      options: ["Alicia", "Clara", "Phoebe"],
      answer: 1,
      page: 115,
      proof: `Miss *Clara Talboys*, Mr. Robert`,
    },
    {
      question: "Under what name is Lady Audley's death announced?",
      options: ["Lucy Graham", "Helen Maldon", "Madame Taylor"],
      answer: 2,
      page: 258,
      proof: `to announce the death of a certain *Madame Taylor*`,
    },
    {
      question: "What hangs before the portrait at the end?",
      options: ["A curtain", "A wreath", "A mirror"],
      answer: 0,
      page: 258,
      proof: `*A curtain hangs* before the pre-Raphaelite`,
    },
    {
      question: "When does Luke Marks die?",
      options: ["At dawn", "At five in the afternoon", "At midnight"],
      answer: 1,
      page: 252,
      proof: `Luke Marks had died at *five o'clock* that afternoon`,
    },
  ],
  quotes: [
    { start: "No one knew anything of her,", end: "except that she came in answer to an advertisement", page: 4, theme: "Identity", use: "For the mystery around Lucy from the start." },
    { start: "It was so like,", end: "and yet so unlike.", page: 43, theme: "Appearance", use: "For the portrait and the face behind it." },
    { start: "You have used your cool, calculating, frigid, luminous intellect", end: "to a noble purpose.", page: 206, theme: "Justice", use: "For her irony against Robert." },
    { start: "I killed him because I AM MAD!", end: "because my intellect is a little way upon the wrong side", page: 207, theme: "Madness", use: "For the confession." },
    { start: "my mind, never properly balanced,", end: "utterly lost its balance,", page: 207, theme: "Madness", use: "For her own account of the act." },
    { start: "you have used your power basely and cruelly,", end: "and have brought me to a living grave.", page: 232, theme: "Punishment", use: "For her confinement." },
    { start: "I have done that which I thought just to others", end: "and merciful to you,", page: 232, theme: "Justice", use: "For Robert's defence of his choice." },
    { start: "for having smuggled this guilty woman", end: "out of the reach of justice,", page: 253, theme: "Law", use: "For the question of a private sentence." },
    { start: "I yearned for the strong grasp of your hand, Bob;", end: "the friendly touch of the hand which had guided me", page: 258, theme: "Friendship", use: "For the bond that drives the plot." },
    { start: "A curtain hangs before the pre-Raphaelite", end: "portrait;", page: 258, theme: "Memory", use: "For the last image of Lady Audley." },
  ],
  oral: [
    {
      question: "Is Lady Audley mad or calculating?",
      hints: [
        { label: "Secret", text: "She hides her past with care.", page: 4 },
        { label: "Portrait", text: "The painter sees something hard.", page: 43 },
        { label: "Confession", text: "She pleads madness.", page: 207 },
      ],
    },
    {
      question: "How does Robert change?",
      hints: [
        { label: "Idle", text: "A barrister without briefs.", page: 20 },
        { label: "Duty", text: "He pursues the truth.", page: 144 },
        { label: "Settled", text: "He works and has a family.", page: 258 },
      ],
    },
    {
      question: "Is justice done?",
      hints: [
        { label: "Sentence", text: "A house abroad instead of a court.", page: 228 },
        { label: "Protest", text: "She calls it a living grave.", page: 232 },
        { label: "Objection", text: "Mr. Talboys would have acted otherwise.", page: 253 },
      ],
    },
  ],
  sheet: {
    story:
      "A young governess becomes Lady Audley. When George Talboys disappears, his friend Robert investigates and uncovers that she is George's supposedly dead wife. She confesses, is shut away abroad, and George proves to be alive.",
    people: [
      { name: "Lucy, Lady Audley", text: "once Helen Talboys" },
      { name: "Sir Michael Audley", text: "her husband" },
      { name: "Robert Audley", text: "his nephew, a barrister" },
      { name: "George Talboys", text: "Robert's friend" },
      { name: "Clara Talboys", text: "George's sister" },
      { name: "Alicia Audley", text: "Sir Michael's daughter" },
      { name: "Phoebe and Luke Marks", text: "her maid and the maid's husband" },
    ],
    themes: [
      { name: "Secrets and identity", text: "several names for one woman" },
      { name: "Appearance", text: "beauty that deceives" },
      { name: "Women and marriage", text: "security and its price" },
      { name: "Madness and justice", text: "who decides?" },
    ],
    quotes: [1, 3, 5, 6, 9],
    passages: [
      { name: "The old well", page: 3 },
      { name: "The portrait", page: 43 },
      { name: "The confession", page: 207 },
      { name: "At peace", page: 258 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Mary Elizabeth Braddon published the novel in 1862; it was a great success.",
          "It belongs to the 'sensation novel', which places crime and secrets inside respectable homes.",
          "Marriage law and the narrow choices open to poor women form its background.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "A detective plot: the reader suspects before Robert has proof.",
          "Short chapters often end on tension, suited to serial publication.",
          "The final chapter settles each fate.",
        ],
      },
      {
        title: "Images",
        paragraphs: [
          "The well and the lime walk suggest what lies beneath a beautiful estate.",
          "The portrait reveals what the face hides.",
          "Fire marks the peak of the crisis.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Lady Audley is a criminal and also a woman who fears poverty.",
          "Robert moves from idleness to resolve.",
          "Clara is firm and loyal.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Feminist critics ask whether 'madness' is a diagnosis or a way to silence a woman.",
          "The novel is a source for later detective fiction.",
          "Its ending protects family honour outside the courts.",
        ],
      },
    ],
    passages: [
      {
        title: "A quiet estate",
        page: 3,
        quote: "half buried among the tangled branches and the neglected weeds",
        comment:
          "The description prepares a secret: the old well is shown long before it matters.",
      },
      {
        title: "The portrait",
        page: 43,
        quote: "It was as if you had burned strange-colored fires before my lady's face",
        comment:
          "Art makes visible a hidden side; the image of fire anticipates later events.",
      },
      {
        title: "The confession",
        page: 207,
        quote: "that narrow boundary-line between sanity and insanity",
        comment:
          "She draws the line herself. The reader must decide how far to believe her.",
      },
      {
        title: "After",
        page: 258,
        quote: "people admire my lady's rooms, and ask many questions about the pretty, fair-haired woman who died abroad",
        comment:
          "A life becomes a curiosity. The calm ending leaves an uneasy trace.",
      },
    ],
    questions: [
      {
        question: "Is Lady Audley a villain?",
        plan: [
          "Her acts are serious and deliberate.",
          "Poverty and abandonment explain her fear.",
          "The label of madness complicates judgment.",
        ],
      },
      {
        question: "What makes this a sensation novel?",
        plan: [
          "Crime in a noble house.",
          "Secrets, false identity, fire.",
          "An amateur detective.",
        ],
      },
      {
        question: "Is the ending fair?",
        plan: [
          "Order returns for the Audleys and Talboys.",
          "Lady Audley has no trial.",
          "Who holds the power to decide?",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
