import type { StudyPath } from "./study-paths";

export const JEKYLL: StudyPath = {
  lang: "en",
  bookSlug: "the-strange-case-of-dr-jekyll-and-mr-hyde-robert-louis-stevenson",
  title: "Dr Jekyll and Mr Hyde",
  author: "Robert Louis Stevenson",
  year: 1886,
  exam: "GCSE English Literature (AQA), 19th-century novel",
  theme: "On the AQA list and among the Scottish set texts",
  source: {
    label: "AQA GCSE English Literature, Shakespeare and the 19th-century novel",
    url: "https://www.aqa.org.uk/subjects/english/gcse/english-literature-8702/specification/subject-content/shakespeare-and-the-19th-century-novel",
  },
  metaTitle: "Jekyll and Hyde GCSE revision: plan, quiz and quotes",
  metaDescription:
    "Free GCSE revision for Dr Jekyll and Mr Hyde: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the novella, check that you have understood it and practise for your essay. Every answer takes you to the right page of the book.",
  unit: { one: "Chapter", many: "Chapters" },
  chapterPages: [2, 6, 10, 12, 14, 17, 19, 20, 27, 32],
  lastPage: 41,
  parts: [
    {
      title: "The door and Mr Hyde",
      units: [1, 2],
      summary:
        "Enfield tells Utterson how a small man called Hyde trampled a child and paid with a cheque signed by a respectable person. Utterson holds Dr Jekyll's strange will, which leaves everything to Hyde. He watches the door until he meets Hyde face to face.",
      points: [
        "The story is told from outside: we discover Hyde with a lawyer who likes order.",
        "Nobody can say what is wrong with Hyde's appearance, yet everybody feels it.",
        "Utterson first suspects blackmail: a respectable man paying for an old fault.",
      ],
    },
    {
      title: "A will, a murder, a letter",
      units: [3, 4, 5],
      summary:
        "Jekyll says he can be rid of Hyde whenever he chooses. Nearly a year later Hyde beats Sir Danvers Carew to death with a cane. Jekyll shows Utterson a letter from Hyde and swears he is done with him, but a clerk notices that Hyde's handwriting is like Jekyll's.",
      points: [
        "The maid sees the murder by moonlight: the beauty of the night makes the violence worse.",
        "The broken stick was a present from Utterson to Jekyll.",
        "Utterson concludes that Jekyll has forged a letter for a murderer: a reasonable but wrong answer.",
      ],
    },
    {
      title: "Lanyon and the window",
      units: [6, 7],
      summary:
        "Jekyll returns to his old life for a while, then shuts his door. Lanyon, suddenly marked by death, will not hear his name and soon dies, leaving a sealed envelope. One Sunday Utterson and Enfield see Jekyll at his window; a look of terror crosses his face and the window is shut.",
      points: [
        "Something has happened that reason cannot bear: it kills Lanyon.",
        "Documents are sealed one inside another: the truth is held back.",
        "The window is the last time Jekyll is seen by his friends.",
      ],
    },
    {
      title: "The last night",
      units: [8],
      summary:
        "Poole, afraid, brings Utterson to the house. The voice in the cabinet is not Jekyll's. They break down the door and find Hyde dead, in clothes too large for him, and no trace of Jekyll. A new will and a confession are waiting.",
      points: [
        "Weather and the huddled servants prepare the reader for disaster.",
        "The quiet room, with tea laid out, contrasts with the body on the floor.",
        "The mystery seems complete but is not yet explained.",
      ],
    },
    {
      title: "Two confessions",
      units: [9, 10],
      summary:
        "Lanyon's narrative reveals that he saw Hyde drink a potion and become Jekyll. Jekyll's statement explains why: he wanted to separate the two sides of his nature. Hyde grew stronger, took over without the drug, and the supply needed to return to Jekyll ran out.",
      points: [
        "The solution comes last, in the voices of the two doctors.",
        "Jekyll chooses the better self but lacks the strength to keep to it.",
        "The novel ends with Jekyll's own words: no one is left to comment.",
      ],
    },
  ],
  quiz: [
    {
      question: "What does the man in Enfield's story do to the young girl?",
      options: ["He steals from her", "He tramples over her body", "He follows her home"],
      answer: 1,
      page: 3,
      proof: `for the man *trampled calmly over the child’s body* and left her screaming on the ground.`,
    },
    {
      question: "How much does Hyde agree to pay the child's family?",
      options: ["A hundred pounds", "Ten pounds", "A thousand pounds"],
      answer: 0,
      page: 4,
      proof: `Well, we screwed him up to a *hundred pounds* for the child’s family`,
    },
    {
      question: "What does Utterson take out of his safe that evening?",
      options: ["A letter from Lanyon", "A cheque book", "Dr Jekyll's will"],
      answer: 2,
      page: 6,
      proof: `a document endorsed on the envelope as *Dr. Jekyll’s Will*`,
    },
    {
      question: "What does Utterson say to himself as he hunts for Hyde?",
      options: ["\"I shall be Mr. Seek\"", "\"I shall have justice\"", "\"I shall call the police\""],
      answer: 0,
      page: 8,
      proof: `he had thought, “I shall be *Mr. Seek.*”`,
    },
    {
      question: "What promise does Jekyll make Utterson give?",
      options: ["To burn the will", "To help Hyde and get his rights for him", "Never to speak to Lanyon"],
      answer: 1,
      page: 11,
      proof: `I wish you to promise me that you will bear with him and *get his rights for him.*`,
    },
    {
      question: "Who witnesses the murder of the old gentleman?",
      options: ["A policeman", "Poole", "A maid servant"],
      answer: 2,
      page: 12,
      proof: `*A maid servant* living alone in a house not far from the river`,
    },
    {
      question: "Who is the murder victim?",
      options: ["Sir Danvers Carew", "Dr Lanyon", "Mr Guest"],
      answer: 0,
      page: 13,
      proof: `I am sorry to say that this is *Sir Danvers Carew.*`,
    },
    {
      question: "What does the clerk, Mr Guest, notice about the two handwritings?",
      options: ["They were written with the same ink", "They are alike, only differently sloped", "One is a child's writing"],
      answer: 1,
      page: 17,
      proof: `the two hands are in many points identical: *only differently sloped.*`,
    },
    {
      question: "What does Utterson notice about Lanyon when he visits him?",
      options: ["He is richer than before", "He has gone abroad", "He looks like a man condemned to die"],
      answer: 2,
      page: 18,
      proof: `He had his *death-warrant written legibly upon his face.*`,
    },
    {
      question: "When may Lanyon's inner envelope be opened?",
      options: ["After the death or disappearance of Jekyll", "After one year", "Only by the police"],
      answer: 0,
      page: 19,
      proof: `not to be opened till the *death or disappearance* of Dr. Henry Jekyll.`,
    },
    {
      question: "What does Utterson see on Jekyll's face at the window?",
      options: ["A calm smile", "Terror and despair", "Anger"],
      answer: 1,
      page: 20,
      proof: `succeeded by an expression of such *abject terror and despair*`,
    },
    {
      question: "Why does Poole come to see Utterson?",
      options: ["To give notice", "To deliver a will", "He is afraid something is wrong"],
      answer: 2,
      page: 20,
      proof: `Mr. Utterson, sir, *I’m afraid.*`,
    },
    {
      question: "What does the person in the cabinet keep asking for?",
      options: ["A medicine from the chemists", "Food and wine", "A lawyer"],
      answer: 0,
      page: 22,
      proof: `has been crying night and day for some sort of *medicine*`,
    },
    {
      question: "What do Utterson and Poole find when they break in?",
      options: ["Jekyll asleep", "The body of Edward Hyde", "An empty room"],
      answer: 1,
      page: 25,
      proof: `turned it on his back and beheld the *face of Edward Hyde.*`,
    },
    {
      question: "Whose name has replaced Hyde's in the new will?",
      options: ["Poole", "Lanyon", "Gabriel John Utterson"],
      answer: 2,
      page: 27,
      proof: `the lawyer, with indescribable amazement read the name of *Gabriel John Utterson.*`,
    },
    {
      question: "What does Lanyon take with him to meet the midnight visitor?",
      options: ["An old revolver", "A cane", "Nothing"],
      answer: 0,
      page: 29,
      proof: `I *loaded an old revolver*, that I might be found in some posture of self-defence.`,
    },
    {
      question: "What does Lanyon see after the visitor drinks the mixture?",
      options: ["Hyde fall dead", "Henry Jekyll standing before him", "The room catch fire"],
      answer: 1,
      page: 31,
      proof: `*there stood Henry Jekyll!*`,
    },
    {
      question: "What truth does Jekyll say he drew nearer to?",
      options: ["That science has no limits", "That man is wholly good", "That man is truly two"],
      answer: 2,
      page: 32,
      proof: `that *man is not truly one, but truly two.*`,
    },
    {
      question: "What happens one morning without Jekyll taking the drug?",
      options: ["He wakes as Edward Hyde", "He forgets his name", "He loses his sight"],
      answer: 0,
      page: 36,
      proof: `Yes, I had gone to bed Henry Jekyll, *I had awakened Edward Hyde.*`,
    },
    {
      question: "Why can Jekyll not make the potion work at the end?",
      options: ["Poole has thrown it away", "His first salt was impure and the new one is different", "Lanyon has the recipe"],
      answer: 1,
      page: 40,
      proof: `I am now persuaded that *my first supply was impure*`,
    },
  ],
  quotes: [
    { start: "like some damned", end: "Juggernaut.", page: 3, theme: "Violence", use: "For Hyde's first appearance: he is a machine that crushes, not a man with feelings." },
    { start: "If he be Mr. Hyde,”", end: "he had thought, “I shall be Mr. Seek.”", page: 8, theme: "Secrecy", use: "For the detective structure and Utterson's role as the reader's guide." },
    { start: "the man seems hardly human! Something troglodytic,", end: "shall we say?", page: 9, theme: "Evil", use: "For Hyde as something primitive; link with Victorian debates about evolution." },
    { start: "with ape-like fury,", end: "he was trampling his victim under foot", page: 12, theme: "Violence", use: "For the animal imagery during the murder." },
    { start: "He had his death-warrant", end: "written legibly upon his face.", page: 18, theme: "Science", use: "For the shock that destroys Lanyon, the man of ordinary science." },
    { start: "If I am the chief of sinners,", end: "I am the chief of sufferers also.", page: 18, theme: "Guilt", use: "For Jekyll's mix of guilt and self-pity." },
    { start: "man is not truly one,", end: "but truly two.", page: 32, theme: "Duality", use: "The central idea. Use it in almost any essay." },
    { start: "Edward Hyde, alone in the ranks of mankind,", end: "was pure evil.", page: 34, theme: "Duality", use: "For the difference between Hyde and Jekyll, who stays mixed." },
    { start: "like a schoolboy, strip off these lendings", end: "and spring headlong into the sea of liberty.", page: 35, theme: "Reputation", use: "For Victorian respectability as a burden Jekyll wants to throw off." },
    { start: "My devil had been long caged,", end: "he came out roaring.", page: 37, theme: "Repression", use: "For the idea that what is held down returns with more force." },
  ],
  oral: [
    {
      question: "How does Stevenson present Mr Hyde?",
      hints: [
        { label: "Enfield's story", text: "He tramples a child and stays perfectly cool.", page: 3 },
        { label: "Utterson's view", text: "A deformity that nobody can name.", page: 9 },
        { label: "The murder", text: "Sudden anger and animal violence.", page: 12 },
      ],
    },
    {
      question: "How important is reputation in the novel?",
      hints: [
        { label: "Enfield's rule", text: "He avoids asking questions.", page: 5 },
        { label: "After the murder", text: "Utterson fears for Jekyll's good name.", page: 16 },
        { label: "Jekyll's confession", text: "He hid his pleasures with shame.", page: 32 },
      ],
    },
    {
      question: "How does Stevenson build mystery and tension?",
      hints: [
        { label: "The door", text: "A blind, neglected building begins the puzzle.", page: 3 },
        { label: "Sealed papers", text: "Lanyon's envelope delays the answer.", page: 19 },
        { label: "The last night", text: "Wind, frightened servants, footsteps.", page: 24 },
      ],
    },
    {
      question: "How are science and the supernatural presented?",
      hints: [
        { label: "Lanyon", text: "He calls Jekyll's ideas unscientific.", page: 7 },
        { label: "The transformation", text: "Seen by a doctor who cannot believe it.", page: 31 },
        { label: "The drug", text: "It works by chance, through an impurity.", page: 40 },
      ],
    },
  ],
  sheet: {
    story:
      "A London lawyer investigates the link between his friend Dr Jekyll and the violent Mr Hyde. After a murder, a death and a broken door, two confessions reveal that Jekyll and Hyde are one person, separated by a drug.",
    people: [
      { name: "Dr Henry Jekyll", text: "a respected doctor who hides his other side" },
      { name: "Mr Edward Hyde", text: "Jekyll's evil self" },
      { name: "Mr Utterson", text: "the reserved lawyer who investigates" },
      { name: "Dr Lanyon", text: "Jekyll's old friend, destroyed by what he sees" },
      { name: "Poole", text: "Jekyll's loyal butler" },
      { name: "Mr Enfield", text: "Utterson's relative, who tells the first story" },
      { name: "Sir Danvers Carew", text: "the old man Hyde kills" },
    ],
    themes: [
      { name: "Duality", text: "good and evil in one person" },
      { name: "Reputation", text: "respectable appearances and hidden lives" },
      { name: "Science", text: "knowledge that goes too far" },
      { name: "Repression", text: "what is denied returns stronger" },
    ],
    quotes: [0, 3, 6, 7, 9],
    passages: [
      { name: "The trampled child", page: 3 },
      { name: "Meeting Hyde", page: 8 },
      { name: "The Carew murder", page: 12 },
      { name: "The transformation", page: 31 },
      { name: "Man is truly two", page: 32 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Stevenson, born in Edinburgh in 1850, published the novella in January 1886. It was a great success and the names Jekyll and Hyde soon became an everyday expression.",
          "Middle-class Victorians set great store by respectability. A gentleman was expected to control himself in public, and scandal could ruin a career. Jekyll's secret grows from this pressure.",
          "Darwin's theory of evolution had raised the fear that something animal remained in human beings. Hyde is described as ape-like and troglodytic.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "The first eight chapters follow Utterson like a detective story: clues, witnesses, documents and false solutions such as blackmail or forgery.",
          "The last two chapters are written in the first person, by Lanyon and then by Jekyll. They go back over events the reader has already seen and give them a new meaning.",
          "Nothing follows Jekyll's statement. Utterson never gives a verdict, so the reader must judge alone.",
        ],
      },
      {
        title: "Setting and style",
        paragraphs: [
          "London is divided like the characters: a bright, well-kept street and, in the middle of it, a blind and dirty building. Jekyll's handsome house has a shabby laboratory door at the back.",
          "Fog, night and wind hide things and reveal them in patches. The city seems to Utterson like a place in a nightmare.",
          "The style is that of lawyers and doctors, precise and restrained. When Hyde appears, the language turns to animals and devils.",
        ],
      },
      {
        title: "Characters and symbols",
        paragraphs: [
          "Utterson is dry and tolerant, a man who masters his own tastes. He is a good guide because he wants to believe the simplest explanation.",
          "Hyde is smaller and younger than Jekyll: according to Jekyll, his evil side had been less exercised. His name suggests something that hides.",
          "Doors, keys, windows, mirrors and sealed envelopes all say the same thing: something is shut away and someone is trying to see it.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Is Jekyll two people? He speaks of Hyde as \"he\", yet says \"This, too, was myself\". The grammar of the confession wavers, and so does responsibility.",
          "The drug only opens a door: Jekyll says it was neither diabolical nor divine. The moral question concerns the person who drinks it.",
          "Jekyll guesses that man may one day be known as a crowd of different inhabitants. The book has often been read alongside later ideas about the unconscious.",
        ],
      },
    ],
    passages: [
      {
        title: "The door",
        page: 3,
        quote: "bore in every feature, the marks of prolonged and sordid negligence",
        comment:
          "The building is described like a face, with features and a blind forehead. It announces Hyde before he is named.",
      },
      {
        title: "The indefinable deformity",
        page: 5,
        quote: "He must be deformed somewhere; he gives a strong feeling of deformity, although I couldn’t specify the point.",
        comment:
          "Enfield cannot describe what he feels. The gap forces the reader to imagine Hyde, and suggests that the deformity is moral.",
      },
      {
        title: "A murder by moonlight",
        page: 12,
        quote: "never had she felt more at peace with all men or thought more kindly of the world",
        comment:
          "The maid's calm comes just before the violence. The contrast makes the attack more shocking.",
      },
      {
        title: "The duality of man",
        page: 32,
        quote: "both sides of me were in dead earnest",
        comment:
          "Jekyll rejects the word hypocrite: neither side is a mask. This is more disturbing than a good man pretending.",
      },
      {
        title: "The last sentence",
        page: 41,
        quote: "I bring the life of that unhappy Henry Jekyll to an end.",
        comment:
          "Jekyll speaks of himself in the third person, as of someone else. Writing the confession and ceasing to exist happen together.",
      },
    ],
    questions: [
      {
        question: "Is Hyde a separate person or a part of Jekyll?",
        plan: [
          "Separate: another body, another handwriting, another bank account, hatred between the two.",
          "A part: the drug creates nothing new, and Jekyll enjoys Hyde's freedom.",
          "The confession moves between \"I\" and \"he\": refusing Hyde is a way for Jekyll to refuse blame.",
        ],
      },
      {
        question: "How does Stevenson criticise Victorian society?",
        plan: [
          "Gentlemen protect one another and prefer not to ask questions.",
          "Jekyll's fear of losing respect drives him to lead two lives.",
          "Violence comes from inside the respectable house, not from outside it.",
        ],
      },
      {
        question: "Why does Stevenson reveal the truth so late?",
        plan: [
          "Suspense: each chapter adds a clue without the key.",
          "Belief: cautious witnesses make an impossible event credible.",
          "Meaning: once the secret is known, the whole story must be read again as a moral struggle.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
