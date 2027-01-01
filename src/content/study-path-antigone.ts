import type { StudyPath } from "./study-paths";

export const ANTIGONE: StudyPath = {
  lang: "en",
  bookSlug: "plays-of-sophocles-oedipus-the-king-oedipus-at-colonus-antigone",
  title: "Antigone",
  author: "Sophocles (translated by F. Storr)",
  year: -441,
  exam: "Matura (Poland), basic level",
  theme: "A Greek tragedy on the compulsory list of the Polish matura",
  metaTitle: "Antigone by Sophocles: revision plan, quiz and quotes",
  metaDescription:
    "Free revision for Sophocles' Antigone: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the tragedy moment by moment, check that you have understood it and practise for your essay. Every answer takes you to the right page. The book holds three plays; Antigone is the last one, from page 58.",
  unit: { one: "Moment", many: "Moments" },
  unitNames: ["1", "2", "3", "4", "5", "6", "7", "8"],
  chapterPages: [58, 60, 63, 65, 67, 69, 71, 74],
  lastPage: 76,
  parts: [
    {
      title: "Two sisters, one order",
      units: [1, 2],
      summary:
        "Eteocles and Polyneices, the two sons of Oedipus, have killed each other. Creon, the new king, gives the first a funeral and forbids anyone to bury the second. Antigone decides to disobey; her sister Ismene is too afraid to help. Creon explains his policy to the elders, then a frightened guard reports that someone has covered the body with dust.",
      points: [
        "The conflict is set out in the first lines: family duty against the law of the city.",
        "Creon begins with a serious idea: the state comes before private friendship.",
        "He at once suspects bribery, a sign of his fear of being betrayed.",
      ],
    },
    {
      title: "Antigone before the king",
      units: [3, 4],
      summary:
        "The guard returns with Antigone, caught while burying her brother a second time. She denies nothing: for her, the unwritten laws of the gods stand above a king's decree. Creon condemns her. Ismene offers to share the blame, but Antigone refuses. The chorus sings of the curse on the family of Oedipus.",
      points: [
        "Antigone answers a plain question with a plain yes.",
        "Creon takes her act as a challenge to his power, and to his power as a man.",
        "Antigone can be hard: she pushes away the sister who now wants to die with her.",
      ],
    },
    {
      title: "Father and son",
      units: [5],
      summary:
        "Haemon, Creon's son, is engaged to Antigone. He speaks with respect, tells his father that the people pity her and advises him to bend. Creon refuses to learn from a younger man. The talk becomes a quarrel and Haemon leaves, saying that his father will never see him again.",
      points: [
        "Haemon first argues from his father's own interest, not from love.",
        "The images of the tree and the ship both say: what does not bend breaks.",
        "The question becomes political: does a state belong to one man?",
      ],
    },
    {
      title: "The living tomb",
      units: [6],
      summary:
        "Creon spares Ismene but orders Antigone to be walled up alive in a cave with a little food, so that the city will not be guilty of her death. Antigone says farewell to the light, to marriage and to Thebes. She is led away.",
      points: [
        "For the first time she speaks of her fear and of the life she loses.",
        "Marriage and burial are joined in the same images.",
        "The chorus pities her but says that she went too far.",
      ],
    },
    {
      title: "Too late",
      units: [7, 8],
      summary:
        "The blind prophet Teiresias warns that the gods reject the city's sacrifices. Creon insults him, then takes fright and runs to free Antigone. She has already hanged herself. Haemon kills himself beside her, and Eurydice, Creon's wife, stabs herself when she hears the news. Creon is left alone with his guilt.",
      points: [
        "Creon buries the dead man first and only then goes to the living girl.",
        "All the violence happens off stage and is told by messengers.",
        "The chorus ends on wisdom, which Creon learns when it can no longer help him.",
      ],
    },
  ],
  quiz: [
    {
      question: "How did the two brothers of Antigone die?",
      options: ["They killed each other", "Creon had them executed", "They died of plague"],
      answer: 0,
      page: 58,
      proof: "Were reft of our two brethren in one day *By double fratricide*",
    },
    {
      question: "What does Creon's order say about Polyneices?",
      options: ["He must be buried at night", "No one may bury him", "He must be sent to Argos"],
      answer: 1,
      page: 58,
      proof: "*No man may bury him* or make lament",
    },
    {
      question: "What punishment is announced at first for disobedience?",
      options: ["Exile", "Prison", "Stoning"],
      answer: 2,
      page: 58,
      proof: "Whoe’er transgresses shall be *stoned to death*",
    },
    {
      question: "Why does Ismene refuse to help?",
      options: ["She says they must obey those in power", "She hated Polyneices", "She wants to be queen"],
      answer: 0,
      page: 59,
      proof: "Remember this too that the stronger rules; *We must obey his orders*",
    },
    {
      question: "To what does Creon compare the state?",
      options: ["A family", "A good ship", "A fortress"],
      answer: 1,
      page: 60,
      proof: "well knowing that *the State Is the good ship* that holds our fortunes all",
    },
    {
      question: "What has the guard come to report?",
      options: ["That Antigone has fled", "That the enemy is back", "That someone has covered the body with dust"],
      answer: 2,
      page: 61,
      proof: "the corpse is buried; someone E’en now *besprinkled it with thirsty dust*",
    },
    {
      question: "What does Creon call the worst of evils?",
      options: ["Money", "War", "Old age"],
      answer: 0,
      page: 62,
      proof: "Of evils current upon earth *The worst is money.*",
    },
    {
      question: "According to the chorus, what has man found no cure for?",
      options: ["Plague", "Death", "Winter"],
      answer: 1,
      page: 62,
      proof: "yet *for death he hath found no cure.*",
    },
    {
      question: "How does Antigone answer the accusation?",
      options: ["She blames Ismene", "She says she did not know the law", "She admits the deed"],
      answer: 2,
      page: 63,
      proof: "ANTIGONE. Guilty. *I did it, I deny it not.*",
    },
    {
      question: "Which laws does Antigone say she obeys?",
      options: ["The unwritten laws of Heaven", "The laws of Argos", "The laws of Oedipus"],
      answer: 0,
      page: 64,
      proof: "The immutable *unwritten laws of Heaven.*",
    },
    {
      question: "What does Ismene do when Antigone is condemned?",
      options: ["She accuses her", "She claims a share of the guilt", "She runs away"],
      answer: 1,
      page: 65,
      proof: "I did the deed, if she will have it so, And with my sister *claim to share the guilt.*",
    },
    {
      question: "Who is Haemon?",
      options: ["A guard", "Antigone's brother", "Creon's son, engaged to Antigone"],
      answer: 2,
      page: 66,
      proof: "What, wilt thou slay *thy own son’s plighted bride*?",
    },
    {
      question: "What does Haemon say about the people of Thebes?",
      options: ["They mourn for Antigone", "They want war", "They admire Creon's order"],
      answer: 0,
      page: 67,
      proof: "Know how *the people mourn this maiden* doomed For noblest deeds to die the worst of deaths.",
    },
    {
      question: "What does Haemon use as an example of wisdom?",
      options: ["A lion that waits", "Trees that bend in a flood", "A soldier who attacks"],
      answer: 1,
      page: 68,
      proof: "See how *the trees beside a stream in flood* Save, if they yield to force, each spray unharmed",
    },
    {
      question: "Where is Antigone to be shut up?",
      options: ["In the palace", "In a temple", "In a cave cut in the rock"],
      answer: 2,
      page: 69,
      proof: "By man untrod, and *in a rock-hewn cave*",
    },
    {
      question: "Who warns Creon that he is in danger?",
      options: ["Teiresias", "Ismene", "The guard"],
      answer: 0,
      page: 71,
      proof: "TEIRESIAS. Bethink thee that *thou treadest once again The razor edge of peril.*",
    },
    {
      question: "What does Teiresias foretell?",
      options: ["A victory over Argos", "That Creon will lose a child", "The return of Oedipus"],
      answer: 1,
      page: 73,
      proof: "Thou shalt have given *the fruit of thine own loins* In quittance of thy murder, life for life",
    },
    {
      question: "How does Antigone die?",
      options: ["She starves", "Creon kills her", "She hangs herself"],
      answer: 2,
      page: 75,
      proof: "I saw the maiden lying strangled there, *A noose of linen twined about her neck*",
    },
    {
      question: "What does Haemon do before he kills himself?",
      options: ["He strikes at his father and misses", "He forgives his father", "He buries Polyneices"],
      answer: 0,
      page: 75,
      proof: "Drew his two-hilted sword and *smote, but missed His father* flying backwards.",
    },
    {
      question: "What does Eurydice do with her last breath?",
      options: ["She prays for Antigone", "She curses Creon", "She names a new king"],
      answer: 1,
      page: 76,
      proof: "with her last breath *She cursed thee, the slayer of her child.*",
    },
  ],
  quotes: [
    { start: "No man shall say that _I_", end: "betrayed a brother.", page: 58, theme: "Family", use: "For Antigone's motive, stated from the first scene." },
    { start: "And I contemn the man who sets his friend", end: "Before his country.", page: 60, theme: "Power", use: "For the principle behind Creon's order." },
    { start: "Many wonders there be,", end: "but naught more wondrous than man", page: 62, theme: "Human greatness", use: "For the chorus's praise of human skill, and its limits." },
    { start: "They were not born today nor yesterday;", end: "They die not; and none knoweth whence they sprang.", page: 64, theme: "Law and conscience", use: "For the laws that no king can change." },
    { start: "My nature is for mutual love,", end: "not hate.", page: 65, theme: "Family", use: "For Antigone's answer to the logic of friend and enemy." },
    { start: "A State for one man", end: "is no State at all.", page: 68, theme: "Power", use: "For Haemon's case against one-man rule." },
    { start: "Unwept, unwed, unfriended,", end: "hence I go", page: 70, theme: "Solitude", use: "For the human cost of her choice." },
    { start: "No fool, the saw goes,", end: "like the obstinate fool.", page: 72, theme: "Stubbornness", use: "For the warning that Creon refuses to hear." },
    { start: "Almost I am persuaded it is best", end: "To keep through life the law ordained of old.", page: 73, theme: "Law and conscience", use: "For Creon's change of mind, which comes too late." },
    { start: "Chastisement for errors past", end: "Wisdom brings to age at last.", page: 76, theme: "Stubbornness", use: "For the lesson of the last lines." },
  ],
  oral: [
    {
      question: "Who is the tragic hero, Antigone or Creon?",
      hints: [
        { label: "Antigone", text: "She chooses her fate knowing that it means death.", page: 64 },
        { label: "Creon", text: "He rules, makes an error, and loses everyone.", page: 76 },
        { label: "Both", text: "The chorus speaks of stubbornness in each of them.", page: 64 },
      ],
    },
    {
      question: "Is Creon simply a tyrant?",
      hints: [
        { label: "A principle", text: "He puts the safety of the state first after a war.", page: 60 },
        { label: "Excess", text: "He claims that the state belongs to the ruler.", page: 68 },
        { label: "Remorse", text: "He accepts that the fault is his own.", page: 75 },
      ],
    },
    {
      question: "What part does Ismene play?",
      hints: [
        { label: "Prudence", text: "She reminds her sister of their weakness.", page: 59 },
        { label: "Loyalty", text: "She offers to die with her.", page: 65 },
        { label: "Contrast", text: "Her doubts make Antigone's firmness stand out.", page: 65 },
      ],
    },
    {
      question: "When should a person disobey the law?",
      hints: [
        { label: "Conscience", text: "Antigone appeals to laws above the king.", page: 64 },
        { label: "Order", text: "Creon says that anarchy ruins states.", page: 67 },
        { label: "Opinion", text: "Haemon says that the city is on her side.", page: 68 },
      ],
    },
  ],
  sheet: {
    story:
      "Creon, king of Thebes, forbids the burial of Polyneices, who attacked the city. Antigone buries her brother all the same and is walled up alive. Warned by the prophet Teiresias, Creon changes his mind too late: Antigone, his son Haemon and his wife Eurydice have all killed themselves.",
    people: [
      { name: "Antigone", text: "daughter of Oedipus, who buries her brother" },
      { name: "Ismene", text: "her sister, prudent and afraid" },
      { name: "Creon", text: "their uncle, the new king of Thebes" },
      { name: "Haemon", text: "his son, engaged to Antigone" },
      { name: "Teiresias", text: "the blind prophet" },
      { name: "Eurydice", text: "Creon's wife" },
      { name: "The Chorus", text: "the elders of Thebes" },
    ],
    themes: [
      { name: "Law and conscience", text: "the king's decree against unwritten laws" },
      { name: "Family and city", text: "two duties that cannot both be kept" },
      { name: "Power", text: "a ruler who no longer listens" },
      { name: "Stubbornness", text: "what does not bend is broken" },
    ],
    quotes: [1, 3, 4, 5, 7],
    passages: [
      { name: "The two sisters", page: 58 },
      { name: "The unwritten laws", page: 64 },
      { name: "Haemon against Creon", page: 67 },
      { name: "Teiresias's warning", page: 72 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "The play was probably first performed in Athens around 441 BC. It tells the end of the story of Oedipus's family, but Sophocles wrote it before Oedipus the King.",
          "For the Greeks, leaving a body unburied was a grave matter: the dead needed funeral rites to enter the underworld. A city could, however, refuse burial in its soil to a traitor. Both sides therefore have something to say.",
          "The audience were citizens of a democracy, used to hearing opposite speeches before making a decision.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "The play moves through a series of duels: Antigone and Ismene, Creon and the guard, Creon and Antigone, Creon and Haemon, Creon and Teiresias. Creon is present in almost all of them.",
          "Antigone leaves the stage long before the end. The last part belongs to Creon and to the results of his decision.",
          "Messengers tell of the deaths. The imagination of the audience does the rest.",
        ],
      },
      {
        title: "Language",
        paragraphs: [
          "In the quarrels the characters answer each other line by line. This quick exchange makes the conflict sharper.",
          "Images of the ship, the bridle, iron and trees all ask the same question: must one bend or hold firm?",
          "Antigone calls her tomb a bridal bower: the wedding she will never have and her burial become one.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Antigone is brave and clear-minded, but also proud and harsh with her sister.",
          "Creon is not a monster at the start. He becomes unjust because he takes every piece of advice for an attack.",
          "Haemon and Ismene stand between the two sides and try to save what can be saved.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "The philosopher Hegel saw in the play the clash of two rights, each one partial: that of the family and that of the state. Other readers answer that the ending gives Antigone the better case.",
          "The lines in which she says that she would not have done as much for a husband or a child have troubled many readers, and some have thought that they were added later.",
          "The play has often been rewritten. Jean Anouilh staged his own Antigone in Paris in 1944, during the German occupation.",
        ],
      },
    ],
    passages: [
      {
        title: "The sisters part",
        page: 59,
        quote: "Go thine own way; myself will bury him.",
        comment:
          "One short line ends the discussion. Antigone chooses to act alone, and her solitude begins here.",
      },
      {
        title: "Death as gain",
        page: 64,
        quote: "I knew that I must die, E’en hadst thou not proclaimed it",
        comment:
          "She takes away the king's only weapon. A threat of death has no force over someone who has already accepted it.",
      },
      {
        title: "Whose state?",
        page: 68,
        quote: "As monarch of a desert thou wouldst shine.",
        comment:
          "Haemon uses irony. A king who listens to nobody would be perfect in a land without people.",
      },
      {
        title: "Creon's confession",
        page: 75,
        quote: "The fault was mine, mine only, O my son!",
        comment:
          "The man who blamed everyone else now blames himself. The chorus answers that he sees the truth too late.",
      },
    ],
    questions: [
      {
        question: "Is Antigone right to disobey?",
        plan: [
          "She defends a duty that the gods and the people recognise.",
          "Her refusal of any compromise also has a cost, for Ismene and Haemon.",
          "The ending condemns Creon, but the play does not hide the danger of two people who will not bend.",
        ],
      },
      {
        question: "Why does Creon fall?",
        plan: [
          "He starts from a defensible idea: the good of the city.",
          "He confuses the city with himself and rejects every warning.",
          "He learns through suffering, when nothing can be repaired.",
        ],
      },
      {
        question: "Why is this play still performed today?",
        plan: [
          "It asks a question that every society meets: may one break an unjust law?",
          "It gives strong arguments to both sides.",
          "Each period has found its own conflicts in it.",
        ],
      },
    ],
  },
  checked: "2027-01-01",
};
