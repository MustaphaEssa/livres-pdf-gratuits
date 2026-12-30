import type { StudyPath } from "./study-paths";

export const CHRISTMAS_CAROL: StudyPath = {
  lang: "en",
  bookSlug: "a-christmas-carol-in-prose-dickens",
  pdfFile: "a-christmas-carol-in-prose-being-a-ghost-story-of-christmas-charles-dickens.pdf",
  title: "A Christmas Carol",
  author: "Charles Dickens",
  year: 1843,
  exam: "GCSE English Literature (AQA), 19th-century novel",
  theme: "One of the seven novels on the AQA list",
  source: {
    label: "AQA GCSE English Literature, Shakespeare and the 19th-century novel",
    url: "https://www.aqa.org.uk/subjects/english/gcse/english-literature-8702/specification/subject-content/shakespeare-and-the-19th-century-novel",
  },
  metaTitle: "A Christmas Carol GCSE revision: plan, quiz and quotes",
  metaDescription:
    "Free GCSE revision for A Christmas Carol: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the story, check that you have understood it and practise for your essay. Every answer takes you to the right page of the book.",
  unit: { one: "Stave", many: "Staves" },
  chapterPages: [2, 14, 24, 38, 48],
  lastPage: 52,
  parts: [
    {
      title: "Marley's Ghost",
      units: [1],
      summary:
        "On Christmas Eve, the miser Scrooge refuses his nephew's invitation, turns away two men collecting for the poor and grudges his clerk a day off. That night the ghost of his dead partner, Jacob Marley, warns him that three Spirits will visit him.",
      points: [
        "Scrooge is described through cold: nothing outside can chill him more than he already is.",
        "His words about prisons, workhouses and the surplus population will come back to shame him.",
        "Marley's chain is made of cash-boxes, keys and ledgers: greed has become a punishment.",
      ],
    },
    {
      title: "The first of the three Spirits",
      units: [2],
      summary:
        "The Ghost of Christmas Past shows Scrooge his lonely schooldays, his sister Fan, the joyful party given by his master Fezziwig, and the day Belle released him from their engagement because money had taken her place.",
      points: [
        "Scrooge weeps for the boy he was: feeling returns before change does.",
        "Fezziwig is the opposite of Scrooge as an employer.",
        "Scrooge ends by trying to put out the Spirit's light: he cannot bear what he sees.",
      ],
    },
    {
      title: "The second of the three Spirits",
      units: [3],
      summary:
        "The Ghost of Christmas Present takes him to the Cratchits' small, happy dinner, where Tiny Tim may die, then to miners, lighthouse keepers, sailors and Fred's party. At the end the Spirit shows two children, Ignorance and Want.",
      points: [
        "The Cratchits are poor but content with one another.",
        "The Spirit throws Scrooge's own words back at him, twice.",
        "Ignorance and Want turn the story into a warning to society, not only to one man.",
      ],
    },
    {
      title: "The last of the Spirits",
      units: [4],
      summary:
        "A silent, hooded Phantom shows business men joking about a death, people selling a dead man's belongings, and the Cratchits grieving for Tiny Tim. In a neglected churchyard Scrooge reads his own name on the stone.",
      points: [
        "The dead man is mourned by nobody, while a poor child is deeply missed.",
        "The Spirit never speaks: Scrooge has to draw the lesson himself.",
        "Scrooge's question is whether these things Will be, or only May be.",
      ],
    },
    {
      title: "The end of it",
      units: [5],
      summary:
        "Scrooge wakes on Christmas Day. He sends a huge turkey to the Cratchits, gives generously to the collector, joins Fred for dinner and raises Bob's salary. Tiny Tim does not die.",
      points: [
        "The fog has gone: the weather changes with Scrooge.",
        "Each good deed answers a refusal made in Stave I.",
        "The change lasts, even though some people laugh at it.",
      ],
    },
  ],
  quiz: [
    {
      question: "How long has Marley been dead when the story's Christmas Eve begins?",
      options: ["Seven years", "One year", "Twenty years"],
      answer: 0,
      page: 5,
      proof: `"Mr. Marley has been dead *these seven years,*" Scrooge replied.`,
    },
    {
      question: "What reason does Scrooge's nephew give for getting married?",
      options: ["Money", "He fell in love", "His family asked him to"],
      answer: 1,
      page: 5,
      proof: `"Why did you get married?" said Scrooge. "Because *I fell in love.*"`,
    },
    {
      question: "What does Scrooge ask the two gentlemen collecting for the poor?",
      options: ["Who sent you?", "How much do others give?", "Are there no prisons?"],
      answer: 2,
      page: 5,
      proof: `"*Are there no prisons?*" asked Scrooge.`,
    },
    {
      question: "Where does Scrooge first see Marley's face?",
      options: ["In the door knocker", "In a mirror", "At the window"],
      answer: 0,
      page: 8,
      proof: `saw in *the knocker*, without its undergoing any intermediate process of change--not a knocker, but Marley's face.`,
    },
    {
      question: "According to Marley, how was his chain made?",
      options: ["The Spirits put it on him", "He forged it himself in life", "His debtors made it"],
      answer: 1,
      page: 11,
      proof: `"*I wear the chain I forged in life,*" replied the Ghost.`,
    },
    {
      question: "What should have been Marley's business, he says?",
      options: ["The warehouse", "The stock exchange", "Mankind"],
      answer: 2,
      page: 12,
      proof: `"Business!" cried the Ghost, wringing its hands again. "*Mankind was my business.*`,
    },
    {
      question: "Who comes to fetch the young Scrooge home from school?",
      options: ["His sister Fan", "His father", "Belle"],
      answer: 0,
      page: 18,
      proof: `"I have come to bring you home, dear brother!" said the child`,
    },
    {
      question: "What was Scrooge's position in Fezziwig's business?",
      options: ["A partner", "An apprentice", "A customer"],
      answer: 1,
      page: 19,
      proof: `"Know it!" said Scrooge. "Was *I apprenticed* here!"`,
    },
    {
      question: "What does Belle say has taken her place in Scrooge's heart?",
      options: ["Another woman", "His work for the poor", "A golden idol"],
      answer: 2,
      page: 22,
      proof: `"What Idol has displaced you?" he rejoined. "*A golden one.*"`,
    },
    {
      question: "How does Scrooge try to stop the Ghost of Christmas Past?",
      options: ["He presses the extinguisher-cap down on its head", "He runs away", "He throws water on it"],
      answer: 0,
      page: 24,
      proof: `he seized the *extinguisher-cap*, and by a sudden action pressed it down upon its head.`,
    },
    {
      question: "How much does Bob Cratchit earn a week?",
      options: ["Fifty pounds", "Fifteen shillings (\"Bob\")", "Half a crown"],
      answer: 1,
      page: 28,
      proof: `Bob had but *fifteen "Bob"* a-week himself`,
    },
    {
      question: "What will happen to Tiny Tim if the shadows remain unaltered?",
      options: ["He will be sent to a workhouse", "He will move away", "He will die"],
      answer: 2,
      page: 31,
      proof: `If these shadows remain unaltered by the Future, *the child will die.*"`,
    },
    {
      question: "Whose health does Bob propose as \"the Founder of the Feast\"?",
      options: ["Mr. Scrooge", "Fred", "Mr. Fezziwig"],
      answer: 0,
      page: 31,
      proof: `"Mr. Scrooge!" said Bob; "I'll give you *Mr. Scrooge*, the Founder of the Feast!"`,
    },
    {
      question: "What are the names of the two children under the Spirit's robe?",
      options: ["Poverty and Crime", "Ignorance and Want", "Greed and Fear"],
      answer: 1,
      page: 38,
      proof: `This boy is *Ignorance.* This girl is *Want.*`,
    },
    {
      question: "What does the Ghost of Christmas Yet To Come say?",
      options: ["It repeats Marley's warning", "It quotes Scrooge's words", "Nothing at all"],
      answer: 2,
      page: 38,
      proof: `He knew no more, for the *Spirit neither spoke nor moved.*`,
    },
    {
      question: "What does the woman take from around the dead man's bed?",
      options: ["The bed-curtains", "A portrait", "A clock"],
      answer: 0,
      page: 42,
      proof: `"What do you call this?" said Joe. "*Bed-curtains!*"`,
    },
    {
      question: "How do the couple who owed the dead man money feel about his death?",
      options: ["Deeply sad", "Relieved", "Angry"],
      answer: 1,
      page: 44,
      proof: `Yes. Soften it as they would, *their hearts were lighter.*`,
    },
    {
      question: "Whose name does Scrooge read on the neglected grave?",
      options: ["Jacob Marley", "Tim Cratchit", "Ebenezer Scrooge"],
      answer: 2,
      page: 47,
      proof: `read upon the stone of the neglected grave his own name, *EBENEZER SCROOGE.*`,
    },
    {
      question: "What does Scrooge send to Bob Cratchit's on Christmas morning?",
      options: ["The prize turkey", "A bag of money", "A crutch"],
      answer: 0,
      page: 49,
      proof: `Do you know whether they've sold *the prize Turkey* that was hanging up there?`,
    },
    {
      question: "What becomes of Tiny Tim at the end?",
      options: ["He goes to school abroad", "He lives, and Scrooge is like a second father to him", "He dies in spring"],
      answer: 1,
      page: 52,
      proof: `and to Tiny Tim, *who did NOT die, he was a second father.*`,
    },
  ],
  quotes: [
    {
      start: "Hard and sharp as flint, from which no steel",
      end: "had ever struck out generous fire",
      page: 3,
      theme: "Greed",
      use: "For Scrooge at the start. The simile hints that there is a spark in him that nothing has yet struck.",
    },
    {
      start: "secret, and self-contained,",
      end: "and solitary as an oyster",
      page: 3,
      theme: "Isolation",
      use: "For his isolation. An oyster is shut tight, but it can hold something precious.",
    },
    {
      start: "they had better do it,",
      end: "and decrease the surplus population.",
      page: 6,
      theme: "Poverty",
      use: "For his cruelty to the poor, and to compare with Stave III when the Spirit repeats it.",
    },
    {
      start: "I wear the chain",
      end: "I forged in life",
      page: 11,
      theme: "Responsibility",
      use: "For choice and consequence: Marley built his own punishment.",
    },
    {
      start: "Mankind was my business.",
      end: "The common welfare was my business",
      page: 12,
      theme: "Responsibility",
      use: "For Dickens's message about duty to others.",
    },
    {
      start: "The happiness he gives, is quite as great",
      end: "as if it cost a fortune.",
      page: 21,
      theme: "Generosity",
      use: "For Fezziwig, and the moment Scrooge begins to think of his own clerk.",
    },
    {
      start: "This boy is Ignorance.",
      end: "This girl is Want.",
      page: 38,
      theme: "Poverty",
      use: "For the warning to society as a whole.",
    },
    {
      start: "I will honour Christmas in my heart,",
      end: "and try to keep it all the year.",
      page: 48,
      theme: "Redemption",
      use: "For the promise that marks his change.",
    },
    {
      start: "I am as light as a feather,",
      end: "I am as happy as an angel",
      page: 48,
      theme: "Redemption",
      use: "For the joy of the new Scrooge. The similes contrast with the flint and the oyster.",
    },
    {
      start: "and to Tiny Tim, who did NOT die,",
      end: "he was a second father.",
      page: 52,
      theme: "Family",
      use: "For proof that the future could be changed.",
    },
  ],
  oral: [
    {
      question: "How does Dickens present the change in Scrooge?",
      hints: [
        { label: "Before", text: "The images of cold and hardness.", page: 3 },
        { label: "First signs", text: "He weeps for the boy he used to be.", page: 17 },
        { label: "After", text: "A string of light, joyful similes.", page: 48 },
      ],
    },
    {
      question: "How does Dickens present attitudes towards poverty?",
      hints: [
        { label: "Scrooge's view", text: "Prisons, workhouses and the surplus population.", page: 6 },
        { label: "The Cratchits", text: "A meagre dinner enjoyed with love.", page: 30 },
        { label: "The warning", text: "Ignorance and Want, and Scrooge's own words returned to him.", page: 38 },
      ],
    },
    {
      question: "What is the importance of family in the novel?",
      hints: [
        { label: "Fred", text: "He keeps inviting an uncle who refuses him.", page: 4 },
        { label: "Fan and Belle", text: "The affection Scrooge had, and the home he lost.", page: 22 },
        { label: "The Cratchits", text: "Grief brings them closer.", page: 46 },
      ],
    },
    {
      question: "How are the supernatural visitors used to teach Scrooge?",
      hints: [
        { label: "Marley", text: "A warning: he shows where Scrooge is heading.", page: 12 },
        { label: "Past and Present", text: "Memory, then the lives going on around him.", page: 16 },
        { label: "Yet To Come", text: "Silence and fear force him to judge himself.", page: 47 },
      ],
    },
  ],
  sheet: {
    story:
      "A miser is visited on Christmas Eve by his dead partner and then by the Spirits of Christmas Past, Present and Yet To Come. Seeing what he has lost, what others endure and how he may die, he becomes generous.",
    people: [
      { name: "Ebenezer Scrooge", text: "a money-lender who learns to care" },
      { name: "Jacob Marley", text: "his dead partner, chained by his own greed" },
      { name: "Bob Cratchit", text: "the underpaid, loyal clerk" },
      { name: "Tiny Tim", text: "Bob's sick son" },
      { name: "Fred", text: "the cheerful nephew who never gives up" },
      { name: "Fezziwig", text: "Scrooge's generous former master" },
      { name: "Belle", text: "the woman Scrooge lost to money" },
    ],
    themes: [
      { name: "Redemption", text: "nobody is past change while there is time" },
      { name: "Poverty", text: "a criticism of those who blame the poor" },
      { name: "Responsibility", text: "other people are everyone's business" },
      { name: "Family and Christmas", text: "warmth against isolation" },
    ],
    quotes: [1, 2, 4, 6, 7],
    passages: [
      { name: "The collectors", page: 5 },
      { name: "Marley's warning", page: 11 },
      { name: "Fezziwig's ball", page: 20 },
      { name: "Ignorance and Want", page: 37 },
      { name: "The grave", page: 47 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Dickens published the book in December 1843. The Poor Law Amendment Act of 1834 had made help for the poor depend largely on entering a workhouse, which was deliberately harsh. When Scrooge asks about prisons and Union workhouses, he repeats a view that some of Dickens's readers held.",
          "The phrase \"surplus population\" echoes the ideas of Thomas Malthus, who argued that population tends to grow faster than food. Dickens puts it in Scrooge's mouth, then makes the Spirit throw it back at him.",
          "Dickens knew hardship: when he was twelve, his father was imprisoned for debt and he was sent to work in a blacking warehouse.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "The five parts are called Staves, like the lines of a musical score: the title announces a carol, a song with a message.",
          "The shape is circular. Stave I sets out three refusals (the nephew's dinner, the charity collectors, the clerk's holiday). Stave V returns to each of them and reverses it.",
          "The three Spirits follow the order of a life: memory, then what is happening now, then what may come. Each visit leaves Scrooge less able to defend himself.",
        ],
      },
      {
        title: "Narrator and style",
        paragraphs: [
          "The narrator talks directly to the reader, jokes and comments, like someone telling a ghost story by the fire. He even says he is \"standing in the spirit at your elbow\".",
          "Dickens piles up words: lists of adjectives for Scrooge, lists of food in the shops and at the Spirit's throne. Abundance on the page contrasts with meanness in the man.",
          "Weather works as a mirror: fog and frost surround the miser, and clear sunlight greets him when he wakes changed.",
        ],
      },
      {
        title: "Characters and symbols",
        paragraphs: [
          "Scrooge is a rounded character who changes. Around him, Fred and Fezziwig show that generosity is possible, and Marley shows where refusing it leads.",
          "Tiny Tim gives poverty a face: an argument about numbers becomes the fate of one child.",
          "Marley's chain, the light of the first Spirit, the torch of the second, the hood of the third and the two children, Ignorance and Want, turn ideas into things the reader can see.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Is this a social critique or a moral fable? The book attacks indifference, but its solution is a change of heart in one man rather than a change of law. Both readings can be defended.",
          "Time is central: the past can be felt again, the future is not fixed. Scrooge's question about things that \"Will be\" or \"May be\" raises the problem of free will.",
          "The supernatural can also be read as the work of conscience: Scrooge himself first blames his visions on indigestion.",
        ],
      },
    ],
    passages: [
      {
        title: "The portrait of the miser",
        page: 3,
        quote: "The cold within him froze his old features",
        comment:
          "The cold comes from inside: Dickens turns a moral fault into a physical one. The verb \"froze\" also suggests that something could thaw.",
      },
      {
        title: "Marley's answer",
        page: 12,
        quote: "The dealings of my trade were but a drop of water in the comprehensive ocean of my business!",
        comment:
          "Marley plays on the word \"business\". The image of the drop and the ocean makes trade tiny beside duty to others.",
      },
      {
        title: "The Cratchits' toast",
        page: 31,
        quote: "\"God bless us every one!\" said Tiny Tim, the last of all.",
        comment:
          "The weakest voice includes everyone. The line closes the book too, so the child's blessing becomes the narrator's.",
      },
      {
        title: "Ignorance and Want",
        page: 38,
        quote: "This boy is Ignorance. This girl is Want.",
        comment:
          "Two short, parallel sentences make abstract problems into children. The Spirit warns most against Ignorance.",
      },
      {
        title: "At the grave",
        page: 47,
        quote: "I am not the man I was.",
        comment:
          "Plain words after much description. The past tense \"was\" separates the old self from the one asking for another chance.",
      },
    ],
    questions: [
      {
        question: "Is A Christmas Carol more a ghost story or a social protest?",
        plan: [
          "A ghost story: the knocker, the bells, the silent Phantom create fear and suspense.",
          "A protest: workhouses, surplus population, Ignorance and Want speak to 1840s society.",
          "The two work together: fear is the means by which the reader, like Scrooge, is made to listen.",
        ],
      },
      {
        question: "How far is Scrooge's transformation convincing?",
        plan: [
          "It is sudden and comic in Stave V: he is giddy, \"quite a baby\".",
          "Yet it is prepared stave by stave: tears at the school, concern for Tiny Tim, horror at the grave.",
          "A fable does not need realism: the speed of the change carries its message of hope.",
        ],
      },
      {
        question: "What does the novel say about responsibility?",
        plan: [
          "Scrooge denies it: other people are not his business.",
          "Marley and the Spirits widen it, from one clerk to all mankind.",
          "It ends in acts: money, a salary, a meal shared, a second father.",
        ],
      },
    ],
  },
  checked: "2026-12-30",
};
