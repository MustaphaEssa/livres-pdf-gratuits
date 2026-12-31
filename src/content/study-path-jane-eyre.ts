import type { StudyPath } from "./study-paths";

export const JANE_EYRE: StudyPath = {
  lang: "en",
  bookSlug: "jane-eyre-an-autobiography-charlotte-bronte",
  title: "Jane Eyre",
  author: "Charlotte Brontë",
  year: 1847,
  exam: "VCE Literature (Victoria, Australia)",
  theme: "A novel studied for VCE Literature",
  metaTitle: "Jane Eyre revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Charlotte Brontë's Jane Eyre: a chapter-by-chapter reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the novel chapter by chapter, check that you have understood it and practise for your essay. Every answer takes you to the right page.",
  unit: { one: "Chapter", many: "Chapters" },
  unitNames: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX", "XXXI", "XXXII", "XXXIII", "XXXIV", "XXXV", "XXXVI", "XXXVII", "XXXVIII"],
  chapterPages: [3, 7, 11, 17, 27, 36, 41, 46, 52, 57, 64, 75, 81, 89, 98, 106, 112, 125, 135, 143, 154, 169, 173, 180, 193, 201, 208, 225, 237, 245, 251, 256, 264, 273, 287, 295, 301, 316],
  lastPage: 319,
  parts: [
    {
      title: "Gateshead and Lowood",
      from: 1,
      to: 10,
      summary:
        "Jane, an orphan, is mistreated in the house of her aunt, Mrs. Reed, and locked in the red-room. Sent to Lowood school, run harshly by Mr. Brocklehurst, she finds friendship with Helen Burns, who dies, and affection from Miss Temple. Eight years later she advertises for a post as governess.",
      points: [
        "A child rebels against injustice.",
        "Helen teaches patience and faith.",
        "Jane longs for freedom and change.",
      ],
    },
    {
      title: "Thornfield",
      from: 11,
      to: 21,
      summary:
        "At Thornfield Hall Jane teaches Adèle and meets the master, Mr. Rochester. Strange laughter and a fire in the night suggest a secret. Jane comes to love Rochester, while guests arrive and Miss Ingram seems to be his choice.",
      points: [
        "Conversation makes master and governess equals in mind.",
        "Mystery grows in the upper storey.",
        "Rank stands between them.",
      ],
    },
    {
      title: "The proposal and the secret",
      from: 22,
      to: 27,
      summary:
        "Rochester proposes and Jane accepts. At the altar, a lawyer reveals that he already has a wife, Bertha Mason, confined at Thornfield. Jane refuses to be his mistress and leaves at night.",
      points: [
        "Jane claims equality.",
        "The hidden wife overturns everything.",
        "Self-respect wins over desire.",
      ],
    },
    {
      title: "Moor House",
      from: 28,
      to: 35,
      summary:
        "Destitute, Jane is taken in by St. John Rivers and his sisters and becomes a village schoolmistress. She inherits twenty thousand pounds, discovers the Rivers are her cousins and shares it. St. John asks her to marry him and go to India as a missionary; she hears Rochester's voice calling her.",
      points: [
        "Money brings independence.",
        "Duty without love tempts her.",
        "A voice calls her back.",
      ],
    },
    {
      title: "Return",
      from: 36,
      to: 38,
      summary:
        "Thornfield is a burnt ruin. Bertha died in the fire; Rochester, blinded and maimed trying to save her, lives at Ferndean. Jane goes to him and marries him. He later recovers some sight and sees their son.",
      points: [
        "Jane returns as an independent woman.",
        "The marriage is now between equals.",
        "The ending also remembers St. John.",
      ],
    },
  ],
  quiz: [
    {
      question: "What could not be done on the first day of the story?",
      options: ["Take a walk", "Light a fire", "Read a book"],
      answer: 0,
      page: 4,
      proof: `There was *no possibility of taking a walk* that day.`,
    },
    {
      question: "Where is Jane locked up as a punishment?",
      options: ["The cellar", "The red-room", "The attic"],
      answer: 1,
      page: 7,
      proof: `“Take her away to the *red-room*, and lock her in there.”`,
    },
    {
      question: "Who is the director of Lowood school?",
      options: ["Mr. Lloyd", "Mr. Mason", "Mr. Brocklehurst"],
      answer: 2,
      page: 22,
      proof: `impose on *Mr. Brocklehurst*`,
    },
    {
      question: "What word is on Helen's gravestone?",
      options: ["Resurgam", "Amen", "Pax"],
      answer: 0,
      page: 57,
      proof: `and the word “*Resurgam*.”`,
    },
    {
      question: "What does Jane pray for when she longs to leave Lowood?",
      options: ["Riches", "Liberty", "A husband"],
      answer: 1,
      page: 59,
      proof: `I desired *liberty*; for liberty I gasped`,
    },
    {
      question: "Who is Adèle's mother?",
      options: ["Mrs. Fairfax", "Blanche Ingram", "Céline Varens"],
      answer: 2,
      page: 98,
      proof: `the daughter of a French opera-dancer, *Céline Varens*`,
    },
    {
      question: "What does Jane say she has as much of as Rochester?",
      options: ["Soul", "Money", "Rank"],
      answer: 0,
      page: 177,
      proof: `I have as much *soul* as you`,
    },
    {
      question: "What does Jane say she is not, when Rochester holds her back?",
      options: ["A child", "A bird", "A servant"],
      answer: 1,
      page: 178,
      proof: `“I am no *bird*; and no net ensnares me`,
    },
    {
      question: "Who tore Jane's wedding veil, as Rochester and Jane then learn?",
      options: ["A servant", "Adèle", "A figure Jane likens to a vampire"],
      answer: 2,
      page: 199,
      proof: `“Of the foul German spectre—*the Vampyre*.”`,
    },
    {
      question: "What is the name of Rochester's wife?",
      options: ["Bertha Mason", "Antoinetta Rivers", "Blanche Ingram"],
      answer: 0,
      page: 205,
      proof: `my wife, whom I married fifteen years ago,—*Bertha Mason* by name`,
    },
    {
      question: "Who does Jane say cares for her when tempted to stay?",
      options: ["God alone", "She herself", "Mrs. Fairfax"],
      answer: 1,
      page: 222,
      proof: `“_I_ *care for myself*.`,
    },
    {
      question: "What did Jane die of, according to a false report?",
      options: ["A fall", "A fire", "Typhus fever"],
      answer: 2,
      page: 168,
      proof: `she had died of *typhus fever*`,
    },
    {
      question: "How much does Jane inherit?",
      options: ["Twenty thousand pounds", "Five hundred pounds", "A house in Jamaica"],
      answer: 0,
      page: 268,
      proof: `*twenty thousand pounds*, I think they say`,
    },
    {
      question: "What work does St. John want Jane to share with him?",
      options: ["Teaching in London", "A missionary's life", "Farming"],
      answer: 1,
      page: 282,
      proof: `intended you for a *missionary’s wife*`,
    },
    {
      question: "What does the voice cry that calls Jane back?",
      options: ["Come home", "Help me", "Jane! Jane! Jane!"],
      answer: 2,
      page: 294,
      proof: `“*Jane! Jane! Jane!*”—nothing more.`,
    },
    {
      question: "What does Jane tell Rochester she now is?",
      options: ["An independent woman", "A governess", "A missionary"],
      answer: 0,
      page: 305,
      proof: `I am *an independent woman* now.`,
    },
    {
      question: "What was the result of the fire for Rochester's sight?",
      options: ["Nothing", "One eye was knocked out", "He lost only his hearing"],
      answer: 1,
      page: 301,
      proof: `but *one eye was knocked out*`,
    },
    {
      question: "How does the last chapter begin?",
      options: ["Reader, I left him.", "Dear reader, adieu.", "Reader, I married him."],
      answer: 2,
      page: 316,
      proof: `*Reader, I married him.*`,
    },
    {
      question: "How long has Jane been married when she concludes?",
      options: ["Ten years", "One year", "Thirty years"],
      answer: 0,
      page: 317,
      proof: `I have now been married *ten years*.`,
    },
    {
      question: "Whom does Jane address as 'Gentle reader'?",
      options: ["Rochester", "The reader", "St. John"],
      answer: 1,
      page: 225,
      proof: `*Gentle reader*, may you never feel`,
    },
  ],
  quotes: [
    { start: "“Unjust!—unjust!” said my reason,", end: "forced by the agonising stimulus into precocious though transitory power", page: 9, theme: "Injustice", use: "For the child's rebellion." },
    { start: "I desired liberty; for liberty I gasped;", end: "for liberty I uttered a prayer", page: 59, theme: "Freedom", use: "For Jane's wish to move on." },
    { start: "Do you think, because I am poor, obscure, plain, and little,", end: "I am soulless and heartless?", page: 177, theme: "Equality", use: "For Jane's claim against rank." },
    { start: "it is my spirit that addresses your spirit;", end: "just as if both had passed through the grave, and we stood at God’s feet, equal,—as we are!", page: 177, theme: "Equality", use: "For equality before God." },
    { start: "I am no bird; and no net ensnares me;", end: "I am a free human being with an independent will,", page: 178, theme: "Freedom", use: "For the best-known statement of independence." },
    { start: "The more solitary, the more friendless,", end: "the more unsustained I am, the more I will respect myself.", page: 222, theme: "Self-respect", use: "For her refusal to stay." },
    { start: "Laws and principles are not for the times when there is no temptation:", end: "they are for such moments as this,", page: 222, theme: "Morality", use: "For Jane's conscience." },
    { start: "Gentle reader, may you never feel", end: "what I then felt!", page: 225, theme: "Narration", use: "For the direct address to the reader." },
    { start: "Reader, I married him.", end: "A quiet wedding we had", page: 316, theme: "Marriage", use: "For the ending and Jane's own voice." },
    { start: "I am my husband’s life", end: "as fully as he is mine.", page: 317, theme: "Marriage", use: "For a union of equals." },
  ],
  oral: [
    {
      question: "How does Jane fight for equality?",
      hints: [
        { label: "Child", text: "She cries out against injustice.", page: 9 },
        { label: "Love", text: "She claims as much soul as Rochester.", page: 177 },
        { label: "Return", text: "She comes back independent.", page: 305 },
      ],
    },
    {
      question: "Why does Jane leave Thornfield?",
      hints: [
        { label: "Secret", text: "Rochester already has a wife.", page: 205 },
        { label: "Self", text: "She will respect herself.", page: 222 },
        { label: "Law", text: "Principles are for moments of temptation.", page: 222 },
      ],
    },
    {
      question: "Why does she refuse St. John?",
      hints: [
        { label: "Offer", text: "A missionary's wife.", page: 282 },
        { label: "Love", text: "She would go as fellow-worker, not as wife.", page: 286 },
        { label: "Call", text: "Rochester's voice.", page: 294 },
      ],
    },
  ],
  sheet: {
    story:
      "An orphan, Jane Eyre, grows up in hardship, becomes a governess and loves her master, Rochester. Learning that he has a living wife, she leaves. After gaining a family and a fortune, she returns to find him injured and marries him.",
    people: [
      { name: "Jane Eyre", text: "narrator and heroine" },
      { name: "Edward Rochester", text: "master of Thornfield" },
      { name: "Bertha Mason", text: "his wife" },
      { name: "Mrs. Reed", text: "Jane's aunt" },
      { name: "Helen Burns", text: "her friend at Lowood" },
      { name: "St. John Rivers", text: "a clergyman, Jane's cousin" },
      { name: "Adèle Varens", text: "Jane's pupil" },
    ],
    themes: [
      { name: "Equality", text: "class and gender" },
      { name: "Freedom", text: "from dependence" },
      { name: "Conscience", text: "principle against passion" },
      { name: "Fire and cold", text: "Rochester and St. John" },
    ],
    quotes: [0, 2, 4, 5, 8],
    passages: [
      { name: "The red-room", page: 7 },
      { name: "The declaration in the garden", page: 177 },
      { name: "The refusal", page: 222 },
      { name: "The conclusion", page: 316 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Charlotte Brontë published the novel in 1847 under the pen name Currer Bell.",
          "A governess held an uncertain place, between family and servants.",
          "The harsh school recalls Brontë's own experience at Cowan Bridge.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Five places mark five stages: Gateshead, Lowood, Thornfield, Moor House and Ferndean.",
          "An adult Jane tells the story of her younger self.",
          "The book is a novel of formation with Gothic episodes.",
        ],
      },
      {
        title: "Images",
        paragraphs: [
          "Fire and red stand for passion and rebellion; ice and snow for restraint.",
          "Birds and nets speak of freedom and capture.",
          "Sight and blindness are tied to moral knowledge at the end.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Jane is both passionate and principled.",
          "Rochester is attractive and deceitful, then humbled.",
          "St. John is admirable and cold.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Feminist readings see Bertha as a double of Jane's anger.",
          "Postcolonial readings question how Bertha and Jamaica are shown; Jean Rhys rewrote her story in Wide Sargasso Sea.",
          "The last pages on India invite a discussion of duty and empire.",
        ],
      },
    ],
    passages: [
      {
        title: "The red-room",
        page: 8,
        quote: "The red-room was a square chamber, very seldom slept in",
        comment:
          "The plain description soon turns into terror: the room joins punishment, death and imagination.",
      },
      {
        title: "Spirit to spirit",
        page: 177,
        quote: "I am not talking to you now through the medium of custom, conventionalities, nor even of mortal flesh",
        comment:
          "Jane removes social forms in order to speak as an equal.",
      },
      {
        title: "Keeping the law",
        page: 222,
        quote: "I will keep the law given by God; sanctioned by man.",
        comment:
          "Short firm clauses answer the tempting voice. Self-respect is a decision, not a feeling.",
      },
      {
        title: "Equals",
        page: 317,
        quote: "No woman was ever nearer to her mate than I am",
        comment:
          "The ending presents closeness as fullness, after a story of exclusions.",
      },
    ],
    questions: [
      {
        question: "Is Jane Eyre a rebel?",
        plan: [
          "She rebels as a child and as a governess.",
          "She also holds firmly to moral law.",
          "Her rebellion seeks respect, not disorder.",
        ],
      },
      {
        question: "What is the role of Bertha?",
        plan: [
          "A plot secret that stops the marriage.",
          "A Gothic presence in the house.",
          "A figure that modern readers question.",
        ],
      },
      {
        question: "Is the ending satisfying?",
        plan: [
          "Jane returns by choice and with money.",
          "Rochester's injuries change the balance.",
          "St. John's fate offers another path.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
