import type { StudyPath } from "./study-paths";

export const GOOSEBERRIES: StudyPath = {
  lang: "en",
  bookSlug: "the-wife-and-other-stories-anton-chekhov",
  title: "Gooseberries",
  author: "Anton Chekhov",
  year: 1898,
  exam: "VCE Literature (Victoria, Australia)",
  theme: "A short story on the VCE Literature text list",
  source: {
    label: "VCE Literature Text List 2027, VCAA",
    url: "https://www.vcaa.vic.edu.au/sites/default/files/2026-04/2027VCELiteratureTextList1.1.docx",
  },
  metaTitle: "Chekhov's Gooseberries: plan, quiz and quotes",
  metaDescription:
    "Free revision for Anton Chekhov's short story Gooseberries: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the story moment by moment, check that you have understood it and practise for your essay. Every answer takes you to the right page. The book is a collection: this course covers Gooseberries only.",
  unit: { one: "Moment", many: "Moments" },
  unitNames: ["1", "2", "3", "4", "5"],
  chapterPages: [111, 113, 114, 116, 117],
  lastPage: 117,
  parts: [
    {
      title: "Shelter from the rain",
      units: [1],
      summary:
        "Ivan Ivanovitch, a veterinary surgeon, and Burkin, a teacher, are caught by rain while walking. They take shelter with the landowner Alehin, wash and settle in a comfortable drawing-room, where Ivan tells the story of his brother.",
      points: [
        "The story is told inside another story.",
        "Ivan swims in the rain with delight: simple pleasure comes before the lesson.",
        "The comfort of the room, the tea and the maid Pelagea surround the tale.",
      ],
    },
    {
      title: "A dream of gooseberries",
      units: [2],
      summary:
        "Nikolay, Ivan's brother, is a poor clerk who dreams of a country property with gooseberry bushes. To buy it, he lives meanly, marries an older widow for her money and lets her go short of food until she dies.",
      points: [
        "Ivan rejects the idea that a person needs only a small piece of land.",
        "The dream is nourished by newspaper advertisements and imaginary maps.",
        "An innocent wish becomes cruel.",
      ],
    },
    {
      title: "The landowner",
      units: [3],
      summary:
        "Visiting his brother, Ivan finds him fat, pompous and full of opinions about the peasants. The first gooseberries from his own bushes are served: they are hard and sour, but Nikolay finds them delicious.",
      points: [
        "The clerk who had no opinions now speaks like a minister.",
        "He forgets that his grandfather was a peasant.",
        "He tastes his dream, not the fruit.",
      ],
    },
    {
      title: "The man with a hammer",
      units: [4],
      summary:
        "That night, Ivan is filled with despair at the sight of a happy man. Around comfortable people, others suffer in silence. Someone with a hammer should remind the happy that the unhappy exist. Ivan sees that he has been just as contented, and too ready to wait for change.",
      points: [
        "The problem is wider than one greedy man.",
        "Ivan includes himself in the criticism.",
        "He asks why we should wait.",
      ],
    },
    {
      title: "Silence",
      units: [5],
      summary:
        "Ivan begs Alehin, who is still young, not to fall asleep in contentment and to do good. His listeners are unmoved: they would rather have heard about elegant people and women. Everyone goes to bed, and the rain goes on.",
      points: [
        "The passionate speech meets polite indifference.",
        "Alehin is tired after a day of real work.",
        "Chekhov gives no verdict.",
      ],
    },
  ],
  quiz: [
    {
      question: "What is Ivan Ivanovitch's profession?",
      options: ["Veterinary surgeon", "Teacher", "Landowner"],
      answer: 0,
      page: 111,
      proof: `Ivan Ivanovitch, the *veterinary surgeon*`,
    },
    {
      question: "Why do the two walkers go to Alehin's house?",
      options: ["To buy horses", "To take shelter from the rain", "To attend a wedding"],
      answer: 1,
      page: 111,
      proof: `“*We must take shelter somewhere,*” said Burkin.`,
    },
    {
      question: "What is Ivan's brother called?",
      options: ["Pavel", "Burkin", "Nikolay"],
      answer: 2,
      page: 113,
      proof: `my brother, *Nikolay Ivanovitch*, two years younger`,
    },
    {
      question: "Where did Nikolay work as a young man?",
      options: ["In a government office", "In a factory", "On a farm"],
      answer: 0,
      page: 113,
      proof: `Nikolay sat in *a government office*`,
    },
    {
      question: "What must his dream property always have?",
      options: ["Horses", "Gooseberries", "A tower"],
      answer: 1,
      page: 113,
      proof: `he had always to have *gooseberries*`,
    },
    {
      question: "Why did Nikolay marry the widow?",
      options: ["For love", "To please his family", "For her money"],
      answer: 2,
      page: 114,
      proof: `simply because she had *filthy lucre*`,
    },
    {
      question: "What happened to his wife?",
      options: ["She pined away and died", "She left him", "She ran the farm"],
      answer: 0,
      page: 114,
      proof: `*she began to pine away* with this sort of life`,
    },
    {
      question: "What did the estate he bought lack at first?",
      options: ["A house", "Gooseberry bushes", "A river"],
      answer: 1,
      page: 114,
      proof: `*no gooseberry-bushes*, and no duck-pond`,
    },
    {
      question: "What colour was the water of the river?",
      options: ["Clear blue", "Green", "The colour of coffee"],
      answer: 2,
      page: 114,
      proof: `the water in it was *the colour of coffee*`,
    },
    {
      question: "What did the dog at the estate look like?",
      options: ["A pig", "A wolf", "A fox"],
      answer: 0,
      page: 114,
      proof: `a fat red dog that *looked like a pig*`,
    },
    {
      question: "What does Nikolay expect the peasants to call him?",
      options: ["Master Nikolay", "Your Honour", "Little father"],
      answer: 1,
      page: 115,
      proof: `did not call him ‘*Your Honour.*’`,
    },
    {
      question: "What does Nikolay say about education for peasants?",
      options: ["It is their right", "It is useless to everyone", "It is premature"],
      answer: 2,
      page: 115,
      proof: `‘Education is essential, but for the peasants *it is premature.*’`,
    },
    {
      question: "How were the gooseberries in fact?",
      options: ["Sour and unripe", "Sweet and ripe", "Rotten"],
      answer: 0,
      page: 115,
      proof: `They were *sour and unripe*`,
    },
    {
      question: "Which poet does Ivan quote about falsehood and truth?",
      options: ["Lermontov", "Pushkin", "Byron"],
      answer: 1,
      page: 115,
      proof: `as *Pushkin* says`,
    },
    {
      question: "What feeling overcomes Ivan at night?",
      options: ["Joy", "Envy", "A feeling close to despair"],
      answer: 2,
      page: 116,
      proof: `an oppressive feeling that was *close upon despair*`,
    },
    {
      question: "What should stand behind the door of every happy man?",
      options: ["Someone with a hammer", "A policeman", "A beggar with a bowl"],
      answer: 0,
      page: 116,
      proof: `some one standing *with a hammer*`,
    },
    {
      question: "What does Ivan say he also used to argue about freedom?",
      options: ["It was dangerous", "We must wait a little", "It was already here"],
      answer: 1,
      page: 116,
      proof: `but *we must wait a little*`,
    },
    {
      question: "What does Ivan urge Alehin to do?",
      options: ["To buy more land", "To go to town", "To do good"],
      answer: 2,
      page: 117,
      proof: `*Do good!*”`,
    },
    {
      question: "How do Burkin and Alehin react to the story?",
      options: ["It does not satisfy them", "They are deeply moved", "They laugh all evening"],
      answer: 0,
      page: 117,
      proof: `*had not satisfied* either Burkin or Alehin`,
    },
    {
      question: "What keeps Burkin awake at the end?",
      options: ["The sound of horses", "The smell of the pipe", "His conscience"],
      answer: 1,
      page: 117,
      proof: `*His pipe* lying on the table smelt strongly of stale tobacco`,
    },
  ],
  quotes: [
    { start: "A man does not need six feet of earth or a farm,", end: "but the whole globe, all nature", page: 113, theme: "Freedom", use: "For Ivan's idea of a full human life." },
    { start: "To retreat from town,", end: "from the struggle, from the bustle of life, to retreat and bury oneself in one’s farm--it’s not life", page: 113, theme: "Freedom", use: "For the criticism of a life shut in on itself." },
    { start: "Money, like vodka,", end: "makes a man queer.", page: 114, theme: "Greed", use: "For the way an obsession changes a person." },
    { start: "A change of life for the better,", end: "and being well-fed and idle develop in a Russian the most insolent self-conceit.", page: 115, theme: "Class", use: "For Nikolay's transformation into a landowner." },
    { start: "I saw a happy man", end: "whose cherished dream was so obviously fulfilled", page: 116, theme: "Happiness", use: "For the paradox of a happiness that causes despair." },
    { start: "evidently the happy man only feels at ease", end: "because the unhappy bear their burdens in silence", page: 116, theme: "Happiness", use: "For the heart of Ivan's argument." },
    { start: "There ought to be behind the door of every happy, contented man", end: "some one standing with a hammer", page: 116, theme: "Conscience", use: "For the story's best-known image." },
    { start: "Why wait,", end: "I ask you? What grounds have we for waiting?", page: 116, theme: "Action", use: "For the refusal of gradual excuses." },
    { start: "There is no happiness,", end: "and there ought not to be", page: 117, theme: "Happiness", use: "For the extreme conclusion of Ivan's speech." },
    { start: "it was dreary to listen to the story of the poor clerk", end: "who ate gooseberries.", page: 117, theme: "Indifference", use: "For the listeners' reaction, which answers the speech." },
  ],
  oral: [
    {
      question: "Why does Ivan condemn his brother's happiness?",
      hints: [
        { label: "Cost", text: "His wife paid for the dream.", page: 114 },
        { label: "Self-deceit", text: "He calls sour fruit delicious.", page: 115 },
        { label: "Silence", text: "Happiness rests on others' silence.", page: 116 },
      ],
    },
    {
      question: "Is Ivan a reliable moral guide?",
      hints: [
        { label: "Honesty", text: "He admits that he was contented too.", page: 116 },
        { label: "Weakness", text: "He says that he is too old to fight.", page: 116 },
        { label: "Reception", text: "His listeners are not convinced.", page: 117 },
      ],
    },
    {
      question: "What is the role of the frame story?",
      hints: [
        { label: "Nature", text: "Rain and mud before the comfort.", page: 112 },
        { label: "Comfort", text: "Warmth, clean clothes and tea.", page: 113 },
        { label: "Ending", text: "Sleep, smell of tobacco and rain.", page: 117 },
      ],
    },
  ],
  sheet: {
    story:
      "Sheltering from the rain, Ivan Ivanovitch tells how his brother sacrificed everything, including his wife's well-being, to own a country estate with gooseberries. The sight of that smug happiness convinced Ivan that comfort depends on not hearing the unhappy. His friends listen without enthusiasm.",
    people: [
      { name: "Ivan Ivanovitch", text: "a veterinary surgeon, the storyteller" },
      { name: "Nikolay Ivanovitch", text: "his brother, a clerk turned landowner" },
      { name: "Burkin", text: "a high-school teacher, Ivan's companion" },
      { name: "Alehin", text: "their host, a hard-working landowner" },
      { name: "Pelagea", text: "Alehin's beautiful servant" },
    ],
    themes: [
      { name: "Happiness", text: "private contentment and others' suffering" },
      { name: "Obsession", text: "a dream that narrows a life" },
      { name: "Social class", text: "the clerk who becomes a master" },
      { name: "Action and waiting", text: "the excuses for delaying change" },
    ],
    quotes: [0, 5, 6, 7, 9],
    passages: [
      { name: "Ivan swims in the rain", page: 112 },
      { name: "The gooseberries are served", page: 115 },
      { name: "The man with a hammer", page: 116 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Chekhov, a doctor as well as a writer, published the story in 1898.",
          "It forms a trilogy with The Man in a Case and About Love: the same friends take turns telling stories.",
          "Russia had freed the serfs in 1861, but the gap between landowners and peasants remained very wide.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "A frame story surrounds Ivan's tale. The beginning and end are slow and full of sensations.",
          "The tale moves from biography to visit, and from visit to speech.",
          "The climax is an argument more than an event.",
        ],
      },
      {
        title: "Images",
        paragraphs: [
          "The gooseberry sums up a whole dream: small, sour and passionately loved.",
          "Animal comparisons make the estate a place of sleepy appetite: the dog and the cook look like pigs.",
          "Water returns throughout: rain, the mill pond, the bath.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Nikolay is gentle at first; his narrowness, more than any wickedness, makes him cruel.",
          "Ivan is sincere and excited, but offers no practical plan.",
          "Alehin lives a working life that does not quite fit the target of the speech.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Chekhov sets a strong moral speech against a setting that weakens it. The reader has to judge.",
          "The story can be read as an answer to Tolstoy's tale asking how much land a man needs, which Ivan rejects.",
          "Its ending without resolution is typical of the modern short story.",
        ],
      },
    ],
    passages: [
      {
        title: "Joy in the water",
        page: 112,
        quote: "“Oh, my goodness!” he repeated continually, enjoying himself thoroughly.",
        comment:
          "The man who will deny the value of happiness is first shown delighting in the pond. The irony is gentle.",
      },
      {
        title: "Pig-like comfort",
        page: 115,
        quote: "he looked as though he might begin grunting into the quilt at any moment.",
        comment:
          "Ivan describes his brother with cruel humour. Comfort has made him less than human in Ivan's eyes.",
      },
      {
        title: "The first taste",
        page: 115,
        quote: "with the triumph of a child who has at last received his favourite toy",
        comment:
          "The comparison makes Nikolay touching as well as ridiculous. That is why the scene disturbs.",
      },
      {
        title: "If I were young",
        page: 117,
        quote: "Ah, if I were young!",
        comment:
          "Ivan's cry gives the responsibility to others. His conviction is real and his power to act is small.",
      },
    ],
    questions: [
      {
        question: "Is happiness a fault in this story?",
        plan: [
          "Ivan says that contentment ignores suffering.",
          "The story itself shows real pleasures: swimming, warmth, rest.",
          "Chekhov criticises a happiness that closes its ears, rather than every joy.",
        ],
      },
      {
        question: "Why do Burkin and Alehin not respond?",
        plan: [
          "They are tired and comfortable.",
          "A tale about a clerk seems dull beside their wishes.",
          "Their indifference illustrates Ivan's point, and also shows the limits of speeches.",
        ],
      },
      {
        question: "How does Chekhov make us judge Nikolay?",
        plan: [
          "Through his actions towards his wife.",
          "Through comic and animal details.",
          "Through moments of childlike joy that keep him human.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
