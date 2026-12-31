import type { StudyPath } from "./study-paths";

export const DRACULA: StudyPath = {
  lang: "en",
  bookSlug: "dracula-bram-stoker",
  title: "Dracula",
  author: "Bram Stoker",
  year: 1897,
  exam: "Leaving Certificate English 2027 (Ireland)",
  theme: "A novel on the Leaving Certificate prescribed list",
  metaTitle: "Dracula revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Bram Stoker's Dracula: a chapter-by-chapter reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the novel chapter by chapter, check that you have understood it and practise for your essay. Every answer takes you to the right page.",
  unit: { one: "Chapter", many: "Chapters" },
  unitNames: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII"],
  chapterPages: [3, 10, 18, 26, 35, 40, 49, 57, 67, 76, 85, 93, 104, 114, 124, 133, 140, 148, 158, 166, 175, 184, 192, 200, 209, 219, 230],
  lastPage: 240,
  parts: [
    {
      title: "In Castle Dracula",
      from: 1,
      to: 4,
      summary:
        "Jonathan Harker, a young English solicitor, travels to Transylvania to help Count Dracula buy a house in England. Courteous at first, the Count makes him a prisoner. Harker sees that he casts no reflection and crawls down the walls like a lizard.",
      points: [
        "A diary lets us discover the danger with Harker.",
        "Hospitality turns into captivity.",
        "Modern notes meet old superstition.",
      ],
    },
    {
      title: "Lucy",
      from: 5,
      to: 12,
      summary:
        "In England, Mina, Harker's fiancée, and her friend Lucy exchange letters. A ship, the Demeter, reaches Whitby with its crew gone. Lucy grows weak, with two small wounds on her throat. Professor Van Helsing, called by Dr. Seward, tries garlic and blood transfusions, but she dies.",
      points: [
        "Letters, journals and cuttings build the story.",
        "Seward's patient Renfield announces his master.",
        "Science alone cannot save Lucy.",
      ],
    },
    {
      title: "The truth",
      from: 13,
      to: 16,
      summary:
        "Children report a 'Bloofer Lady'. Van Helsing convinces Seward, Arthur and Quincey that Lucy has become a vampire. In her tomb Arthur, her fiancé, drives the stake that frees her.",
      points: [
        "Doubt gives way to evidence.",
        "The dead woman must be released.",
        "A group forms around Van Helsing.",
      ],
    },
    {
      title: "Hunting the Count",
      from: 17,
      to: 23,
      summary:
        "Mina, now Harker's wife, puts all the documents in order. The men search Dracula's boxes of earth and leave her aside. The Count attacks her and makes her drink his blood; a wafer then burns her forehead. The group vows to destroy him.",
      points: [
        "Mina's method is a weapon.",
        "Keeping her apart exposes her.",
        "The mark makes the fight urgent.",
      ],
    },
    {
      title: "Back to the mountains",
      from: 24,
      to: 27,
      summary:
        "Dracula flees by sea on the Czarina Catherine. Hypnotised, Mina follows his movements. The hunters pursue him to Transylvania and destroy him at sunset just before the castle. Quincey dies, and the mark disappears from Mina's forehead.",
      points: [
        "The link with the Count is turned against him.",
        "Trains and timetables serve the chase.",
        "Victory costs a life.",
      ],
    },
  ],
  quiz: [
    {
      question: "How is Harker's first journal entry kept?",
      options: ["In shorthand", "On a phonograph", "In Latin"],
      answer: 0,
      page: 3,
      proof: `(_Kept in *shorthand.*_)`,
    },
    {
      question: "How does the Count invite Harker to come in?",
      options: ["Come at your own risk", "Enter freely and of your own will", "Stay as long as you please"],
      answer: 1,
      page: 11,
      proof: `“Welcome to my house! *Enter freely and of your own will!*”`,
    },
    {
      question: "What does the Count call the wolves?",
      options: ["His soldiers", "His dogs", "The children of the night"],
      answer: 2,
      page: 13,
      proof: `“Listen to them--the *children of the night*.`,
    },
    {
      question: "What is missing when Harker shaves?",
      options: ["The Count's reflection", "The razor", "The light"],
      answer: 0,
      page: 18,
      proof: `But there was *no reflection of him in the mirror!*`,
    },
    {
      question: "What animal does the Count resemble when he climbs down the wall?",
      options: ["A spider", "A lizard", "A cat"],
      answer: 1,
      page: 23,
      proof: `just as *a lizard* moves along`,
    },
    {
      question: "What is the name of the ship that carries the Count to England?",
      options: ["The Czarina Catherine", "The Varna", "The Demeter"],
      answer: 2,
      page: 52,
      proof: `called the _*Demeter*_`,
    },
    {
      question: "How is Dr. Seward's diary recorded?",
      options: ["On a phonograph", "On a typewriter", "In shorthand"],
      answer: 0,
      page: 39,
      proof: `(Kept in *phonograph*)`,
    },
    {
      question: "Where does Van Helsing come from?",
      options: ["Vienna", "Amsterdam", "London"],
      answer: 1,
      page: 72,
      proof: `Professor Van Helsing, of *Amsterdam*`,
    },
    {
      question: "What does Van Helsing put around Lucy's neck?",
      options: ["A silver chain", "A scarf", "A wreath of garlic"],
      answer: 2,
      page: 85,
      proof: `himself fixed the *wreath of garlic* round her neck`,
    },
    {
      question: "What does Renfield repeat after licking blood from the floor?",
      options: ["The blood is the life", "The master is coming", "Let me go home"],
      answer: 0,
      page: 91,
      proof: `“*The blood is the life!* The blood is the life!”`,
    },
    {
      question: "What name do the newspapers give the woman who lures children?",
      options: ["The White Lady", "The Bloofer Lady", "The Lady of Whitby"],
      answer: 1,
      page: 114,
      proof: `_The “*Bloofer Lady*.”_`,
    },
    {
      question: "Whom does the undead Lucy call to her?",
      options: ["Quincey", "Seward", "Arthur"],
      answer: 2,
      page: 135,
      proof: `“Come to me, *Arthur*.`,
    },
    {
      question: "What did Van Helsing crumble into the putty to seal the tomb?",
      options: ["The Host", "Garlic", "Salt"],
      answer: 0,
      page: 134,
      proof: `“*The Host*. I brought it from Amsterdam.`,
    },
    {
      question: "What word does Mina use of herself after the attack?",
      options: ["Lost", "Unclean", "Guilty"],
      answer: 1,
      page: 181,
      proof: `“*Unclean*, unclean!`,
    },
    {
      question: "What kind of brain does Van Helsing say Mina has?",
      options: ["A child's brain", "A poet's brain", "A man's brain"],
      answer: 2,
      page: 150,
      proof: `She has *man’s brain*`,
    },
    {
      question: "Who asks to be hypnotised before the dawn?",
      options: ["Mina", "Renfield", "Lucy"],
      answer: 0,
      page: 199,
      proof: `“I want you to *hypnotise me!*” she said.`,
    },
    {
      question: "On which ship does the Count leave England?",
      options: ["The Demeter", "The Czarina Catherine", "The Whitby"],
      answer: 1,
      page: 202,
      proof: `She is the _*Czarina Catherine*_`,
    },
    {
      question: "What does Mina call herself for her love of timetables?",
      options: ["The clerk", "The guide", "The train fiend"],
      answer: 2,
      page: 216,
      proof: `I am *the train fiend*.`,
    },
    {
      question: "What disappears from Mina's forehead at the end?",
      options: ["The curse's mark", "A wound from a fall", "A bruise"],
      answer: 0,
      page: 240,
      proof: `the snow is not more stainless than her forehead! *The curse has passed away!*`,
    },
    {
      question: "How long after the events is the final note written?",
      options: ["One year", "Seven years", "Twenty years"],
      answer: 1,
      page: 240,
      proof: `*Seven years* ago we all went through the flames`,
    },
  ],
  quotes: [
    { start: "Welcome to my house!", end: "Enter freely and of your own will!", page: 11, theme: "Hospitality", use: "For the threshold and consent." },
    { start: "Listen to them--the children of the night.", end: "What music they make!", page: 13, theme: "The monster", use: "For the Count's kinship with animals." },
    { start: "No man knows till he has suffered from the night", end: "how sweet and how dear to his heart and eye the morning can be.", page: 30, theme: "Fear", use: "For Harker's terror as a prisoner." },
    { start: "The blood is the life!", end: "The blood is the life!", page: 91, theme: "Blood", use: "For Renfield and the central image." },
    { start: "My arms are hungry for you.", end: "Come, and we can rest together.", page: 135, theme: "Seduction", use: "For the transformed Lucy." },
    { start: "our man-brains that have been of man so long", end: "and that have not lost the grace of God,", page: 217, theme: "Reason and faith", use: "For Van Helsing's idea of the fight." },
    { start: "Ah, that wonderful Madam Mina!", end: "She has man’s brain", page: 150, theme: "Women", use: "For Victorian views of Mina's intelligence." },
    { start: "I must touch him or kiss him no more.", end: "Oh, that it should be that it is I who am now his worst enemy,", page: 181, theme: "Purity", use: "For Mina's shame." },
    { start: "Ah, sir, you dwellers in the city", end: "cannot enter into the feelings of the hunter.", page: 13, theme: "Old and new", use: "For the clash between London and the castle." },
    { start: "See! the snow is not more stainless than her forehead!", end: "The curse has passed away!", page: 240, theme: "Salvation", use: "For the ending." },
  ],
  oral: [
    {
      question: "Why is the story told through documents?",
      hints: [
        { label: "Diary", text: "Harker writes as events happen.", page: 3 },
        { label: "Voice", text: "Seward records on a phonograph.", page: 39 },
        { label: "Proof", text: "Typed copies gather the evidence.", page: 114 },
      ],
    },
    {
      question: "How are Lucy and Mina different?",
      hints: [
        { label: "Lucy", text: "Weakness and transformation.", page: 135 },
        { label: "Mina", text: "Method and memory.", page: 216 },
        { label: "Mark", text: "Mina fears she is unclean.", page: 181 },
      ],
    },
    {
      question: "Modern science or old belief?",
      hints: [
        { label: "Machines", text: "Phonograph and typewriter.", page: 39 },
        { label: "Charms", text: "Garlic and wild rose.", page: 19 },
        { label: "Alliance", text: "Van Helsing uses both.", page: 148 },
      ],
    },
  ],
  sheet: {
    story:
      "Jonathan Harker is trapped in the castle of Count Dracula. The Count moves to England, where he kills Lucy and attacks Mina. Led by Van Helsing, a small group chases him back to Transylvania and destroys him.",
    people: [
      { name: "Count Dracula", text: "a vampire nobleman" },
      { name: "Jonathan Harker", text: "a solicitor" },
      { name: "Mina Harker", text: "his wife, organiser of the records" },
      { name: "Lucy Westenra", text: "Mina's friend, the first victim" },
      { name: "Van Helsing", text: "a professor from Amsterdam" },
      { name: "Seward, Arthur, Quincey", text: "Lucy's suitors, now allies" },
      { name: "Renfield", text: "Seward's patient" },
    ],
    themes: [
      { name: "Blood", text: "life, infection and sacrifice" },
      { name: "Old and modern", text: "castle against technology" },
      { name: "Women and desire", text: "Lucy and Mina" },
      { name: "Faith and reason", text: "both are needed" },
    ],
    quotes: [0, 1, 3, 6, 9],
    passages: [
      { name: "The welcome", page: 11 },
      { name: "The empty mirror", page: 18 },
      { name: "Lucy in the churchyard", page: 135 },
      { name: "The end at sunset", page: 240 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Bram Stoker, born in Dublin, published Dracula in 1897.",
          "The late Victorian age was marked by new technology and by anxieties about disease, foreigners and the role of women.",
          "Stoker drew on vampire folklore and on earlier Gothic fiction.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "An epistolary novel: diaries, letters, telegrams and newspaper cuttings.",
          "Each narrator knows only part of the truth; the reader joins the pieces first.",
          "The story goes from the East to England and back.",
        ],
      },
      {
        title: "Images",
        paragraphs: [
          "Blood joins life, desire and contamination.",
          "Night and sunset set the rhythm of the danger.",
          "Christian objects oppose the vampire.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "The Count speaks little once in England: he is seen through others.",
          "Mina is both praised and excluded by the men.",
          "Renfield shows a divided mind under the Count's influence.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Critics read the Count as a fear of invasion from the East.",
          "Gender readings study Lucy's punishment and Mina's role.",
          "The final note doubts the value of the documents as proof.",
        ],
      },
    ],
    passages: [
      {
        title: "The threshold",
        page: 11,
        quote: "He made no motion of stepping to meet me, but stood like a statue",
        comment:
          "The host does not move until the guest has crossed the door. The detail suggests a rule that governs him.",
      },
      {
        title: "The missing reflection",
        page: 18,
        quote: "there could be no error, for the man was close to me",
        comment:
          "Harker reasons carefully, as a lawyer would. Precision makes the supernatural harder to dismiss.",
      },
      {
        title: "Lucy's call",
        page: 135,
        quote: "There was something diabolically sweet in her tones",
        comment:
          "Attraction and horror are joined in one adverb and one adjective.",
      },
      {
        title: "A brave death",
        page: 240,
        quote: "with a smile and in silence, he died, a gallant gentleman",
        comment:
          "The adventure ends as a sacrifice. The calm sentence contrasts with the violent chase.",
      },
    ],
    questions: [
      {
        question: "Is Dracula a novel about fear of the foreign?",
        plan: [
          "The Count comes from the East and prepares his move with care.",
          "He threatens English women and homes.",
          "Yet the allies include a Dutchman and an American.",
        ],
      },
      {
        question: "What part does Mina play in the victory?",
        plan: [
          "She orders and copies the records.",
          "Excluded, she is attacked.",
          "Her link with the Count guides the chase.",
        ],
      },
      {
        question: "How does the form create suspense?",
        plan: [
          "Dated entries stop in the middle of danger.",
          "Changes of narrator delay answers.",
          "The reader understands before the characters do.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
