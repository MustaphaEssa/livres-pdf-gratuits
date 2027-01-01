import type { StudyPath } from "./study-paths";

export const THE_SIGN_OF_FOUR: StudyPath = {
  lang: "en",
  bookSlug: "the-sign-of-the-four-arthur-conan-doyle",
  title: "The Sign of Four",
  author: "Arthur Conan Doyle",
  year: 1890,
  exam: "GCSE English Literature (England)",
  theme: "A nineteenth-century novel for GCSE English Literature",
  metaTitle: "The Sign of Four revision: plan, quiz and key quotes",
  metaDescription:
    "Free GCSE revision for The Sign of Four by Arthur Conan Doyle: a reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the twelve chapters at your own pace, check that you have understood them and practise for your essay. Every answer takes you to the right page. The book is also known as The Sign of the Four, the title used in this edition.",
  chapterPages: [2, 7, 10, 13, 18, 22, 28, 35, 41, 47, 52, 55],
  lastPage: 70,
  parts: [
    {
      title: "A detective without a case",
      from: 1,
      to: 2,
      summary:
        "Holmes, bored and idle, takes cocaine. Watson tests him with an old watch, and Holmes reads in it the sad life of Watson's brother. Mary Morstan then brings a mystery. Her father, an officer back from India, vanished ten years ago. Since 1882 she has received a fine pearl every year, and now a letter asks her to a meeting.",
      points: [
        "Holmes needs problems in order to live: his genius has a dark side.",
        "The watch shows his method, and how it can hurt people.",
        "Watson is attracted to Mary from the first meeting.",
      ],
    },
    {
      title: "Through the fog to Thaddeus Sholto",
      from: 3,
      to: 4,
      summary:
        "Holmes learns that Major Sholto, a friend of Mary's father, has died. A carriage takes the three of them through a foggy London to Thaddeus Sholto, the major's son. He explains that the major had brought a treasure from India, that Captain Morstan died during a quarrel about it, and that his brother Bartholomew has just found the chest.",
      points: [
        "The city is described as strange, misty and a little threatening.",
        "Thaddeus is nervous and comic, but he wants to be fair to Mary.",
        "Watson fears that the treasure will put Mary out of his reach.",
      ],
    },
    {
      title: "Murder at Pondicherry Lodge",
      from: 5,
      to: 7,
      summary:
        "Bartholomew is found dead in a locked room, killed by a poisoned thorn, and the treasure is gone. Holmes works out that two people came: a man with a wooden leg and a very small companion. Inspector Athelney Jones arrests Thaddeus. With the dog Toby, Holmes and Watson follow a trail of creasote across London to the river.",
      points: [
        "The locked room is a classic puzzle of detective fiction.",
        "Jones jumps to conclusions; Holmes starts from the facts.",
        "In the garden Watson and Mary hold hands like children.",
      ],
    },
    {
      title: "The search and the chase",
      from: 8,
      to: 10,
      summary:
        "The fugitives have hired a steam launch, the Aurora. Holmes sends out the Baker Street irregulars, a band of street children, then searches by himself in disguise. At night a police boat chases the Aurora down the Thames. Tonga, the small islander, blows a dart and is shot. Jonathan Small is caught.",
      points: [
        "Holmes waits badly: the delay makes him restless.",
        "Children and disguise reach places that the police cannot.",
        "The chase turns the detective story into an adventure.",
      ],
    },
    {
      title: "The empty box and Small's story",
      from: 11,
      to: 12,
      summary:
        "Watson takes the chest to Mary, but it is empty: Small has thrown the jewels into the Thames. Watson can now tell her that he loves her. Small recounts his life: the lost leg, the Indian Mutiny, the murder of the merchant Achmet in Agra, prison, Sholto's betrayal and his long revenge. Watson will marry Mary; Holmes goes back to his cocaine.",
      points: [
        "The loss of the treasure makes the couple's happiness possible.",
        "The criminal is allowed to tell his own version.",
        "The last lines return to the first page: the case is over and the emptiness is back.",
      ],
    },
  ],
  quiz: [
    { question: "What is Holmes taking when the novel opens?", options: ["Cocaine", "Opium", "Brandy"], answer: 0, page: 2, proof: "*It is cocaine*,” he said,—“a seven-per-cent. solution." },
    { question: "How does Holmes describe his profession?", options: ["Police inspector", "Unofficial consulting detective", "Private soldier"], answer: 1, page: 3, proof: "The only *unofficial consulting detective*,” he answered." },
    { question: "To whom did Watson's watch belong before him?", options: ["His uncle", "A patient", "His elder brother"], answer: 2, page: 5, proof: "I should judge that the watch belonged to *your elder brother*" },
    { question: "What does Mary Morstan receive every year?", options: ["A pearl", "A letter from her father", "A ring"], answer: 0, page: 8, proof: "a very large and *lustrous pearl*" },
    { question: "Where is Mary told to wait?", options: ["At Baker Street", "Outside the Lyceum Theatre", "At the docks"], answer: 1, page: 8, proof: "Be at the third pillar from the left *outside the Lyceum Theatre*" },
    { question: "Where had Mary's father served?", options: ["In Egypt", "In South Africa", "In the Andaman Islands"], answer: 2, page: 11, proof: "He and papa were in command of the troops at *the Andaman Islands*" },
    { question: "What was Major Sholto afraid of?", options: ["Men with wooden legs", "Dogs", "The dark"], answer: 0, page: 15, proof: "he had a most marked aversion to *men with wooden legs*" },
    { question: "How much are the jewels said to be worth?", options: ["Ten thousand pounds", "At least half a million", "A million"], answer: 1, page: 18, proof: "the value of the jewels at *not less than half a million* sterling" },
    { question: "What killed Bartholomew Sholto?", options: ["A bullet", "A rope", "A poisoned thorn"], answer: 2, page: 22, proof: "It is *a thorn*. You may pick it out. But be careful, for *it is poisoned*." },
    { question: "Whom does Athelney Jones arrest?", options: ["Thaddeus Sholto", "Jonathan Small", "Mordecai Smith"], answer: 0, page: 27, proof: "*I arrest you* in the Queen’s name as being concerned in the death of *your brother*." },
    { question: "Who is Toby?", options: ["A street boy", "A dog with a remarkable nose", "A boatman"], answer: 1, page: 28, proof: "a queer mongrel, *with a most amazing power of scent*" },
    { question: "What is the Aurora?", options: ["A hotel", "A jewel", "A steam launch"], answer: 2, page: 39, proof: "the whereabouts of *a steam launch* called the _Aurora_" },
    { question: "Who are the Baker Street irregulars?", options: ["Street children who work for Holmes", "Soldiers on leave", "Corrupt policemen"], answer: 0, page: 39, proof: "in rushed a dozen dirty and ragged *little street-Arabs*" },
    { question: "What does Jones say about Holmes's disguise?", options: ["It is ridiculous", "He would have made an actor", "It fooled nobody"], answer: 1, page: 46, proof: "*You would have made an actor*, and a rare one." },
    { question: "What happens to Tonga?", options: ["He escapes", "He is put in prison", "He dies in the Thames"], answer: 2, page: 52, proof: "Somewhere in the dark ooze at *the bottom of the Thames* lie the bones of that strange visitor" },
    { question: "What do Watson and Mary find in the chest?", options: ["Nothing", "One pearl", "A map"], answer: 0, page: 55, proof: "*The box was empty!*" },
    { question: "How did Small lose his leg?", options: ["In battle", "A crocodile bit it off", "In a fall"], answer: 1, page: 57, proof: "*A crocodile took me*, just as I was half-way across" },
    { question: "During which event was the treasure stolen?", options: ["The Crimean War", "A shipwreck", "The Indian Mutiny"], answer: 2, page: 57, proof: "without a note of warning, *the great mutiny* broke upon us" },
    { question: "How does Small describe Tonga?", options: ["As a faithful friend", "As a thief", "As a stranger"], answer: 0, page: 67, proof: "No man ever had *a more faithful mate*." },
    { question: "What is left for Holmes at the end?", options: ["The reward", "The cocaine-bottle", "A new case"], answer: 1, page: 70, proof: "there still remains *the cocaine-bottle*" },
  ],
  quotes: [
    { start: "My mind,” he said,", end: "“rebels at stagnation.", page: 3, theme: "Holmes", use: "For his need of work, and the reason he gives for the drug." },
    { start: "Detection is, or ought to be,", end: "an exact science", page: 3, theme: "Reason and emotion", use: "For Holmes's idea of his method." },
    { start: "I never guess.", end: "It is a shocking habit", page: 6, theme: "Reason and emotion", use: "For the pride he takes in logic." },
    { start: "You are a wronged woman,", end: "and shall have justice.", page: 8, theme: "Justice", use: "For the promise that starts the adventure." },
    { start: "a dense drizzly fog", end: "lay low upon the great city", page: 11, theme: "London", use: "For the gloomy setting of the journey." },
    { start: "when you have eliminated the impossible whatever remains, _however improbable_,", end: "must be the truth", page: 24, theme: "Reason and emotion", use: "For the most famous statement of the method." },
    { start: "A strange enigma", end: "is man!", page: 50, theme: "Holmes", use: "For the limits of what logic can explain." },
    { start: "which never brought anything but a curse yet", end: "upon the man who owned it", page: 53, theme: "Greed", use: "For the harm done by the Agra treasure." },
    { start: "Whoever had lost a treasure,", end: "I knew that night that I had gained one.", page: 55, theme: "Love", use: "For Watson, who values Mary above wealth." },
    { start: "whatever is emotional is opposed to", end: "that true cold reason which I place above all things", page: 70, theme: "Reason and emotion", use: "For the contrast between Holmes and Watson at the end." },
  ],
  oral: [
    {
      question: "How does Conan Doyle present Holmes as an unusual hero?",
      hints: [
        { label: "Genius", text: "He reads a life in a watch.", page: 5 },
        { label: "Weakness", text: "He takes cocaine when he has no work.", page: 2 },
        { label: "Coldness", text: "He rejects love in favour of reason.", page: 70 },
      ],
    },
    {
      question: "How is the treasure shown to be a curse?",
      hints: [
        { label: "Its origin", text: "It is stained by the murder of Achmet.", page: 53 },
        { label: "Its effect", text: "Sholto keeps it and lives in fear.", page: 15 },
        { label: "Its loss", text: "Watson is glad that it is gone.", page: 55 },
      ],
    },
    {
      question: "How does the novel present London?",
      hints: [
        { label: "Fog", text: "The streets are dim and ghostly.", page: 11 },
        { label: "Poverty", text: "Ragged children run through the city.", page: 39 },
        { label: "The river", text: "The Thames hides the body and the jewels.", page: 52 },
      ],
    },
    {
      question: "Should the reader feel sympathy for Jonathan Small?",
      hints: [
        { label: "Bad luck", text: "He loses his leg as a young soldier.", page: 57 },
        { label: "Loyalty", text: "He keeps his oath to the other three.", page: 63 },
        { label: "Guilt", text: "He took part in a murder for money.", page: 60 },
      ],
    },
  ],
  sheet: {
    story:
      "Mary Morstan asks Holmes to explain the pearls she receives each year. The trail leads to the Sholto family, to a stolen Indian treasure and to a murder in a locked room. Holmes catches Jonathan Small after a chase on the Thames. The treasure is lost, and Watson and Mary are free to marry.",
    people: [
      { name: "Sherlock Holmes", text: "the detective, brilliant and easily bored" },
      { name: "Dr Watson", text: "his friend, who tells the story" },
      { name: "Mary Morstan", text: "the client, a governess" },
      { name: "Thaddeus and Bartholomew Sholto", text: "twin sons of Major Sholto" },
      { name: "Jonathan Small", text: "an escaped convict with a wooden leg" },
      { name: "Tonga", text: "his companion from the Andaman Islands" },
      { name: "Athelney Jones", text: "the police inspector" },
    ],
    themes: [
      { name: "Reason and emotion", text: "Holmes's logic against Watson's feelings" },
      { name: "Greed", text: "a treasure that harms all its owners" },
      { name: "Justice", text: "who has a right to what was stolen?" },
      { name: "Empire", text: "violence in India comes home to London" },
    ],
    quotes: [0, 1, 5, 8, 9],
    passages: [
      { name: "The watch", page: 5 },
      { name: "The locked room", page: 22 },
      { name: "The empty box", page: 55 },
      { name: "The last lines", page: 70 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "The novel was published in 1890. It is the second story about Sherlock Holmes, after A Study in Scarlet.",
          "Victorian London was the capital of a large empire. Goods, soldiers and fortunes came back from India, and the novel asks how some of these fortunes were made.",
          "Small's story takes place during the uprising of 1857, called the Indian Mutiny in the book. He tells it from the British side, with the prejudices of his time.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "The first eleven chapters follow the inquiry. The last and longest one goes back thirty years and gives the causes of everything.",
          "The novel begins and ends with cocaine. This circle shows that solving the case has not changed Holmes.",
          "A love story runs beside the mystery, and the empty chest brings the two together.",
        ],
      },
      {
        title: "Language",
        paragraphs: [
          "Watson tells the story. He sees the clues but not their meaning, so the reader shares his surprise.",
          "Holmes speaks in short, firm statements that sound like scientific laws.",
          "Fog, darkness and mud give London a Gothic mood, close to that of a ghost story.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Holmes and Watson are built as opposites: one trusts only reason, the other feels for people.",
          "Thaddeus and Bartholomew look alike but act differently: one wants to share, the other to keep.",
          "Small is a murderer's accomplice, yet he is also loyal and has been cheated himself.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "The portrait of Tonga repeats racist ideas that were common in 1890. A critical reading should point this out and compare the gazetteer's description with Small's own words about his friend.",
          "Critics often read the treasure as a picture of imperial wealth: taken by violence in India, then hidden in a respectable suburb.",
          "Holmes solves the crime, but the law plays a small part. The book leaves open who was most guilty.",
        ],
      },
    ],
    passages: [
      { title: "Work as a drug", page: 3, quote: "Give me problems, give me work", comment: "The repeated order sounds almost like begging. Holmes depends on work as he does on cocaine." },
      { title: "A selfish friend", page: 18, quote: "selfishness took me by the soul", comment: "Watson admits an unworthy thought: he is sorry that Mary may be rich. His honesty wins the reader's trust." },
      { title: "The golden barrier", page: 55, quote: "the golden barrier was gone from between us", comment: "The metaphor turns wealth into a wall. What should be a loss is felt as a release." },
      { title: "A life of slavery", page: 53, quote: "to me it has meant slavery for life", comment: "Small sums up what the treasure has done to each owner. He speaks of himself as a victim as much as a criminal." },
    ],
    questions: [
      { question: "How important is the relationship between Holmes and Watson?", plan: ["Watson's admiration makes Holmes's skill believable.", "His worry and his feelings show what Holmes lacks.", "Their paths part at the end, when Watson chooses marriage."] },
      { question: "How does Conan Doyle create mystery and tension?", plan: ["Strange clues arrive one after another: pearls, a letter, a locked room.", "Settings such as the fog and the river at night add danger.", "The false arrest and the waiting slow down the solution."] },
      { question: "How does the novel present justice?", plan: ["The police want a quick culprit, while Holmes wants the truth.", "Small, Sholto and the British officers have all broken faith or the law.", "The criminal is caught, yet nobody receives the treasure: the ending is not simple."] },
    ],
  },
  checked: "2027-01-01",
};
