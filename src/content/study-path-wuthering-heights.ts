import type { StudyPath } from "./study-paths";

export const WUTHERING_HEIGHTS: StudyPath = {
  lang: "en",
  bookSlug: "wuthering-heights-emily-bronte",
  title: "Wuthering Heights",
  author: "Emily Brontë",
  year: 1847,
  exam: "Leaving Certificate English 2027 (Ireland)",
  theme: "A novel on the Leaving Certificate prescribed list",
  metaTitle: "Wuthering Heights revision: plan, quiz and quotes",
  metaDescription:
    "Free revision for Emily Brontë's Wuthering Heights: a chapter-by-chapter reading plan built around your exam date, a 20-question quiz with page references, checked quotes, essay practice and a printable sheet.",
  lead: "Read the novel chapter by chapter, check that you have understood it and practise for your essay. Every answer takes you to the right page.",
  unit: { one: "Chapter", many: "Chapters" },
  unitNames: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX", "XXXI", "XXXII", "XXXIII", "XXXIV"],
  chapterPages: [2, 5, 11, 19, 23, 25, 29, 35, 41, 51, 61, 68, 75, 82, 87, 92, 95, 105, 111, 113, 117, 127, 131, 136, 142, 144, 147, 154, 158, 161, 165, 169, 176, 181],
  lastPage: 188,
  parts: [
    {
      title: "A tenant, a ghost and a foundling",
      from: 1,
      to: 7,
      summary:
        "In 1801 Mr. Lockwood rents Thrushcross Grange and visits his landlord, Heathcliff, at Wuthering Heights. Snowed in, he dreams of a child at the window who begs to be let in. Back home, the housekeeper Nelly Dean tells the story: old Mr. Earnshaw brought a starving child from Liverpool, who became Catherine's companion and was hated by her brother Hindley.",
      points: [
        "The story is told by Nelly to Lockwood.",
        "Heathcliff arrives as an outsider with no family.",
        "A stay at the Grange begins to separate Catherine from him.",
      ],
    },
    {
      title: "Catherine's choice",
      from: 8,
      to: 14,
      summary:
        "Catherine accepts Edgar Linton although she says that Heathcliff is more herself than she is. Heathcliff hears only that marrying him would degrade her, and leaves. He returns three years later, rich, and marries Edgar's sister Isabella to take revenge. Catherine falls ill.",
      points: [
        "Social rank against deep attachment.",
        "Heathcliff hears only half of the confession.",
        "Revenge now drives him.",
      ],
    },
    {
      title: "Death and inheritance",
      from: 15,
      to: 20,
      summary:
        "Heathcliff and Catherine meet one last time. She dies after giving birth to a daughter, Cathy, and he begs her to haunt him. Isabella flees; Hindley dies, and Heathcliff takes control of Wuthering Heights and of Hindley's son, Hareton. Years later Isabella's son Linton is brought to him.",
      points: [
        "Catherine's death does not end the passion.",
        "Heathcliff takes the houses through debts and children.",
        "A second generation appears.",
      ],
    },
    {
      title: "The second generation",
      from: 21,
      to: 30,
      summary:
        "Young Cathy meets her cousins. Heathcliff pushes her towards the sickly Linton and holds her at the Heights until she marries him. Edgar dies, then Linton, and Heathcliff is master of both houses. He confesses that he has opened Catherine's grave.",
      points: [
        "Cathy is trapped by a plan made before her birth.",
        "Property passes to Heathcliff.",
        "He is still haunted after eighteen years.",
      ],
    },
    {
      title: "Release",
      from: 31,
      to: 34,
      summary:
        "Cathy, first scornful of Hareton, teaches him to read and they grow close. Heathcliff loses the will to destroy them: he sees Catherine everywhere, stops eating and dies. The young couple will marry on New Year's Day and move to the Grange.",
      points: [
        "Learning repairs what cruelty had damaged.",
        "Heathcliff's revenge dies before he does.",
        "The ending is quiet, with talk of ghosts still.",
      ],
    },
  ],
  quiz: [
    {
      question: "Who rents Thrushcross Grange at the start of the novel?",
      options: ["Mr. Lockwood", "Mr. Linton", "Mr. Green"],
      answer: 0,
      page: 2,
      proof: `I have just returned from a visit to *my landlord*`,
    },
    {
      question: "What does the voice at the window cry?",
      options: ["Go away", "Let me in", "Wake up"],
      answer: 1,
      page: 15,
      proof: `“*Let me in*—let me in!”`,
    },
    {
      question: "How long does the voice say it has been wandering?",
      options: ["Two years", "A week", "Twenty years"],
      answer: 2,
      page: 15,
      proof: `I’ve been a waif for *twenty years!*`,
    },
    {
      question: "In which city did Mr. Earnshaw find the child?",
      options: ["Liverpool", "London", "York"],
      answer: 0,
      page: 21,
      proof: `in the streets of *Liverpool*, where he picked it up`,
    },
    {
      question: "What had young Catherine asked her father to bring her?",
      options: ["A fiddle", "A whip", "A doll"],
      answer: 1,
      page: 21,
      proof: `she *chose a whip*`,
    },
    {
      question: "What would it do to Catherine to marry Heathcliff, as she says?",
      options: ["Save her", "Enrich her", "Degrade her"],
      answer: 2,
      page: 45,
      proof: `It would *degrade me* to marry`,
    },
    {
      question: "What does Catherine compare her love for Linton to?",
      options: ["The foliage in the woods", "The eternal rocks", "A moonbeam"],
      answer: 0,
      page: 46,
      proof: `My love for Linton is like *the foliage in the woods*`,
    },
    {
      question: "What does her love for Heathcliff resemble?",
      options: ["The sea", "The eternal rocks beneath", "Winter trees"],
      answer: 1,
      page: 46,
      proof: `My love for Heathcliff resembles *the eternal rocks* beneath`,
    },
    {
      question: "Which house does Catherine move to after her marriage?",
      options: ["Penistone", "Wuthering Heights", "Thrushcross Grange"],
      answer: 2,
      page: 52,
      proof: `I got Miss Catherine and myself to *Thrushcross Grange*`,
    },
    {
      question: "What does Heathcliff say Catherine did to her own heart?",
      options: ["She betrayed it", "She sold it", "She healed it"],
      answer: 0,
      page: 90,
      proof: `_Why_ did you *betray your own heart*, Cathy?`,
    },
    {
      question: "What does Heathcliff ask of the dead Catherine?",
      options: ["To forget him", "To haunt him", "To forgive Edgar"],
      answer: 1,
      page: 94,
      proof: `you said I killed you—*haunt me*, then!`,
    },
    {
      question: "What did Heathcliff bribe the sexton to do?",
      options: ["Move the headstone", "Ring the bell", "Open a side of the coffin when he is buried"],
      answer: 2,
      page: 160,
      proof: `I bribed the sexton to *pull it away* when I’m laid there`,
    },
    {
      question: "For how long has Catherine disturbed Heathcliff?",
      options: ["Eighteen years", "Five years", "Two months"],
      answer: 0,
      page: 160,
      proof: `through *eighteen years*`,
    },
    {
      question: "What does Cathy tell Heathcliff she and Linton will still have?",
      options: ["His money", "The revenge of knowing he is miserable", "His house"],
      answer: 1,
      page: 159,
      proof: `however miserable you make us, we shall still have *the revenge* of`,
    },
    {
      question: "Who tries to protect Cathy when Heathcliff seizes her by the hair?",
      options: ["Joseph", "Lockwood", "Hareton"],
      answer: 2,
      page: 178,
      proof: `*Hareton attempted to release her locks*`,
    },
    {
      question: "What does Heathcliff wish he could do with his property?",
      options: ["Annihilate it", "Give it to Nelly", "Sell it to Lockwood"],
      answer: 0,
      page: 185,
      proof: `I wish I could *annihilate it* from the face of the earth.`,
    },
    {
      question: "When are Cathy and Hareton to be married?",
      options: ["At midsummer", "On New Year's Day", "At Easter"],
      answer: 1,
      page: 187,
      proof: `and that will be on *New Year’s Day.*`,
    },
    {
      question: "What does the little shepherd boy say he has seen?",
      options: ["A fire at the Grange", "A black dog", "Heathcliff and a woman"],
      answer: 2,
      page: 187,
      proof: `“There’s *Heathcliff and a woman* yonder`,
    },
    {
      question: "How many headstones does Lockwood find near the moor?",
      options: ["Three", "Two", "One"],
      answer: 0,
      page: 188,
      proof: `the *three headstones* on the slope next the moor`,
    },
    {
      question: "What can Lockwood not imagine for the sleepers?",
      options: ["A peaceful rest", "Unquiet slumbers", "A happy memory"],
      answer: 1,
      page: 188,
      proof: `could ever imagine *unquiet slumbers* for the sleepers`,
    },
  ],
  quotes: [
    { start: "he’s more myself than I am.", end: "Whatever our souls are made of, his and mine are the same;", page: 46, theme: "Love", use: "For the bond that goes beyond marriage." },
    { start: "My love for Linton is like the foliage in the woods:", end: "time will change it, I’m well aware, as winter changes the trees.", page: 46, theme: "Love", use: "For the two kinds of love." },
    { start: "Nelly, I _am_ Heathcliff!", end: "He’s always, always in my mind:", page: 46, theme: "Identity", use: "For Catherine's sense of being one with him." },
    { start: "if all else remained, and he were annihilated,", end: "the universe would turn to a mighty stranger", page: 46, theme: "Identity", use: "For the absolute nature of the attachment." },
    { start: "You teach me now how", end: "cruel you’ve been—cruel and false.", page: 90, theme: "Betrayal", use: "For the last meeting." },
    { start: "I have not broken", end: "your heart—_you_ have broken it;", page: 90, theme: "Betrayal", use: "For Heathcliff's accusation." },
    { start: "Be with me always—take any form—drive me mad!", end: "only _do_ not leave me in this abyss, where I cannot find you!", page: 94, theme: "Death", use: "For a passion that refuses death." },
    { start: "I _cannot_ live without my life!", end: "I _cannot_ live without my soul!", page: 94, theme: "Death", use: "For Heathcliff's grief." },
    { start: "I have a strong faith in ghosts:", end: "I have a conviction that they can, and do, exist among us!", page: 160, theme: "The supernatural", use: "For the Gothic side of the novel." },
    { start: "wondered how any one could ever imagine unquiet slumbers", end: "for the sleepers in that quiet earth.", page: 188, theme: "Peace", use: "For the ambiguous calm of the ending." },
  ],
  oral: [
    {
      question: "Why does Catherine marry Edgar?",
      hints: [
        { label: "Rank", text: "She says Heathcliff has been brought low.", page: 45 },
        { label: "Plan", text: "She imagines helping him with her husband's money.", page: 46 },
        { label: "Self", text: "Yet she says she is Heathcliff.", page: 46 },
      ],
    },
    {
      question: "Is Heathcliff a victim or a villain?",
      hints: [
        { label: "Arrival", text: "A starving child nobody claims.", page: 21 },
        { label: "Loss", text: "Catherine's death destroys him.", page: 94 },
        { label: "Cruelty", text: "He attacks her daughter.", page: 178 },
      ],
    },
    {
      question: "How does the ending answer the beginning?",
      hints: [
        { label: "Ghost", text: "The child at the window asks to come in.", page: 15 },
        { label: "Couple", text: "A new couple will marry.", page: 187 },
        { label: "Graves", text: "Three headstones by the moor.", page: 188 },
      ],
    },
  ],
  sheet: {
    story:
      "A foundling, Heathcliff, and Catherine Earnshaw love each other. She marries the refined Edgar Linton; Heathcliff returns rich and takes revenge on both families. Catherine dies, but haunts him. A generation later, Cathy and Hareton break the chain of hatred.",
    people: [
      { name: "Heathcliff", text: "the foundling, later master of both houses" },
      { name: "Catherine Earnshaw", text: "later Mrs. Linton" },
      { name: "Edgar Linton", text: "her husband, of Thrushcross Grange" },
      { name: "Hindley Earnshaw", text: "Catherine's brother, Heathcliff's enemy" },
      { name: "Isabella Linton", text: "Edgar's sister, Heathcliff's wife" },
      { name: "Cathy, Hareton, Linton", text: "the second generation" },
      { name: "Nelly Dean and Lockwood", text: "the two narrators" },
    ],
    themes: [
      { name: "Passion", text: "a love that defies rank and death" },
      { name: "Revenge", text: "cruelty passed to children" },
      { name: "Class", text: "the Heights against the Grange" },
      { name: "Nature and ghosts", text: "moor, storm and haunting" },
    ],
    quotes: [0, 1, 2, 6, 9],
    passages: [
      { name: "The child at the window", page: 15 },
      { name: "Catherine's confession", page: 46 },
      { name: "Heathcliff's prayer", page: 94 },
      { name: "The three graves", page: 188 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Context",
        paragraphs: [
          "Emily Brontë published the novel in 1847 under the pen name Ellis Bell; it was her only novel.",
          "It is set on the Yorkshire moors between the late eighteenth century and 1802.",
          "Early readers were disturbed by its violence; it is now seen as a major English novel.",
        ],
      },
      {
        title: "Structure",
        paragraphs: [
          "A frame narrative: Lockwood writes down what Nelly tells him.",
          "The story begins near its end and goes back in time.",
          "Two generations mirror each other, with names repeated.",
        ],
      },
      {
        title: "Images and places",
        paragraphs: [
          "The exposed Heights stand for storm and energy; the sheltered Grange for calm and culture.",
          "Windows and doors mark the line between inside and outside, life and death.",
          "Rocks, foliage, trees and weather describe feelings.",
        ],
      },
      {
        title: "Characters",
        paragraphs: [
          "Heathcliff suffers cruelty and then repeats it.",
          "Catherine wants both Edgar's world and Heathcliff.",
          "Nelly is a witness with her own judgments: her account must be weighed.",
        ],
      },
      {
        title: "Going further (university)",
        paragraphs: [
          "Critics read Heathcliff's outsider status through class and origin.",
          "The unreliability of the two narrators is central to modern readings.",
          "The novel mixes Gothic, Romantic and realist elements, including precise details of property law.",
        ],
      },
    ],
    passages: [
      {
        title: "A hand through the glass",
        page: 15,
        quote: "my fingers closed on the fingers of a little, ice-cold hand!",
        comment:
          "A rational visitor is suddenly touched by the impossible. The shock opens the whole story of the past.",
      },
      {
        title: "Two loves",
        page: 46,
        quote: "My love for Heathcliff resembles the eternal rocks beneath: a source of little visible delight, but necessary.",
        comment:
          "The image of rock opposes the changing leaves: one love is pleasant, the other is the ground of her being.",
      },
      {
        title: "The prayer to the dead",
        page: 94,
        quote: "may you not rest as long as I am living",
        comment:
          "A curse and a plea at once. Heathcliff prefers being haunted to being alone.",
      },
      {
        title: "Quiet earth",
        page: 188,
        quote: "I lingered round them, under that benign sky",
        comment:
          "After so much violence, the rhythm slows. The reader may doubt Lockwood's calm after the tales of ghosts.",
      },
    ],
    questions: [
      {
        question: "Is Wuthering Heights a love story?",
        plan: [
          "Catherine and Heathcliff's bond is absolute.",
          "It brings revenge and suffering to others.",
          "Cathy and Hareton offer a gentler love.",
        ],
      },
      {
        question: "What is the role of the narrators?",
        plan: [
          "Lockwood, a stranger, leads the reader in.",
          "Nelly knows the families and judges them.",
          "Their limits invite the reader to interpret.",
        ],
      },
      {
        question: "How important is setting?",
        plan: [
          "The two houses embody two ways of life.",
          "The moor is a place of freedom for the children.",
          "The graves by the moor close the story.",
        ],
      },
    ],
  },
  checked: "2026-12-31",
};
