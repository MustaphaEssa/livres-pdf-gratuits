import type { StudyPath } from "./study-paths";

export const THE_AGE_OF_INNOCENCE: StudyPath = {
  lang: "en",
  bookSlug: "the-age-of-innocence-edith-wharton",
  title: "The Age of Innocence",
  author: "Edith Wharton",
  year: 1920,
  exam: "VCE English (Victoria, Australia)",
  theme: "A novel studied for VCE English",
  metaTitle: "The Age of Innocence revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Edith Wharton's The Age of Innocence: a chapter-by-chapter reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the novel chapter by chapter, check that you have understood it and practise for your essay. Every answer takes you to the right page.",
  unit: { one: "Chapter", many: "Chapters" },
  unitNames: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX", "XXXI", "XXXII", "XXXIII", "XXXIV"],
  chapterPages: [2, 5, 9, 12, 15, 20, 24, 27, 31, 38, 44, 48, 55, 58, 62, 68, 73, 78, 86, 92, 98, 105, 109, 115, 118, 123, 129, 133, 136, 141, 146, 153, 158, 167],
  lastPage: 176,
  parts: [
    {
      title: "An engagement and a cousin",
      from: 1,
      to: 9,
      summary:
        "In 1870s New York, Newland Archer is at the opera when he sees the Countess Ellen Olenska, cousin of his fiancée May Welland, who has left her husband in Europe. To support the family, Archer announces the engagement early. He visits Ellen and is drawn to her freshness of mind.",
      points: [
        "A closed society judges every gesture.",
        "Ellen's arrival disturbs it.",
        "Archer begins to question what he thought natural.",
      ],
    },
    {
      title: "The divorce",
      from: 10,
      to: 18,
      summary:
        "Archer sends yellow roses to Ellen without a card. As a lawyer he is asked to persuade her not to divorce, and he succeeds. He then realises that he loves her, and rushes May towards an early wedding; Ellen answers that she cannot love him unless she gives him up.",
      points: [
        "Family reputation weighs on the individual.",
        "Archer argues for the rules he despises.",
        "Ellen's sense of loyalty stops him.",
      ],
    },
    {
      title: "Married",
      from: 19,
      to: 24,
      summary:
        "Archer marries May. After the honeymoon he settles into a life that feels like a performance. He sees Ellen again at Newport and in Boston; they agree that she will not return to Europe so long as they do not betray those who trust them.",
      points: [
        "Marriage brings the habits he feared.",
        "Love survives by renouncing itself.",
        "Small scenes carry great feeling.",
      ],
    },
    {
      title: "The trap closes",
      from: 25,
      to: 33,
      summary:
        "Archer and Ellen meet in secret and plan to be together. May tells Ellen that she is expecting a child, before she is sure of it, and Ellen decides to leave for Europe. A farewell dinner shows Archer that the whole family believes them lovers and has acted to separate them.",
      points: [
        "May is more skilful than he thought.",
        "The group protects itself politely.",
        "Archer never gets to speak.",
      ],
    },
    {
      title: "Twenty-six years later",
      from: 34,
      to: 34,
      summary:
        "May has died. Archer goes to Paris with his son Dallas, who tells him that May knew. Outside Ellen's flat, Archer sits on a bench, sends his son up alone and walks back to his hotel.",
      points: [
        "A new generation speaks openly.",
        "May understood what was never said.",
        "Archer keeps the memory rather than the meeting.",
      ],
    },
  ],
  quiz: [
    {
      question: "Who is singing at the opera on the first evening?",
      options: ["Christine Nilsson", "Ada Dyas", "Fanny Ring"],
      answer: 0,
      page: 2,
      proof: `*Christine Nilsson* was singing in Faust`,
    },
    {
      question: "Who is the young woman in the box with May?",
      options: ["Mrs. Beaufort", "Ellen Olenska", "Janey Archer"],
      answer: 1,
      page: 6,
      proof: `referred to in the family as "poor *Ellen Olenska*."`,
    },
    {
      question: "What does Archer say women should be?",
      options: ["Obedient", "Careful", "Free"],
      answer: 2,
      page: 20,
      proof: `"Women should be *free*--as free as we`,
    },
    {
      question: "What kind of world do the New Yorkers live in, says the narrator?",
      options: ["A hieroglyphic world", "A golden world", "A silent film"],
      answer: 0,
      page: 21,
      proof: `they all lived in a kind of *hieroglyphic world*`,
    },
    {
      question: "What colour are the roses Archer sends to Ellen?",
      options: ["Red", "Yellow", "White"],
      answer: 1,
      page: 38,
      proof: `saw some rather gorgeous *yellow roses* and packed them off`,
    },
    {
      question: "What does Archer's friend Ned Winsett do?",
      options: ["He is a banker", "He is a painter", "He is a journalist"],
      answer: 2,
      page: 59,
      proof: `he was *a journalist*`,
    },
    {
      question: "Why would Archer not rush to speak of the old story to May?",
      options: ["He thinks she means his past affair", "She already knows it", "Her mother forbids it"],
      answer: 0,
      page: 72,
      proof: `I meant, the truth about *the old story* you speak of`,
    },
    {
      question: "What could May not bear her happiness to be made out of?",
      options: ["A debt", "A wrong", "A secret"],
      answer: 1,
      page: 72,
      proof: `I couldn't have my happiness made out of *a wrong*`,
    },
    {
      question: "What does Ellen say she cannot do unless she gives Archer up?",
      options: ["Stay in New York", "Divorce", "Love him"],
      answer: 2,
      page: 84,
      proof: `I *can't love you* unless I give you up.`,
    },
    {
      question: "What kind of innocence does Archer not want May to have?",
      options: ["The innocence that seals the mind", "The innocence of a child", "The innocence of the poor"],
      answer: 0,
      page: 70,
      proof: `*the innocence that seals* the`,
    },
    {
      question: "Where did Archer mean to go to see Ellen?",
      options: ["London", "Washington", "Newport"],
      answer: 1,
      page: 137,
      proof: `"I meant to go to *Washington* to see you.`,
    },
    {
      question: "What happens to Archer each time he sees Ellen?",
      options: ["He forgets May", "He feels nothing", "She happens to him all over again"],
      answer: 2,
      page: 137,
      proof: `_Each time you *happen to me* all over`,
    },
    {
      question: "What does Ellen ask if he wants her to live with him as?",
      options: ["His mistress", "His cousin", "His friend"],
      answer: 0,
      page: 139,
      proof: `that I should live with you as your *mistress*`,
    },
    {
      question: "What is the dinner before Ellen's departure?",
      options: ["A wedding dinner", "A farewell dinner", "A birthday dinner"],
      answer: 1,
      page: 159,
      proof: `her *farewell dinner* for the Countess Olenska`,
    },
    {
      question: "Had May been sure when she told Ellen her news?",
      options: ["Yes, completely", "She told no one", "No, but she told her she was"],
      answer: 2,
      page: 167,
      proof: `"No; *I wasn't sure then*--but I told her I was.`,
    },
    {
      question: "What is Archer's eldest son called?",
      options: ["Dallas", "Bill", "Newland"],
      answer: 0,
      page: 167,
      proof: `their eldest boy, *Dallas*`,
    },
    {
      question: "When did May speak of Archer to her son?",
      options: ["On her wedding day", "The day before she died", "Before sailing to Europe"],
      answer: 1,
      page: 173,
      proof: `"Yes: *the day before she died*.`,
    },
    {
      question: "According to May, what had Archer given up when she asked him to?",
      options: ["His career", "His house", "The thing he most wanted"],
      answer: 2,
      page: 173,
      proof: `you'd given up *the thing you most wanted*`,
    },
    {
      question: "What does Archer do when his son goes up to see Ellen?",
      options: ["He stays on a bench", "He follows at once", "He goes to the theatre"],
      answer: 0,
      page: 175,
      proof: `Archer *sat down on the bench*`,
    },
    {
      question: "What signal makes Archer leave at the end?",
      options: ["His son waves", "The shutters are closed", "It begins to rain"],
      answer: 1,
      page: 176,
      proof: `drew up the awnings, and *closed the shutters*`,
    },
  ],
  quotes: [
    { start: "they all lived in a kind of hieroglyphic world,", end: "where the real thing was never said or done or even thought,", page: 21, theme: "Society", use: "For the coded life of old New York." },
    { start: "Women should be", end: "free--as free as we", page: 20, theme: "Women", use: "For Archer's early ideas, soon tested." },
    { start: "innocence were only an artificial product.", end: "Untrained human nature was not frank and innocent;", page: 21, theme: "Innocence", use: "For the title of the novel." },
    { start: "I couldn't have my happiness", end: "made out of a wrong", page: 72, theme: "Duty", use: "For May's moral strength." },
    { start: "I can't go back now to that other way of thinking.", end: "I can't love you unless I give you up.", page: 84, theme: "Renunciation", use: "For Ellen's choice." },
    { start: "Each time you happen to me", end: "all over again.", page: 137, theme: "Love", use: "For the force of Ellen's presence." },
    { start: "It was the room in which", end: "most of the real things of his life had happened.", page: 167, theme: "Time", use: "For Archer's look back." },
    { start: "she knew we were safe with you, and always would be,", end: "because once, when she asked you to, you'd given up the thing you most wanted.", page: 173, theme: "Knowledge", use: "For what May had understood." },
    { start: "You just sat and watched each other,", end: "and guessed at what was going on underneath.", page: 173, theme: "Silence", use: "For the generations' contrast." },
    { start: "It's more real to me here", end: "than if I went up,", page: 175, theme: "Memory", use: "For the ending." },
  ],
  oral: [
    {
      question: "Who is innocent in this novel?",
      hints: [
        { label: "Title", text: "Innocence is called an artificial product.", page: 21 },
        { label: "May", text: "She fears a happiness built on a wrong.", page: 72 },
        { label: "Reveal", text: "She knew more than he thought.", page: 173 },
      ],
    },
    {
      question: "What does Ellen represent for Archer?",
      hints: [
        { label: "Europe", text: "A woman who does not know the code.", page: 6 },
        { label: "Freedom", text: "He declares that women should be free.", page: 20 },
        { label: "Limit", text: "She refuses to betray.", page: 84 },
      ],
    },
    {
      question: "How does society impose its will?",
      hints: [
        { label: "Signs", text: "Nothing is said directly.", page: 21 },
        { label: "Divorce", text: "The family wants no scandal.", page: 44 },
        { label: "Dinner", text: "A farewell closes the matter.", page: 159 },
      ],
    },
  ],
  sheet: {
    story:
      "Newland Archer is engaged to May Welland when her cousin Ellen Olenska returns from Europe. He falls in love with Ellen, but family, duty and May's skill keep him in his marriage. Years later, a widower, he chooses not to see her again.",
    people: [
      { name: "Newland Archer", text: "a young lawyer" },
      { name: "May Welland", text: "his fiancée, then wife" },
      { name: "Ellen Olenska", text: "May's cousin, separated from a Polish count" },
      { name: "Mrs. Manson Mingott", text: "the powerful grandmother" },
      { name: "Julius Beaufort", text: "a rich banker of doubtful reputation" },
      { name: "Dallas Archer", text: "Newland's son" },
    ],
    themes: [
      { name: "Society", text: "rules that are never spoken" },
      { name: "Innocence", text: "real or manufactured" },
      { name: "Duty and desire", text: "the choice of Archer and Ellen" },
      { name: "Time", text: "what a generation changes" },
    ],
    quotes: [0, 2, 4, 7, 9],
    passages: [
      { name: "The opera box", page: 5 },
      { name: "The hieroglyphic world", page: 21 },
      { name: "May's news", page: 167 },
      { name: "The bench in Paris", page: 175 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Edith Wharton published the novel in 1920, after the First World War.",
          "It looks back to the New York upper class of the 1870s, in which she grew up.",
          "In 1921 it won the Pulitzer Prize, the first awarded to a woman for fiction.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Two books: before the wedding and after it.",
          "The story follows Archer's point of view, so May and Ellen are seen through him.",
          "A last chapter jumps about twenty-six years.",
        ],
      },
      {
        title: "Images and irony",
        paragraphs: [
          "Flowers distinguish the two women, lilies of the valley and yellow roses.",
          "Words from anthropology describe New York as a tribe with rituals.",
          "Irony comes from the gap between what Archer believes and what others know.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Archer sees himself as free, but obeys.",
          "Ellen is honest and lonely.",
          "May looks simple and acts with precision.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Critics study Wharton's ethnographic view of her own class.",
          "The reliability of Archer's vision is a key question.",
          "The ending may be read as wisdom, fear or fidelity to an ideal.",
        ],
      },
    ],
    passages: [
      {
        title: "A coded world",
        page: 21,
        quote: "represented by a set of arbitrary signs",
        comment:
          "The narrator explains the society as a language. To understand the novel is to read its signs.",
      },
      {
        title: "May's calm",
        page: 155,
        quote: "Then he remembered the passionate generosity latent under that incurious calm.",
        comment:
          "Archer's view of May shifts for a moment: he imagines depths he usually denies.",
      },
      {
        title: "May's last word",
        page: 173,
        quote: "Archer received this strange communication in silence.",
        comment:
          "The silence repeats the habit of a lifetime, and receives at last the knowledge that May had kept.",
      },
      {
        title: "The bench",
        page: 175,
        quote: "he suddenly heard himself say; and the fear lest that last shadow of reality should lose its edge",
        comment:
          "Archer prefers the image he has kept. The meeting could change what the memory protects.",
      },
    ],
    questions: [
      {
        question: "Is Archer a victim of his society?",
        plan: [
          "The family closes around him.",
          "He also chooses rules when it suits him.",
          "The last scene shows a choice of his own.",
        ],
      },
      {
        question: "Is May as innocent as she seems?",
        plan: [
          "Archer sees her as formed by others.",
          "Her news to Ellen changes everything.",
          "Her last words show understanding.",
        ],
      },
      {
        question: "Why is the ending not a reunion?",
        plan: [
          "Freedom comes late.",
          "Memory has become more real than meeting.",
          "The son's generation could act differently.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
