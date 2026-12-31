import type { StudyPath } from "./study-paths";

export const TWELFTH_NIGHT: StudyPath = {
  lang: "en",
  bookSlug: "twelfth-night-william-shakespeare",
  title: "Twelfth Night",
  author: "William Shakespeare",
  year: 1601,
  exam: "VCE Literature (Victoria, Australia)",
  theme: "A comedy on the VCE Literature text list",
  source: {
    label: "VCE Literature Text List 2027, VCAA",
    url: "https://www.vcaa.vic.edu.au/sites/default/files/2026-04/2027VCELiteratureTextList1.1.docx",
  },
  metaTitle: "Twelfth Night revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Shakespeare's Twelfth Night: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the comedy scene by scene, check that you have understood it and practise for your essay. Every answer takes you to the right page of the play.",
  unit: { one: "Scene", many: "Scenes" },
  unitNames: [
    "1.1", "1.2", "1.3", "1.4", "1.5",
    "2.1", "2.2", "2.3", "2.4", "2.5",
    "3.1", "3.2", "3.3", "3.4",
    "4.1", "4.2", "4.3",
    "5.1",
  ],
  chapterPages: [2, 3, 4, 7, 8, 14, 14, 15, 19, 21, 25, 28, 30, 31, 39, 40, 43, 43],
  lastPage: 51,
  parts: [
    {
      title: "Shipwreck in Illyria",
      units: [1, 2, 3, 4, 5],
      summary:
        "Duke Orsino pines for Olivia, who is in mourning for her brother. Viola, saved from a shipwreck, disguises herself as a young man, Cesario, and serves Orsino. Sent to woo Olivia for him, she falls in love with Orsino herself, while Olivia falls in love with Cesario.",
      points: [
        "Orsino's first speech is about love itself more than about Olivia.",
        "The disguise creates the dramatic irony of the whole play: we know what the characters do not.",
        "In Olivia's house, Sir Toby's drinking and Malvolio's severity are already opposed.",
      ],
    },
    {
      title: "The plot against Malvolio",
      units: [6, 7, 8, 9, 10],
      summary:
        "Viola's twin Sebastian is alive, with his friend Antonio. Viola understands that Olivia loves her. After a noisy night, Maria forges a letter in Olivia's hand. Malvolio reads it in the garden and believes his mistress loves him.",
      points: [
        "Viola's knot of love can only be untied by time.",
        "Orsino and Viola talk about how men and women love: she speaks of herself in a disguised story.",
        "The joke works because Malvolio already dreams of being Count Malvolio.",
      ],
    },
    {
      title: "Declarations and duels",
      units: [11, 12, 13, 14],
      summary:
        "Olivia openly declares her love to Cesario. Sir Andrew is pushed into challenging the youth. Malvolio appears smiling, in yellow stockings and cross-gartered, and is treated as mad. Antonio interrupts the duel, is arrested and thinks that his friend has betrayed him.",
      points: [
        "Viola and Sir Andrew are equally unwilling to fight: the duel is pure comedy.",
        "Antonio mistakes Viola for Sebastian: confusion turns painful.",
        "Hearing the name Sebastian gives Viola hope that her brother lives.",
      ],
    },
    {
      title: "Confusion of twins",
      units: [15, 16, 17],
      summary:
        "Sebastian is taken for Cesario: Sir Andrew strikes him, and Olivia takes him home. Malvolio, locked in a dark room, is tormented by the Clown disguised as a curate. Olivia asks Sebastian to marry her at once, and he accepts.",
      points: [
        "Sebastian asks whether he or the lady is mad.",
        "The darkness of Malvolio's room takes the joke a long way.",
        "A marriage is made before the mistake is discovered.",
      ],
    },
    {
      title: "Recognition",
      units: [18],
      summary:
        "Orsino, told that Cesario has married Olivia, threatens him. Sebastian arrives and the twins recognise each other. Orsino offers to marry Viola. The trick on Malvolio is confessed, and Malvolio leaves swearing revenge. The Clown sings alone.",
      points: [
        "Two people with one face stand on stage together: the knot is untied.",
        "Antonio receives no happy ending.",
        "Malvolio's exit and the song of wind and rain darken the celebration.",
      ],
    },
  ],
  quiz: [
    {
      question: "What does Orsino call music at the start of the play?",
      options: ["The food of love", "The voice of fortune", "The cure for grief"],
      answer: 0,
      page: 2,
      proof: `If music be the *food of love*, play on`,
    },
    {
      question: "Why does Olivia refuse to show her face or receive suitors?",
      options: ["She is ill", "She is mourning her brother", "She is already married"],
      answer: 1,
      page: 3,
      proof: `*A brother’s dead love*, which she would keep fresh`,
    },
    {
      question: "In which country does Viola land?",
      options: ["Messaline", "Elysium", "Illyria"],
      answer: 2,
      page: 3,
      proof: `CAPTAIN. This is *Illyria*, lady.`,
    },
    {
      question: "How much money does Sir Andrew have a year?",
      options: ["Three thousand ducats", "Forty pounds", "A hundred ducats"],
      answer: 0,
      page: 4,
      proof: `Why, he has *three thousand ducats* a year.`,
    },
    {
      question: "What does Viola admit, aside, when she agrees to woo Olivia?",
      options: ["She wants to go home", "She would like to be Orsino's wife", "She dislikes Olivia"],
      answer: 1,
      page: 8,
      proof: `myself *would be his wife.*`,
    },
    {
      question: "What does Olivia say is wrong with Malvolio?",
      options: ["He drinks too much", "He is too generous", "He is sick of self-love"],
      answer: 2,
      page: 9,
      proof: `O, you are *sick of self-love*, Malvolio`,
    },
    {
      question: "What would Viola build at Olivia's gate if she loved as Orsino does?",
      options: ["A willow cabin", "A stone tower", "A garden bench"],
      answer: 0,
      page: 13,
      proof: `Make me a *willow cabin* at your gate`,
    },
    {
      question: "What does Malvolio bring to Viola after her first visit?",
      options: ["A letter", "A ring", "A purse"],
      answer: 1,
      page: 15,
      proof: `She *returns this ring* to you, sir`,
    },
    {
      question: "Who has the idea of the forged letter?",
      options: ["Sir Toby", "Fabian", "Maria"],
      answer: 2,
      page: 18,
      proof: `I will drop in his way some *obscure epistles of love*`,
    },
    {
      question: "What colour are the stockings mentioned in the letter?",
      options: ["Yellow", "Red", "Black"],
      answer: 0,
      page: 24,
      proof: `Remember who commended thy *yellow stockings*`,
    },
    {
      question: "What does Viola say of the Clown?",
      options: ["He is truly foolish", "He is wise enough to play the fool", "He should be dismissed"],
      answer: 1,
      page: 26,
      proof: `This fellow is *wise enough to play the fool*`,
    },
    {
      question: "How does Fabian say Sir Andrew can recover Olivia's good opinion?",
      options: ["By writing a poem", "By leaving Illyria", "By some attempt of valour or policy"],
      answer: 2,
      page: 29,
      proof: `unless you do redeem it by some laudable attempt, *either of valour or policy.*`,
    },
    {
      question: "Why is Antonio in danger in the town?",
      options: ["He once fought against the Count's galleys", "He owes money to Olivia", "He has escaped from prison"],
      answer: 0,
      page: 30,
      proof: `Once in a sea-fight, *’gainst the Count his galleys*`,
    },
    {
      question: "How does Olivia first react to Malvolio's strange behaviour?",
      options: ["She laughs and agrees to marry him", "She calls it midsummer madness", "She sends for the Duke"],
      answer: 1,
      page: 32,
      proof: `Why, this is very *midsummer madness.*`,
    },
    {
      question: "What disguise does the Clown use to visit Malvolio?",
      options: ["A doctor", "A judge", "A curate called Sir Topas"],
      answer: 2,
      page: 41,
      proof: `*Sir Topas the curate*, who comes to visit Malvolio the lunatic.`,
    },
    {
      question: "What does Malvolio ask the Clown to bring him?",
      options: ["Light, paper and ink", "Food and wine", "His yellow stockings"],
      answer: 0,
      page: 42,
      proof: `Good fool, *some ink, paper, and light*`,
    },
    {
      question: "What does Olivia give Sebastian, as he recalls in her garden?",
      options: ["A letter", "A pearl", "A sword"],
      answer: 1,
      page: 43,
      proof: `*This pearl* she gave me, I do feel’t and see’t`,
    },
    {
      question: "Who confirms that Olivia has been married?",
      options: ["Fabian", "The Captain", "The Priest"],
      answer: 2,
      page: 46,
      proof: `PRIEST. A *contract of eternal bond of love*`,
    },
    {
      question: "What detail about their father helps the twins to recognise each other?",
      options: ["A mole upon his brow", "A scar on his hand", "His green cloak"],
      answer: 0,
      page: 48,
      proof: `My father had *a mole upon his brow.*`,
    },
    {
      question: "What are Malvolio's last words?",
      options: ["\"I forgive you all.\"", "\"I'll be revenged on the whole pack of you.\"", "\"Madam, I will.\""],
      answer: 1,
      page: 50,
      proof: `*I’ll be revenged* on the whole pack of you.`,
    },
  ],
  quotes: [
    { start: "If music be the food of love,", end: "play on", page: 2, theme: "Love", use: "For Orsino's excessive, self-absorbed love." },
    { start: "Conceal me what I am,", end: "and be my aid", page: 4, theme: "Disguise", use: "For the beginning of Viola's disguise." },
    { start: "Make me a willow cabin at your gate,", end: "And call upon my soul within the house", page: 13, theme: "Love", use: "For Viola's sincere language of love, which wins Olivia." },
    { start: "O time, thou must untangle this, not I,", end: "It is too hard a knot for me t’untie!", page: 15, theme: "Time", use: "For the tangle of the plot and Viola's patience." },
    { start: "She never told her love,", end: "But let concealment, like a worm i’ th’ bud, Feed on her damask cheek", page: 21, theme: "Disguise", use: "For Viola speaking of herself without being understood." },
    { start: "Dost thou think, because thou art virtuous,", end: "there shall be no more cakes and ale?", page: 17, theme: "Festivity", use: "For the clash between festivity and Puritan severity." },
    { start: "Some are born great, some achieve greatness,", end: "and some have greatness thrust upon ’em.", page: 24, theme: "Ambition", use: "For the letter that feeds Malvolio's dream of rank." },
    { start: "I am not", end: "what I am.", page: 28, theme: "Identity", use: "For disguise and identity, said by Viola to Olivia." },
    { start: "One face, one voice, one habit,", end: "and two persons!", page: 48, theme: "Identity", use: "For the moment of recognition." },
    { start: "And thus the whirligig of time", end: "brings in his revenges.", page: 50, theme: "Time", use: "For the Clown's revenge and the darker side of the comedy." },
  ],
  oral: [
    {
      question: "How does Shakespeare present different kinds of love?",
      hints: [
        { label: "Orsino", text: "Love that feeds on itself and on music.", page: 2 },
        { label: "Viola", text: "A constant love that cannot be spoken.", page: 21 },
        { label: "Antonio", text: "A devoted friendship that risks everything.", page: 45 },
      ],
    },
    {
      question: "What is the function of disguise in the play?",
      hints: [
        { label: "Viola", text: "It protects her and traps her.", page: 15 },
        { label: "Malvolio", text: "A costume of love that makes him ridiculous.", page: 31 },
        { label: "Sir Topas", text: "Disguise used to torment.", page: 41 },
      ],
    },
    {
      question: "Is Malvolio a comic figure or a victim?",
      hints: [
        { label: "His fault", text: "Self-love, according to Olivia.", page: 9 },
        { label: "His dream", text: "Rank and authority over Sir Toby.", page: 22 },
        { label: "His protest", text: "He says he has been wronged.", page: 50 },
      ],
    },
    {
      question: "What role does the Clown play?",
      hints: [
        { label: "Truth", text: "He proves Olivia a fool for mourning.", page: 9 },
        { label: "Skill", text: "Viola admires the wit that fooling needs.", page: 26 },
        { label: "The end", text: "He is left alone to sing.", page: 51 },
      ],
    },
  ],
  sheet: {
    story:
      "Shipwrecked in Illyria, Viola disguises herself as a young man and serves Duke Orsino, whom she comes to love, while Countess Olivia falls in love with her. The arrival of her twin brother resolves the confusion, but the steward Malvolio, tricked and humiliated, leaves in anger.",
    people: [
      { name: "Viola", text: "the heroine, disguised as Cesario" },
      { name: "Sebastian", text: "her twin brother" },
      { name: "Orsino", text: "Duke of Illyria, in love with love" },
      { name: "Olivia", text: "a countess in mourning who falls for Cesario" },
      { name: "Malvolio", text: "Olivia's severe and ambitious steward" },
      { name: "Sir Toby, Maria, Sir Andrew", text: "the revellers and their dupe" },
      { name: "The Clown (Feste)", text: "the professional fool and singer" },
      { name: "Antonio", text: "the sea captain devoted to Sebastian" },
    ],
    themes: [
      { name: "Love", text: "sudden, excessive, constant or self-regarding" },
      { name: "Disguise and identity", text: "nobody is quite what they seem" },
      { name: "Folly and madness", text: "who is really the fool?" },
      { name: "Festivity and order", text: "pleasure against severity" },
    ],
    quotes: [0, 3, 4, 6, 7],
    passages: [
      { name: "Orsino's opening speech", page: 2 },
      { name: "Viola meets Olivia", page: 11 },
      { name: "Patience on a monument", page: 21 },
      { name: "The letter scene", page: 23 },
      { name: "The recognition", page: 48 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Shakespeare wrote the play around 1601. It was performed at the Middle Temple, one of London's law societies, in February 1602, and printed in the First Folio of 1623.",
          "The title refers to the twelfth night after Christmas, the end of a festive season when ordinary ranks and rules could be turned upside down. The subtitle, \"What You Will\", leaves the meaning to the audience.",
          "On Shakespeare's stage, women's parts were played by boys. A boy actor therefore played a woman pretending to be a young man.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Two plots run side by side: the love triangle of Orsino, Viola and Olivia, and the trick on Malvolio in Olivia's household.",
          "Sebastian's scenes are inserted early, so the audience waits for the twins to meet while the other characters are bewildered.",
          "Confusion grows until the last scene, where the twins appear together. Marriages follow, but Malvolio and Antonio remain outside the harmony.",
        ],
      },
      {
        title: "Language",
        paragraphs: [
          "The lovers usually speak in verse, rich in images of sea, food, flowers and hunting. Sir Toby and his companions speak in prose.",
          "Puns and word games are everywhere. The Clown calls himself Olivia's \"corrupter of words\".",
          "Songs slow the action and remind us that youth does not last.",
        ],
      },
      {
        title: "Characters and symbols",
        paragraphs: [
          "Viola is active and patient: she adapts to what happens and leaves the knot to time.",
          "Orsino and Olivia both begin shut up in a feeling, one in love and one in mourning. Cesario brings them out of it.",
          "The ring, the yellow stockings and the dark room turn desire and error into visible things.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Disguise makes desire uncertain: Olivia is drawn to Cesario, and Orsino grows close to a youth before he knows that Viola is a woman. Gender appears partly as performance.",
          "Critics of festive comedy see the play as a release followed by a return to order. Malvolio's exit suggests that the release has a cost and that order is not fully restored.",
          "The play asks what madness is: nearly every character is called mad, and the only one locked up is the most serious.",
        ],
      },
    ],
    passages: [
      {
        title: "The appetite of love",
        page: 2,
        quote: "Give me excess of it; that, surfeiting, The appetite may sicken and so die.",
        comment:
          "Orsino compares love to eating until one is sick. He wants to be cured by too much, which suggests a love that enjoys its own suffering.",
      },
      {
        title: "Disguise as wickedness",
        page: 15,
        quote: "Disguise, I see thou art a wickedness Wherein the pregnant enemy does much.",
        comment:
          "Viola addresses her own disguise. A comic device suddenly becomes a moral problem, since it has deceived Olivia.",
      },
      {
        title: "Patience on a monument",
        page: 21,
        quote: "She sat like patience on a monument, Smiling at grief.",
        comment:
          "The image of a statue on a tomb makes silent love still and lasting. It contrasts with Orsino's noisy passion.",
      },
      {
        title: "Malvolio reads the letter",
        page: 23,
        quote: "By my life, this is my lady’s hand",
        comment:
          "His certainty is comic because the audience knows the truth. He reads what he already wishes to find.",
      },
      {
        title: "The final song",
        page: 51,
        quote: "For the rain it raineth every day.",
        comment:
          "The repeated line brings the audience back from holiday to ordinary life, with its weather and its losses.",
      },
    ],
    questions: [
      {
        question: "Is Twelfth Night a happy comedy?",
        plan: [
          "Yes: shipwreck turns to reunion and there are marriages.",
          "No: Malvolio is humiliated, Antonio is left aside, the song speaks of rain.",
          "The happiness is real but fragile, and the play lets us see its price.",
        ],
      },
      {
        question: "Who is the wisest character in the play?",
        plan: [
          "The Clown sees through the others and names their follies.",
          "Viola judges feelings clearly, although she is caught in them.",
          "Wisdom here means knowing one's own folly, which Malvolio never does.",
        ],
      },
      {
        question: "How does Shakespeare use mistaken identity?",
        plan: [
          "To create comedy: the duel, the blows, the sudden marriage.",
          "To create pain: Antonio believes he is betrayed.",
          "To reveal: the mistakes bring out desires that characters would not otherwise express.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
