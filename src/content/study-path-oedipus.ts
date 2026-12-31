import type { StudyPath } from "./study-paths";

export const OEDIPUS_THE_KING: StudyPath = {
  lang: "en",
  bookSlug: "plays-of-sophocles-oedipus-the-king-oedipus-at-colonus-antigone",
  title: "Oedipus the King",
  author: "Sophocles (translated by F. Storr)",
  year: -429,
  exam: "VCE Literature (Victoria, Australia)",
  theme: "A Greek tragedy on the VCE Literature text list",
  source: {
    label: "VCE Literature Text List 2027, VCAA",
    url: "https://www.vcaa.vic.edu.au/sites/default/files/2026-04/2027VCELiteratureTextList1.1.docx",
  },
  metaTitle: "Oedipus the King revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Sophocles' Oedipus the King: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the tragedy moment by moment, check that you have understood it and practise for your essay. Every answer takes you to the right page. The book also contains two other plays; this course covers Oedipus the King only.",
  unit: { one: "Moment", many: "Moments" },
  unitNames: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
  chapterPages: [2, 5, 6, 10, 13, 17, 20, 23, 25],
  lastPage: 27,
  parts: [
    {
      title: "Plague and proclamation",
      units: [1, 2],
      summary:
        "Thebes is struck by plague and the people beg Oedipus for help. Creon brings the answer of the oracle: the murderer of the former king, Laius, must be driven out. Oedipus promises to find him and curses him, whoever he may be.",
      points: [
        "Oedipus is loved as the man who once saved the city from the Sphinx.",
        "The audience already knows the story: every confident word sounds ironic.",
        "His curse will fall on himself.",
      ],
    },
    {
      title: "The prophet and the quarrel",
      units: [3, 4],
      summary:
        "The blind prophet Teiresias does not want to speak. Accused by Oedipus, he says that Oedipus is the murderer he is looking for. Oedipus suspects a plot by Creon and threatens him. Jocasta, the queen, stops the quarrel.",
      points: [
        "The man without eyes sees what the king cannot.",
        "Oedipus is quick to anger and quick to suspect.",
        "Creon answers with arguments and asks to be judged fairly.",
      ],
    },
    {
      title: "The three roads",
      units: [5],
      summary:
        "To calm him, Jocasta says that oracles can be wrong: Laius was to be killed by his son, but robbers killed him where three roads meet. These words frighten Oedipus: he once killed an old man at such a place, after leaving Corinth because of a terrible prophecy.",
      points: [
        "Words meant to reassure open the way to the truth.",
        "Oedipus clings to one detail: was it one man or several?",
        "He sends for the only survivor.",
      ],
    },
    {
      title: "The truth comes out",
      units: [6, 7],
      summary:
        "A messenger from Corinth announces the death of Polybus and, to free Oedipus from fear, reveals that he was not his real son: a shepherd gave him the child. Jocasta understands and begs him to stop. The old herdsman, forced to speak, confesses that the child was the son of Laius.",
      points: [
        "Good news turns into disaster.",
        "Jocasta sees the truth before Oedipus does.",
        "Oedipus insists on knowing who he is, at any price.",
      ],
    },
    {
      title: "Blindness and farewell",
      units: [8, 9],
      summary:
        "A servant reports that Jocasta has killed herself and that Oedipus has put out his own eyes with her brooches. He asks to be exiled and takes leave of his daughters. Creon, now ruler, leads him inside. The chorus warns that no one should be called happy before the end of life.",
      points: [
        "The violence happens off stage and is told.",
        "Oedipus accepts that his own hand struck the blow.",
        "The king who gave orders now has to ask and obey.",
      ],
    },
  ],
  quiz: [
    {
      question: "What disaster has struck Thebes at the start?",
      options: ["A plague and blight", "A foreign army", "A flood"],
      answer: 0,
      page: 3,
      proof: `the *God of Plague* Hath swooped upon our city`,
    },
    {
      question: "Whom did Oedipus send to consult the oracle?",
      options: ["Teiresias", "Creon", "A herdsman"],
      answer: 1,
      page: 3,
      proof: `I have sent Menoeceus’ son, *Creon*`,
    },
    {
      question: "What does the oracle require?",
      options: ["A sacrifice of cattle", "A new temple", "The punishment of Laius's killers"],
      answer: 2,
      page: 4,
      proof: `*Punish his takers-off*, whoe’er they be.`,
    },
    {
      question: "What does Oedipus command about the murderer?",
      options: ["No one must shelter or speak to him", "He must be crowned", "He must be forgiven"],
      answer: 0,
      page: 6,
      proof: `Let no man in this land, whereof I hold The sovereign rule, *harbor or speak to him*`,
    },
    {
      question: "Who is Teiresias?",
      options: ["A soldier", "A blind prophet", "The queen's brother"],
      answer: 1,
      page: 6,
      proof: `Thou knowest, though *thy blinded eyes* see naught`,
    },
    {
      question: "What does Teiresias finally tell Oedipus?",
      options: ["That Creon is guilty", "That the plague will end alone", "That Oedipus is the murderer he seeks"],
      answer: 2,
      page: 8,
      proof: `I say *thou art the murderer* of the man`,
    },
    {
      question: "What did Oedipus once solve for Thebes?",
      options: ["The riddle of the Sphinx", "A war with Corinth", "A famine"],
      answer: 0,
      page: 8,
      proof: `When the *riddling Sphinx* was here`,
    },
    {
      question: "Whom does Oedipus suspect of plotting against him?",
      options: ["Jocasta", "Creon", "The Chorus"],
      answer: 1,
      page: 8,
      proof: `*The trusty Creon*, my familiar friend, Hath lain in wait to oust me`,
    },
    {
      question: "What relation is Creon to Jocasta?",
      options: ["Her son", "Her father", "Her brother"],
      answer: 2,
      page: 12,
      proof: `Go in, my lord; Go home, *my brother*`,
    },
    {
      question: "Where was Laius killed, according to Jocasta?",
      options: ["At a place where three roads meet", "Inside his palace", "At sea"],
      answer: 0,
      page: 14,
      proof: `at a spot *where three roads meet*`,
    },
    {
      question: "Who did Oedipus believe were his parents?",
      options: ["Laius and Jocasta", "Polybus and Merope", "Creon and his wife"],
      answer: 1,
      page: 15,
      proof: `*My sire was Polybus* of Corinth, and My mother Merope`,
    },
    {
      question: "Why did Oedipus leave Corinth?",
      options: ["He was banished", "He wanted to be king", "Apollo foretold that he would kill his father"],
      answer: 2,
      page: 15,
      proof: `And *slay the father* from whose loins I sprang.`,
    },
    {
      question: "What news does the messenger from Corinth bring?",
      options: ["Polybus is dead", "Merope is dead", "Corinth is at war"],
      answer: 0,
      page: 17,
      proof: `know that *Polybus is dead.*`,
    },
    {
      question: "Where did the messenger find the infant?",
      options: ["On a road near Delphi", "In the glens of Cithaeron", "At the palace gate"],
      answer: 1,
      page: 19,
      proof: `I found thee in *Cithaeron’s wooded glens.*`,
    },
    {
      question: "What does Jocasta beg Oedipus to do?",
      options: ["To return to Corinth", "To punish the herdsman", "To stop searching"],
      answer: 2,
      page: 20,
      proof: `Oh, as thou carest for thy life, *give o’er This quest.*`,
    },
    {
      question: "Why did the herdsman not let the child die?",
      options: ["Out of pity", "For money", "By mistake"],
      answer: 0,
      page: 22,
      proof: `*Through pity*, master, for the babe.`,
    },
    {
      question: "How does Jocasta die?",
      options: ["Oedipus kills her", "By her own hand", "Of the plague"],
      answer: 1,
      page: 23,
      proof: `SECOND MESSENGER. *By her own hand.*`,
    },
    {
      question: "What does Oedipus use to blind himself?",
      options: ["A sword", "A torch", "Golden brooches from her robes"],
      answer: 2,
      page: 23,
      proof: `He tore the *golden brooches* that upheld Her queenly robes`,
    },
    {
      question: "Which god does Oedipus name as the cause of his ills?",
      options: ["Apollo", "Zeus", "Ares"],
      answer: 0,
      page: 24,
      proof: `*Apollo*, friend, Apollo, he it was That brought these ills to pass`,
    },
    {
      question: "For which children does Oedipus feel the most concern?",
      options: ["His sons", "His daughters", "Creon's children"],
      answer: 1,
      page: 26,
      proof: `But for *my daughters twain*, poor innocent maids`,
    },
  ],
  quotes: [
    { start: "Ah! my poor children, known,", end: "ah, known too well, The quest that brings you hither and your need.", page: 3, theme: "Kingship", use: "For Oedipus as a caring father of his people." },
    { start: "Alas, alas, what misery to be wise", end: "When wisdom profits nothing!", page: 7, theme: "Knowledge", use: "For the weight of knowing the truth." },
    { start: "Yea, I am free,", end: "strong in the strength of truth.", page: 8, theme: "Truth", use: "For Teiresias standing up to the king." },
    { start: "I say thou art the murderer of the man", end: "Whose murderer thou pursuest.", page: 8, theme: "Truth", use: "For the revelation that Oedipus refuses to hear." },
    { start: "Why should a mortal man, the sport of chance,", end: "With no assured foreknowledge, be afraid?", page: 18, theme: "Fate and chance", use: "For Jocasta's philosophy just before the truth appears." },
    { start: "Ah mayst thou ne’er discover", end: "who thou art!", page: 20, theme: "Knowledge", use: "For Jocasta's last wish." },
    { start: "Nothing can make me", end: "other than I am.", page: 20, theme: "Identity", use: "For Oedipus's pride as he approaches the truth." },
    { start: "Ah me! ah me!", end: "all brought to pass, all true!", page: 22, theme: "Fate and chance", use: "For the moment of recognition." },
    { start: "But the right hand that dealt the blow", end: "Was mine, none other.", page: 24, theme: "Responsibility", use: "For what remains of human choice." },
    { start: "Therefore wait to see life’s ending", end: "ere thou count one mortal blest", page: 27, theme: "Human fortune", use: "For the chorus's final lesson." },
  ],
  oral: [
    {
      question: "Is Oedipus guilty?",
      hints: [
        { label: "Acts", text: "He struck down travellers in anger.", page: 15 },
        { label: "Ignorance", text: "He did not know who they were.", page: 19 },
        { label: "His judgement", text: "He takes responsibility for his own blinding.", page: 24 },
      ],
    },
    {
      question: "How are sight and blindness used?",
      hints: [
        { label: "Mockery", text: "Oedipus insults the blind prophet.", page: 8 },
        { label: "Reversal", text: "Teiresias says that the king sees but does not see.", page: 9 },
        { label: "Act", text: "Oedipus destroys his own eyes.", page: 23 },
      ],
    },
    {
      question: "What kind of ruler is Oedipus?",
      hints: [
        { label: "Devoted", text: "He grieves for the whole city.", page: 3 },
        { label: "Suspicious", text: "He condemns Creon on suspicion.", page: 12 },
        { label: "Persistent", text: "He will not give up the inquiry.", page: 20 },
      ],
    },
    {
      question: "What is the role of the gods and oracles?",
      hints: [
        { label: "The command", text: "The oracle starts the inquiry.", page: 4 },
        { label: "Doubt", text: "Jocasta rejects prophecy.", page: 14 },
        { label: "Fulfilment", text: "Everything comes to pass.", page: 22 },
      ],
    },
  ],
  sheet: {
    story:
      "To end a plague, King Oedipus looks for the murderer of the former king, Laius. Step by step he discovers that he is that murderer, that Laius was his father and that the queen, Jocasta, is his mother. Jocasta kills herself and Oedipus blinds himself.",
    people: [
      { name: "Oedipus", text: "King of Thebes" },
      { name: "Jocasta", text: "his queen, and his mother" },
      { name: "Creon", text: "Jocasta's brother" },
      { name: "Teiresias", text: "the blind prophet" },
      { name: "The Corinthian messenger", text: "who once received the infant" },
      { name: "The herdsman", text: "who was told to abandon it" },
      { name: "The Chorus", text: "the elders of Thebes" },
    ],
    themes: [
      { name: "Fate and choice", text: "prophecy fulfilled through human acts" },
      { name: "Knowledge", text: "the courage and the price of finding out" },
      { name: "Sight and blindness", text: "seeing without understanding" },
      { name: "Fortune", text: "how quickly greatness can fall" },
    ],
    quotes: [1, 3, 6, 8, 9],
    passages: [
      { name: "Teiresias accuses the king", page: 8 },
      { name: "The three roads", page: 14 },
      { name: "The herdsman's confession", page: 22 },
      { name: "The messenger's account", page: 23 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Sophocles wrote the play in Athens, probably around 429 BC, a time when the city had suffered a great plague.",
          "Greek tragedy was performed at the festival of Dionysus, with masked actors and a chorus that sang and danced.",
          "The audience knew the legend: suspense came from how and when Oedipus would learn it. This is called dramatic irony.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "The action takes place in one day, in front of the palace. The crimes belong to the past; the play shows their discovery.",
          "Dialogue scenes alternate with choral songs that react to them.",
          "Aristotle, in the Poetics, praised the play because the reversal and the recognition happen together.",
        ],
      },
      {
        title: "Language",
        paragraphs: [
          "Words about seeing, riddles and tracking run through the play.",
          "Many sentences of Oedipus have a second meaning that only the audience hears.",
          "F. Storr's English verse, published in 1912, uses old forms such as \"thou\" to give a solemn tone.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Oedipus is intelligent, energetic and caring, but hasty in anger.",
          "Jocasta tries to protect him, first by denying oracles, then by asking him to stop.",
          "Creon is cautious and, at the end, firm but humane.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Readers have often looked for a \"tragic flaw\". Aristotle speaks rather of an error made in ignorance.",
          "Freud took the play as the image of a childhood wish; classicists such as Jean-Pierre Vernant answered that it must be read in its Athenian setting.",
          "The investigator who is himself the culprit has made some readers see the play as the first detective story.",
        ],
      },
    ],
    passages: [
      {
        title: "Thou art the man",
        page: 7,
        quote: "Thou art the man, Thou the accursed polluter of this land.",
        comment:
          "Teiresias turns the king's own proclamation against him. The truth is said early, and rejected.",
      },
      {
        title: "Where three roads meet",
        page: 14,
        quote: "What memories, what wild tumult of the soul Came o’er me, lady, as I heard thee speak!",
        comment:
          "A small detail awakens the past. The inquiry moves from the city to the man himself.",
      },
      {
        title: "Child of Fortune",
        page: 20,
        quote: "Who rank myself as Fortune’s favorite child",
        comment:
          "At the height of his confidence, Oedipus calls himself lucky. The irony is at its sharpest just before the fall.",
      },
      {
        title: "Dark",
        page: 24,
        quote: "Dark, dark! The horror of darkness, like a shroud, Wraps me and bears me on through mist and cloud.",
        comment:
          "The blind Oedipus sings his pain. The darkness that he mocked in Teiresias is now his own.",
      },
    ],
    questions: [
      {
        question: "Is Oedipus the victim of fate?",
        plan: [
          "The oracles come true despite every effort to escape them.",
          "His temper and his determination shape how events happen and come to light.",
          "Fate sets the outcome; his character gives it human greatness.",
        ],
      },
      {
        question: "Is it better not to know?",
        plan: [
          "Jocasta and Teiresias wish to leave the truth hidden.",
          "The city cannot be saved without it.",
          "Oedipus's greatness lies in choosing to know, whatever it costs him.",
        ],
      },
      {
        question: "Why is the ending so powerful?",
        plan: [
          "The fall of a saviour into the lowest state.",
          "Pity is renewed by the farewell to his daughters.",
          "The chorus widens one man's story to all human beings.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
