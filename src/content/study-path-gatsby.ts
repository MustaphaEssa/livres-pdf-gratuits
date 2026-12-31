import type { StudyPath } from "./study-paths";

export const THE_GREAT_GATSBY: StudyPath = {
  lang: "en",
  bookSlug: "the-great-gatsby-f-scott-fitzgerald",
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925,
  exam: "Leaving Certificate English 2027 (Ireland)",
  theme: "A novel on the Irish prescribed list",
  source: {
    label: "Prescribed Material for Leaving Certificate English 2027",
    url: "https://curriculumonline.ie/getmedia/ee4aa8b9-06c6-4091-974b-ea444dbae0af/Prescribed-Material-for-the-Leaving-Certificate-English-Examination-2027.pdf",
  },
  metaTitle: "The Great Gatsby revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for The Great Gatsby: a chapter-by-chapter reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the novel chapter by chapter, check that you have understood it and practise for your essay. Every answer takes you to the right page.",
  unit: { one: "Chapter", many: "Chapters" },
  unitNames: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"],
  chapterPages: [2, 12, 20, 31, 42, 50, 58, 78, 86],
  lastPage: 96,
  parts: [
    {
      title: "East Egg and the valley of ashes",
      units: [1, 2],
      summary:
        "In 1922, Nick Carraway rents a house at West Egg, next to the mansion of a certain Gatsby. He dines with his cousin Daisy and her rich husband Tom Buchanan, who has a mistress, Myrtle Wilson, wife of a garage owner. Nick follows Tom and Myrtle to a drunken party in New York.",
      points: [
        "Nick is both a witness and a participant.",
        "The green light appears at the end of chapter I.",
        "The valley of ashes and the eyes of Doctor Eckleburg contrast with the wealth of the Eggs.",
      ],
    },
    {
      title: "Gatsby's parties",
      units: [3, 4],
      summary:
        "Nick is invited to one of Gatsby's huge parties and meets his host, about whom wild rumours circulate. Gatsby tells him a glorious life story and introduces him to Meyer Wolfshiem, a gambler. Jordan Baker reveals that Gatsby and Daisy were in love five years earlier.",
      points: [
        "Guests enjoy the party without knowing the host.",
        "Gatsby's story sounds invented, yet he shows proof.",
        "The mansion was bought to be near Daisy.",
      ],
    },
    {
      title: "The reunion",
      units: [5, 6],
      summary:
        "Nick invites Daisy to tea and Gatsby sees her again. She visits his house and weeps over his shirts. We learn that Gatsby was born James Gatz and invented himself after meeting the millionaire Dan Cody. Daisy does not enjoy his party, but Gatsby is sure that the past can be repeated.",
      points: [
        "The dream is greater than the real Daisy.",
        "Gatsby's past is told to correct the rumours.",
        "Tom begins to investigate him.",
      ],
    },
    {
      title: "The hottest day",
      units: [7],
      summary:
        "Tom understands that Daisy loves Gatsby. At the Plaza Hotel the two men fight for her; Tom exposes Gatsby's illegal business and Daisy cannot say that she never loved her husband. On the way home, Gatsby's car kills Myrtle. Daisy was driving.",
      points: [
        "Money and birth separate Tom from Gatsby.",
        "The dream breaks before the accident.",
        "Gatsby is ready to take the blame.",
      ],
    },
    {
      title: "Death and return",
      units: [8, 9],
      summary:
        "George Wilson, sure that the driver of the car was his wife's lover, shoots Gatsby in his pool and kills himself. Daisy and Tom leave. Almost no one comes to the funeral, apart from Gatsby's father. Nick goes back to the Middle West.",
      points: [
        "Those who enjoyed Gatsby's parties abandon him.",
        "Tom told Wilson who owned the car.",
        "The last page widens the story to America's dream.",
      ],
    },
  ],
  quiz: [
    {
      question: "Who tells the story?",
      options: ["Nick Carraway", "Jay Gatsby", "Tom Buchanan"],
      answer: 0,
      page: 6,
      proof: `“What you doing, *Nick*?” “I’m a bond man.”`,
    },
    {
      question: "Where does Nick live?",
      options: ["East Egg", "West Egg", "Chicago"],
      answer: 1,
      page: 4,
      proof: `I lived at *West Egg*`,
    },
    {
      question: "What does Daisy hope her daughter will be?",
      options: ["A scholar", "A champion", "A beautiful little fool"],
      answer: 2,
      page: 10,
      proof: `*a beautiful little fool.*`,
    },
    {
      question: "What does Gatsby stretch his arms toward?",
      options: ["A green light", "The moon", "A passing boat"],
      answer: 0,
      page: 12,
      proof: `nothing except a single *green light*, minute and far away`,
    },
    {
      question: "What watches over the valley of ashes?",
      options: ["A church clock", "The eyes of Doctor T. J. Eckleburg", "A statue"],
      answer: 1,
      page: 13,
      proof: `you perceive, after a moment, *the eyes of Doctor T. J. Eckleburg.*`,
    },
    {
      question: "What is Tom's reaction when Myrtle repeats Daisy's name?",
      options: ["He leaves the room", "He laughs", "He breaks her nose"],
      answer: 2,
      page: 20,
      proof: `Tom Buchanan *broke her nose* with his open hand.`,
    },
    {
      question: "What surprises the man with owl-eyed spectacles in the library?",
      options: ["The books are real", "The books are gone", "The books are in German"],
      answer: 0,
      page: 24,
      proof: `“Absolutely real—*have pages and everything.*`,
    },
    {
      question: "Which expression does Gatsby often use?",
      options: ["My friend", "Old sport", "Dear chap"],
      answer: 1,
      page: 25,
      proof: `“Want to go with me, *old sport*?`,
    },
    {
      question: "Who is Meyer Wolfshiem?",
      options: ["A lawyer", "Gatsby's uncle", "A gambler"],
      answer: 2,
      page: 38,
      proof: `“Meyer Wolfshiem? No, *he’s a gambler.*”`,
    },
    {
      question: "Why did Gatsby buy his house?",
      options: ["To be across the bay from Daisy", "To be near New York", "To please Wolfshiem"],
      answer: 0,
      page: 41,
      proof: `“Gatsby bought that house so that *Daisy would be just across the bay.*”`,
    },
    {
      question: "What makes Daisy cry at Gatsby's house?",
      options: ["A letter", "His beautiful shirts", "A photograph"],
      answer: 1,
      page: 48,
      proof: `“They’re such *beautiful shirts*,” she sobbed`,
    },
    {
      question: "What was Gatsby's real name?",
      options: ["Jay Cody", "James Carraway", "James Gatz"],
      answer: 2,
      page: 51,
      proof: `*James Gatz*—that was really, or at least legally, his name.`,
    },
    {
      question: "What does Gatsby answer when Nick says the past cannot be repeated?",
      options: ["Of course you can", "I know that", "Only in dreams"],
      answer: 0,
      page: 58,
      proof: `“Can’t repeat the past?” he cried incredulously. “*Why of course you can!*”`,
    },
    {
      question: "What does Gatsby say Daisy's voice is full of?",
      options: ["Music", "Money", "Sadness"],
      answer: 1,
      page: 63,
      proof: `“Her voice is *full of money*,” he said suddenly.`,
    },
    {
      question: "How long did Gatsby study at Oxford, by his own account?",
      options: ["Four years", "One week", "Five months"],
      answer: 2,
      page: 68,
      proof: `I only stayed *five months.*`,
    },
    {
      question: "What did Gatsby's drugstores sell, according to Tom?",
      options: ["Grain alcohol", "Stolen jewels", "Forged books"],
      answer: 0,
      page: 71,
      proof: `sold *grain alcohol* over the counter`,
    },
    {
      question: "Who was driving the car that killed Myrtle?",
      options: ["Gatsby", "Daisy", "Tom"],
      answer: 1,
      page: 77,
      proof: `“*Was Daisy driving?*” “Yes,” he said after a moment`,
    },
    {
      question: "What did Michaelis find in Wilson's drawer?",
      options: ["A photograph", "A letter", "A dog-leash"],
      answer: 2,
      page: 84,
      proof: `a small, expensive *dog-leash*`,
    },
    {
      question: "Where is Gatsby when he is killed?",
      options: ["In his swimming pool", "In his library", "In his car"],
      answer: 0,
      page: 86,
      proof: `the laden mattress moved irregularly down *the pool.*`,
    },
    {
      question: "What did Tom tell Wilson?",
      options: ["That Daisy had left", "Who owned the car", "That Myrtle was alive"],
      answer: 1,
      page: 95,
      proof: `if I hadn’t told him *who owned the car.*`,
    },
  ],
  quotes: [
    { start: "just remember that all the people in this world", end: "haven’t had the advantages that you’ve had.", page: 2, theme: "Judgement", use: "For Nick's position as narrator." },
    { start: "I hope she’ll be a fool—", end: "that’s the best thing a girl can be in this world, a beautiful little fool.", page: 10, theme: "Women", use: "For Daisy's bitterness and the place of women." },
    { start: "a fantastic farm where ashes grow like wheat", end: "into ridges and hills and grotesque gardens", page: 12, theme: "Class", use: "For the cost of the wealth enjoyed elsewhere." },
    { start: "I was within and without,", end: "simultaneously enchanted and repelled by the inexhaustible variety of life.", page: 19, theme: "Judgement", use: "For Nick's double attitude." },
    { start: "Why of course", end: "you can!", page: 58, theme: "The past", use: "For the heart of Gatsby's dream." },
    { start: "No amount of fire or freshness can challenge", end: "what a man can store up in his ghostly heart.", page: 50, theme: "Illusion", use: "For the gap between Daisy and the dream of Daisy." },
    { start: "Her voice is", end: "full of money", page: 63, theme: "Money", use: "For the link between love and wealth." },
    { start: "You’re worth the whole damn bunch", end: "put together.", page: 82, theme: "Judgement", use: "For Nick's final verdict on Gatsby." },
    { start: "They were careless people, Tom and Daisy—", end: "they smashed up things and creatures", page: 95, theme: "Class", use: "For the irresponsibility of the very rich." },
    { start: "So we beat on, boats against the current,", end: "borne back ceaselessly into the past.", page: 96, theme: "The past", use: "For the meaning of the ending." },
  ],
  oral: [
    {
      question: "Is Gatsby great?",
      hints: [
        { label: "Hope", text: "Nick admires his gift for hope.", page: 2 },
        { label: "Fraud", text: "His wealth comes from illegal business.", page: 71 },
        { label: "Loyalty", text: "He waits outside to protect Daisy.", page: 77 },
      ],
    },
    {
      question: "How does the novel present social class?",
      hints: [
        { label: "Old money", text: "Tom's polo ponies and mansion.", page: 4 },
        { label: "Poverty", text: "The valley of ashes and the garage.", page: 13 },
        { label: "Contempt", text: "Tom calls Gatsby a nobody.", page: 69 },
      ],
    },
    {
      question: "What is the role of Nick?",
      hints: [
        { label: "Reserve", text: "He says he reserves judgement.", page: 2 },
        { label: "Go-between", text: "He arranges the tea.", page: 43 },
        { label: "Judge", text: "He refuses at first to shake Tom's hand.", page: 95 },
      ],
    },
    {
      question: "What becomes of the American Dream?",
      hints: [
        { label: "Self-invention", text: "James Gatz becomes Jay Gatsby.", page: 51 },
        { label: "Discipline", text: "The schedule written by the boy.", page: 92 },
        { label: "Loss", text: "The dream was already behind him.", page: 96 },
      ],
    },
  ],
  sheet: {
    story:
      "Nick Carraway tells how his neighbour Gatsby, a mysterious millionaire, tries to win back Daisy, now married to Tom Buchanan. The dream collapses in a New York hotel; Daisy runs over Tom's mistress with Gatsby's car, and her husband lets Wilson believe Gatsby is guilty. Wilson kills him.",
    people: [
      { name: "Nick Carraway", text: "the narrator, Daisy's cousin" },
      { name: "Jay Gatsby", text: "born James Gatz, a self-made millionaire" },
      { name: "Daisy Buchanan", text: "the woman Gatsby loves" },
      { name: "Tom Buchanan", text: "her rich and brutal husband" },
      { name: "Jordan Baker", text: "a golfer, Daisy's friend" },
      { name: "Myrtle and George Wilson", text: "Tom's mistress and her husband" },
      { name: "Meyer Wolfshiem", text: "a gambler, Gatsby's associate" },
    ],
    themes: [
      { name: "The American Dream", text: "self-invention and disillusion" },
      { name: "The past", text: "the wish to begin again" },
      { name: "Money and class", text: "old wealth, new wealth, no wealth" },
      { name: "Carelessness", text: "who pays for the damage" },
    ],
    quotes: [4, 6, 7, 8, 9],
    passages: [
      { name: "The green light", page: 12 },
      { name: "The shirts", page: 48 },
      { name: "The scene at the Plaza", page: 69 },
      { name: "The last page", page: 96 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Fitzgerald published the novel in 1925, in the middle of what he called the Jazz Age.",
          "Prohibition banned the sale of alcohol from 1920 to 1933: bootleggers made fortunes.",
          "The First World War is recent: Nick and Gatsby both served in it.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Nine chapters; Gatsby appears in person only in the third.",
          "Chapter VII is the climax: heat, confrontation and death.",
          "Gatsby's past is revealed in pieces, out of order, as Nick gathers it.",
        ],
      },
      {
        title: "Images and style",
        paragraphs: [
          "Colours carry meaning: the green light, the white dresses, the yellow car.",
          "Light and music fill the parties; dust and ash fill the garage.",
          "Nick's lyrical sentences contrast with the flat talk of the guests.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Gatsby is both a fraud and an idealist.",
          "Daisy charms and suffers, yet chooses safety.",
          "Tom defends a \"civilization\" that he betrays himself.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Nick calls himself honest, but he hides Daisy's guilt and admires a criminal: is he reliable?",
          "Critics read the novel as a criticism of the American Dream, and also as a lament for it.",
          "The last lines move from one man to the first sailors who saw the continent.",
        ],
      },
    ],
    passages: [
      {
        title: "The party begins",
        page: 21,
        quote: "In his blue gardens men and girls came and went like moths",
        comment:
          "The comparison makes the guests beautiful and empty: drawn to light, they do not stay.",
      },
      {
        title: "Gatsby's smile",
        page: 25,
        quote: "It was one of those rare smiles with a quality of eternal reassurance in it",
        comment:
          "The first meeting shows Gatsby's charm. The smile gives each person the image they wish for.",
      },
      {
        title: "Son of God",
        page: 51,
        quote: "Jay Gatsby of West Egg, Long Island, sprang from his Platonic conception of himself.",
        comment:
          "Gatsby is his own creation. The grandeur of the phrase sits beside the word \"meretricious\" a little further on.",
      },
      {
        title: "The pool",
        page: 86,
        quote: "A new world, material without being real, where poor ghosts, breathing dreams like air, drifted fortuitously about",
        comment:
          "Nick imagines Gatsby's last thoughts: without the dream, the world loses its reality.",
      },
    ],
    questions: [
      {
        question: "Is The Great Gatsby a love story?",
        plan: [
          "Gatsby organises his whole life around Daisy.",
          "What he loves is also a past and a social world.",
          "The novel uses love to question money and self-invention.",
        ],
      },
      {
        question: "Who is responsible for Gatsby's death?",
        plan: [
          "Wilson fires, out of grief and error.",
          "Tom directs him, and Daisy lets Gatsby take the blame.",
          "Gatsby's refusal to leave and his dream also play a part.",
        ],
      },
      {
        question: "Why does Fitzgerald use Nick as narrator?",
        plan: [
          "A witness close to all the characters.",
          "A judgement that changes: scorn and admiration together.",
          "Distance that keeps Gatsby mysterious and lets the ending become reflective.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
