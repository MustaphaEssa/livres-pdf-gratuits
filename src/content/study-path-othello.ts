import type { StudyPath } from "./study-paths";

export const OTHELLO: StudyPath = {
  lang: "en",
  bookSlug: "othello-william-shakespeare",
  title: "Othello",
  author: "William Shakespeare",
  year: 1604,
  exam: "Leaving Certificate English 2027 (Ireland)",
  theme: "A tragedy on the Leaving Certificate prescribed list",
  source: {
    label: "Prescribed Material for the Leaving Certificate English Examination 2027",
    url: "https://curriculumonline.ie/getmedia/ee4aa8b9-06c6-4091-974b-ea444dbae0af/Prescribed-Material-for-the-Leaving-Certificate-English-Examination-2027.pdf",
  },
  metaTitle: "Othello revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Shakespeare's Othello: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the tragedy scene by scene, check that you have understood it and practise for your essay. Every answer takes you to the right page of the play.",
  unit: { one: "Scene", many: "Scenes" },
  unitNames: [
    "1.1", "1.2", "1.3",
    "2.1", "2.2", "2.3",
    "3.1", "3.2", "3.3", "3.4",
    "4.1", "4.2", "4.3",
    "5.1", "5.2",
  ],
  chapterPages: [2, 5, 7, 14, 19, 20, 26, 28, 28, 37, 41, 48, 53, 55, 59],
  lastPage: 67,
  parts: [
    {
      title: "Venice: a marriage attacked",
      units: [1, 2, 3],
      summary:
        "Iago, angry that Cassio has been made lieutenant instead of him, wakes Brabantio to tell him that his daughter Desdemona has secretly married Othello, the Moorish general. Before the Duke, Othello explains how he won her, and she confirms it. The Turks threaten Cyprus: Othello is sent there, and Desdemona follows.",
      points: [
        "We hear Iago's insults about Othello before we hear Othello himself.",
        "Othello answers the accusation with calm and dignity.",
        "Brabantio's parting warning, that she has deceived her father, will be used later.",
      ],
    },
    {
      title: "Cyprus: Cassio is disgraced",
      units: [4, 5, 6],
      summary:
        "A storm destroys the Turkish fleet. Iago gets Cassio drunk and has Roderigo provoke him. Cassio wounds Montano and Othello takes away his rank. Iago advises him to ask Desdemona to plead for him.",
      points: [
        "The war ends before it starts: the danger now comes from inside.",
        "Iago uses other people's weaknesses and lets them act.",
        "Cassio is desperate about his lost reputation.",
      ],
    },
    {
      title: "The temptation scene",
      units: [7, 8, 9, 10],
      summary:
        "Desdemona pleads for Cassio. Iago, with hints and silences, makes Othello doubt her. Desdemona drops the handkerchief that was Othello's first gift; Emilia picks it up and gives it to Iago. Othello demands proof, swears revenge and questions his wife about the handkerchief.",
      points: [
        "In one long scene, trust turns into jealousy.",
        "Iago never states an accusation at first: Othello completes it himself.",
        "A small object becomes the only \"proof\".",
      ],
    },
    {
      title: "Othello breaks down",
      units: [11, 12, 13],
      summary:
        "Othello falls into a fit. Hidden, he watches Cassio laugh and thinks that he is laughing about Desdemona. He strikes her in front of the Venetian envoy and accuses her. That night, Desdemona sings the willow song and talks with Emilia.",
      points: [
        "Othello's language loses its order and music.",
        "What he sees is real, but what he understands is false.",
        "Desdemona and Emilia judge faithfulness in very different ways.",
      ],
    },
    {
      title: "The deaths",
      units: [14, 15],
      summary:
        "Iago's plot against Cassio fails: Cassio is wounded and Iago kills Roderigo. Othello smothers Desdemona. Emilia discovers the truth about the handkerchief and is killed by Iago. Othello understands his error and kills himself.",
      points: [
        "Othello believes that he is doing justice, not revenge.",
        "Emilia's courage brings out the truth too late.",
        "Iago refuses to explain himself.",
      ],
    },
  ],
  quiz: [
    {
      question: "Whom has Othello chosen as his lieutenant instead of Iago?",
      options: ["Michael Cassio", "Roderigo", "Montano"],
      answer: 0,
      page: 2,
      proof: `*One Michael Cassio*, a Florentine`,
    },
    {
      question: "What does Iago say about himself to Roderigo?",
      options: ["\"I am an honest man\"", "\"I am not what I am\"", "\"I am the Moor's friend\""],
      answer: 1,
      page: 3,
      proof: `*I am not what I am.*`,
    },
    {
      question: "What does Brabantio accuse Othello of using to win Desdemona?",
      options: ["Money", "Lies about his rank", "Magic"],
      answer: 2,
      page: 7,
      proof: `thou hast *enchanted her*`,
    },
    {
      question: "According to Othello, why did Desdemona come to love him?",
      options: ["For the dangers he had passed", "For his wealth", "For his beauty"],
      answer: 0,
      page: 10,
      proof: `She lov’d me for *the dangers I had pass’d*`,
    },
    {
      question: "What warning does Brabantio give Othello?",
      options: ["The Turks will kill him", "She has deceived her father and may deceive him", "Iago is dishonest"],
      answer: 1,
      page: 12,
      proof: `*She has deceiv’d her father*, and may thee.`,
    },
    {
      question: "What happens to the Turkish fleet?",
      options: ["It takes Cyprus", "It returns to Venice", "It is broken by a storm"],
      answer: 2,
      page: 14,
      proof: `The *desperate tempest* hath so bang’d the Turks`,
    },
    {
      question: "What does Cassio say he has lost after the brawl?",
      options: ["His reputation", "His sword", "His fortune"],
      answer: 0,
      page: 24,
      proof: `*Reputation, reputation, reputation!*`,
    },
    {
      question: "Whom does Iago advise Cassio to ask for help?",
      options: ["The Duke", "Desdemona", "Emilia"],
      answer: 1,
      page: 25,
      proof: `*Our general’s wife* is now the general`,
    },
    {
      question: "What does Iago call jealousy?",
      options: ["A wise servant", "A passing cloud", "A green-eyed monster"],
      answer: 2,
      page: 31,
      proof: `It is the *green-ey’d monster*`,
    },
    {
      question: "What does Othello demand from Iago?",
      options: ["The ocular proof", "A written confession", "A duel"],
      answer: 0,
      page: 35,
      proof: `Give me the *ocular proof*`,
    },
    {
      question: "Who picks up the handkerchief that Desdemona drops?",
      options: ["Cassio", "Emilia", "Bianca"],
      answer: 1,
      page: 33,
      proof: `EMILIA. *I am glad I have found this napkin*`,
    },
    {
      question: "Who gave the handkerchief to Othello's mother?",
      options: ["A Venetian lady", "Brabantio", "An Egyptian"],
      answer: 2,
      page: 38,
      proof: `That handkerchief Did *an Egyptian* to my mother give`,
    },
    {
      question: "What happens to Othello in the fourth act?",
      options: ["He falls into a trance", "He is wounded", "He is arrested"],
      answer: 0,
      page: 42,
      proof: `*Falls in a trance.*`,
    },
    {
      question: "What does Othello do to Desdemona in front of Lodovico?",
      options: ["He forgives her", "He strikes her", "He sends her to prison"],
      answer: 1,
      page: 47,
      proof: `[_*Striking her.*_]`,
    },
    {
      question: "What song does Desdemona sing before going to bed?",
      options: ["A drinking song", "A war song", "The willow song"],
      answer: 2,
      page: 54,
      proof: `*Sing all a green willow*`,
    },
    {
      question: "Who kills Roderigo?",
      options: ["Iago", "Cassio", "Othello"],
      answer: 0,
      page: 57,
      proof: `[_*Stabs Roderigo.*_]`,
    },
    {
      question: "What is Othello's first justification in the bedchamber?",
      options: ["The law of Venice", "\"It is the cause, my soul\"", "An order from the Duke"],
      answer: 1,
      page: 59,
      proof: `*It is the cause*, it is the cause, my soul`,
    },
    {
      question: "Who reveals how Iago obtained the handkerchief?",
      options: ["Cassio", "Lodovico", "Emilia"],
      answer: 2,
      page: 64,
      proof: `I found by fortune and did *give my husband*`,
    },
    {
      question: "What are Iago's last words about explaining himself?",
      options: ["\"From this time forth I never will speak word.\"", "\"I did it for love.\"", "\"Forgive me.\""],
      answer: 0,
      page: 66,
      proof: `*From this time forth I never will speak word.*`,
    },
    {
      question: "How does Othello describe the way he loved?",
      options: ["Coldly and too little", "Not wisely but too well", "Only for honour"],
      answer: 1,
      page: 67,
      proof: `Of one that *loved not wisely, but too well*`,
    },
  ],
  quotes: [
    { start: "I am not what", end: "I am.", page: 3, theme: "Deception", use: "For Iago's double nature, stated at the very start." },
    { start: "Keep up your bright swords,", end: "for the dew will rust them.", page: 7, theme: "Honour", use: "For Othello's authority and calm in Venice." },
    { start: "She lov’d me for the dangers I had pass’d,", end: "And I lov’d her that she did pity them.", page: 10, theme: "Love", use: "For the way the marriage was built on stories." },
    { start: "Reputation, reputation, reputation!", end: "O, I have lost my reputation!", page: 24, theme: "Honour", use: "For the value of reputation, which Iago exploits." },
    { start: "O, beware, my lord, of jealousy;", end: "It is the green-ey’d monster", page: 31, theme: "Jealousy", use: "For Iago warning against the very thing he creates." },
    { start: "Trifles light as air", end: "Are to the jealous confirmations strong", page: 34, theme: "Jealousy", use: "For the power of the handkerchief." },
    { start: "Farewell the tranquil mind!", end: "Farewell content!", page: 34, theme: "Jealousy", use: "For the loss of Othello's former self." },
    { start: "Put out the light,", end: "and then put out the light", page: 59, theme: "Death", use: "For Othello's state of mind before the murder." },
    { start: "I kiss’d thee ere I kill’d thee.", end: "No way but this, Killing myself, to die upon a kiss.", page: 67, theme: "Death", use: "For the end of the tragedy, which joins love and death." },
    { start: "Who steals my purse steals trash.", end: "’Tis something, nothing", page: 31, theme: "Honour", use: "For Iago's false concern about a good name." },
  ],
  oral: [
    {
      question: "Why does Iago destroy Othello?",
      hints: [
        { label: "Rank", text: "Cassio was preferred to him.", page: 2 },
        { label: "Suspicion", text: "He mentions a rumour about his own wife.", page: 13 },
        { label: "Silence", text: "At the end he refuses to answer.", page: 66 },
      ],
    },
    {
      question: "How does jealousy change Othello?",
      hints: [
        { label: "Before", text: "He is calm when others draw their swords.", page: 5 },
        { label: "Turning point", text: "He asks for visible proof.", page: 35 },
        { label: "Collapse", text: "His speech breaks into fragments before he falls.", page: 42 },
      ],
    },
    {
      question: "How are women presented in the play?",
      hints: [
        { label: "Choice", text: "Desdemona speaks for herself before the Duke.", page: 10 },
        { label: "Submission", text: "She obeys even when she is mistreated.", page: 47 },
        { label: "Protest", text: "Emilia criticises the double standard of husbands.", page: 55 },
      ],
    },
    {
      question: "What part does race play in the tragedy?",
      hints: [
        { label: "Insults", text: "Iago and Roderigo speak of him with contempt.", page: 2 },
        { label: "Accusation", text: "Brabantio cannot believe in a free choice.", page: 7 },
        { label: "Self-doubt", text: "Othello begins to think that his colour counts against him.", page: 33 },
      ],
    },
  ],
  sheet: {
    story:
      "Othello, a Moorish general in the service of Venice, has married Desdemona. His ensign Iago, passed over for promotion, makes him believe that she loves his lieutenant Cassio. Maddened by jealousy, Othello kills his wife, learns that she was innocent and kills himself.",
    people: [
      { name: "Othello", text: "a Moorish general, admired and then deceived" },
      { name: "Desdemona", text: "his wife, daughter of a Venetian senator" },
      { name: "Iago", text: "his ensign, who plans the whole deception" },
      { name: "Cassio", text: "the lieutenant Iago wants to ruin" },
      { name: "Emilia", text: "Iago's wife and Desdemona's attendant" },
      { name: "Roderigo", text: "a rejected suitor whom Iago uses" },
      { name: "Brabantio", text: "Desdemona's father" },
      { name: "Bianca", text: "a woman who loves Cassio" },
    ],
    themes: [
      { name: "Jealousy", text: "a suspicion that feeds on itself" },
      { name: "Deception", text: "the trust placed in \"honest Iago\"" },
      { name: "Honour and reputation", text: "what others think of us" },
      { name: "Outsider", text: "a man needed by Venice but not fully accepted" },
    ],
    quotes: [0, 2, 4, 5, 7],
    passages: [
      { name: "Othello before the Senate", page: 10 },
      { name: "The temptation scene", page: 28 },
      { name: "The willow song", page: 54 },
      { name: "The bedchamber", page: 59 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Shakespeare wrote the play around 1603 or 1604. It was performed at court in November 1604.",
          "The source is a short story by the Italian writer Giraldi Cinthio, published in 1565. Shakespeare gives the villain far more wit and the hero far more greatness.",
          "Venice was known as a rich republic that hired foreign soldiers, and Cyprus stood between it and the Ottoman Empire.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "After the first act in Venice, the action stays in Cyprus, an isolated garrison where Iago can control what people hear.",
          "Events follow one another so quickly that there is hardly any time for the betrayal Othello imagines. Readers call this \"double time\".",
          "The long third scene of Act III is the hinge of the play.",
        ],
      },
      {
        title: "Language",
        paragraphs: [
          "Othello's early verse is large and musical. Iago prefers prose and coarse animal images.",
          "Little by little Othello takes over Iago's words: the enemy has entered his way of speaking.",
          "\"Honest\" returns constantly, with cruel dramatic irony.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Iago shares his plans with the audience, so we watch helplessly.",
          "Desdemona is brave when she chooses her husband and defenceless when he turns against her.",
          "Emilia moves from indifference to open defiance, and pays for the truth with her life.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Iago gives several motives and none seems enough. Coleridge spoke of the \"motive-hunting\" of a mind without motive.",
          "Postcolonial readings ask how far Othello has absorbed the image of himself that Venice holds.",
          "Feminist readings compare Desdemona, Emilia and Bianca, each judged by men who do not know them.",
        ],
      },
    ],
    passages: [
      {
        title: "Iago's plan",
        page: 13,
        quote: "Hell and night Must bring this monstrous birth to the world’s light.",
        comment:
          "The soliloquy ends with an image of birth. The plot is a monster that Iago has just conceived, in front of the audience.",
      },
      {
        title: "Chaos",
        page: 30,
        quote: "Perdition catch my soul, But I do love thee! And when I love thee not, Chaos is come again.",
        comment:
          "Said just before the temptation begins, the line announces what will follow: without trust, Othello's world falls apart.",
      },
      {
        title: "The farewell",
        page: 35,
        quote: "Othello’s occupation’s gone!",
        comment:
          "Othello speaks of himself in the third person, as of someone already lost. Love and profession were one.",
      },
      {
        title: "Emilia's defence of wives",
        page: 55,
        quote: "But I do think it is their husbands’ faults If wives do fall",
        comment:
          "Emilia claims for women the same senses and feelings as men. Her speech answers the suspicion that drives the play.",
      },
      {
        title: "The last speech",
        page: 67,
        quote: "I have done the state some service, and they know’t.",
        comment:
          "Before dying, Othello tries to shape the story that will be told about him. Readers disagree: is it honesty or self-justification?",
      },
    ],
    questions: [
      {
        question: "Is Othello responsible for his own fall?",
        plan: [
          "Iago builds the trap with great skill and everyone trusts him.",
          "Othello accepts suspicion quickly and never questions Desdemona fairly.",
          "His insecurity gives Iago his opening, but Iago's art makes it deadly.",
        ],
      },
      {
        question: "Is Iago the real centre of the play?",
        plan: [
          "He speaks most to the audience and directs the action.",
          "Yet the suffering and the greatness belong to Othello.",
          "The play lives from the contrast between the schemer and the man he works on.",
        ],
      },
      {
        question: "How important is the handkerchief?",
        plan: [
          "A love gift with a family history.",
          "Turned into false evidence by chance and by Iago.",
          "It shows how a small thing can seem certain to a jealous mind.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
