import type { StudyPath } from "./study-paths";

export const KING_LEAR: StudyPath = {
  lang: "en",
  bookSlug: "king-lear-william-shakespeare",
  title: "King Lear",
  author: "William Shakespeare",
  year: 1606,
  exam: "VCE English (Victoria, Australia)",
  theme: "A tragedy on the VCE 2027 text list",
  metaTitle: "King Lear revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Shakespeare's King Lear: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the tragedy scene by scene, check that you have understood it and practise for your essay. Every answer takes you to the right page of the play.",
  unit: { one: "Scene", many: "Scenes" },
  unitNames: [
    "1.1", "1.2", "1.3", "1.4", "1.5",
    "2.1", "2.2", "2.3", "2.4",
    "3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7",
    "4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7",
    "5.1", "5.2", "5.3",
  ],
  chapterPages: [2, 7, 11, 11, 18, 19, 22, 25, 25, 31, 32, 33, 34, 37, 38, 40, 43, 44, 46, 47, 48, 49, 54, 56, 58, 58],
  lastPage: 65,
  parts: [
    {
      title: "The division of the kingdom",
      units: [1, 2, 3, 4, 5],
      summary:
        "Old King Lear shares his kingdom among his daughters according to how much they say they love him. Goneril and Regan flatter him; Cordelia will not, and is disinherited. Kent defends her and is banished. In Gloucester's house, his son Edmund plots against his brother Edgar. Goneril soon treats her father badly.",
      points: [
        "Lear wants to give up the cares of power but keep the name of king.",
        "Cordelia's plain answer is mistaken for coldness.",
        "The Gloucester story mirrors the Lear story: a father misjudges his children.",
      ],
    },
    {
      title: "Lear shut out",
      units: [6, 7, 8, 9],
      summary:
        "Edgar flees and disguises himself as a mad beggar. Kent, serving Lear in disguise, is put in the stocks. Regan joins her sister: they reduce Lear's followers to none. Lear goes out into the night as a storm begins.",
      points: [
        "Putting the king's messenger in the stocks is a direct insult to Lear.",
        "The daughters argue about numbers, as Lear once measured love.",
        "Lear feels madness coming.",
      ],
    },
    {
      title: "The storm",
      units: [10, 11, 12, 13, 14, 15, 16],
      summary:
        "On the heath, Lear rages at the storm with his Fool and Kent. He meets Edgar disguised as Poor Tom, and his mind gives way. Gloucester helps the king and is betrayed by Edmund: Cornwall and Regan put out his eyes.",
      points: [
        "For the first time Lear thinks of the poor who have no shelter.",
        "The storm outside and the storm in Lear's mind answer each other.",
        "Gloucester learns the truth about his sons as he loses his sight.",
      ],
    },
    {
      title: "Suffering and reunion",
      units: [17, 18, 19, 20, 21, 22, 23],
      summary:
        "Edgar guides his blind father and saves him from despair. Goneril and Regan both desire Edmund. Cordelia returns with a French army. Lear, crowned with wild flowers, talks with Gloucester, then wakes to find Cordelia beside him.",
      points: [
        "The blind man begins to see; the mad man speaks sense.",
        "Albany turns against his wife.",
        "The reunion of Lear and Cordelia is quiet and simple.",
      ],
    },
    {
      title: "The end",
      units: [24, 25, 26],
      summary:
        "Cordelia's army is defeated; she and Lear are taken prisoner. Edgar defeats Edmund in single combat. Goneril poisons Regan and kills herself. Edmund's order to save Cordelia comes too late: Lear carries her body and dies.",
      points: [
        "Poetic justice seems near, and is then refused.",
        "Edmund tries to do some good when he is dying.",
        "The survivors are left with a broken kingdom.",
      ],
    },
  ],
  quiz: [
    {
      question: "What does Cordelia answer when Lear asks what she can say?",
      options: ["\"Nothing, my lord.\"", "\"More than my sisters.\"", "\"All my love.\""],
      answer: 0,
      page: 4,
      proof: `CORDELIA. *Nothing, my lord.*`,
    },
    {
      question: "Who is banished for defending Cordelia?",
      options: ["Gloucester", "Kent", "Albany"],
      answer: 1,
      page: 5,
      proof: `*Five days we do allot thee* for provision`,
    },
    {
      question: "Who takes Cordelia as his wife without a dowry?",
      options: ["The Duke of Burgundy", "The Duke of Cornwall", "The King of France"],
      answer: 2,
      page: 6,
      proof: `FRANCE. *Fairest Cordelia*, that art most rich, being poor`,
    },
    {
      question: "Which goddess does Edmund choose?",
      options: ["Nature", "Fortune", "Justice"],
      answer: 0,
      page: 8,
      proof: `Thou, *Nature*, art my goddess`,
    },
    {
      question: "What does Edmund use to deceive his father?",
      options: ["A stolen ring", "A forged letter", "A false witness"],
      answer: 1,
      page: 8,
      proof: `if this *letter* speed, And my invention thrive`,
    },
    {
      question: "What does Lear compare to a serpent's tooth?",
      options: ["A lying servant", "A sharp winter", "A thankless child"],
      answer: 2,
      page: 17,
      proof: `How sharper than a serpent’s tooth it is To have *a thankless child!*`,
    },
    {
      question: "What punishment does Cornwall give the disguised Kent?",
      options: ["The stocks", "Prison", "Exile"],
      answer: 0,
      page: 24,
      proof: `*Fetch forth the stocks!*`,
    },
    {
      question: "What disguise does Edgar choose?",
      options: ["A soldier", "A mad beggar called Poor Tom", "A fool at court"],
      answer: 1,
      page: 25,
      proof: `*Poor Turlygod! poor Tom*`,
    },
    {
      question: "What does Regan ask about Lear's followers at the end of the argument?",
      options: ["Who will pay them?", "Where will they sleep?", "What need does he have of even one?"],
      answer: 2,
      page: 30,
      proof: `REGAN. *What need one?*`,
    },
    {
      question: "What does Lear call on in the storm?",
      options: ["The winds to blow", "The sun to return", "His knights to help"],
      answer: 0,
      page: 32,
      proof: `*Blow, winds, and crack your cheeks!*`,
    },
    {
      question: "How does Lear describe himself in relation to guilt?",
      options: ["A man who never did wrong", "A man more sinned against than sinning", "The greatest of sinners"],
      answer: 1,
      page: 33,
      proof: `I am a man *More sinn’d against than sinning.*`,
    },
    {
      question: "Who puts out Gloucester's eyes?",
      options: ["Edmund", "Oswald", "Cornwall"],
      answer: 2,
      page: 42,
      proof: `CORNWALL. *Lest it see more*, prevent it. Out, vile jelly!`,
    },
    {
      question: "To what does the blinded Gloucester compare the gods' treatment of men?",
      options: ["Boys killing flies", "Judges in a court", "Fathers with children"],
      answer: 0,
      page: 43,
      proof: `As *flies to wanton boys* are we to the gods`,
    },
    {
      question: "Where does Gloucester ask Edgar to lead him?",
      options: ["To France", "To the edge of a cliff at Dover", "Back to his castle"],
      answer: 1,
      page: 44,
      proof: `There is *a cliff*, whose high and bending head`,
    },
    {
      question: "What does Albany call Goneril?",
      options: ["A true queen", "A faithful wife", "Not worth the dust blown in her face"],
      answer: 2,
      page: 45,
      proof: `You are *not worth the dust* which the rude wind Blows in your face`,
    },
    {
      question: "What does Lear say when he recognises Cordelia?",
      options: ["He thinks this lady is his child", "He orders her to leave", "He asks for his crown"],
      answer: 0,
      page: 55,
      proof: `I think this lady To be *my child Cordelia.*`,
    },
    {
      question: "How does Lear imagine life in prison with Cordelia?",
      options: ["A slow death", "Singing like birds in a cage", "A time to plan revenge"],
      answer: 1,
      page: 58,
      proof: `We two alone will sing *like birds i’ the cage*`,
    },
    {
      question: "Who fights and defeats Edmund?",
      options: ["Albany", "Kent", "Edgar"],
      answer: 2,
      page: 62,
      proof: `My name is *Edgar* and thy father’s son.`,
    },
    {
      question: "What has Goneril done to Regan?",
      options: ["Poisoned her", "Imprisoned her", "Sent her to France"],
      answer: 0,
      page: 63,
      proof: `and *her sister By her is poisoned*`,
    },
    {
      question: "What does Lear repeat over the body of Cordelia?",
      options: ["\"Sleep, sleep\"", "\"Never, never\"", "\"Wake, wake\""],
      answer: 1,
      page: 64,
      proof: `*Never, never*, never, never, never!`,
    },
  ],
  quotes: [
    { start: "Nothing will come of nothing:", end: "speak again.", page: 4, theme: "Love and language", use: "For Lear's demand that love be put into words." },
    { start: "I cannot heave", end: "My heart into my mouth", page: 4, theme: "Love and language", use: "For Cordelia's refusal to flatter." },
    { start: "Thou, Nature, art my goddess;", end: "to thy law My services are bound.", page: 8, theme: "Nature", use: "For Edmund's rejection of custom." },
    { start: "How sharper than a serpent’s tooth it is", end: "To have a thankless child!", page: 17, theme: "Family", use: "For filial ingratitude." },
    { start: "O, reason not the need:", end: "our basest beggars Are in the poorest thing superfluous", page: 30, theme: "Need", use: "For what makes a human life more than animal life." },
    { start: "Blow, winds, and crack your cheeks!", end: "Rage! blow!", page: 32, theme: "Nature", use: "For the storm and Lear's rage." },
    { start: "Poor naked wretches, wheresoe’er you are,", end: "That bide the pelting of this pitiless storm", page: 34, theme: "Justice", use: "For Lear's new pity for the poor." },
    { start: "As flies to wanton boys are we to the gods,", end: "They kill us for their sport.", page: 43, theme: "Justice", use: "For the darkest view of the gods." },
    { start: "I am a very foolish fond old man,", end: "Fourscore and upward", page: 55, theme: "Age", use: "For Lear's humility when he wakes." },
    { start: "Men must endure", end: "Their going hence, even as their coming hither", page: 58, theme: "Suffering", use: "For endurance against despair." },
  ],
  oral: [
    {
      question: "Is Lear to blame for what happens to him?",
      hints: [
        { label: "The test", text: "He trades land for words of love.", page: 3 },
        { label: "Anger", text: "He rejects both Cordelia and Kent.", page: 5 },
        { label: "His own view", text: "He feels more wronged than guilty.", page: 33 },
      ],
    },
    {
      question: "How are sight and blindness used in the play?",
      hints: [
        { label: "Warning", text: "Kent asks Lear to see better.", page: 5 },
        { label: "Cruelty", text: "Gloucester's eyes are put out.", page: 42 },
        { label: "Insight", text: "He says that he stumbled when he saw.", page: 43 },
      ],
    },
    {
      question: "What does madness reveal?",
      hints: [
        { label: "Fear", text: "Lear begs not to be mad.", page: 19 },
        { label: "Pity", text: "He thinks of the homeless.", page: 34 },
        { label: "Truth", text: "He speaks of justice that hides behind rich robes.", page: 52 },
      ],
    },
    {
      question: "Is there any hope at the end of the play?",
      hints: [
        { label: "Reunion", text: "Lear and Cordelia find each other.", page: 55 },
        { label: "Justice", text: "Edgar defeats Edmund.", page: 61 },
        { label: "Loss", text: "Cordelia dies all the same.", page: 64 },
      ],
    },
  ],
  sheet: {
    story:
      "King Lear divides his kingdom between the two daughters who flatter him and disowns Cordelia, who loves him truly. Turned out by his elder daughters, he loses his mind in a storm, while Gloucester, deceived by one son, loses his eyes. Lear is reunited with Cordelia, but she is killed and he dies.",
    people: [
      { name: "Lear", text: "King of Britain" },
      { name: "Goneril and Regan", text: "his elder daughters" },
      { name: "Cordelia", text: "his youngest daughter, Queen of France" },
      { name: "Gloucester", text: "an earl, blinded for helping the king" },
      { name: "Edgar", text: "Gloucester's lawful son, disguised as Poor Tom" },
      { name: "Edmund", text: "Gloucester's other son, who plots against both" },
      { name: "Kent", text: "a loyal nobleman who serves Lear in disguise" },
      { name: "The Fool", text: "tells the king the truth in jokes and songs" },
    ],
    themes: [
      { name: "Family", text: "love, ingratitude and forgiveness" },
      { name: "Power and age", text: "a king who gives up his authority" },
      { name: "Sight and blindness", text: "seeing people as they are" },
      { name: "Justice", text: "whether the gods or men are just" },
    ],
    quotes: [1, 3, 6, 7, 8],
    passages: [
      { name: "The love test", page: 3 },
      { name: "\"Reason not the need\"", page: 30 },
      { name: "Lear in the storm", page: 32 },
      { name: "The blinding of Gloucester", page: 42 },
      { name: "The awakening", page: 55 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Shakespeare wrote the play around 1605 or 1606. It was performed before King James I in December 1606.",
          "The legend of Lear was old, and an earlier play, King Leir, ended happily. Shakespeare chose to let Cordelia die.",
          "James wanted to unite England and Scotland: a king who divides his realm was a topical and worrying subject.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "Two plots run in parallel, Lear and his daughters, Gloucester and his sons. Each makes the other seem more general.",
          "The fall is very quick: the decisive mistake is made in the first scene. The rest of the play is the price of it.",
          "The middle act, in the storm, moves from the court to the bare heath.",
        ],
      },
      {
        title: "Language",
        paragraphs: [
          "The word \"nothing\" returns from the first scene and empties titles, property and words of love.",
          "Animal images are used again and again for cruelty between human beings.",
          "Grand verse gives way, in the reunion, to very simple words.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Lear begins as a man used to being obeyed and learns that he is an old man who needs care.",
          "Cordelia and Edgar remain loyal to fathers who have wronged them.",
          "Edmund is witty and frank with the audience; he treats family and custom as tools.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "For more than a century after 1681, audiences saw Nahum Tate's version, in which Cordelia lives. The question of whether the ending can be borne is old.",
          "Some critics read a story of redemption through suffering; others, such as Jan Kott, see a bare, absurd world.",
          "The play asks what people owe each other when property and rank are taken away.",
        ],
      },
    ],
    passages: [
      {
        title: "Nothing",
        page: 4,
        quote: "Nothing, my lord.",
        comment:
          "Cordelia's short answer breaks the ceremony. It is honest, but it humiliates her father in public.",
      },
      {
        title: "Fear of madness",
        page: 19,
        quote: "O, let me not be mad, not mad, sweet heaven!",
        comment:
          "The proud voice of the first scene becomes a prayer. Lear feels his mind slipping before others notice.",
      },
      {
        title: "Unaccommodated man",
        page: 36,
        quote: "Thou art the thing itself: unaccommodated man is no more but such a poor, bare, forked animal as thou art.",
        comment:
          "Seeing Edgar almost naked, Lear asks what a human being is without clothes, rank or comfort.",
      },
      {
        title: "I stumbled when I saw",
        page: 43,
        quote: "I have no way, and therefore want no eyes; I stumbled when I saw.",
        comment:
          "Gloucester understands that his sight did not protect him from error. The paradox sums up the double plot.",
      },
      {
        title: "Look there",
        page: 65,
        quote: "Look on her: look, her lips, Look there, look there!",
        comment:
          "Lear dies looking at Cordelia. Whether he believes she breathes is left to the actor and the audience.",
      },
    ],
    questions: [
      {
        question: "Is Lear a man more sinned against than sinning?",
        plan: [
          "He is guilty of vanity and injustice in the first scene.",
          "His punishment goes far beyond his fault.",
          "Suffering changes him, which makes the judgement more complex.",
        ],
      },
      {
        question: "What is the role of the Fool?",
        plan: [
          "He reminds Lear of his mistake through jokes.",
          "He shows loyalty when others leave.",
          "He disappears as Lear himself learns to see.",
        ],
      },
      {
        question: "Is King Lear a hopeless play?",
        plan: [
          "Yes: the innocent die and no justice saves them.",
          "No: love, loyalty and pity survive cruelty.",
          "The play gives value to goodness without promising it a reward.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
