// Mansfield Park (1814): PDF of the site, full text, 48 chapters numbered from I to XLVIII.
import type { StudyPath } from "./study-paths";

export const MANSFIELD_PARK: StudyPath = {
  lang: "en",
  bookSlug: "mansfield-park-jane-austen",
  title: "Mansfield Park",
  author: "Jane Austen",
  year: 1814,
  exam: "Cambridge International A Level Literature in English (9695), 2027 and 2028",
  theme: "Pre-1900 prose",
  source: {
    label: "Cambridge International AS & A Level Literature in English 9695 syllabus, 2027-2028",
    url: "https://cambridgeinternational.org/Images/721410-2027-2028-syllabus.pdf",
  },
  metaTitle: "Mansfield Park revision: summary, quiz, quotes and essays",
  metaDescription:
    "Free A Level revision for Mansfield Park: summaries, a 20-question quiz with page references, checked quotes, analysis, essay practice and a printable sheet.",
  lead: "Fanny Price, the poor cousin, watches a rich family lose its way. Follow her in five stages and check yourself: every answer takes you to the right page of the novel.",
  unit: { one: "Chapter", many: "Chapters" },
  chapterPages: [
    2, 6, 12, 18, 23, 27, 33, 40, 44, 51, 56, 60, 64, 69, 73, 79, 82, 85, 90, 96, 100, 105, 111, 118, 122, 130, 134, 140, 145,
    149, 153, 159, 167, 171, 177, 182, 188, 192, 199, 201, 205, 209, 212, 215, 219, 223, 229, 235,
  ],
  lastPage: 242,
  parts: [
    {
      title: "The poor cousin",
      from: 1,
      to: 7,
      summary:
        "Fanny Price, ten years old, leaves her poor family in Portsmouth to live with her rich uncle, Sir Thomas Bertram. Only her cousin Edmund is kind to her. Years later Sir Thomas leaves for Antigua, Maria gets engaged to the rich and dull Mr. Rushworth, and the charming Henry and Mary Crawford arrive.",
      points: [
        "The first chapter speaks of marriage in terms of money and rank.",
        "Mrs. Norris reminds Fanny all the time that she must be grateful.",
        "Edmund begins to admire Mary, and Fanny suffers in silence.",
      ],
    },
    {
      title: "Sotherton and the play",
      from: 8,
      to: 18,
      summary:
        "The young people visit Sotherton, Mr. Rushworth's house. Maria slips past a locked gate with Henry Crawford. Back at Mansfield, they decide to act a play, Lovers' Vows. Edmund is against it, then accepts a part. Fanny refuses to act, but has to help everyone rehearse.",
      points: [
        "The locked gate announces what Maria will do later.",
        "Acting lets the characters say what they should not say.",
        "Edmund gives way to please Mary: his judgment is not perfect.",
      ],
    },
    {
      title: "The return and the ball",
      from: 19,
      to: 29,
      summary:
        "Sir Thomas comes home without warning and stops the play. Henry leaves, and Maria marries Mr. Rushworth without love. Henry returns and decides to make Fanny love him, as a game. Sir Thomas gives a ball in her honour. Edmund thinks of asking Mary to marry him.",
      points: [
        "With her cousins away, Fanny is at last noticed.",
        "Fanny asks about the slave trade and nobody answers.",
        "Mary would like Edmund more if he were not going to be a clergyman.",
      ],
    },
    {
      title: "The proposal",
      from: 30,
      to: 37,
      summary:
        "Henry falls in love in earnest. He helps Fanny's brother William to become a lieutenant, then asks her to marry him. She refuses, because she has seen how he behaves. Sir Thomas is angry and calls her ungrateful. He sends her to Portsmouth, so that she may learn the value of comfort.",
      points: [
        "Everyone thinks the match is perfect, and Fanny is alone in her refusal.",
        "She cannot explain her reasons without accusing her cousins.",
        "The quiet girl shows the strongest will of all.",
      ],
    },
    {
      title: "Portsmouth and the scandal",
      from: 38,
      to: 48,
      summary:
        "In her parents' noisy house, Fanny misses Mansfield. Henry visits her and seems better. Then the news comes: he has run away with Maria, now Mrs. Rushworth. Julia has eloped too. Mary calls it folly, and Edmund at last sees her clearly. In time he falls in love with Fanny and they marry.",
      points: [
        "Fanny finds that home is no longer where she was born.",
        "Edmund and Mary part over one word: folly or crime.",
        "Sir Thomas understands his mistakes as a father too late.",
      ],
    },
  ],
  quiz: [
    { question: "How much money did Miss Maria Ward have when she married?", options: ["Seven thousand pounds", "Twenty thousand pounds", "Nothing"], answer: 0, proof: "with *only seven thousand pounds*, had the good luck to captivate Sir Thomas Bertram", page: 2 },
    { question: "What must Fanny always remember, according to Sir Thomas?", options: ["That she is very clever", "That she is not a Miss Bertram", "That she will inherit"], answer: 1, proof: "to make her remember that *she is not a _Miss Bertram_*.", page: 6 },
    { question: "Where does Edmund find Fanny crying?", options: ["In the garden", "In the chapel", "On the attic stairs"], answer: 2, proof: "sitting *crying on the attic stairs*.", page: 8 },
    { question: "What can Fanny not do, according to her cousins?", options: ["Put the map of Europe together", "Read a letter", "Sew a dress"], answer: 0, proof: "my cousin *cannot put the map of Europe together*", page: 10 },
    { question: "Why is Fanny disappointed by the chapel at Sotherton?", options: ["It is closed", "It is not grand or solemn", "It is too dark"], answer: 1, proof: "*There is nothing awful here, nothing melancholy, nothing grand*.", page: 45 },
    { question: "What shocks Mary Crawford at Sotherton?", options: ["The price of the house", "Maria's dress", "Edmund will be a clergyman"], answer: 2, proof: "*what, are you to be a clergyman?*", page: 47 },
    { question: "Why does Mr. Rushworth leave Maria in the park?", options: ["To fetch the key", "To see the horses", "To find Julia"], answer: 0, proof: "declaring outright that *he would go and fetch the key*.", page: 52 },
    { question: "What part do they want to give Fanny?", options: ["The Baron", "Cottager's wife", "Amelia"], answer: 1, proof: "You must be *Cottager's wife*.", page: 77 },
    { question: "Who brings the news that stops the play?", options: ["Mrs. Norris", "A servant", "Julia"], answer: 2, proof: "*and Julia, appearing at it*, with a face all aghast, exclaimed", page: 90 },
    { question: "What question of Fanny's is met with silence?", options: ["A question about the slave trade", "A question about money", "A question about the play"], answer: 0, proof: "Did not you hear me ask him about *the slave-trade* last night?", page: 102 },
    { question: "What is Henry Crawford's plan?", options: ["To buy Mansfield", "To make Fanny love him", "To leave England"], answer: 1, proof: "y plan is *to make Fanny Price in love with me*.", page: 118 },
    { question: "Who gave Fanny her amber cross?", options: ["Edmund", "Mary Crawford", "Her brother William"], answer: 2, proof: "a very pretty amber cross *which William had brought her from Sicily*", page: 131 },
    { question: "What reason does Fanny give for refusing Henry?", options: ["She cannot like him well enough", "He is too poor", "She is too young"], answer: 0, proof: "*I cannot like him, sir, well enough to marry him*.", page: 161 },
    { question: "What does Fanny find in her cold room after the quarrel?", options: ["A letter", "A fire", "A necklace"], answer: 1, proof: "the first thing which caught her eye was *a fire lighted and burning*.", page: 165 },
    { question: "How does Fanny judge her parents' house?", options: ["Quiet and clean", "Small but happy", "Noisy and disordered"], answer: 2, proof: "It was *the abode of noise, disorder, and impropriety*.", page: 200 },
    { question: "Which sister does Fanny learn to value in Portsmouth?", options: ["Susan", "Betsey", "Julia"], answer: 0, proof: "was in *a better knowledge of Susan*", page: 203 },
    { question: "What does Mary seem to hope while Tom is ill?", options: ["That he recovers soon", "That Edmund may inherit", "That Fanny marries Tom"], answer: 1, proof: "would not do *more good with all the Bertram property*", page: 222 },
    { question: "How does Mary describe what Henry and Maria did?", options: ["As a crime", "As a secret", "As folly"], answer: 2, proof: "What can equal *the folly of our two relations?*", page: 232 },
    { question: "What was missing in the education of Sir Thomas's daughters?", options: ["Active principle", "Music", "Foreign languages"], answer: 0, proof: "He feared that *principle, active principle, had been wanting*", page: 236 },
    { question: "How does the narrator date Edmund's change of heart?", options: ["Exactly one year later", "She refuses to give a date", "On Christmas Day"], answer: 1, proof: "*I purposely abstain from dates on this occasion*", page: 240 },
  ],
  quotes: [
    { start: "But there certainly are not so many men of large fortune in the world", end: "as there are pretty women to deserve them.", theme: "Marriage and money", use: "For the irony of the opening, where marriage looks like a market.", page: 2 },
    { start: "but still they cannot be equals. Their rank, fortune, rights,", end: "and expectations will always be different.", theme: "Class", use: "For the place given to Fanny before she even arrives.", page: 6 },
    { start: "she crept about in constant terror", end: "of something or other;", theme: "Class", use: "For the child's fear in the great house.", page: 8 },
    { start: "give me a feeling", end: "of restraint and hardship.", theme: "Freedom", use: "For Maria at the locked gate, who feels trapped by her engagement.", page: 52 },
    { start: "No, indeed,", end: "I cannot act.", theme: "Theatre and truth", use: "For Fanny's refusal: the words are also true of her character.", page: 77 },
    { start: "but there was such", end: "a dead silence!", theme: "Power", use: "For the silence about slavery at Mansfield.", page: 102 },
    { start: "But you have now shewn me", end: "that you can be wilful and perverse;", theme: "Power", use: "For Sir Thomas's anger when Fanny says no.", page: 163 },
    { start: "We have all a better guide in ourselves, if we would attend to it,", end: "than any other person can be.", theme: "Conscience", use: "For Fanny's moral independence.", page: 211 },
    { start: "Portsmouth was Portsmouth;", end: "Mansfield was home.", theme: "Home", use: "For Fanny's discovery of where she belongs.", page: 220 },
    { start: "Let other pens dwell", end: "on guilt and misery.", theme: "The narrator", use: "For the narrator's open and playful ending.", page: 235 },
  ],
  oral: [
    {
      question: "Is Fanny Price a weak heroine?",
      hints: [
        { label: "She seems weak.", text: "She is afraid of everyone as a child.", page: 7 },
        { label: "She can say no.", text: "She refuses to act when almost every eye is upon her.", page: 77 },
        { label: "She stands alone.", text: "She resists her uncle over the proposal.", page: 161 },
      ],
    },
    {
      question: "Why does Austen give so much space to the play?",
      hints: [
        { label: "It hides real feelings.", text: "Edmund and Mary rehearse a love scene.", page: 89 },
        { label: "It tests Edmund.", text: "He argues against the play before joining it.", page: 74 },
        { label: "It has results.", text: "Tom later blames his unjustifiable theatre.", page: 236 },
      ],
    },
    {
      question: "Is Sir Thomas a good father?",
      hints: [
        { label: "He is generous.", text: "He orders a fire for Fanny.", page: 165 },
        { label: "He is harsh.", text: "He treats her refusal as a fault.", page: 163 },
        { label: "He learns.", text: "He sees that his daughters hid their real nature from him.", page: 236 },
      ],
    },
    {
      question: "Could Henry Crawford have become a good man?",
      hints: [
        { label: "He starts with a game.", text: "He wants to make a small hole in Fanny's heart.", page: 118 },
        { label: "He improves.", text: "In Portsmouth he asks for Fanny's judgment.", page: 211 },
        { label: "He fails.", text: "The newspaper announces the scandal.", page: 225 },
      ],
    },
  ],
  sheet: {
    story:
      "Fanny Price grows up as the poor cousin at Mansfield Park. The brilliant Crawfords arrive and charm everyone but her. She refuses Henry, is sent away, and is proved right when he runs off with her married cousin Maria. Edmund understands Mary, then Fanny, whom he marries.",
    people: [
      { name: "Fanny Price", text: "shy, observant, faithful to what she thinks right" },
      { name: "Edmund Bertram", text: "kind cousin and future clergyman, blind about Mary" },
      { name: "Sir Thomas Bertram", text: "a strict uncle who means well" },
      { name: "Mrs. Norris", text: "a mean aunt who flatters the rich and bullies Fanny" },
      { name: "Maria and Julia Bertram", text: "spoilt cousins who want to be admired" },
      { name: "Henry and Mary Crawford", text: "witty, charming and without firm principles" },
    ],
    themes: [
      { name: "Education", text: "manners are taught, principles are forgotten" },
      { name: "Marriage and money", text: "a good match is not always a good marriage" },
      { name: "Acting", text: "who is sincere, and who plays a part?" },
      { name: "Home", text: "a place is home when one is loved and useful there" },
    ],
    quotes: [0, 1, 6, 7, 8],
    passages: [
      { name: "The opening", page: 2 },
      { name: "The locked gate", page: 52 },
      { name: "Sir Thomas and the refusal", page: 163 },
      { name: "Edmund's last talk with Mary", page: 234 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "The novel was published in 1814, after Sense and Sensibility and Pride and Prejudice. England was at war with France, and the navy, where William serves, was a way to rise in life.",
          "Sir Thomas owns property in Antigua, where sugar was grown by enslaved people. Britain ended its slave trade in 1807, but not slavery itself. Austen only touches the subject, and critics still discuss why.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "The first edition had three volumes. The first ends with Sir Thomas's return, the second with Henry's proposal, the third moves to Portsmouth and then repairs the family.",
          "Each place tests the characters: the house keeps order, Sotherton offers a way out, Portsmouth shows Fanny what she has gained and lost.",
        ],
      },
      {
        title: "Style",
        paragraphs: [
          "Austen often slides into a character's thoughts without saying so. This is called free indirect style. We read Fanny's worries in the narrator's own sentences.",
          "The irony is strongest about money and about Mrs. Norris, who is generous only with other people's goods. In the last chapter the narrator says I and ends the story quickly, almost with a smile.",
        ],
      },
      {
        title: "Going further",
        paragraphs: [
          "Many readers prefer Mary Crawford, who is funny and alive, to Fanny. Is this a fault of the novel, or its trap? Austen lets us feel the charm before she shows its limits.",
          "Compare Fanny with Elizabeth Bennet in Pride and Prejudice, which also has a path on this site. Both refuse a rich man and both are under pressure, but one answers with wit and the other with silence.",
        ],
      },
    ],
    passages: [
      { title: "Crying to sleep", quote: "ended every day's sorrows by sobbing herself to sleep.", comment: "The adults see good fortune; the sentence ends with the child's real life.", page: 8 },
      { title: "A new kind of church", quote: "Here are no aisles, no arches, no inscriptions, no banners.", comment: "Fanny looks at the world through the poems she has read. Here she is thinking of Walter Scott.", page: 45 },
      { title: "Forgotten by all", quote: "She had been quite overlooked by her cousins;", comment: "In the panic of the return, nobody thinks of Fanny: a short summary of her place.", page: 91 },
      { title: "The weight of a word", quote: "You think only of yourself,", comment: "Sir Thomas accuses the least selfish person in the house.", page: 163 },
      { title: "An image destroyed", quote: "it had been the creature of my own imagination, not Miss Crawford,", comment: "Edmund understands that he loved a person he had invented.", page: 234 },
      { title: "Happiness left unsaid", quote: "But there was happiness elsewhere which no description can reach.", comment: "The narrator refuses to describe Fanny's joy, and so makes it greater.", page: 241 },
    ],
    questions: [
      { question: "How does Austen present the idea of a good education in Mansfield Park?", plan: ["Accomplishments and memory without moral sense.", "Fanny, formed by Edmund, by books and by hardship.", "Sir Thomas's late understanding."] },
      { question: "Discuss the importance of places in the novel.", plan: ["Mansfield: order, comfort and silence.", "Sotherton: gates, walks and temptation.", "Portsmouth: noise, truth and a new idea of home."] },
      { question: "Is the ending of the novel satisfying?", plan: ["Each character receives what he or she deserves.", "The love story of Edmund and Fanny is told very fast.", "The narrator's irony invites us to judge for ourselves."] },
    ],
  },
  checked: "2027-01-01",
};
