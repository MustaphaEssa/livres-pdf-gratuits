// A Midsummer Night's Dream: PDF of the site, full text in five acts.
import type { StudyPath } from "./study-paths";

export const MIDSUMMER_NIGHTS_DREAM: StudyPath = {
  lang: "en",
  bookSlug: "a-midsummer-night-s-dream-william-shakespeare",
  title: "A Midsummer Night's Dream",
  author: "William Shakespeare",
  year: 1595,
  exam: "Cambridge O Level Literature in English (2010), 2027",
  theme: "Drama set text",
  source: {
    label: "Cambridge O Level Literature in English 2010 syllabus, 2027",
    url: "https://cambridgeinternational.org/Images/721418-2027-syllabus.pdf",
  },
  metaTitle: "A Midsummer Night's Dream revision: summary, quiz, quotes",
  metaDescription:
    "Free revision for A Midsummer Night's Dream: act summaries, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Four lovers, a troupe of workmen and a fairy quarrel meet in one wood on one night. Read the play act by act and check yourself: every answer takes you to the right page.",
  unit: { one: "Scene", many: "Scenes" },
  unitNames: ["1.1", "1.2", "2.1", "2.2", "3.1", "3.2", "4.1", "4.2", "5.1"],
  chapterPages: [2, 6, 8, 12, 14, 18, 26, 30, 30],
  lastPage: 37,
  parts: [
    {
      title: "Act 1: The law of Athens",
      from: 1,
      to: 2,
      summary:
        "Duke Theseus is about to marry Hippolyta. Egeus wants his daughter Hermia to marry Demetrius, but she loves Lysander. The law gives her a choice: obey, die, or live as a nun. Hermia and Lysander plan to run away. Helena, who loves Demetrius, tells him their secret. In the town, a group of workmen prepare a play for the wedding.",
      points: [
        "Love is set against a father's power and the law.",
        "Helena explains that love sees with the mind and not the eyes.",
        "Bottom wants to play every part: he is comic but full of life.",
      ],
    },
    {
      title: "Act 2: The quarrel in the wood",
      from: 3,
      to: 4,
      summary:
        "Oberon and Titania, king and queen of the fairies, quarrel over a boy. Oberon sends Puck to find a flower whose juice makes sleepers love the first creature they see. He uses it on Titania and wants to help Helena too. But Puck puts it on the wrong man: Lysander wakes and falls in love with Helena.",
      points: [
        "The fairies' quarrel has upset the seasons and the weather.",
        "The flower makes love look like a spell, sudden and without reason.",
        "Puck's mistake is honest: he was told to look for Athenian clothes.",
      ],
    },
    {
      title: "Act 3: Everything goes wrong",
      from: 5,
      to: 6,
      summary:
        "Puck gives Bottom an ass's head and his friends run away. Titania wakes and falls in love with him. Oberon puts the juice on Demetrius, so now both men love Helena, who thinks they are laughing at her. The two girls quarrel and the men want to fight. Puck leads them astray in the dark until all four fall asleep.",
      points: [
        "This is the centre of the play and its funniest confusion.",
        "An old friendship between two girls is almost destroyed.",
        "Puck enjoys the disorder; Oberon wants to repair it.",
      ],
    },
    {
      title: "Act 4: Waking up",
      from: 7,
      to: 8,
      summary:
        "Oberon has the boy and frees Titania from the spell. Theseus finds the four lovers asleep. Demetrius now loves Helena, and Theseus overrules Egeus: both couples will marry. Bottom wakes alone, amazed by his dream, and finds his friends again.",
      points: [
        "The day brings back order, but love has won over the father's will.",
        "Demetrius is still under the charm: the happy ending depends on magic.",
        "Bottom cannot explain what he has seen, and says so.",
      ],
    },
    {
      title: "Act 5: The play within the play",
      from: 9,
      to: 9,
      summary:
        "After the weddings, the workmen perform the sad story of Pyramus and Thisbe so badly that everyone laughs. At midnight the couples go to bed. The fairies come to bless the house, and Puck asks the audience to think of it all as a dream.",
      points: [
        "Pyramus and Thisbe shows how the lovers' story might have ended.",
        "Theseus mocks imagination, but he also asks for kindness to bad actors.",
        "Puck's last speech turns the whole play into a dream.",
      ],
    },
  ],
  quiz: [
    { question: "How did Theseus win Hippolyta?", options: ["With his sword", "With a song", "With gold"], answer: 0, proof: "*I woo'd thee with my sword*, And won thy love doing thee injuries", page: 3 },
    { question: "What does Egeus say he may do with his daughter?", options: ["Send her to school", "Dispose of her", "Make her queen"], answer: 1, proof: "As she is mine *I may dispose of her*", page: 3 },
    { question: "Where do Hermia and Lysander agree to meet?", options: ["At the palace", "At the temple", "In the wood"], answer: 2, proof: "And *in the wood*, a league without the town", page: 5 },
    { question: "Why does Helena tell Demetrius about the escape?", options: ["To see him there and back", "To please Egeus", "To hurt Hermia"], answer: 0, proof: "*To have his sight thither and back again*.", page: 6 },
    { question: "Why does Flute not want to play a woman?", options: ["He is too tall", "His beard is growing", "He cannot read"], answer: 1, proof: "let not me play a woman. *I have a beard coming*.", page: 7 },
    { question: "What do Oberon and Titania quarrel about?", options: ["A crown", "A flower", "A boy"], answer: 2, proof: "I do but beg *a little changeling boy*", page: 9 },
    { question: "What is the magic flower called?", options: ["Love-in-idleness", "Eglantine", "Wild thyme"], answer: 0, proof: "And maidens call it *love-in-idleness*.", page: 10 },
    { question: "What animal does Helena compare herself to?", options: ["A lion", "A spaniel", "A dove"], answer: 1, proof: "*I am your spaniel*; and, Demetrius", page: 11 },
    { question: "How does Puck recognise the man he must charm?", options: ["By his voice", "By his sword", "By his Athenian clothes"], answer: 2, proof: "*Weeds of Athens he doth wear*", page: 13 },
    { question: "Why do the workmen want a prologue?", options: ["To calm the ladies", "To praise the Duke", "To fill time"], answer: 0, proof: "*This will put them out of fear*.", page: 15 },
    { question: "What does Quince cry when he sees Bottom changed?", options: ["Bottom, thou art dead", "Bottom, thou art translated", "Bottom, thou art king"], answer: 1, proof: "Bless thee, Bottom! bless thee! *Thou art translated*.", page: 17 },
    { question: "What does Puck tell Oberon about Titania?", options: ["She has fled", "She is angry", "She loves a monster"], answer: 2, proof: "*My mistress with a monster is in love*.", page: 18 },
    { question: "What does Helena recall about her childhood with Hermia?", options: ["They sewed one flower together", "They never met", "They were rivals"], answer: 0, proof: "Have with our needles *created both one flower*", page: 21 },
    { question: "What does Bottom ask to eat in Titania's arms?", options: ["Honey cakes", "Oats and hay", "Roast meat"], answer: 1, proof: "I could *munch your good dry oats*.", page: 27 },
    { question: "Who does Demetrius love at the end?", options: ["Hermia", "Nobody", "Helena"], answer: 2, proof: "The object and the pleasure of mine eye, *Is only Helena*.", page: 29 },
    { question: "What does Theseus tell Egeus?", options: ["That he will overrule him", "That Hermia must die", "That he must leave Athens"], answer: 0, proof: "*Egeus, I will overbear your will*", page: 29 },
    { question: "What will Bottom's ballad be called?", options: ["The Ass's Song", "Bottom's Dream", "The Fairy Queen"], answer: 1, proof: "*because it hath no bottom*", page: 30 },
    { question: "Which three people does Theseus put together?", options: ["King, lord and servant", "Father, son and friend", "Madman, lover and poet"], answer: 2, proof: "*The lunatic, the lover, and the poet*", page: 31 },
    { question: "What does Snout play?", options: ["A wall", "The moon", "The lion"], answer: 0, proof: "That I, one Snout by name, *present a wall*", page: 33 },
    { question: "What does Puck bring into the house at the end?", options: ["A lantern", "A broom", "A crown"], answer: 1, proof: "*I am sent with broom before*", page: 37 },
  ],
  quotes: [
    { start: "The course of true love", end: "never did run smooth.", theme: "Love", use: "For the obstacles to love. Lysander says it after Theseus gives his judgment.", page: 4 },
    { start: "Love looks not with the eyes, but with the mind;", end: "And therefore is wing'd Cupid painted blind.", theme: "Love", use: "For love that invents what it sees. Helena is thinking about Demetrius.", page: 6 },
    { start: "Ill met by moonlight,", end: "proud Titania.", theme: "Power", use: "For the quarrel of the fairy king and queen.", page: 9 },
    { start: "And this same progeny of evils comes", end: "From our debate, from our dissension;", theme: "Order and disorder", use: "For the link between the fairies' quarrel and the bad weather.", page: 9 },
    { start: "reason and love keep little company", end: "together nowadays.", theme: "Love", use: "For Bottom's good sense: the man with the ass's head says the wisest line.", page: 17 },
    { start: "Lord, what fools", end: "these mortals be!", theme: "Order and disorder", use: "For Puck's view of human beings.", page: 20 },
    { start: "And though she be but little,", end: "she is fierce.", theme: "Friendship", use: "For the quarrel between Helena and Hermia.", page: 23 },
    { start: "I have had a dream,", end: "past the wit of man to say what dream it was.", theme: "Dreams", use: "For an experience that words cannot explain.", page: 29 },
    { start: "gives to airy nothing", end: "A local habitation and a name.", theme: "Imagination", use: "For the power of the poet, seen by Theseus.", page: 31 },
    { start: "If we shadows have offended,", end: "Think but this, and all is mended,", theme: "Dreams", use: "For the ending, when actors and fairies become one.", page: 37 },
  ],
  oral: [
    {
      question: "Is love a kind of madness in this play?",
      hints: [
        { label: "Love is blind.", text: "Helena says it looks with the mind.", page: 6 },
        { label: "Love is a spell.", text: "The juice makes people dote on the next creature they see.", page: 10 },
        { label: "Theseus agrees.", text: "He puts lovers next to madmen.", page: 31 },
      ],
    },
    {
      question: "How does Shakespeare make Bottom both foolish and likeable?",
      hints: [
        { label: "He wants every part.", text: "He asks to play Thisbe and the lion too.", page: 7 },
        { label: "He is polite.", text: "He greets each fairy by name.", page: 18 },
        { label: "He is honest.", text: "He admits that he cannot explain his dream.", page: 29 },
      ],
    },
    {
      question: "What difference is there between Athens and the wood?",
      hints: [
        { label: "Athens is law.", text: "A daughter must obey or be punished.", page: 4 },
        { label: "The wood is change.", text: "Lovers swap partners in one night.", page: 20 },
        { label: "Back to Athens.", text: "Theseus changes his mind after the wood.", page: 29 },
      ],
    },
    {
      question: "Why does the play end with Pyramus and Thisbe?",
      hints: [
        { label: "It is funny.", text: "Hippolyta calls it the silliest stuff she ever heard.", page: 34 },
        { label: "It is a mirror.", text: "Two lovers meet in secret at night, like Hermia and Lysander.", page: 33 },
        { label: "It is about theatre.", text: "Theseus says even the best actors are shadows.", page: 34 },
      ],
    },
  ],
  sheet: {
    story:
      "Hermia must marry Demetrius but loves Lysander. They run into a wood, followed by Demetrius and Helena. A magic flower, used by Puck, makes the men change love and makes the fairy queen love Bottom, who has an ass's head. By morning all is repaired, and three couples marry.",
    people: [
      { name: "Hermia", text: "small, brave, in love with Lysander" },
      { name: "Helena", text: "tall, unhappy, in love with Demetrius" },
      { name: "Lysander and Demetrius", text: "two young men, easily changed by the spell" },
      { name: "Oberon and Titania", text: "king and queen of the fairies, in a quarrel" },
      { name: "Puck", text: "Oberon's servant, who loves tricks" },
      { name: "Bottom", text: "a weaver and proud actor, given an ass's head" },
      { name: "Theseus", text: "Duke of Athens, who stands for reason and law" },
    ],
    themes: [
      { name: "Love", text: "sudden, blind and changeable" },
      { name: "Order and disorder", text: "one night of confusion, then a wedding day" },
      { name: "Dreams", text: "nobody is sure what was real" },
      { name: "Theatre", text: "a play that laughs at plays" },
    ],
    quotes: [0, 1, 5, 7, 9],
    passages: [
      { name: "Hermia before the Duke", page: 3 },
      { name: "Oberon and the flower", page: 10 },
      { name: "Titania wakes", page: 17 },
      { name: "The four-way quarrel", page: 23 },
      { name: "Puck's last speech", page: 37 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Shakespeare probably wrote the play around 1595 or 1596, close in time to Romeo and Juliet. Some readers think it was made for a real wedding, but there is no proof.",
          "He mixes several worlds: Greek legend with Theseus, English country beliefs with Puck, and the Roman poet Ovid, who tells the story of Pyramus and Thisbe.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "The play begins in Athens, moves to the wood for the three middle acts, and returns to Athens. Many comedies follow this pattern: a hard law, a place of freedom, then a better order.",
          "Four groups share the stage: the court, the lovers, the workmen and the fairies. Bottom is the only human who meets and talks with the fairies.",
        ],
      },
      {
        title: "Language",
        paragraphs: [
          "Each group has its own way of speaking. The court uses blank verse, the lovers often rhyme, the workmen speak in prose, and the fairies like short, song-like lines.",
          "Images of the moon and of eyes come back all through the play. The moon changes, like the lovers; the eyes are where the spell is placed.",
        ],
      },
      {
        title: "Going further",
        paragraphs: [
          "The comedy has a darker side. Hippolyta was won in war, Hermia is threatened with death, and Titania is tricked until she gives up the boy. Stage directors choose how much of this to show.",
          "Compare the play with Romeo and Juliet: both have young lovers, an angry father and a secret plan. Here the same story ends in laughter.",
        ],
      },
    ],
    passages: [
      { title: "A father's power", quote: "To you your father should be as a god;", comment: "Theseus speaks calmly, which makes the idea more frightening: Hermia's life is not her own.", page: 3 },
      { title: "A bank of flowers", quote: "I know a bank where the wild thyme blows,", comment: "The list of flowers makes the wood beautiful, just before Oberon describes his trick.", page: 11 },
      { title: "An angel with an ass's head", quote: "What angel wakes me from my flowery bed?", comment: "The gap between what Titania says and what we see is the best joke of the play.", page: 17 },
      { title: "Two girls, one heart", quote: "So we grew together, Like to a double cherry, seeming parted,", comment: "The image is soft and childlike. It shows what the night is destroying.", page: 21 },
      { title: "Love after the illness", quote: "But like a sickness did I loathe this food.", comment: "Demetrius says he is cured, yet he is the only lover still under the spell.", page: 29 },
      { title: "Shadows", quote: "The best in this kind are but shadows; and the worst are no worse, if imagination amend them.", comment: "Theseus speaks of actors. Puck uses the same word, shadows, at the very end.", page: 34 },
    ],
    questions: [
      { question: "How does Shakespeare make the confusion of the lovers so entertaining?", plan: ["Sudden changes: love turns to hate in one line.", "The audience knows about the flower and the lovers do not.", "Insults, size and movement on stage."] },
      { question: "How far does the play show women as powerless?", plan: ["The law, the father and the conquered queen.", "Hermia and Helena choose and act for themselves.", "Titania's defeat and the silence of the brides in Act 5."] },
      { question: "What does the play say about imagination?", plan: ["Theseus laughs at it.", "Hippolyta thinks the lovers' story is more than fancy.", "The theatre itself needs the imagination of the audience."] },
    ],
  },
  checked: "2027-01-01",
};
