import type { StudyPath } from "./study-paths";

export const SILAS_MARNER: StudyPath = {
  lang: "en",
  bookSlug: "silas-marner-george-eliot",
  title: "Silas Marner",
  author: "George Eliot",
  year: 1861,
  exam: "VCE English (Victoria, Australia)",
  theme: "A novel studied for VCE English",
  metaTitle: "Silas Marner revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for George Eliot's Silas Marner: a chapter-by-chapter reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the novel chapter by chapter, check that you have understood it and practise for your essay. Every answer takes you to the right page.",
  unit: { one: "Chapter", many: "Chapters" },
  unitNames: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "Conclusion"],
  chapterPages: [2, 8, 13, 19, 23, 26, 32, 35, 40, 44, 53, 64, 68, 72, 80, 80, 89, 95, 98, 104, 105, 106],
  lastPage: 108,
  parts: [
    {
      title: "The weaver and his gold",
      units: [1, 2],
      summary:
        "Silas Marner, a weaver in a small religious community at Lantern Yard, is falsely accused of theft, betrayed by his friend William Dane and abandoned by his fiancée. He moves to the village of Raveloe, where he lives alone, working at his loom and hoarding gold.",
      points: [
        "The drawing of lots declares an innocent man guilty.",
        "Silas loses his trust in God and in people.",
        "Gold takes the place of human ties.",
      ],
    },
    {
      title: "Godfrey's secret and the robbery",
      from: 3,
      to: 10,
      summary:
        "Godfrey Cass, the Squire's eldest son, is secretly married to Molly and is blackmailed by his brother Dunstan. Dunstan kills Godfrey's horse, Wildfire, then steals Silas's gold and disappears. Robbed, Silas runs to the Rainbow inn; the villagers begin to pity him and Dolly Winthrop visits him.",
      points: [
        "Two stories, the weaver's and the Casses', are tied together.",
        "The loss of the gold brings Silas back among people.",
        "The village is described with humour.",
      ],
    },
    {
      title: "The child on the hearth",
      from: 11,
      to: 15,
      summary:
        "On New Year's Eve, Molly, on her way to expose Godfrey, takes opium and dies in the snow. Her little girl walks into Silas's cottage, and in her golden hair he first thinks he sees his gold. He keeps the child, names her Eppie, and Godfrey, now free, marries Nancy without admitting that he is the father.",
      points: [
        "A golden child replaces the lost gold.",
        "Dolly teaches Silas how to bring up a child.",
        "Godfrey's silence looks easy but has a price.",
      ],
    },
    {
      title: "Sixteen years later",
      from: 16,
      to: 19,
      summary:
        "Eppie has grown up and is to marry Aaron, Dolly's son. When the stone-pit is drained, Dunstan's skeleton is found with the gold. Godfrey, shaken, confesses the truth to Nancy, and they go to claim Eppie. She chooses to stay with Silas.",
      points: [
        "The hidden past comes to light.",
        "Nancy and Godfrey are childless.",
        "Fatherhood is proved by care more than by blood.",
      ],
    },
    {
      title: "Peace",
      from: 20,
      to: 22,
      summary:
        "Godfrey accepts his punishment. Silas goes back to Lantern Yard, which has been swept away: he will never know whether his innocence was recognised. But he has light enough to trust again. The novel ends with Eppie's wedding.",
      points: [
        "Some questions stay without an answer.",
        "Trust is restored through love.",
        "The village celebrates the man it once feared.",
      ],
    },
  ],
  quiz: [
    {
      question: "What is Silas Marner's trade?",
      options: ["Weaver", "Blacksmith", "Carpenter"],
      answer: 0,
      page: 3,
      proof: `such a *linen-weaver*, named Silas Marner`,
    },
    {
      question: "What was the church community of Silas's youth called?",
      options: ["The Red House", "Lantern Yard", "The Rainbow"],
      answer: 1,
      page: 5,
      proof: `the church assembling in *Lantern Yard*`,
    },
    {
      question: "Who was Silas's close friend who betrayed him?",
      options: ["Godfrey Cass", "Mr. Macey", "William Dane"],
      answer: 2,
      page: 5,
      proof: `The real name of the friend was *William Dane*`,
    },
    {
      question: "How was Silas declared guilty?",
      options: ["By the drawing of lots", "By a judge", "By a witness"],
      answer: 0,
      page: 7,
      proof: `_The *lots* declared that Silas Marner was guilty._`,
    },
    {
      question: "What does Silas cling to in Raveloe?",
      options: ["His garden", "His work and his money", "The inn"],
      answer: 1,
      page: 24,
      proof: `he had clung with all the force of his nature to *his work and his money*`,
    },
    {
      question: "What is Godfrey's horse called?",
      options: ["Bryce", "Keating", "Wildfire"],
      answer: 2,
      page: 15,
      proof: `“Well, then, *sell Wildfire.*”`,
    },
    {
      question: "Where was Silas's gold hidden?",
      options: ["In a hole under the bricks of the floor", "In the chimney", "In a chest at the inn"],
      answer: 0,
      page: 24,
      proof: `swept away the sand without noticing any change, and *removed the bricks*`,
    },
    {
      question: "What does Dolly Winthrop bring to Silas?",
      options: ["A dog", "Lard-cakes", "A Bible"],
      answer: 1,
      page: 48,
      proof: `removed the white cloth that covered her *lard-cakes*`,
    },
    {
      question: "What letters are pricked on the cakes?",
      options: ["S. M.", "A. B. C.", "I. H. S."],
      answer: 2,
      page: 49,
      proof: `“It’s *I. H. S.*,” said Silas`,
    },
    {
      question: "What did Silas first think he saw on his hearth?",
      options: ["His gold", "A cat", "A burning log"],
      answer: 0,
      page: 67,
      proof: `it seemed as if there were *gold* on the floor in front of the hearth`,
    },
    {
      question: "Who does the child remind Silas of?",
      options: ["His mother", "His little sister", "Sarah"],
      answer: 1,
      page: 67,
      proof: `Could this be *his little sister* come back to him in a dream`,
    },
    {
      question: "Whose child does Godfrey recognise in Silas's arms?",
      options: ["Dunstan's", "Nancy's", "His own"],
      answer: 2,
      page: 68,
      proof: `It was *his own child*, carried in Silas Marner’s arms.`,
    },
    {
      question: "What name does Silas give the child?",
      options: ["Eppie", "Nancy", "Priscilla"],
      answer: 0,
      page: 75,
      proof: `“We called her *Eppie*,” said Silas.`,
    },
    {
      question: "What was the child's name taken from?",
      options: ["A village custom", "His mother and sister", "A song"],
      answer: 1,
      page: 75,
      proof: `“*My mother’s name* was Hephzibah,” said Silas, “and my little sister was named after her.”`,
    },
    {
      question: "How long after the robbery is Godfrey's wrong said to have lasted?",
      options: ["Five years", "Thirty years", "Fifteen years or more"],
      answer: 2,
      page: 98,
      proof: `for *fifteen years.* It’s another you did the wrong to`,
    },
    {
      question: "What did Silas once fear about Eppie?",
      options: ["That she might be changed back into gold", "That she would be ill", "That she would not learn to speak"],
      answer: 0,
      page: 98,
      proof: `as if *you might be changed into the gold again*`,
    },
    {
      question: "What does Silas now say about the money?",
      options: ["It is all he wants", "It takes no hold of him", "He will spend it on land"],
      answer: 1,
      page: 98,
      proof: `“*It takes no hold of me now*,” he said`,
    },
    {
      question: "Whom is Eppie promised to marry?",
      options: ["A gentleman", "The parson's son", "A working-man"],
      answer: 2,
      page: 103,
      proof: `I’m promised to marry *a working-man*`,
    },
    {
      question: "What does Silas find on returning to his old town?",
      options: ["The old place is all swept away", "William Dane in prison", "A letter clearing him"],
      answer: 0,
      page: 107,
      proof: `“*The old place is all swep’ away*,”`,
    },
    {
      question: "Who says they were the first to say there was no harm in Silas?",
      options: ["Dolly", "Mr. Macey", "Mr. Snell"],
      answer: 1,
      page: 108,
      proof: `I was *the first to say there was no harm in you*`,
    },
  ],
  quotes: [
    { start: "there is no just God that governs the earth righteously,", end: "but a God of lies, that bears witness against the innocent.", page: 8, theme: "Faith", use: "For Silas's despair after the false accusation." },
    { start: "He seemed to weave, like the spider,", end: "from pure impulse, without reflection.", page: 9, theme: "Isolation", use: "For the life of work without meaning." },
    { start: "His gold, as he hung over it and saw it grow,", end: "gathered his power of loving together into a hard isolation like its own.", page: 24, theme: "Money", use: "For what the gold does to Silas." },
    { start: "his fingers encountered", end: "soft warm curls.", page: 67, theme: "Redemption", use: "For the moment when a child replaces the gold." },
    { start: "Eppie was a creature of endless claims", end: "and ever-growing desires", page: 76, theme: "Love", use: "For the contrast between the child and the gold." },
    { start: "Eppie called him away from his weaving,", end: "and made him think all its pauses a holiday", page: 76, theme: "Love", use: "For the way the child gives Silas a new life." },
    { start: "If you hadn’t been sent to save me,", end: "I should ha’ gone to the grave in my misery.", page: 98, theme: "Redemption", use: "For Silas's own view of Eppie." },
    { start: "I can’t feel as I’ve got", end: "any father but one", page: 103, theme: "Fatherhood", use: "For Eppie's choice." },
    { start: "that doesn’t hinder there _being_ a rights,", end: "Master Marner, for all it’s dark to you and me.", page: 107, theme: "Faith", use: "For Dolly's simple trust in justice." },
    { start: "I’ve had light enough to trusten by;", end: "and now she says she’ll never leave me, I think I shall trusten till I die.", page: 107, theme: "Faith", use: "For the recovery of trust at the end." },
  ],
  oral: [
    {
      question: "How does Silas change?",
      hints: [
        { label: "Before", text: "A trusting young man, then a bitter one.", page: 8 },
        { label: "Miser", text: "His gold isolates him.", page: 23 },
        { label: "Father", text: "Eppie leads him out to the world.", page: 76 },
      ],
    },
    {
      question: "Who is the better father, Silas or Godfrey?",
      hints: [
        { label: "Choice", text: "Silas insists on keeping the child.", page: 69 },
        { label: "Claim", text: "Godfrey speaks of duty and fortune.", page: 102 },
        { label: "Answer", text: "Eppie chooses.", page: 103 },
      ],
    },
    {
      question: "What part does the community play?",
      hints: [
        { label: "Suspicion", text: "Silas is viewed as strange.", page: 2 },
        { label: "Help", text: "Dolly offers practical kindness.", page: 48 },
        { label: "Welcome", text: "The village celebrates the wedding.", page: 108 },
      ],
    },
  ],
  sheet: {
    story:
      "Falsely accused of theft, the weaver Silas Marner lives alone in Raveloe, loving only his gold. It is stolen; then a little girl arrives in his cottage. Bringing her up gives him back a life among people. Sixteen years later her real father claims her, but she chooses Silas.",
    people: [
      { name: "Silas Marner", text: "a linen-weaver" },
      { name: "Eppie", text: "the child he brings up" },
      { name: "Godfrey Cass", text: "her real father, the Squire's son" },
      { name: "Nancy Lammeter", text: "Godfrey's second wife" },
      { name: "Dunstan Cass", text: "Godfrey's brother, who steals the gold" },
      { name: "Molly Farren", text: "Eppie's mother" },
      { name: "Dolly and Aaron Winthrop", text: "the kind neighbour and her son" },
    ],
    themes: [
      { name: "Isolation and community", text: "from miser to neighbour" },
      { name: "Gold and the child", text: "two treasures, one dead and one alive" },
      { name: "Faith", text: "trust lost and found again" },
      { name: "Fatherhood", text: "blood against care" },
    ],
    quotes: [2, 3, 5, 7, 9],
    passages: [
      { name: "The accusation", page: 7 },
      { name: "The empty hole", page: 23 },
      { name: "The child on the hearth", page: 67 },
      { name: "Eppie's choice", page: 103 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "George Eliot, the pen name of Mary Ann Evans, published the novel in 1861.",
          "It is set in the early nineteenth century, when hand weaving was still a village trade and factories were growing.",
          "Eliot had moved away from the strict faith of her youth but remained interested in what religion does for people.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Two parts separated by about sixteen years, followed by a conclusion.",
          "Two plots, Silas's and the Casses', meet through the gold and the child.",
          "The story has the shape of a fable: loss, gift and restoration.",
        ],
      },
      {
        title: "Images and style",
        paragraphs: [
          "Gold and golden hair link the two treasures.",
          "Weaving and the spider describe a mechanical life; gardens and flowers accompany Eppie.",
          "Dialect gives the villagers their own voice; the narrator comments with sympathy and irony.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Silas is passive in misfortune, but firm when the child is at stake.",
          "Godfrey is not wicked but weak: he trusts to chance.",
          "Dolly combines simple faith with practical help.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Critics discuss how realism and fairy tale live together in the novel.",
          "Eliot's epigraph from Wordsworth places it in a Romantic tradition about childhood.",
          "The vanished Lantern Yard can be read as a sign of industrial change.",
        ],
      },
    ],
    passages: [
      {
        title: "The empty hole",
        page: 24,
        quote: "The sight of the empty hole made his heart leap violently",
        comment:
          "The sentence is physical: the loss is felt in the body before the mind accepts it. It will force Silas to seek help.",
      },
      {
        title: "Gold or child",
        page: 67,
        quote: "Gold!—his own gold—brought back to him as mysteriously as it had been taken away!",
        comment:
          "The short-sighted man mistakes the child's hair for coins. The error states the novel's exchange of one treasure for another.",
      },
      {
        title: "Two loves",
        page: 76,
        quote: "The gold had kept his thoughts in an ever-repeated circle, leading to nothing beyond itself",
        comment:
          "The circle of the miser is set against the child who pushes his thoughts forward.",
      },
      {
        title: "A weaver's hand",
        page: 103,
        quote: "it was a weaver’s hand, with a palm and finger-tips that were sensitive to such pressure",
        comment:
          "Eppie answers Godfrey while holding Silas's hand. The detail shows where she belongs.",
      },
    ],
    questions: [
      {
        question: "Is Silas Marner a story about money?",
        plan: [
          "The gold shapes Silas's solitary years and Dunstan's crime.",
          "Its loss opens the way to the village and to the child.",
          "Money matters less than what a person lives for.",
        ],
      },
      {
        question: "Does the novel show that good is rewarded?",
        plan: [
          "Silas receives a daughter and recovers his gold; Godfrey remains childless.",
          "But the old accusation is never cleared.",
          "Eliot shows consequences more than a perfect justice.",
        ],
      },
      {
        question: "What makes a family?",
        plan: [
          "Blood and law, as Godfrey argues.",
          "Daily care, as Silas and Eppie live it.",
          "The ending adds marriage and neighbours to the family.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
