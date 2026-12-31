import type { StudyPath } from "./study-paths";

export const MACBETH: StudyPath = {
  lang: "en",
  bookSlug: "macbeth-william-shakespeare",
  title: "Macbeth",
  author: "William Shakespeare",
  year: 1606,
  exam: "Leaving Certificate English 2027 (Ireland)",
  theme: "A tragedy on the Leaving Certificate prescribed list",
  source: {
    label: "Prescribed Material for the Leaving Certificate English Examination 2027",
    url: "https://curriculumonline.ie/getmedia/ee4aa8b9-06c6-4091-974b-ea444dbae0af/Prescribed-Material-for-the-Leaving-Certificate-English-Examination-2027.pdf",
  },
  metaTitle: "Macbeth revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Shakespeare's Macbeth: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the tragedy scene by scene, check that you have understood it and practise for your essay. Every answer takes you to the right page of the play.",
  unit: { one: "Scene", many: "Scenes" },
  unitNames: [
    "1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7",
    "2.1", "2.2", "2.3", "2.4",
    "3.1", "3.2", "3.3", "3.4", "3.5", "3.6",
    "4.1", "4.2", "4.3",
    "5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7", "5.8",
  ],
  chapterPages: [2, 3, 4, 7, 8, 9, 10, 11, 13, 14, 17, 19, 21, 22, 23, 26, 27, 27, 30, 32, 37, 38, 39, 40, 41, 42, 42, 43],
  lastPage: 45,
  parts: [
    {
      title: "The prophecy and the temptation",
      units: [1, 2, 3, 4, 5, 6, 7],
      summary:
        "Three witches promise Macbeth, a brave general, that he will be Thane of Cawdor and then king, and tell Banquo that his children will be kings. The first promise comes true at once. Lady Macbeth reads her husband's letter and decides that King Duncan, their guest that night, must die. Macbeth hesitates, then gives in.",
      points: [
        "Macbeth is praised for his courage in war before we see him on stage.",
        "The witches announce; they never order him to kill.",
        "Macbeth knows the arguments against the murder: Duncan is his king, his kinsman and his guest.",
      ],
    },
    {
      title: "The murder of Duncan",
      units: [8, 9, 10, 11],
      summary:
        "Macbeth sees a dagger in the air and goes to kill the sleeping king. He comes back shaken, unable to say \"Amen\". Macduff discovers the body. Macbeth kills the two grooms, Duncan's sons flee, and Macbeth is named king.",
      points: [
        "The murder happens off stage: we only see its effect on the couple.",
        "Lady Macbeth is calm and practical; Macbeth already cannot bear his own hands.",
        "The porter's comic speech makes the castle a gate of hell.",
      ],
    },
    {
      title: "Fear and the ghost of Banquo",
      units: [12, 13, 14, 15, 16, 17],
      summary:
        "King but never at peace, Macbeth sends murderers against Banquo and his son. Banquo dies, Fleance escapes. At the royal banquet, Macbeth alone sees Banquo's ghost and betrays himself. He decides to return to the witches.",
      points: [
        "Macbeth now plans without telling his wife.",
        "The banquet, a sign of order, ends in disorder.",
        "Lennox's ironic speech shows that the lords suspect the truth.",
      ],
    },
    {
      title: "Apparitions, massacre and resistance",
      units: [18, 19, 20],
      summary:
        "The witches show Macbeth apparitions that warn him against Macduff and seem to make him safe. He has Macduff's wife and children killed. In England, Malcolm tests Macduff before trusting him; then Ross brings the terrible news.",
      points: [
        "The promises sound reassuring but hide a trap.",
        "The killing of a child shows that the violence now has no purpose.",
        "Grief turns into the will to fight.",
      ],
    },
    {
      title: "The fall of the tyrant",
      units: [21, 22, 23, 24, 25, 26, 27, 28],
      summary:
        "Lady Macbeth walks in her sleep and tries to wash blood from her hands; she dies. Malcolm's soldiers carry branches from Birnam wood, which seems to move towards the castle. Macduff, who was not born in the usual way, kills Macbeth, and Malcolm is hailed King of Scotland.",
      points: [
        "Each promise of the witches is turned against Macbeth.",
        "\"Tomorrow, and tomorrow\" shows a man for whom life has no meaning left.",
        "A lawful king is restored at the end.",
      ],
    },
  ],
  quiz: [
    {
      question: "What do the witches chant at the end of the first scene?",
      options: ["Fair is foul, and foul is fair", "The king must die tonight", "Blood will have blood"],
      answer: 0,
      page: 3,
      proof: `*Fair is foul, and foul is fair*`,
    },
    {
      question: "Which new title does Ross give Macbeth on behalf of the King?",
      options: ["Thane of Fife", "Thane of Cawdor", "Prince of Cumberland"],
      answer: 1,
      page: 6,
      proof: `He bade me, from him, call thee *Thane of Cawdor*`,
    },
    {
      question: "Whom does Duncan name Prince of Cumberland?",
      options: ["Macbeth", "Banquo", "Malcolm"],
      answer: 2,
      page: 8,
      proof: `Our eldest, *Malcolm*; whom we name hereafter`,
    },
    {
      question: "What does Lady Macbeth fear in her husband's nature?",
      options: ["It is too full of the milk of human kindness", "It is too quick to anger", "It is too fond of wine"],
      answer: 0,
      page: 8,
      proof: `It is too full o’ th’ *milk of human kindness*`,
    },
    {
      question: "What does Macbeth call his only spur to the murder?",
      options: ["Loyalty", "Vaulting ambition", "Revenge"],
      answer: 1,
      page: 10,
      proof: `but only *Vaulting ambition*, which o’erleaps itself`,
    },
    {
      question: "How does Lady Macbeth plan to deal with Duncan's two chamberlains?",
      options: ["Send them away", "Pay them to help", "Make them drunk"],
      answer: 2,
      page: 11,
      proof: `his two chamberlains Will I with *wine and wassail* so convince`,
    },
    {
      question: "What does Macbeth see before he goes to kill Duncan?",
      options: ["A dagger", "A ghost", "A crown"],
      answer: 0,
      page: 12,
      proof: `Is this a *dagger* which I see before me`,
    },
    {
      question: "Why did Lady Macbeth not kill Duncan herself?",
      options: ["The grooms were awake", "Asleep, he looked like her father", "She could not find a weapon"],
      answer: 1,
      page: 13,
      proof: `Had he not resembled *My father as he slept*, I had done’t.`,
    },
    {
      question: "What does Macbeth say a voice cried after the murder?",
      options: ["\"Murder! Treason!\"", "\"The king lives!\"", "\"Sleep no more!\""],
      answer: 2,
      page: 13,
      proof: `Methought I heard a voice cry, “*Sleep no more!* Macbeth does murder sleep,”`,
    },
    {
      question: "What does the Porter imagine he is guarding?",
      options: ["The gate of hell", "The royal treasure", "The door of a prison"],
      answer: 0,
      page: 14,
      proof: `If a man were porter of *hell gate*`,
    },
    {
      question: "Where do Malcolm and Donalbain flee?",
      options: ["To France and Norway", "To England and Ireland", "Both to Fife"],
      answer: 1,
      page: 17,
      proof: `*I’ll to England.* DONALBAIN. *To Ireland*, I.`,
    },
    {
      question: "Why is Macbeth troubled by the witches' words about Banquo?",
      options: ["Banquo will kill him", "Banquo will leave Scotland", "Banquo's descendants are to be kings"],
      answer: 2,
      page: 20,
      proof: `They hail’d him *father to a line of kings*`,
    },
    {
      question: "Who escapes when Banquo is attacked?",
      options: ["His son Fleance", "Macduff", "A servant"],
      answer: 0,
      page: 23,
      proof: `O, treachery! *Fly, good Fleance*, fly, fly, fly!`,
    },
    {
      question: "What happens at the banquet?",
      options: ["Macduff accuses Macbeth", "Banquo's ghost sits in Macbeth's place", "A messenger announces a war"],
      answer: 1,
      page: 24,
      proof: `The *Ghost of Banquo* rises, and sits in Macbeth’s place.`,
    },
    {
      question: "Against whom does the first apparition warn Macbeth?",
      options: ["Malcolm", "Siward", "Macduff"],
      answer: 2,
      page: 29,
      proof: `*Beware Macduff*; Beware the Thane of Fife.`,
    },
    {
      question: "According to the third apparition, when will Macbeth be vanquished?",
      options: ["When Birnam wood comes to Dunsinane", "When Banquo's son is crowned", "When the witches return"],
      answer: 0,
      page: 29,
      proof: `until *Great Birnam wood* to high Dunsinane hill Shall come against him.`,
    },
    {
      question: "What news does Ross bring to Macduff in England?",
      options: ["Macbeth is dead", "His wife and children have been killed", "His castle has resisted"],
      answer: 1,
      page: 36,
      proof: `your wife and babes *Savagely slaughter’d.*`,
    },
    {
      question: "What does Lady Macbeth try to remove while sleepwalking?",
      options: ["Her crown", "A letter", "A spot on her hands"],
      answer: 2,
      page: 37,
      proof: `*Out, damned spot!* out, I say!`,
    },
    {
      question: "How does Malcolm hide the number of his soldiers?",
      options: ["Each one carries a branch", "They march at night", "They wear enemy colours"],
      answer: 0,
      page: 40,
      proof: `Let every soldier hew him down *a bough*`,
    },
    {
      question: "Why can Macduff kill Macbeth?",
      options: ["He has a magic sword", "He was taken early from his mother's womb", "Macbeth is asleep"],
      answer: 1,
      page: 43,
      proof: `Macduff was from his mother’s womb *Untimely ripp’d.*`,
    },
  ],
  quotes: [
    { start: "Fair is foul, and foul is fair:", end: "Hover through the fog and filthy air.", page: 3, theme: "The supernatural", use: "For a world where values are turned upside down." },
    { start: "Stars, hide your fires!", end: "Let not light see my black and deep desires.", page: 8, theme: "Ambition", use: "For the moment when Macbeth's desire first becomes clear." },
    { start: "look like the innocent flower,", end: "But be the serpent under’t.", page: 9, theme: "Appearance and reality", use: "For Lady Macbeth teaching her husband to deceive." },
    { start: "I have no spur To prick the sides of my intent,", end: "but only Vaulting ambition, which o’erleaps itself", page: 10, theme: "Ambition", use: "For Macbeth's own judgement on his motive." },
    { start: "Will all great Neptune’s ocean wash this blood", end: "Clean from my hand?", page: 14, theme: "Guilt", use: "For guilt that nothing can wash away, to set against the sleepwalking scene." },
    { start: "Naught’s had, all’s spent,", end: "Where our desire is got without content", page: 21, theme: "Guilt", use: "For the emptiness of a victory won by murder." },
    { start: "It will have blood, they say,", end: "blood will have blood.", page: 26, theme: "Violence", use: "For the chain of crimes that each murder starts." },
    { start: "Give sorrow words.", end: "The grief that does not speak Whispers the o’er-fraught heart, and bids it break.", page: 36, theme: "Grief", use: "For Macduff's loss, so different from Macbeth's numbness." },
    { start: "Out, damned spot!", end: "out, I say!", page: 37, theme: "Guilt", use: "For Lady Macbeth's mind giving way." },
    { start: "Life’s but a walking shadow; a poor player,", end: "That struts and frets his hour upon the stage, And then is heard no more", page: 41, theme: "Time and meaning", use: "For Macbeth's despair at the end." },
  ],
  oral: [
    {
      question: "What drives Macbeth to kill: the witches, his wife or himself?",
      hints: [
        { label: "Himself", text: "He speaks of black and deep desires before seeing his wife.", page: 8 },
        { label: "His wife", text: "She attacks his courage and his manhood.", page: 11 },
        { label: "The witches", text: "They name him king but give no order.", page: 5 },
      ],
    },
    {
      question: "How does Shakespeare show guilt?",
      hints: [
        { label: "Sleep", text: "A voice says that Macbeth has murdered sleep.", page: 13 },
        { label: "The ghost", text: "Only Macbeth sees Banquo at the table.", page: 24 },
        { label: "Water and blood", text: "Lady Macbeth's hands will not be clean.", page: 37 },
      ],
    },
    {
      question: "What is the role of the supernatural in the play?",
      hints: [
        { label: "Prophecy", text: "The greetings open the way to temptation.", page: 5 },
        { label: "Vision", text: "The dagger may come from his own mind.", page: 12 },
        { label: "Trap", text: "The apparitions give a false sense of safety.", page: 29 },
      ],
    },
    {
      question: "What makes a good king, according to the play?",
      hints: [
        { label: "Duncan", text: "Macbeth admits that he has been gentle and clear in office.", page: 10 },
        { label: "The virtues", text: "Malcolm lists the king-becoming graces.", page: 34 },
        { label: "The tyrant", text: "Macbeth's own subjects obey him without love.", page: 39 },
      ],
    },
  ],
  sheet: {
    story:
      "Encouraged by the prophecy of three witches and by his wife, the general Macbeth murders King Duncan and takes the crown. To keep it, he kills again and again. Guilt destroys Lady Macbeth, the country rises against the tyrant, and Macduff kills him; Duncan's son Malcolm becomes king.",
    people: [
      { name: "Macbeth", text: "a brave general who becomes a murderous king" },
      { name: "Lady Macbeth", text: "his wife, who pushes him to the first murder" },
      { name: "The witches", text: "the Weird Sisters, whose words tempt and mislead" },
      { name: "Duncan", text: "King of Scotland, murdered in his sleep" },
      { name: "Malcolm, Donalbain", text: "Duncan's sons" },
      { name: "Banquo and Fleance", text: "Macbeth's companion and his son" },
      { name: "Macduff", text: "the Thane of Fife, who avenges his family" },
    ],
    themes: [
      { name: "Ambition", text: "a desire that goes beyond all limits" },
      { name: "Guilt", text: "blood, sleeplessness and visions" },
      { name: "Appearance and reality", text: "welcoming faces hide murder" },
      { name: "Kingship and tyranny", text: "lawful rule against rule by fear" },
    ],
    quotes: [1, 2, 4, 6, 9],
    passages: [
      { name: "The first prophecy", page: 5 },
      { name: "Lady Macbeth calls on the spirits", page: 9 },
      { name: "The dagger speech", page: 12 },
      { name: "The banquet", page: 24 },
      { name: "The sleepwalking scene", page: 37 },
      { name: "\"Tomorrow, and tomorrow\"", page: 41 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Shakespeare wrote the play around 1606, early in the reign of James I, who was also King of Scotland. It was printed in the First Folio of 1623.",
          "The story comes from Holinshed's Chronicles, a history of England, Scotland and Ireland. Shakespeare shortened events and made Banquo innocent: James was said to descend from him.",
          "The king had written a book on witchcraft, Daemonologie. Witches were a serious subject for the first audiences, and the murder of a king was the gravest of crimes.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "The play is short and fast. The murder comes early, in the second act, so most of the tragedy is about its consequences.",
          "The rise and the fall mirror each other: a prophecy, then apparitions; a king killed in his sleep, then a queen who cannot sleep well.",
          "The last act cuts quickly between the castle and the army that approaches it.",
        ],
      },
      {
        title: "Language",
        paragraphs: [
          "Night, blood, sleep and borrowed clothes return again and again.",
          "The witches speak in short rhymed lines that sound like spells. The main characters mostly speak in blank verse; the porter speaks in prose.",
          "Words with a double meaning deceive Macbeth: he hears promises that are true in a way he did not expect.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Macbeth has imagination and conscience: he sees the horror of the act before he does it, and does it anyway.",
          "Lady Macbeth and her husband change places. She is firm at first and breaks down; he is shaken at first and becomes hardened.",
          "Banquo hears the same kind of promise and does not commit murder: he is a measure of Macbeth's choice. Macduff is the one who acts for his country and his family.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "The play keeps open the question of fate and freedom. The witches know something of the future, but the decisions are human.",
          "Courage and manhood are argued over: is a man someone who dares to kill, or someone who can also feel, as Macduff says?",
          "The ending restores order, yet it too is founded on violence. Readers may ask what separates the soldier praised at the start from the tyrant killed at the end.",
        ],
      },
    ],
    passages: [
      {
        title: "Two truths are told",
        page: 6,
        quote: "This supernatural soliciting Cannot be ill; cannot be good.",
        comment:
          "Macbeth weighs the prophecy in an aside. The balanced sentence shows a mind pulled both ways, while the thought of murder is already there.",
      },
      {
        title: "Unsex me here",
        page: 9,
        quote: "Come, you spirits That tend on mortal thoughts, unsex me here",
        comment:
          "Lady Macbeth asks to lose the pity she associates with womanhood. The prayer to evil spirits links her with the witches.",
      },
      {
        title: "Making the green one red",
        page: 14,
        quote: "this my hand will rather The multitudinous seas incarnadine, Making the green one red.",
        comment:
          "The long Latin words swell like the sea, then four short words state the horror. The stain is larger than the ocean that should remove it.",
      },
      {
        title: "Full of scorpions",
        page: 22,
        quote: "O, full of scorpions is my mind, dear wife!",
        comment:
          "A single image gives the torment of a king who has everything he wanted. It also prepares the next crime.",
      },
      {
        title: "Tomorrow, and tomorrow",
        page: 41,
        quote: "it is a tale Told by an idiot, full of sound and fury, Signifying nothing.",
        comment:
          "On the news of his wife's death, Macbeth compares life to a meaningless story told on stage. Ambition has ended in emptiness.",
      },
    ],
    questions: [
      {
        question: "Is Macbeth a victim or a villain?",
        plan: [
          "A victim: the witches tempt him and his wife pushes him.",
          "A villain: he chooses, and later kills without being pushed.",
          "A tragic hero: his greatness and his conscience make the fall more terrible.",
        ],
      },
      {
        question: "Is Lady Macbeth stronger than her husband?",
        plan: [
          "At first she decides and organises.",
          "Later he acts alone and she is left with her guilt.",
          "Her strength depended on refusing to imagine what she could not bear.",
        ],
      },
      {
        question: "Does Macbeth have any choice?",
        plan: [
          "The prophecies come true, which suggests fate.",
          "Nobody orders the murder, and Banquo resists temptation.",
          "The witches show a future; Macbeth chooses the road that leads there.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
