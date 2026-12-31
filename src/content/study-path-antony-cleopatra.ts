import type { StudyPath } from "./study-paths";

const scenes = (act: number, count: number) => Array.from({ length: count }, (_, i) => `${act}.${i + 1}`);

export const ANTONY_CLEOPATRA: StudyPath = {
  lang: "en",
  bookSlug: "antony-and-cleopatra-william-shakespeare",
  title: "Antony and Cleopatra",
  author: "William Shakespeare",
  year: 1607,
  exam: "WASSCE Literature-in-English, 2026 to 2030 (WAEC)",
  theme: "The Shakespeare play on the West African syllabus",
  source: {
    label: "WAEC Literature-in-English syllabus, 2026-2030",
    url: "https://waecnigeria.org/sites/default/files/2023-06/LITERATURE-IN-ENG%202026-2030.pdf",
  },
  metaTitle: "Antony and Cleopatra WASSCE revision: plan, quiz and quotes",
  metaDescription:
    "Free WASSCE revision for Antony and Cleopatra: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the play act by act, check that you have understood it and practise for your essay. Every answer takes you to the right page of the play.",
  unit: { one: "Scene", many: "Scenes" },
  unitNames: [...scenes(1, 5), ...scenes(2, 7), ...scenes(3, 13), ...scenes(4, 15), ...scenes(5, 2)],
  chapterPages: [
    3, 4, 8, 10, 12,
    13, 14, 19, 20, 20, 23, 26,
    29, 30, 32, 33, 34, 35, 36, 38, 38, 39, 39, 41, 42,
    46, 46, 47, 48, 49, 50, 51, 51, 52, 53, 53, 53, 54, 54, 57,
    59, 61,
  ],
  lastPage: 69,
  parts: [
    {
      title: "Act 1: Egypt and Rome",
      from: 1,
      to: 5,
      summary:
        "Antony, one of the three rulers of the Roman world, lives in Alexandria with Queen Cleopatra. News that his wife Fulvia is dead and that Pompey threatens Rome forces him to leave. In Rome, Octavius Caesar blames him for his pleasures. Cleopatra waits.",
      points: [
        "The play opens with a Roman judgment on Antony before he appears.",
        "Egypt is feeling, feast and play; Rome is duty, politics and war.",
        "Cleopatra keeps changing her mood to hold Antony.",
      ],
    },
    {
      title: "Act 2: A marriage of policy",
      from: 6,
      to: 12,
      summary:
        "To make peace with Caesar, Antony marries Caesar's sister Octavia. Enobarbus describes Cleopatra on her barge and predicts that Antony will not leave her. Cleopatra strikes the messenger who brings news of the marriage. The rulers make a truce with Pompey and drink on his ship.",
      points: [
        "Enobarbus gives the most famous portrait of Cleopatra, and he is a plain-speaking soldier.",
        "A soothsayer warns Antony that his luck fails when Caesar is near.",
        "On the galley, Menas offers Pompey the whole world; Pompey refuses for his honour.",
      ],
    },
    {
      title: "Act 3: Actium",
      from: 13,
      to: 25,
      summary:
        "Caesar and Antony quarrel again; Octavia is caught between them and Antony returns to Egypt. Against advice, Antony fights at sea at Actium. Cleopatra's ships flee and he follows. Ashamed, he rages when he finds Caesar's messenger kissing her hand, and Enobarbus decides to leave him.",
      points: [
        "Antony chooses the sea because he is dared, and because Cleopatra has ships.",
        "His flight is a loss of honour that he feels more than a loss of land.",
        "Enobarbus's reason pulls against his loyalty.",
      ],
    },
    {
      title: "Act 4: Defeat and death of Antony",
      from: 26,
      to: 40,
      summary:
        "Enobarbus deserts and dies of shame when Antony sends his treasure after him. Antony wins one day on land, then his fleet yields. He believes Cleopatra has betrayed him. She sends word that she is dead; he falls on his sword and dies in her arms at the monument.",
      points: [
        "Antony's generosity to a deserter shows his greatness at the moment of ruin.",
        "He compares himself to a cloud that changes shape: he no longer knows who he is.",
        "A false message leads to a real death.",
      ],
    },
    {
      title: "Act 5: The death of Cleopatra",
      from: 41,
      to: 42,
      summary:
        "Caesar wants to lead Cleopatra through Rome in triumph. She learns this from Dolabella. Dressed as a queen, she lets an asp brought in a basket of figs bite her, and dies with Iras and Charmian. Caesar orders that she be buried beside Antony.",
      points: [
        "Cleopatra refuses to be acted and mocked in Rome.",
        "Her death is staged as a meeting with Antony, whom she calls husband.",
        "Caesar wins the world, but admits the fame of the two lovers.",
      ],
    },
  ],
  quiz: [
    {
      question: "How does Philo describe Antony at the start?",
      options: ["As a strumpet's fool", "As a model general", "As a sick old man"],
      answer: 0,
      page: 3,
      proof: `of the world transform’d Into a *strumpet’s fool.*`,
    },
    {
      question: "What does the soothsayer tell Charmian?",
      options: ["She will marry a king", "She will outlive her mistress", "She will leave Egypt"],
      answer: 1,
      page: 5,
      proof: `You shall *outlive the lady* whom you serve.`,
    },
    {
      question: "What news about his wife does Antony receive in Act 1?",
      options: ["She has remarried", "She has gone to Athens", "She is dead"],
      answer: 2,
      page: 7,
      proof: `*Fulvia thy wife is dead.*`,
    },
    {
      question: "What gift does Alexas bring Cleopatra from Antony?",
      options: ["A pearl", "A crown", "A ring"],
      answer: 0,
      page: 13,
      proof: `This *orient pearl.*`,
    },
    {
      question: "Who is Octavia?",
      options: ["Pompey's daughter", "Caesar's sister", "Lepidus's wife"],
      answer: 1,
      page: 25,
      proof: `*Caesar’s sister* is called Octavia.`,
    },
    {
      question: "Who proposes that Antony marry Octavia?",
      options: ["Enobarbus", "Lepidus", "Agrippa"],
      answer: 2,
      page: 17,
      proof: `AGRIPPA. *Thou hast a sister* by the mother’s side, Admired Octavia.`,
    },
    {
      question: "Who describes Cleopatra's barge on the river of Cydnus?",
      options: ["Enobarbus", "Antony", "Caesar"],
      answer: 0,
      page: 18,
      proof: `ENOBARBUS. I will tell you. *The barge she sat in*, like a burnished throne`,
    },
    {
      question: "What does Cleopatra do to the messenger who says Antony is married?",
      options: ["She rewards him", "She strikes him down", "She sends him to prison"],
      answer: 1,
      page: 22,
      proof: `The most infectious pestilence upon thee! [_*Strikes him down.*_]`,
    },
    {
      question: "What does Menas suggest to Pompey on the galley?",
      options: ["To make peace for ever", "To sail to Egypt", "To cut the cable and kill the three rulers"],
      answer: 2,
      page: 28,
      proof: `Let me *cut the cable*, And when we are put off, fall to their throats.`,
    },
    {
      question: "How does Antony decide to fight Caesar at Actium?",
      options: ["By sea", "By land", "By single combat only"],
      answer: 0,
      page: 37,
      proof: `ANTONY. *By sea, by sea.*`,
    },
    {
      question: "What happens to Cleopatra's sixty ships during the battle?",
      options: ["They sink Caesar's fleet", "They turn and flee", "They never leave harbour"],
      answer: 1,
      page: 39,
      proof: `With all their sixty, *fly and turn the rudder.*`,
    },
    {
      question: "What does Antony order to be done to Thidias?",
      options: ["To be thanked", "To be hanged", "To be whipped"],
      answer: 2,
      page: 44,
      proof: `Take hence this jack and *whip him.*`,
    },
    {
      question: "What does Antony send after Enobarbus when he deserts?",
      options: ["His treasure", "An army", "A curse"],
      answer: 0,
      page: 50,
      proof: `Go, Eros, *send his treasure after.*`,
    },
    {
      question: "What do the soldiers believe the strange music means?",
      options: ["Victory is certain", "The god Hercules is leaving Antony", "Cleopatra is coming"],
      answer: 1,
      page: 48,
      proof: `’Tis *the god Hercules*, whom Antony loved, Now leaves him.`,
    },
    {
      question: "What does Antony cry when his fleet yields?",
      options: ["\"We fight again!\"", "\"Caesar is mine!\"", "\"All is lost!\""],
      answer: 2,
      page: 53,
      proof: `*All is lost!* This foul Egyptian hath betrayed me.`,
    },
    {
      question: "What message does Cleopatra send Antony from the monument?",
      options: ["That she has killed herself", "That she has joined Caesar", "That she is sailing away"],
      answer: 0,
      page: 54,
      proof: `Mardian, go tell him *I have slain myself.*`,
    },
    {
      question: "What does Eros do when Antony asks him to kill him?",
      options: ["He obeys", "He kills himself instead", "He runs away"],
      answer: 1,
      page: 56,
      proof: `Why, there then! [_*kills himself*_]`,
    },
    {
      question: "What brings the asps to Cleopatra?",
      options: ["A box of jewels", "A soldier's helmet", "A basket carried by a rural fellow with figs"],
      answer: 2,
      page: 66,
      proof: `Here is a rural fellow That will not be denied your highness’ presence. He *brings you figs.*`,
    },
    {
      question: "Who tells Cleopatra that Caesar will lead her in triumph?",
      options: ["Dolabella", "Proculeius", "Gallus"],
      answer: 0,
      page: 63,
      proof: `DOLABELLA. Madam, *he will.* I know it.`,
    },
    {
      question: "Where does Caesar say Cleopatra shall be buried?",
      options: ["In Rome", "By her Antony", "In the sea"],
      answer: 1,
      page: 69,
      proof: `She shall be buried *by her Antony.*`,
    },
  ],
  quotes: [
    { start: "Let Rome in Tiber melt,", end: "and the wide arch Of the ranged empire fall!", page: 3, theme: "Love and power", use: "For Antony's rejection of Rome at the start." },
    { start: "There’s beggary in the love", end: "that can be reckoned.", page: 3, theme: "Love and power", use: "For love presented as beyond measure." },
    { start: "These strong Egyptian fetters I must break,", end: "Or lose myself in dotage.", page: 7, theme: "Identity", use: "For Antony's inner struggle: love as chains." },
    { start: "Age cannot wither her,", end: "nor custom stale Her infinite variety.", page: 19, theme: "Cleopatra", use: "For Cleopatra's power of renewal. Essential." },
    { start: "I’ th’ East", end: "my pleasure lies.", page: 20, theme: "Egypt and Rome", use: "For Antony's marriage of policy, which he does not mean to honour." },
    { start: "My heart was to thy rudder tied by th’ strings,", end: "And thou shouldst tow me after.", page: 41, theme: "Love and power", use: "For Actium: love overrules the soldier." },
    { start: "I am alone the villain of the earth,", end: "And feel I am so most.", page: 50, theme: "Loyalty", use: "For Enobarbus's remorse." },
    { start: "I am dying,", end: "Egypt, dying.", page: 58, theme: "Death", use: "For the death of Antony, who calls his queen by the name of her country." },
    { start: "I have Immortal longings", end: "in me.", page: 67, theme: "Death", use: "For Cleopatra turning death into a kind of victory." },
    { start: "I am fire and air;", end: "my other elements I give to baser life.", page: 67, theme: "Identity", use: "For her transformation at the end." },
  ],
  oral: [
    {
      question: "How are Rome and Egypt contrasted?",
      hints: [
        { label: "Roman view", text: "Antony's love is seen as a weakness.", page: 3 },
        { label: "Egypt", text: "Feasting, music and Cleopatra's barge.", page: 18 },
        { label: "Caesar", text: "Duty and self-control against levity.", page: 29 },
      ],
    },
    {
      question: "How does Shakespeare present Cleopatra?",
      hints: [
        { label: "Tactics", text: "She pretends to be ill to hold Antony.", page: 9 },
        { label: "Rage", text: "She attacks the messenger.", page: 22 },
        { label: "Grandeur", text: "She dies dressed as a queen.", page: 66 },
      ],
    },
    {
      question: "Is Antony a tragic hero?",
      hints: [
        { label: "Greatness", text: "His past endurance as a soldier.", page: 11 },
        { label: "Error", text: "He chooses to fight at sea.", page: 37 },
        { label: "Fall", text: "He no longer knows his own shape.", page: 55 },
      ],
    },
    {
      question: "What is the role of Enobarbus?",
      hints: [
        { label: "Comedy and sense", text: "He speaks bluntly about women and politics.", page: 7 },
        { label: "Conflict", text: "Reason tells him to leave a fallen master.", page: 43 },
        { label: "Remorse", text: "He dies of his own betrayal.", page: 52 },
      ],
    },
  ],
  sheet: {
    story:
      "Antony, ruler of the eastern Roman world, is torn between his duty to Rome and his love for Cleopatra, queen of Egypt. Defeated by Octavius Caesar, he kills himself; Cleopatra follows him rather than be shown in Rome as a captive.",
    people: [
      { name: "Mark Antony", text: "a great soldier divided between two worlds" },
      { name: "Cleopatra", text: "queen of Egypt, changeable and majestic" },
      { name: "Octavius Caesar", text: "cool, political, the winner" },
      { name: "Enobarbus", text: "Antony's frank friend, who deserts him" },
      { name: "Octavia", text: "Caesar's gentle sister, Antony's wife" },
      { name: "Lepidus", text: "the weak third ruler" },
      { name: "Pompey", text: "the rival at sea" },
      { name: "Charmian and Iras", text: "Cleopatra's attendants" },
    ],
    themes: [
      { name: "Love and power", text: "a passion that costs an empire" },
      { name: "Egypt and Rome", text: "pleasure and imagination against duty and calculation" },
      { name: "Loyalty", text: "who stays with a losing master?" },
      { name: "Honour and death", text: "dying to remain oneself" },
    ],
    quotes: [0, 3, 5, 7, 8],
    passages: [
      { name: "The opening", page: 3 },
      { name: "The barge", page: 18 },
      { name: "The flight at Actium", page: 39 },
      { name: "Antony dies", page: 58 },
      { name: "Cleopatra's death", page: 67 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Shakespeare wrote the tragedy around 1606-1607, at the beginning of the reign of James I. It was printed in the First Folio of 1623.",
          "His main source was Plutarch's life of Antony, in Sir Thomas North's English translation. Enobarbus's description of the barge follows North closely but turns prose into poetry.",
          "The action covers about ten years of Roman history, ending in 30 BC. Caesar's victory led to the rule of one man, and he later took the name Augustus.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "The play has many short scenes and moves constantly between Alexandria, Rome, ships and battlefields. The speed gives the sense of a whole world at stake.",
          "It has two climaxes of death: Antony's in Act 4 and Cleopatra's in Act 5. The last act belongs to her.",
          "Scenes answer one another: praise is followed by mockery, a Roman view by an Egyptian one, so that no single judgment is left standing.",
        ],
      },
      {
        title: "Language and imagery",
        paragraphs: [
          "Images of enormous size surround the lovers: the world, the sun, the moon, the ocean, \"new heaven, new earth\".",
          "Images of melting and dissolving return: Rome may melt into the Tiber, Antony feels his shape dissolve like a cloud, and Cleopatra sees the crown of the earth melt.",
          "Caesar's speech is measured and practical; Cleopatra's is full of exaggeration, wit and sudden turns.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Antony is generous and great, but also rash. He wants both Rome and Egypt and cannot keep them.",
          "Cleopatra is an actress in life: she plans her moods, yet her grief is real. Enobarbus's phrase \"infinite variety\" resists any simple judgment.",
          "Enobarbus is the voice of reason. His death suggests that reason without loyalty is not enough to live by.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Is this a tragedy of weakness or of transcendence? A Roman reading sees a general ruined by desire; another sees two people who create in words a greatness that politics cannot reach.",
          "Egypt is often described by Romans as feminine, excessive and foreign. The play repeats these prejudices and also lets Cleopatra answer them with power and intelligence.",
          "Performance is a central idea: Cleopatra fears being played by a boy in Rome, while on Shakespeare's stage a boy actor was speaking those very words.",
        ],
      },
    ],
    passages: [
      {
        title: "Antony's embrace",
        page: 3,
        quote: "Kingdoms are clay.",
        comment:
          "Three words dismiss everything a Roman ruler should value. The whole play tests whether Antony can live by them.",
      },
      {
        title: "Cleopatra on the Cydnus",
        page: 18,
        quote: "The barge she sat in, like a burnished throne, Burned on the water.",
        comment:
          "Gold, fire and water are joined: the queen is presented as a work of art that overwhelms the senses. The speaker is the least romantic man in the play.",
      },
      {
        title: "The cloud",
        page: 55,
        quote: "Yet cannot hold this visible shape, my knave.",
        comment:
          "Antony compares himself to a changing cloud. Losing Cleopatra and the war means losing the outline of his identity.",
      },
      {
        title: "Lament for Antony",
        page: 59,
        quote: "there is nothing left remarkable Beneath the visiting moon.",
        comment:
          "The world itself seems emptied. Cleopatra's grief enlarges Antony into a measure of all things.",
      },
      {
        title: "The asp",
        page: 67,
        quote: "Dost thou not see my baby at my breast That sucks the nurse asleep?",
        comment:
          "The instrument of death becomes an infant and death becomes sleep. The image turns violence into tenderness.",
      },
    ],
    questions: [
      {
        question: "\"Antony loses the world for love.\" Discuss.",
        plan: [
          "Yes: he leaves Octavia, follows Cleopatra at Actium and abandons command.",
          "Also no: Caesar's calculation, Antony's pride and his rash choices play their part.",
          "The play asks whether what he gains is worth more than what he loses.",
        ],
      },
      {
        question: "How does Shakespeare make Cleopatra both comic and tragic?",
        plan: [
          "Comic: jealousy, tricks, blows to the messenger.",
          "Tragic: grief for Antony and refusal of humiliation.",
          "Her variety is the point: she remains a performer to the last, and the performance becomes sincere.",
        ],
      },
      {
        question: "Compare Antony and Octavius Caesar as leaders.",
        plan: [
          "Antony: courage and generosity that win devotion.",
          "Caesar: patience, control and political skill that win the war.",
          "Each lacks what the other has, and the play does not simply prefer the winner.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
