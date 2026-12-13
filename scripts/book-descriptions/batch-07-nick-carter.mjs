// Lot 7 (2026-12-13) : correction des 26 numéros de Nick Carter (détective de roman populaire)
// qui affichaient le résumé Wikipédia du chanteur des Backstreet Boys.
// Chaque texte est écrit d'après le premier chapitre du numéro : il n'annonce que la situation
// de départ. `wrongWiki` : l'article Wikipédia lié était le mauvais ; le script l'oublie et
// retire ses visites du score de popularité.

const n = (slug, text) => ({ slug, text, wrongWiki: true });

export const descriptions = [
  n(
    "nick-carter-weekly-no-186-july-21-1900-nick-carter-rescues-a-daughter-or-the-junior-partner-s-strange-behavior",
    `Nick Carter Rescues a Daughter is a dime-novel detective story published on July 21, 1900. An unsigned, typewritten note asks Nick Carter to call at room 59 of the Borden Building in New York at half past five. It is Saturday, the elevator has stopped and the offices are empty. The first chapter is called "The Dead Girl."

This is number 186 of the Nick Carter Weekly, sold by Street & Smith for a few cents. Nick Carter was one of America's most popular fictional detectives, written by several authors under a shared name. The issue runs to 52 pages and the story is complete.`
  ),
  n(
    "nick-carter-stories-no-11-november-23-1912-nick-carter-strikes-oil-or-uncovering-more-than-a-murder",
    `Nick Carter Strikes Oil is a detective story set in Colorado, published on November 23, 1912. A furious man accuses a clergyman, Mr. Judson, of helping to swindle him, and threatens him in public. The gentle preacher asks only to be told what he is supposed to have done. The subtitle, "Uncovering More Than a Murder," says where the quarrel leads.

This early issue, number 11 of Nick Carter Stories, takes the New York detective away from his usual streets and into a world of land, oil and easy money. It is 82 pages long in this edition. Read it as a lively piece of popular fiction from before the First World War.`
  ),
  n(
    "nick-carter-stories-no-120-december-26-1914-an-uncanny-revenge-or-nick-carter-and-the-mind-murderer",
    `An Uncanny Revenge sends detective Nick Carter after a criminal who attacks the mind. Over breakfast his assistant Ida Jones describes what she saw at the theater: Helga Lund, a great Swedish actress who has New York at her feet, broke down on stage during a special performance. The subtitle speaks of a "mind murderer."

Published on December 26, 1914, as number 120 of Nick Carter Stories, it also gives a good look at the detective's household, with Chick Carter, Patsy Garvan, Patsy's wife Adelina and Ida all sharing one roof. This edition has 68 pages.`
  ),
  n(
    "nick-carter-stories-no-121-january-2-1915-the-call-of-death-or-nick-carter-s-clever-assistant",
    `The Call of Death opens with Nick Carter and a burglary only one man could have done. The vault of a savings bank in Westchester County has been drilled and blown open with great skill. Nick looks at the work and names the cracksman, Jim Nordeck, as if he had signed it. Then comes a curious letter.

The story appeared on January 2, 1915, in number 121 of Nick Carter Stories, a weekly detective magazine. As the subtitle promises, one of Nick's assistants plays a large part. Readers who like police methods of the period will enjoy the first pages, with their mug shots and talk of "yeggs," meaning safecrackers. 73 pages.`
  ),
  n(
    "nick-carter-stories-no-124-january-23-1915-the-girl-kidnaper-or-nick-carter-s-up-to-date-clew",
    `The Girl Kidnaper is a Nick Carter detective story that begins with a locked-room puzzle. A multimillionaire, Mrs. van Dietrich, goes to bed in a new summer hotel on the Delaware coast. In the morning she is gone. Her doors are bolted from the inside, and her fourth-floor windows look down on jagged rocks.

The two hotel owners argue about what could have happened, and neither explanation holds. Published on January 23, 1915, this is number 124 of Nick Carter Stories. The spellings "kidnaper" and "clew" are those of the original magazine. This edition has 73 pages.`
  ),
  n(
    "nick-carter-stories-no-131-march-13-1915-a-fatal-message-or-nick-carter-s-slender-clew",
    `A Fatal Message starts with a few words that Nick Carter was never meant to hear. The detective is finishing his lunch at the Shelby House when two men sit down in the next booth. One of them works with telegrams and mentions, quite casually, a dispatch he has just taken down. Nick stops eating and listens.

From this slender clue comes a case of intercepted letters, false identities and night work, with Chick Carter and Patsy Garvan each given a chapter to shine. It was published on March 13, 1915, in number 131 of Nick Carter Stories. The issue also contains part of a serial, On a Dark Stage. 72 pages.`
  ),
  n(
    "nick-carter-stories-no-133-march-27-1915-won-by-magic-or-nick-carter-s-mysterious-ear",
    `Won by Magic takes detective Nick Carter to India on the strength of an unsigned message. His steamship is close to Calcutta when a wireless telegram arrives: "Get up to Nepal quickly." Nobody knows who sent it, and Nick has hardly any friends in the city.

With him travels an American businessman who has his own reasons to go on. The story was published on March 27, 1915, as number 133 of Nick Carter Stories, and the adventure continues in number 134, The Secret of Shangore. Its picture of Asia is that of a 1915 adventure magazine, full of clichés, and should be read as such. 69 pages.`
  ),
  n(
    "nick-carter-stories-no-134-april-3-1915-the-secret-of-shangore-or-nick-carter-among-the-spearmen",
    `The Secret of Shangore follows Nick Carter beyond the Himalayas in pursuit of a crook. Jefferson Arnold, a New York shipowner, has found his missing son, but William Pike, the man he holds responsible, is still free. By the camp fire Arnold announces that he is not going home yet, and Nick agrees.

This is an adventure tale more than a detective story. Published on April 3, 1915, as number 134 of Nick Carter Stories, it carries on from number 133, Won by Magic, which is worth reading first. Some characters use openly racist language about the local people, as was common in magazines of the time. 75 pages.`
  ),
  n(
    "nick-carter-stories-no-136-april-17-1915-the-man-they-held-back",
    `The Man They Held Back opens with Nick Carter in the wrong costume. The detective is going to a masked ball, where he hopes to surprise some men who know his face too well. He ordered the uniform of a Spanish officer. The costumer has sent him a Mexican outfit with an enormous sombrero.

His assistant Chick finds it funnier than he does. The case that follows was published on April 17, 1915, in number 136 of Nick Carter Stories. Disguise is one of the pleasures of the series, and here it is part of the plot from the first line. This edition has 72 pages.`
  ),
  n(
    "nick-carter-stories-no-139-may-8-1915-the-pressing-peril",
    `The Pressing Peril begins when a desperate young Englishman stops Nick Carter on Fifth Avenue. He has yellow hair, a loud plaid suit and a monocle, and he has no idea that he is speaking to a detective. He only wants help from the first sensible person he can find. The chapter is called "The Woman Who Vanished."

Published on May 8, 1915, this is number 139 of Nick Carter Stories. The author clearly has fun with the Englishman's accent and manners before the danger becomes real. The setting is fashionable New York on an October evening. This edition has 73 pages.`
  ),
  n(
    "nick-carter-stories-no-140-may-15-1915-the-melting-pot",
    `The Melting-Pot sets Nick Carter against a criminal he has already failed to convict. The two men meet face to face in the opening scene. The detective never forgets a crook. The other, pale and hard-featured, sneers that nothing was ever proved, and blames Nick for his lost friends and ruined name.

What starts as a quarrel becomes a duel of patience between them. The story appeared on May 15, 1915, in number 140 of Nick Carter Stories, a weekly magazine of detective fiction. It suits readers who prefer a strong villain to a hidden one. This edition has 71 pages.`
  ),
  n(
    "nick-carter-stories-no-141-may-22-1915-the-duplicate-night",
    `The Duplicate Night is a Nick Carter mystery that begins at a millionaire's party. The railway magnate Horace K. Carrington is receiving New York society in his mansion on Washington Heights. It is January 15, the weather is strangely warm, and an old clock in the hall strikes half past ten. Nick Carter happens to be standing beside it.

He remembers that moment later because of two small incidents that nobody else noticed. Published on May 22, 1915, this is number 141 of Nick Carter Stories. Pay attention to times and places in the first chapter: the narrator tells you they matter. This edition has 72 pages.`
  ),
  n(
    "nick-carter-stories-no-143-june-5-1915-the-sultan-s-pearls-or-nick-carter-s-porto-rico-trail",
    `The Sultan's Pearls puts Nick Carter undercover as a sailor on a tramp steamer. Jewels worth a fortune have been stolen from the New York millionaire Stephen Reed. The detective, hired as a bos'n under the name of Sykes, and his assistants Chick and Patsy, disguised as common sailors, follow the trail to San Juan.

As the ship enters the harbor, somebody shouts "Man overboard!" Published on June 5, 1915, in number 143 of Nick Carter Stories, the tale mixes sea story and detective work. "Porto Rico" was the usual American spelling of Puerto Rico at the time. This edition has 72 pages.`
  ),
  n(
    "nick-carter-stories-no-145-june-19-1915-an-unsolved-mystery-or-nick-carter-s-government-case",
    `An Unsolved Mystery is a Nick Carter spy story set in Washington. An old gentleman walks past two men at Union Station without looking at them, and whispers an order as he goes by: register at the new Willard hotel and wait. Nobody in the crowd notices. The narrator says the fate of a nation may depend on it.

Published on June 19, 1915, while Europe was at war and America was not, this is number 145 of Nick Carter Stories. It shows how quickly popular fiction turned to secrets of state. Number 146, Paying the Price, also takes place in Washington. This edition has 72 pages.`
  ),
  n(
    "nick-carter-stories-no-146-june-26-1915-paying-the-price-or-nick-carter-s-perilous-venture",
    `Paying the Price calls Nick Carter to a murder in a Washington rectory. Father Cleary, a Catholic priest, has been found dead on the floor of his library, next to his church. The chief of police has ordered that nothing be touched, and asks Nick to go with his best man, Detective Fallon.

Nick hesitates, since another strange matter has brought him to the capital. He accepts all the same. The story was published on June 26, 1915, in number 146 of Nick Carter Stories, one week after An Unsolved Mystery, which is also set in Washington. This edition has 71 pages.`
  ),
  n(
    "nick-carter-stories-no-148-july-10-1915-the-mark-of-cain-or-nick-carter-s-air-line-case",
    `The Mark of Cain is a Nick Carter story that starts in a telephone exchange. Through a glass partition the detective watches the girls at the switchboard, busy with their plugs and buzzers. One of them, Helen Bailey, suddenly holds her breath. Nick sees it and understands that she has heard something.

In 1915 every call passed through an operator, and the author makes good use of it: these young women could overhear mansions and criminal dens alike. The issue, number 148 of Nick Carter Stories, is dated July 10, 1915. The opening chapter alone is worth reading for its picture of a vanished job. 71 pages.`
  ),
  n(
    "nick-carter-stories-no-150-july-24-1915-the-house-of-fear-or-nick-carter-s-counterstroke",
    `The House of Fear begins with Nick Carter, in disguise, meeting a stranger at two in the morning. The detective has spent the night looking for a crook and is walking home with a painted face and rough clothes. Near Fifth Avenue a well-dressed man, apparently drunk, asks him for a match.

The chapter is called "The Dead Alive," so things are not as simple as they look. Published on July 24, 1915, this is number 150 of Nick Carter Stories. Empty streets, false faces and a chance meeting make it one of the more atmospheric openings in the magazine. This edition has 71 pages.`
  ),
  n(
    "nick-carter-stories-no-151-july-31-1915-the-mystery-of-the-crossed-needles-or-nick-carter-and-the-yellow-tong",
    `The Mystery of the Crossed Needles opens with a bell that will not stop ringing. A sleepy English butler climbs to the study of Andrew Anderton, a millionaire traveler who lives on upper Fifth Avenue and studies the Far East. The chapter title, "Twice in the Heart," tells you what is waiting for him. Nick Carter takes the case.

The story appeared on July 31, 1915, in number 151 of Nick Carter Stories. Its villains belong to a Chinese secret society, and the book shares the anti-Chinese prejudice found in much popular fiction of those years. It is best read with that in mind. This edition has 69 pages.`
  ),
  n(
    "nick-carter-stories-no-152-august-7-1915-the-forced-crime-or-nick-carter-s-brazen-clew",
    `The Forced Crime brings Nick Carter a burglar who keeps returning to the same bedroom. Professor Matthew Bentham, a scientist who lives near Prospect Park in Brooklyn, has woken up three times to find a man searching his room. He is strong and brave, yet each time he lay still and did nothing.

Why? That question interests the detective more than the burglary. Published on August 7, 1915, this is number 152 of Nick Carter Stories. "Clew" is simply an old spelling of "clue." The story starts as a friendly talk over cigars and becomes stranger from there. This edition has 69 pages.`
  ),
  n(
    "nick-carter-stories-no-154-august-21-1915-the-mask-of-death-or-nick-carter-s-curious-case",
    `The Mask of Death is a Nick Carter mystery about a great robbery on Fifth Avenue. Mr. Strickland lives on the second floor of the old Vanhausen mansion, now divided into apartments. His treasures have disappeared, and a friend is telling him to trust Nick Carter when the detective himself walks in through the open door.

Published on August 21, 1915, this is number 154 of Nick Carter Stories. It opens a group of linked issues: the Strickland family returns in number 155, The Gordon Elopement, and Arthur Gordon in number 156, Blood Will Tell. Start here if you want to read them in order. This edition has 76 pages.`
  ),
  n(
    "nick-carter-stories-no-155-august-28-1915-the-gordon-elopement-or-nick-carter-s-three-of-a-kind",
    `The Gordon Elopement asks Nick Carter to find a man accused of running away. Wilhelmina Strickland is in tears. Everybody says that Arthur Gordon has betrayed her, and she refuses to believe it: he must be the victim of a plot. Nick knows Gordon and is inclined to agree with her.

Her uncle, Rudolph Strickland, has already met the detective in the previous issue, The Mask of Death. This one, number 155 of Nick Carter Stories, came out on August 28, 1915, and the next, Blood Will Tell, also concerns Arthur Gordon. It can be read alone, but the three make a small series. 73 pages.`
  ),
  n(
    "nick-carter-stories-no-156-september-4-1915-blood-will-tell-or-nick-carter-s-play-in-politics",
    `Blood Will Tell mixes murder and an election in Nick Carter's New York. The banker Arthur Gordon is running for Congress on a reform ticket. One October morning he telephones the detective in a panic. A woman has been found dead on Columbus Avenue, and he is under arrest for killing her.

Nick and Chick jump into the motor car and are there within minutes. Published on September 4, 1915, in number 156 of Nick Carter Stories, the tale follows The Gordon Elopement, where Gordon was already in trouble. The question of who gains from his arrest gives it a political flavor. This edition has 72 pages.`
  ),
  n(
    "nick-carter-stories-no-157-september-11-1915-a-human-counterfeit-or-nick-carter-and-the-crook-s-double",
    `A Human Counterfeit is a Nick Carter story about a man and his exact double. Over dinner in a private room of a fashionable New York hotel, Mr. Clayton tells the detective about something that he cannot explain. He compares it to a nightmare. Nick and his assistant Chick, amused at first, put down their napkins and listen.

Published on September 11, 1915, this is number 157 of Nick Carter Stories. The same affair goes on in number 158, The Blue Veil, where the likeness between Clayton and a clever criminal is discussed openly. Read this one first. This edition has 73 pages.`
  ),
  n(
    "nick-carter-stories-no-158-september-18-1915-the-blue-veil-or-nick-carter-s-torn-trail",
    `The Blue Veil finds Nick Carter being blamed for letting a criminal slip away. Mr. Langham, a man used to being obeyed, tells him that everyone lives in danger as long as David Margate is free. Nick answers calmly. Margate looks exactly like an honest man, Chester Clayton, and he plays his parts very well.

Published on September 18, 1915, this is number 158 of Nick Carter Stories and the sequel to number 157, A Human Counterfeit. The opening conversation sums up what happened before, so you can begin here, although you will know some of the secrets of the first story. This edition has 73 pages.`
  ),
  n(
    "nick-carter-stories-no-159-september-25-1915-driven-from-cover-or-nick-carter-s-double-ruse",
    `Driven from Cover starts with a telephone call that Nick Carter cannot answer. At nine o'clock on an October evening he picks up the receiver in his library on Madison Avenue. He hears his name, perhaps in a woman's voice, then a sharp crack, like a shot or a telephone hitting the floor. After that, silence.

Who was calling, and from where? With no caller to question, Nick and Chick have only the sound to work from. The story was published on September 25, 1915, in number 159 of Nick Carter Stories. It is a fine example of how the series used what was then new technology. 71 pages.`
  ),
  n(
    "nick-carter-stories-no-160-october-2-1915-the-yellow-label-or-nick-carter-and-the-society-looters",
    `The Yellow Label sends Nick Carter after thieves who prey on New York's high society. Alfred Knox Atherton, rich, handsome and still unmarried, spends his evenings at the Marmawell Club. The waiter in the cardroom, Max Berne, says he is Swiss. He knows every grand hotel from Madrid to St. Petersburg, and the members love him for it.

The first chapter is called "An Enterprising Waiter," which should make any reader suspicious. Published on October 2, 1915, this is number 160 of Nick Carter Stories. The author enjoys poking fun at wealthy clubmen before the case begins. This edition has 67 pages.`
  ),
];
