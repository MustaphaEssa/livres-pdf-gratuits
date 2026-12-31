import type { StudyPath } from "./study-paths";

export const MRS_WARREN: StudyPath = {
  lang: "en",
  bookSlug: "mrs-warren-s-profession-bernard-shaw",
  title: "Mrs Warren's Profession",
  author: "Bernard Shaw",
  year: 1894,
  exam: "VCE English (Victoria, Australia)",
  theme: "A problem play on the VCE 2027 text list",
  metaTitle: "Mrs Warren's Profession revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Bernard Shaw's Mrs Warren's Profession: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the play act by act, check that you have understood it and practise for your essay. Every answer takes you to the right page of the play.",
  unit: { one: "Act", many: "Acts" },
  unitNames: ["1", "2", "3", "4"],
  chapterPages: [16, 28, 42, 52],
  lastPage: 64,
  parts: [
    {
      title: "A visit in Surrey",
      units: [1],
      summary:
        "Vivie Warren, a brilliant young mathematician, is studying in a cottage when her mother's friends arrive: Praed, an artist, then Sir George Crofts. Mrs Warren appears, and then the rector, Samuel Gardner, father of Vivie's friend Frank. Vivie knows almost nothing about her mother's life.",
      points: [
        "Vivie is practical, direct and proud of her independence.",
        "The older men avoid the question of what Mrs Warren does.",
        "The rector recognises Mrs Warren from his past.",
      ],
    },
    {
      title: "Mother and daughter face to face",
      units: [2],
      summary:
        "Crofts shows that he wants to marry Vivie. Alone with her mother, Vivie asks who her father is and why she should obey her. Mrs Warren tells of her poor childhood, the hard jobs open to women and how she and her sister Liz chose to earn money in Brussels. Vivie is moved and they make peace.",
      points: [
        "Mrs Warren drops her ladylike manner and speaks in her own voice.",
        "Shaw puts the blame on low wages and lack of choice.",
        "Vivie believes that the business belongs to the past.",
      ],
    },
    {
      title: "Crofts tells the rest",
      units: [3],
      summary:
        "In the rectory garden, Vivie refuses Crofts. He then reveals that he is her mother's partner and that the business still runs in several cities. When she rejects him, he claims that Frank is her half-brother. Vivie leaves for London.",
      points: [
        "The respectable baronet lives on the same money and feels no shame.",
        "Vivie discovers that her own education was paid for by it.",
        "The garden, a picture of rural peace, becomes the scene of the worst truths.",
      ],
    },
    {
      title: "The break",
      units: [4],
      summary:
        "In the London office where she now works, Vivie tells Praed and Frank that she wants no romance. Mrs Warren comes to win her back with money and tears. Vivie refuses both: she will earn her own living and they will part. She tears up Frank's note and returns to her figures.",
      points: [
        "Vivie objects above all to the fact that the business continues.",
        "Mrs Warren cannot give up the life that suits her.",
        "The ending is neither a reconciliation nor a punishment.",
      ],
    },
  ],
  quiz: [
    {
      question: "Who is the first visitor to arrive at the cottage?",
      options: ["Mr Praed", "Sir George Crofts", "Frank Gardner"],
      answer: 0,
      page: 17,
      proof: `My name is *Praed*.`,
    },
    {
      question: "How did Vivie do in her studies at Cambridge?",
      options: ["She failed her exams", "She tied with the third wrangler", "She won a prize for music"],
      answer: 1,
      page: 19,
      proof: `your tieing with the *third wrangler*`,
    },
    {
      question: "Who is Frank's father?",
      options: ["Praed", "Crofts", "The rector, Samuel Gardner"],
      answer: 2,
      page: 28,
      proof: `Why it’s *Sam Gardner*, gone into the Church!`,
    },
    {
      question: "By what name did the rector once know Mrs Warren?",
      options: ["Miss Vavasour", "Miss Fraser", "Mrs Alison"],
      answer: 0,
      page: 28,
      proof: `*Miss Vavasour*, I believe.`,
    },
    {
      question: "What does Vivie ask her mother in the second act?",
      options: ["\"Where did you live?\"", "\"Who was my father?\"", "\"When will you leave?\""],
      answer: 1,
      page: 37,
      proof: `VIVIE. *Who was my father?*`,
    },
    {
      question: "What did Mrs Warren's mother keep?",
      options: ["A public house", "A dress shop", "A fried-fish shop"],
      answer: 2,
      page: 39,
      proof: `had a *fried-fish shop* down by the Mint`,
    },
    {
      question: "What killed one of her half-sisters?",
      options: ["Lead poisoning from factory work", "A fire", "Cholera"],
      answer: 0,
      page: 39,
      proof: `until she died of *lead poisoning*`,
    },
    {
      question: "Where was Mrs Warren working when she met Liz again?",
      options: ["In a theatre", "At the bar at Waterloo station", "In a school"],
      answer: 1,
      page: 39,
      proof: `I went to *the bar at Waterloo station*`,
    },
    {
      question: "What does Vivie say about circumstances?",
      options: ["They decide everything", "They are the fault of parents", "She does not believe in them"],
      answer: 2,
      page: 38,
      proof: `*I don’t believe in circumstances.*`,
    },
    {
      question: "What does Crofts want from Vivie?",
      options: ["To marry her", "To employ her", "To lend her money"],
      answer: 0,
      page: 48,
      proof: `I want to settle down with *a Lady Crofts*.`,
    },
    {
      question: "How much does the business pay, according to Crofts?",
      options: ["5 per cent", "35 per cent in the worst years", "90 per cent"],
      answer: 1,
      page: 48,
      proof: `Wind up a business thats paying 35 per cent in the *worst years!*`,
    },
    {
      question: "What is Mrs Warren's role in the business?",
      options: ["A silent lender", "A cook", "Managing director"],
      answer: 2,
      page: 49,
      proof: `your mother’s indispensable as *managing director*`,
    },
    {
      question: "What has the money paid for, according to Crofts?",
      options: ["Vivie's education and clothes", "The rectory", "Praed's house"],
      answer: 0,
      page: 49,
      proof: `*It paid for your education* and the dress you have on your back.`,
    },
    {
      question: "How does Frank appear when Vivie rings the bell?",
      options: ["With a police officer", "With his rifle", "With her mother"],
      answer: 1,
      page: 51,
      proof: `Frank appears at the porch *with his rifle*`,
    },
    {
      question: "What does Crofts claim about Frank and Vivie?",
      options: ["They are secretly married", "They are cousins", "They are half-brother and half-sister"],
      answer: 2,
      page: 51,
      proof: `Allow me, Mister Frank, to introduce you to *your half-sister*`,
    },
    {
      question: "Where does Vivie say she will live for the rest of her life?",
      options: ["At Honoria Fraser's chambers in Chancery Lane", "In Vienna", "At the cottage"],
      answer: 0,
      page: 52,
      proof: `*At Honoria Fraser’s chambers*, 67 Chancery Lane`,
    },
    {
      question: "What did Vivie do with her monthly allowance?",
      options: ["Spent it all", "Sent it back", "Gave it to Frank"],
      answer: 1,
      page: 60,
      proof: `I simply *sent it back* to be placed to your credit`,
    },
    {
      question: "Why will Mrs Warren not give up her business?",
      options: ["She is in debt", "Crofts forbids it", "She must have work and excitement"],
      answer: 2,
      page: 62,
      proof: `*I must have work and excitement*, or I should go melancholy mad.`,
    },
    {
      question: "What kind of woman, in Vivie's view, is her mother at heart?",
      options: ["A conventional woman", "A rebel", "A dreamer"],
      answer: 0,
      page: 63,
      proof: `You are *a conventional woman at heart.*`,
    },
    {
      question: "What does Vivie do with Frank's note?",
      options: ["Keeps it in a drawer", "Tears it up", "Sends it to her mother"],
      answer: 1,
      page: 64,
      proof: `[_*She tears the note up*`,
    },
  ],
  quotes: [
    { start: "Everybody knows my reputation,", end: "my social standing, and the profession I intend to pursue. I know nothing about you.", page: 36, theme: "Knowledge", use: "For the gap between Vivie's open life and her mother's secret one." },
    { start: "What chance had I?", end: "Shame on you for a bad daughter", page: 38, theme: "Poverty", use: "For Mrs Warren's anger at being judged." },
    { start: "But I was more afraid of the whitelead factory than I was of the river;", end: "and so would you have been in my place.", page: 39, theme: "Poverty", use: "For the dangers of \"respectable\" work." },
    { start: "I don’t believe in circumstances.", end: "The people who get on in this world are the people who get up and look for the circumstances they want", page: 38, theme: "Choice", use: "For Vivie's early confidence, which the play tests." },
    { start: "Oh, the hypocrisy of the world makes me sick!", end: "Liz and I had to work and save and calculate just like other people", page: 40, theme: "Hypocrisy", use: "For Mrs Warren's defence of herself." },
    { start: "It _can’t_ be right, Vivie,", end: "that there shouldn’t be better opportunities for women.", page: 40, theme: "Women", use: "For Shaw's social argument, put in her mouth." },
    { start: "My mother was a very poor woman who had no reasonable choice but to do as she did.", end: "You were a rich gentleman; and you did the same for the sake of 35 per cent.", page: 49, theme: "Money", use: "For the difference Vivie sees between her mother and Crofts." },
    { start: "There are no secrets better kept than", end: "the secrets everybody guesses.", page: 50, theme: "Hypocrisy", use: "For the silence that protects respectable society." },
    { start: "I am like you:", end: "I must have work, and must make more money than I spend. But my work is not your work, and my way is not your way.", page: 62, theme: "Choice", use: "For likeness and separation between mother and daughter." },
    { start: "I don’t want a mother;", end: "and I don’t want a husband.", page: 63, theme: "Women", use: "For the radical independence of the ending." },
  ],
  oral: [
    {
      question: "Does the play justify Mrs Warren?",
      hints: [
        { label: "Poverty", text: "Honest work led to poisoning or drudgery.", page: 39 },
        { label: "Her defence", text: "A woman must make the best of an unfair world.", page: 40 },
        { label: "The limit", text: "She goes on although she no longer needs to.", page: 62 },
      ],
    },
    {
      question: "How does Vivie change?",
      hints: [
        { label: "Confident", text: "She says that people make their circumstances.", page: 38 },
        { label: "Admiring", text: "She calls her mother a wonderful woman.", page: 41 },
        { label: "Alone", text: "She chooses work and refuses family and marriage.", page: 63 },
      ],
    },
    {
      question: "What does Crofts represent?",
      hints: [
        { label: "Money", text: "He speaks of his invested capital without shame.", page: 50 },
        { label: "Society", text: "He says that everybody profits from something.", page: 50 },
        { label: "Violence", text: "He turns to threats when he is refused.", page: 51 },
      ],
    },
    {
      question: "Why is hypocrisy central to the play?",
      hints: [
        { label: "The Church", text: "The rector has a past he wants to hide.", page: 27 },
        { label: "Marriage", text: "Mrs Warren compares it with her trade.", page: 40 },
        { label: "Silence", text: "Vivie cannot bring herself to say the words.", page: 57 },
      ],
    },
  ],
  sheet: {
    story:
      "Vivie Warren, fresh from Cambridge, discovers that the money that paid for her education comes from brothels managed by her mother. She first admires her mother's escape from poverty, then learns that the business still runs, breaks with her and chooses to live by her own work.",
    people: [
      { name: "Vivie Warren", text: "a young woman trained in mathematics" },
      { name: "Mrs Warren", text: "her mother, manager of brothels on the Continent" },
      { name: "Sir George Crofts", text: "her mother's business partner, a baronet" },
      { name: "Frank Gardner", text: "a charming young man with no money" },
      { name: "Rev. Samuel Gardner", text: "Frank's father, the rector" },
      { name: "Praed", text: "an artist who believes in beauty and romance" },
    ],
    themes: [
      { name: "Poverty and choice", text: "what a poor woman can really choose" },
      { name: "Hypocrisy", text: "respectable people living on what they condemn" },
      { name: "Mother and daughter", text: "claims, debts and separation" },
      { name: "Work and independence", text: "earning one's own living" },
    ],
    quotes: [1, 3, 5, 6, 8],
    passages: [
      { name: "Mrs Warren tells her story", page: 39 },
      { name: "Crofts reveals the business", page: 49 },
      { name: "The final break", page: 62 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Shaw wrote the play in 1893 and 1894. The Lord Chamberlain, who censored the stage, refused it a licence.",
          "It was first performed privately in London in January 1902. In New York in 1905, the police arrested the company. A public licence in Britain came only in the 1920s.",
          "In his preface Shaw says that prostitution is caused not by female wickedness but by underpaying and overworking women.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Four acts, four places: a cottage garden, its inside, a rectory garden and a London office.",
          "Each act brings a discovery that changes the meaning of the one before.",
          "Two long confrontations between mother and daughter, in Acts 2 and 4, mirror each other: the first ends in an embrace, the second in a parting.",
        ],
      },
      {
        title: "A problem play",
        paragraphs: [
          "Influenced by Ibsen, Shaw puts a social question on stage and makes characters argue it.",
          "The word for Mrs Warren's trade is never spoken: the silence is part of the subject.",
          "Long stage directions guide the actor and the reader almost like a novel.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Vivie is a \"New Woman\": educated, sporting, fond of work and suspicious of sentiment.",
          "Mrs Warren is vigorous and frank when she speaks as herself, and theatrical when she plays the lady or the mother.",
          "Crofts, Praed, Frank and the rector offer money, art, love and religion; Vivie finally sets all four aside.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Shaw's socialism turns moral blame into economic analysis: the dividend matters more than the sin.",
          "Vivie's freedom is built on an education paid for by exploitation. The play does not erase that debt.",
          "Is her final joy a victory or a hardening? Readers disagree, and the text supports both views.",
        ],
      },
    ],
    passages: [
      {
        title: "Who are you?",
        page: 36,
        quote: "No. Who are you? What are you?",
        comment:
          "Vivie turns her mother's question back on her. The play's investigation begins with these short words.",
      },
      {
        title: "Without self-respect",
        page: 40,
        quote: "How could you keep your self-respect in such starvation and slavery?",
        comment:
          "Mrs Warren defines virtue as self-control and independence, not as obedience to the clergy. It overturns the usual moral vocabulary.",
      },
      {
        title: "A pretty common sort of scoundrel",
        page: 49,
        quote: "You are a pretty common sort of scoundrel, I think.",
        comment:
          "Vivie refuses Crofts's rank and manners. The word \"common\" wounds the baronet where he thinks he is superior.",
      },
      {
        title: "One life",
        page: 63,
        quote: "I should not have lived one life and believed in another.",
        comment:
          "Vivie's final reproach is not the trade alone but the double life. She wants her actions and beliefs to match.",
      },
    ],
    questions: [
      {
        question: "Who is the more admirable, Vivie or her mother?",
        plan: [
          "Mrs Warren escaped poverty with courage and energy.",
          "Vivie refuses to live on other people's misery.",
          "Each has a strength and a blindness; Shaw lets neither win completely.",
        ],
      },
      {
        question: "Is Shaw attacking individuals or society?",
        plan: [
          "Individuals: Crofts is greedy and cynical.",
          "Society: wages push women into the trade and investors profit quietly.",
          "The characters make a system visible.",
        ],
      },
      {
        question: "Why does the play end without reconciliation?",
        plan: [
          "Vivie cannot accept a business that continues.",
          "Mrs Warren will not change her life.",
          "A happy ending would hide the problem the play wants the audience to keep.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
