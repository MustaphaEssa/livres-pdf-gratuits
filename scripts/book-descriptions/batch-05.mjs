// Lot 5 (2026-12-13) : classiques étudiés dans les lycées américains (fiches EN).
// 15 livres à importer d'abord (scripts/import-classics.ts --only …), puis trois livres
// déjà présents sans présentation : The Great Gatsby, Huckleberry Finn, Jane Eyre.
// Textes originaux, écrits d'après les livres ; appliqués par scripts/apply-book-descriptions.mjs.

export const descriptions = [
  // ------------------------------------------------------------- Shakespeare
  {
    slug: "romeo-and-juliet-william-shakespeare",
    text: `Romeo and Juliet is William Shakespeare's tragedy of two teenagers from rival families. In Verona, the Montagues and the Capulets fight in the streets over a quarrel nobody explains. Romeo Montague slips into a Capulet party, meets Juliet, and the two are secretly married the next day.

Everything then happens very fast. A street fight turns deadly, Romeo is banished, and Juliet's father orders her to marry another man. Friar Lawrence has a plan to save them, but it depends on a letter arriving on time. The Prologue tells you from the start that the story ends badly. The suspense lies in how.

Written around 1595, this is the play American English teachers name most often when asked what they teach. It is also funnier than people expect, thanks to the Nurse and Mercutio. This edition gives the full text in five acts, with a list of scenes and no study notes.`,
  },
  {
    slug: "macbeth-william-shakespeare",
    text: `Macbeth is William Shakespeare's short, dark tragedy about the price of ambition. Returning from battle, the Scottish general Macbeth meets three witches who greet him as a future king. He could wait and see. His wife persuades him not to.

One murder leads to the next. Macbeth gets the crown and loses his sleep, his friends and his peace of mind. Lady Macbeth, who seemed the stronger of the two, starts washing her hands of blood that isn't there. Meanwhile the witches offer new prophecies, each of them true and each of them a trap.

Written around 1606, when a Scottish king had just taken the English throne, Macbeth is among the shortest of Shakespeare's tragedies, which makes it a good place to start. It has stayed on the list of the most taught works in American high schools since the 1960s. This edition gives the full text in five acts, without study notes.`,
  },
  {
    slug: "hamlet-william-shakespeare",
    text: `Hamlet is William Shakespeare's tragedy of a prince who cannot act on what he knows. His father, the king of Denmark, has died. Two months later his mother has married his uncle Claudius, who now wears the crown. Then a ghost appears on the castle walls and tells Hamlet that the death was murder.

Can he trust a ghost? Hamlet pretends to be mad, stages a play to test the king, pushes Ophelia away and argues with himself in some of the best-known speeches in English, including "To be, or not to be." While he hesitates, other people pay for it.

Written around 1600, Hamlet is Shakespeare's longest play. Read it scene by scene rather than in one sitting, and don't worry about catching every line the first time. This edition gives the full text in five acts, with a list of scenes and no study notes.`,
  },
  {
    slug: "julius-caesar-william-shakespeare",
    text: `Julius Caesar is William Shakespeare's political tragedy about a murder done for good reasons. Rome loves Caesar, and some senators fear he will soon be king. Cassius is jealous. Brutus is not: he is Caesar's friend, and he joins the plot because he believes the Republic is in danger.

Caesar is warned about the Ides of March and goes to the Capitol anyway. The great scene comes afterwards, in the Forum. Brutus explains the killing calmly and the crowd approves. Then Mark Antony asks for a few words, "Friends, Romans, countrymen," and within minutes the same crowd wants blood.

Written around 1599, the play uses fairly plain language and moves quickly, so it is often chosen as a first Shakespeare play in American schools. It is also a fine lesson in how a speech can turn people around. This edition gives the full text in five acts, without study notes.`,
  },
  {
    slug: "othello-william-shakespeare",
    text: `Othello is William Shakespeare's tragedy of a happy marriage destroyed by one man's lies. Othello, a Black general in the service of Venice, has married Desdemona against her father's wishes. His ensign Iago, passed over for promotion, decides to ruin him.

Iago never needs proof. He hints, hesitates, pretends to hold something back, and lets Othello imagine the rest. A lost handkerchief does what no argument could. The audience knows the whole plan from the first act, and has to watch everyone call him "honest Iago."

Written around 1603, the play follows a small group of people, mostly in one garrison town on Cyprus, and its tension hardly ever drops. Students often read it for what it says about jealousy, race and reputation, and for Iago, whose real motives are still debated. This edition gives the full text in five acts, without study notes.`,
  },
  {
    slug: "a-midsummer-night-s-dream-william-shakespeare",
    text: `A Midsummer Night's Dream is William Shakespeare's comedy of lovers lost in a magic wood. Hermia loves Lysander, but her father wants her to marry Demetrius, and Helena loves Demetrius, who doesn't love her back. All four run into the forest near Athens on the same night.

The fairies are having troubles of their own. King Oberon has quarreled with Titania and sends Puck to find a flower whose juice makes people fall in love with whatever they see first. Puck gets the wrong man. Titania wakes up beside Bottom, a weaver who has just been given a donkey's head.

Bottom and his fellow workmen are also rehearsing a tragedy for the duke's wedding, and their performance is one of the funniest scenes in Shakespeare. Written around 1595, the play is light and quick, and many readers meet Shakespeare here first. This edition gives the full text in five acts, without study notes.`,
  },
  // ------------------------------------------------------- Classiques américains
  {
    slug: "the-scarlet-letter-nathaniel-hawthorne",
    text: `The Scarlet Letter is Nathaniel Hawthorne's novel of sin and secrecy in Puritan Boston. Hester Prynne has had a child while her husband was away. Standing on the scaffold with the baby in her arms, she must wear a red letter A on her dress for the rest of her life. She refuses to name the father.

In the crowd, a stranger recognizes her. He is the missing husband. He takes the name Roger Chillingworth and sets out to find the man himself. Hester lives by her needle at the edge of town, raises her wild little daughter Pearl, and slowly becomes stronger than those who judged her.

Published in 1850, the novel is still one of the classics most often read in American schools. The long introduction, "The Custom-House," describes Hawthorne's job in Salem. You can skip it on a first reading and start at "The Prison Door." This edition includes both.`,
  },
  {
    slug: "walden-and-on-the-duty-of-civil-disobedience-henry-david-thoreau",
    text: `Walden is Henry David Thoreau's account of living alone in a cabin he built himself. In 1845 he moved to the woods beside Walden Pond, near Concord, Massachusetts, and stayed two years and two months. He wanted to find out how little a person really needs.

He counts the cost of his nails, hoes his beans, listens to the trains and watches the ice break up in spring. Between these scenes he argues with his neighbors, who in his view work too hard for things they don't need. Some chapters read like a diary, others like a sermon with jokes in it.

This volume also contains On the Duty of Civil Disobedience, the short essay Thoreau wrote after a night in jail for refusing to pay his poll tax. It asks what you owe a government that does wrong, and it later influenced Gandhi and Martin Luther King Jr. If you have little time, begin with the essay.`,
  },
  {
    slug: "narrative-of-the-life-of-frederick-douglass-an-american-slave",
    text: `This is Frederick Douglass's own account of his life in slavery and his escape. He was born in Maryland and did not know his exact age. As a boy in Baltimore, he began to learn the alphabet from his owner's wife, until her husband stopped the lessons. Douglass understood that reading was the way out, and he went on learning from boys in the street.

He writes plainly about the whippings, the hunger and the separated families. At the center of the book is his fight with Edward Covey, a farmer known for breaking slaves. After it, Douglass says, he might remain a slave in form, but never again in fact.

Published in Boston in 1845, when he was still legally the property of another man, the book sold quickly and put him in danger. He does not explain how he escaped, so as not to betray those who helped him. This edition includes the preface by William Lloyd Garrison and the letter by Wendell Phillips.`,
  },
  {
    slug: "the-red-badge-of-courage-an-episode-of-the-american-civil-war-stephen-crane",
    text: `The Red Badge of Courage is Stephen Crane's novel about a young soldier who runs away. Henry Fleming has joined the Union army dreaming of glory, against his mother's advice. Then come weeks of waiting, and one question he can't ask aloud: when the fighting starts, will he stay?

In his second fight, he doesn't. The rest of the story follows him behind the lines, among the wounded, as he invents excuses, envies men who have been hit and looks for a way back to his regiment. Crane stays inside his head, where pride and shame change places from one page to the next.

Crane was born after the Civil War and had never seen a battle when the book came out in 1895. Veterans were surprised to learn it. The novel is short, with twenty-four brief chapters, and has none of the usual speeches about heroism. This edition gives the complete text.`,
  },
  {
    slug: "the-call-of-the-wild-jack-london",
    text: `The Call of the Wild is Jack London's adventure story told from the side of a dog. Buck, half Saint Bernard and half Scotch shepherd, lives comfortably on a judge's estate in California. In 1897 the Klondike gold rush is on, strong dogs are suddenly worth money, and a gardener's helper sells him.

Buck learns fast, from a man with a club and from dogs that kill. He pulls sleds over frozen trails, fights the lead dog Spitz for his place and passes from one owner to another, some fair, some foolish. Then he meets John Thornton, the first man he loves. But at night something in the forest keeps calling him.

London had spent a winter in the Klondike himself. Published in 1903, the book has only seven chapters and can be read in an afternoon. It is often given to younger students, though some scenes are violent. This edition gives the complete text.`,
  },
  {
    slug: "the-awakening-and-selected-short-stories-kate-chopin",
    text: `The Awakening is Kate Chopin's novel about a wife who begins to want a life of her own. Edna Pontellier is spending the summer at Grand Isle, on the Louisiana coast, with her children and a husband who comes down on weekends. She learns to swim, talks for hours with young Robert Lebrun, and returns to New Orleans a different person.

She stops receiving visitors, starts painting seriously and moves into a small house around the corner. Her husband asks a doctor what is wrong with her. Nobody around her has a word for what she wants, and she hardly has one herself.

Critics in 1899 found the book immoral, and it was largely forgotten for half a century before readers rediscovered it. This volume adds eight shorter pieces, among them "Désirée's Baby," a few pages about race and marriage with a last line students rarely forget, and "A Pair of Silk Stockings."`,
  },
  {
    slug: "the-yellow-wallpaper-charlotte-perkins-gilman",
    text: `The Yellow Wallpaper is Charlotte Perkins Gilman's short story about a cure that makes things worse. A young mother is unwell. Her husband John, a physician, rents a country house for three months and prescribes rest: no work, no company, and above all no writing. She writes anyway, in secret. What we read is her journal.

Her bedroom is an old nursery at the top of the house, with barred windows and a wallpaper she hates. With nothing else to do, she studies its pattern. Soon she sees something moving behind it.

Gilman had been given a similar "rest cure" herself, and wrote the story, first published in 1892, partly as an answer to her doctor. It can be read as a horror story or as a protest about how women were treated, and it works as both. It takes under an hour, so it is a good choice when you need one complete text to write about.`,
  },
  // ------------------------------------------------------------ Grande-Bretagne
  {
    slug: "heart-of-darkness-joseph-conrad",
    text: `Heart of Darkness is Joseph Conrad's short novel about a journey up an African river. On a boat anchored in the Thames, a sailor named Marlow tells his companions how he once took command of a steamboat for a trading company. His task was to reach Kurtz, an agent famous for the ivory he sends back and for his fine ideas.

The further Marlow goes, the less those ideas mean. He sees forced labor, waste and greed, and hears about Kurtz from everyone before he meets him. Conrad had worked on the Congo River in 1890, under the brutal rule of King Leopold II of Belgium, and drew on what he saw.

First published in 1899, the book attacks colonial greed, yet its picture of Africans has been strongly criticized, most famously by the novelist Chinua Achebe. Many classes read the two together. The sentences are long and the language of the time is often offensive. This edition gives the complete text in three parts.`,
  },
  {
    slug: "the-importance-of-being-earnest-a-trivial-comedy-for-serious-people-oscar-wilde",
    text: `The Importance of Being Earnest is Oscar Wilde's comedy about two men who lie about their name. Jack Worthing is respectable in the country and calls himself Ernest in London. His friend Algernon has invented a sick friend, Bunbury, to escape dull dinners. Both fall in love, and both young women insist on marrying a man called Ernest.

Lady Bracknell, Gwendolen's mother, asks about money, politics and parents. Jack has to admit that he was found as a baby in a hand-bag at Victoria Station. The interview is one of the great comic scenes in English theatre.

First performed in London on February 14, 1895, the play makes fun of marriage, class and good manners, and nearly every line can be quoted. It was Wilde's last play: he was arrested a few weeks later. It reads quickly, and even better aloud. This edition gives the full text in three acts.`,
  },
  // ------------------------------------------------- Déjà sur le site, sans fiche
  {
    slug: "the-great-gatsby-f-scott-fitzgerald",
    text: `The Great Gatsby is F. Scott Fitzgerald's novel about money, love and the summer of 1922. Nick Carraway rents a small house on Long Island, next to a mansion where strangers drink and dance every weekend. The host, Jay Gatsby, hardly appears at his own parties. He is waiting for one guest.

That guest is Daisy, Nick's cousin, who lives across the bay with her rich and brutal husband, Tom. Gatsby loved her five years earlier, when he was poor. He believes that with enough money he can start the story again from where it stopped. Nick, who sees everything, isn't so sure.

Published in 1925, the book sold modestly in Fitzgerald's lifetime and is now among the novels most often taught in American high schools. It is short, and its best-known images, such as the green light and the eyes on the billboard, give plenty to write about. It has been in the public domain in the United States since 2021.`,
  },
  {
    slug: "adventures-of-huckleberry-finn-mark-twain",
    text: `Adventures of Huckleberry Finn is Mark Twain's novel about a boy and a man on the run. Huck is escaping a violent father. Jim is escaping slavery, because he has heard he is about to be sold away from his family. They meet on an island in the Mississippi and set off together on a raft.

On the river they get along well. On the banks they find feuds, mobs and two swindlers who call themselves a duke and a king. Huck has been taught that helping Jim is a sin. The heart of the book is the moment when he has to choose between what he was taught and what he knows.

Published in 1884 and 1885, the novel is told in Huck's own voice, grammar included, which changed American writing. It uses a racist slur throughout, and schools still argue about how to teach it. Readers also disagree about the last chapters. This edition gives the complete text.`,
  },
  {
    slug: "jane-eyre-an-autobiography-charlotte-bronte",
    text: `Jane Eyre is Charlotte Brontë's novel about a governess who refuses to be treated as less. An orphan, Jane grows up with an aunt who dislikes her and then at Lowood, a harsh charity school. At eighteen she finds a post at Thornfield Hall, teaching the young ward of a Mr. Rochester.

He is moody, sharp and often away. He also talks to her as an equal, which nobody has done before. But someone laughs in the corridors at night, a bed catches fire, and the servants change the subject when Jane asks about it. When she learns the reason, she has to decide what she can accept for love.

Published in 1847 under the name Currer Bell, the book surprised readers with a plain, poor heroine who says exactly what she thinks. It is part love story, part mystery and part growing-up story. It is long, but the story keeps moving.`,
  },
];
