import type { Locale } from "./config";

/**
 * Traductions des collections éditoriales (créées par scripts/seed-collections.mjs).
 * Le français reste celui de la base ; une collection créée depuis l'admin et
 * absente d'ici s'affiche telle qu'elle a été saisie.
 */
type Entry = { title: string; description: string };
type Tr = Partial<Record<Exclude<Locale, "fr">, Entry>>;

const COLLECTIONS: Record<string, Tr> = {
  "a-lire-absolument": {
    en: { title: "Must-reads", description: "Our most-viewed books across all genres — an ideal way into the public domain." },
    es: { title: "Imprescindibles", description: "Nuestros libros más consultados, de todos los géneros: la puerta de entrada ideal al dominio público." },
    ar: { title: "كتب لا بد من قراءتها", description: "أكثر كتبنا مشاهدةً من جميع الأنواع — مدخل مثالي إلى كتب الملك العام." },
    de: { title: "Pflichtlektüre", description: "Unsere meistgelesenen Bücher aller Genres – der ideale Einstieg in die Gemeinfreiheit." },
    it: { title: "Da leggere assolutamente", description: "I nostri libri più consultati, di ogni genere: la porta d'ingresso ideale al pubblico dominio." },
    pt: { title: "Leitura obrigatória", description: "Os nossos livros mais consultados, de todos os gêneros — a porta de entrada ideal para o domínio público." },
    nl: { title: "Absoluut lezen", description: "Onze meest bekeken boeken uit alle genres — de ideale toegang tot het publieke domein." },
    ru: { title: "Обязательно к прочтению", description: "Самые популярные книги всех жанров — идеальный вход в мир общественного достояния." },
    tr: { title: "Mutlaka okunmalı", description: "Tüm türlerden en çok görüntülenen kitaplarımız — kamu malı eserlere ideal bir giriş kapısı." },
    zh: { title: "必读之书", description: "各类型中最受欢迎的图书——走进公有领域的理想入口。" },
    ja: { title: "必読の一冊", description: "ジャンルを問わず最も読まれている本。パブリックドメインへの最適な入り口です。" },
  },
  "grands-romans-classiques": {
    en: { title: "Great classic novels", description: "Great works of fiction to (re)discover: stories that have stood the test of centuries." },
    es: { title: "Grandes novelas clásicas", description: "Grandes obras de ficción para (re)descubrir: relatos que han atravesado los siglos." },
    ar: { title: "روائع الروايات الكلاسيكية", description: "أعمال روائية عظيمة لإعادة اكتشافها: حكايات عبرت القرون." },
    de: { title: "Große klassische Romane", description: "Große Werke der Literatur zum (Wieder-)Entdecken: Geschichten, die Jahrhunderte überdauert haben." },
    it: { title: "Grandi romanzi classici", description: "Grandi opere di narrativa da (ri)scoprire: storie che hanno attraversato i secoli." },
    pt: { title: "Grandes romances clássicos", description: "Grandes obras de ficção para (re)descobrir: histórias que atravessaram os séculos." },
    nl: { title: "Grote klassieke romans", description: "Grote fictiewerken om (opnieuw) te ontdekken: verhalen die eeuwen hebben doorstaan." },
    ru: { title: "Великие классические романы", description: "Великие художественные произведения, которые стоит (пере)открыть: истории, пережившие века." },
    tr: { title: "Büyük klasik romanlar", description: "(Yeniden) keşfedilecek büyük kurgu eserleri: yüzyıllara meydan okuyan hikâyeler." },
    zh: { title: "经典长篇小说", description: "值得（重新）发现的伟大小说：穿越数个世纪的故事。" },
    ja: { title: "古典名作小説", description: "（再）発見したい名作フィクション。何世紀も読み継がれてきた物語です。" },
  },
  "s-initier-a-la-philosophie": {
    en: { title: "Getting started with philosophy", description: "Founding texts to think for yourself, from the Ancients to the philosophers of the Enlightenment." },
    es: { title: "Iniciarse en la filosofía", description: "Textos fundacionales para pensar por uno mismo, de los Antiguos a los filósofos de la Ilustración." },
    ar: { title: "مدخل إلى الفلسفة", description: "نصوص مؤسِّسة لتفكر بنفسك، من القدماء إلى فلاسفة عصر التنوير." },
    de: { title: "Einstieg in die Philosophie", description: "Grundlegende Texte zum Selbstdenken – von der Antike bis zu den Philosophen der Aufklärung." },
    it: { title: "Avvicinarsi alla filosofia", description: "Testi fondamentali per pensare con la propria testa, dagli Antichi ai filosofi dell'Illuminismo." },
    pt: { title: "Iniciação à filosofia", description: "Textos fundadores para pensar por si mesmo, dos Antigos aos filósofos do Iluminismo." },
    nl: { title: "Kennismaken met filosofie", description: "Grondleggende teksten om zelf te leren denken, van de Ouden tot de filosofen van de Verlichting." },
    ru: { title: "Введение в философию", description: "Основополагающие тексты, чтобы мыслить самостоятельно: от древних мыслителей до философов Просвещения." },
    tr: { title: "Felsefeye giriş", description: "Kendi başına düşünmek için kurucu metinler: Antik Çağ'dan Aydınlanma filozoflarına." },
    zh: { title: "哲学入门", description: "从古代先贤到启蒙思想家，助你独立思考的奠基之作。" },
    ja: { title: "はじめての哲学", description: "古代から啓蒙思想家まで、自分の頭で考えるための基本テキスト。" },
  },
  "au-fil-de-l-histoire": {
    en: { title: "Through history", description: "Chronicles, memoirs and major studies to understand the past through those who wrote it." },
    es: { title: "A través de la historia", description: "Crónicas, memorias y grandes estudios para comprender el pasado a través de quienes lo escribieron." },
    ar: { title: "عبر التاريخ", description: "حوليات ومذكرات ودراسات كبرى لفهم الماضي من خلال من كتبوه." },
    de: { title: "Streifzüge durch die Geschichte", description: "Chroniken, Memoiren und große Studien, um die Vergangenheit durch ihre Zeitzeugen zu verstehen." },
    it: { title: "Lungo il filo della Storia", description: "Cronache, memorie e grandi studi per capire il passato attraverso chi lo ha scritto." },
    pt: { title: "Ao longo da História", description: "Crônicas, memórias e grandes estudos para compreender o passado através de quem o escreveu." },
    nl: { title: "Door de geschiedenis", description: "Kronieken, memoires en grote studies om het verleden te begrijpen via wie het opschreef." },
    ru: { title: "Сквозь историю", description: "Хроники, мемуары и большие исследования, чтобы понять прошлое глазами тех, кто его описал." },
    tr: { title: "Tarihin izinde", description: "Geçmişi, onu yazanların gözünden anlamak için vakayinameler, anılar ve büyük incelemeler." },
    zh: { title: "历史长河", description: "编年史、回忆录与重要研究，透过亲历者的笔触理解过去。" },
    ja: { title: "歴史をたどる", description: "年代記や回想録、重要な研究書を通して、書き手の目から過去を知る。" },
  },
  "le-gout-de-la-poesie": {
    en: { title: "A taste for poetry", description: "Collections and anthologies to savour line by line — language at its purest." },
    es: { title: "El gusto por la poesía", description: "Poemarios y antologías para saborear verso a verso: el lenguaje en estado puro." },
    ar: { title: "متعة الشعر", description: "دواوين ومختارات تُتذوَّق بيتًا بيتًا — اللغة في أنقى صورها." },
    de: { title: "Freude an der Poesie", description: "Gedichtbände und Anthologien, Vers für Vers zu genießen – Sprache in ihrer reinsten Form." },
    it: { title: "Il gusto della poesia", description: "Raccolte e antologie da gustare verso dopo verso: la lingua allo stato puro." },
    pt: { title: "O gosto pela poesia", description: "Coletâneas e antologias para saborear verso a verso — a língua em estado puro." },
    nl: { title: "De smaak van poëzie", description: "Bundels en bloemlezingen om vers voor vers te proeven — taal in haar zuiverste vorm." },
    ru: { title: "Вкус поэзии", description: "Сборники и антологии, которые хочется смаковать строка за строкой, — язык в чистом виде." },
    tr: { title: "Şiirin tadı", description: "Dize dize tadını çıkaracağınız şiir kitapları ve antolojiler — dilin en saf hâli." },
    zh: { title: "诗歌之味", description: "逐行品味的诗集与选集——最纯粹的语言之美。" },
    ja: { title: "詩を味わう", description: "一行ずつ味わいたい詩集とアンソロジー。最も純粋なことばの姿。" },
  },
  "sciences-et-decouvertes": {
    en: { title: "Science & discovery", description: "Curiosity on every page: nature, the world and knowledge explained." },
    es: { title: "Ciencia y descubrimientos", description: "La curiosidad página a página: la naturaleza, el mundo y el saber explicados." },
    ar: { title: "العلوم والاكتشافات", description: "روح الفضول عبر الصفحات: الطبيعة والعالم والمعرفة بأسلوب واضح." },
    de: { title: "Wissenschaft & Entdeckungen", description: "Neugier auf jeder Seite: Natur, Welt und Wissen erklärt." },
    it: { title: "Scienze e scoperte", description: "La curiosità pagina dopo pagina: la natura, il mondo e il sapere spiegati." },
    pt: { title: "Ciências e descobertas", description: "A curiosidade página a página: a natureza, o mundo e o saber explicados." },
    nl: { title: "Wetenschap & ontdekkingen", description: "Nieuwsgierigheid op elke pagina: de natuur, de wereld en kennis uitgelegd." },
    ru: { title: "Наука и открытия", description: "Любознательность на каждой странице: природа, мир и знания простым языком." },
    tr: { title: "Bilim ve keşifler", description: "Her sayfada merak: doğa, dünya ve bilgi anlaşılır biçimde." },
    zh: { title: "科学与发现", description: "每一页都充满好奇：讲述自然、世界与知识。" },
    ja: { title: "科学と発見", description: "ページをめくるたびに好奇心を刺激。自然、世界、知識をわかりやすく。" },
  },
  // --- Listes thématiques (scripts/seed-collections-themes.mjs) ---
  "classiques-anglais-courts": {
    en: { title: "Short English classics to read in one evening", description: "Masterpieces of English literature under 100 pages: perfect for reading in English without tackling a doorstopper." },
    es: { title: "Clásicos ingleses breves para leer en una noche", description: "Obras maestras de la literatura inglesa de menos de 100 páginas: ideales para leer en inglés sin meterse en un tocho." },
    de: { title: "Kurze englische Klassiker für einen Abend", description: "Meisterwerke der englischen Literatur unter 100 Seiten: ideal, um auf Englisch zu lesen, ohne sich an einen Wälzer zu wagen." },
    it: { title: "Brevi classici inglesi da leggere in una sera", description: "Capolavori della letteratura inglese sotto le 100 pagine: perfetti per leggere in inglese senza affrontare un mattone." },
    pt: { title: "Clássicos ingleses curtos para ler numa noite", description: "Obras-primas da literatura inglesa com menos de 100 páginas: ideais para ler em inglês sem enfrentar um calhamaço." },
    nl: { title: "Korte Engelse klassiekers voor één avond", description: "Meesterwerken uit de Engelse literatuur van minder dan 100 pagina's: ideaal om in het Engels te lezen zonder aan een dikke pil te beginnen." },
  },
  "aventure-et-science-fiction-en-anglais": {
    en: { title: "Adventure and science fiction classics", description: "Treasure islands, whales, time travel and Martian invasions: the great adventure stories of English literature." },
    es: { title: "Aventura y ciencia ficción en inglés", description: "Islas del tesoro, ballenas, viajes en el tiempo e invasiones marcianas: los grandes relatos de aventuras en lengua inglesa." },
    de: { title: "Abenteuer und Science-Fiction auf Englisch", description: "Schatzinseln, Wale, Zeitreisen und Invasionen vom Mars: die großen Abenteuergeschichten der englischen Literatur." },
    it: { title: "Avventura e fantascienza in inglese", description: "Isole del tesoro, balene, viaggi nel tempo e invasioni marziane: i grandi racconti d'avventura in lingua inglese." },
    pt: { title: "Aventura e ficção científica em inglês", description: "Ilhas do tesouro, baleias, viagens no tempo e invasões marcianas: as grandes histórias de aventura em língua inglesa." },
    nl: { title: "Avontuur en sciencefiction in het Engels", description: "Schateilanden, walvissen, tijdreizen en marsinvasies: de grote avonturenverhalen uit de Engelse literatuur." },
  },
  "grands-romans-anglais-austen-bronte": {
    en: { title: "Great English novels: Austen, the Brontës, Dickens", description: "The 19th-century novels still read everywhere: thwarted love, strong heroines and sharp portraits of society." },
    es: { title: "Grandes novelas inglesas: Austen, las Brontë, Dickens", description: "Las novelas inglesas del siglo XIX que todavía se leen en todas partes: amores contrariados, heroínas fuertes y retratos de sociedad." },
    de: { title: "Große englische Romane: Austen, die Brontës, Dickens", description: "Die englischen Romane des 19. Jahrhunderts, die noch überall gelesen werden: verhinderte Liebe, starke Heldinnen und Gesellschaftsporträts." },
    it: { title: "Grandi romanzi inglesi: Austen, le Brontë, Dickens", description: "I romanzi inglesi dell'Ottocento che si leggono ancora ovunque: amori contrastati, eroine forti e ritratti di società." },
    pt: { title: "Grandes romances ingleses: Austen, as Brontë, Dickens", description: "Os romances ingleses do século XIX que ainda se leem em toda parte: amores contrariados, heroínas fortes e retratos da sociedade." },
    nl: { title: "Grote Engelse romans: Austen, de Brontës, Dickens", description: "De Engelse romans uit de 19e eeuw die nog overal gelezen worden: gedwarsboomde liefde, sterke heldinnen en portretten van de samenleving." },
  },
  "classiques-gothiques-et-epouvante": {
    en: { title: "Gothic and horror classics", description: "Creatures, vampires, evil doubles and ghosts: the novels that invented modern horror." },
    es: { title: "Clásicos góticos y de terror (en inglés)", description: "Criaturas, vampiros, dobles malignos y fantasmas: las novelas que inventaron el terror moderno." },
    de: { title: "Gothic- und Horrorklassiker (auf Englisch)", description: "Kreaturen, Vampire, böse Doppelgänger und Gespenster: die Romane, die den modernen Horror erfunden haben." },
    it: { title: "Classici gotici e dell'orrore (in inglese)", description: "Creature, vampiri, doppi malvagi e fantasmi: i romanzi che hanno inventato l'horror moderno." },
    pt: { title: "Clássicos góticos e de terror (em inglês)", description: "Criaturas, vampiros, duplos malignos e fantasmas: os romances que inventaram o terror moderno." },
    nl: { title: "Gotische en horrorklassiekers (in het Engels)", description: "Wezens, vampiers, kwaadaardige dubbelgangers en spoken: de romans die de moderne horror uitvonden." },
  },
  "classiques-pour-la-jeunesse": {
    en: { title: "Classics for young readers (in French)", description: "Comtesse de Ségur, Andersen, Grimm, Daudet and Jules Verne: stories to share with children, or to rediscover." },
    es: { title: "Clásicos juveniles (en francés)", description: "Condesa de Ségur, Andersen, Grimm, Daudet y Julio Verne: lecturas para compartir con los niños, o para reencontrar." },
    de: { title: "Jugendklassiker (auf Französisch)", description: "Comtesse de Ségur, Andersen, Grimm, Daudet und Jules Verne: Lektüre zum Teilen mit Kindern oder zum Wiederentdecken." },
    it: { title: "Classici per ragazzi (in francese)", description: "Contessa di Ségur, Andersen, Grimm, Daudet e Jules Verne: letture da condividere con i bambini, o da ritrovare." },
    pt: { title: "Clássicos juvenis (em francês)", description: "Condessa de Ségur, Andersen, Grimm, Daudet e Júlio Verne: leituras para partilhar com as crianças, ou para reencontrar." },
    nl: { title: "Jeugdklassiekers (in het Frans)", description: "Comtesse de Ségur, Andersen, Grimm, Daudet en Jules Verne: verhalen om met kinderen te delen, of opnieuw te ontdekken." },
  },
  "courts-classiques-a-lire-en-une-soiree": {
    en: { title: "Short French classics to read in one evening", description: "Stories and novellas under 100 pages: great texts by Maupassant, Flaubert, Hugo and Voltaire, read in one sitting." },
    es: { title: "Clásicos franceses breves para leer en una noche", description: "Cuentos y relatos de menos de 100 páginas: grandes textos de Maupassant, Flaubert, Hugo o Voltaire, para leer de un tirón." },
    de: { title: "Kurze französische Klassiker für einen Abend", description: "Novellen und Erzählungen unter 100 Seiten: große Texte von Maupassant, Flaubert, Hugo oder Voltaire, in einem Zug zu lesen." },
    it: { title: "Brevi classici francesi da leggere in una sera", description: "Novelle e racconti sotto le 100 pagine: grandi testi di Maupassant, Flaubert, Hugo o Voltaire, da leggere tutto d'un fiato." },
    pt: { title: "Clássicos franceses curtos para ler numa noite", description: "Contos e novelas com menos de 100 páginas: grandes textos de Maupassant, Flaubert, Hugo ou Voltaire, para ler de uma vez." },
    nl: { title: "Korte Franse klassiekers voor één avond", description: "Verhalen en novellen van minder dan 100 pagina's: grote teksten van Maupassant, Flaubert, Hugo of Voltaire, in één ruk uit te lezen." },
  },
  "l-esprit-des-lumieres": {
    en: { title: "The spirit of the Enlightenment", description: "Voltaire, Montesquieu, Rousseau and Diderot: philosophical tales and great texts that changed the way we think." },
    es: { title: "El espíritu de la Ilustración", description: "Voltaire, Montesquieu, Rousseau y Diderot: cuentos filosóficos y grandes textos que cambiaron la forma de pensar." },
    de: { title: "Der Geist der Aufklärung", description: "Voltaire, Montesquieu, Rousseau und Diderot: philosophische Erzählungen und große Texte, die das Denken verändert haben." },
    it: { title: "Lo spirito dell'Illuminismo", description: "Voltaire, Montesquieu, Rousseau e Diderot: racconti filosofici e grandi testi che hanno cambiato il modo di pensare." },
    pt: { title: "O espírito do Iluminismo", description: "Voltaire, Montesquieu, Rousseau e Diderot: contos filosóficos e grandes textos que mudaram a forma de pensar." },
    nl: { title: "De geest van de Verlichting", description: "Voltaire, Montesquieu, Rousseau en Diderot: filosofische vertellingen en grote teksten die ons denken veranderden." },
  },
  "fantastique-et-frissons": {
    en: { title: "Fantastic tales and chills (in French)", description: "The Horla, the Venus of Ille, Poe translated by Baudelaire, Gaston Leroux: stories that make you doubt what you see." },
    es: { title: "Fantástico y escalofríos (en francés)", description: "El Horla, la Venus de Ille, Poe traducido por Baudelaire, Gaston Leroux: relatos para dudar de lo que se ve." },
    de: { title: "Fantastik und Gänsehaut (auf Französisch)", description: "Der Horla, die Venus von Ille, Poe in Baudelaires Übersetzung, Gaston Leroux: Geschichten, die am Gesehenen zweifeln lassen." },
    it: { title: "Fantastico e brividi (in francese)", description: "L'Horla, la Venere d'Ille, Poe tradotto da Baudelaire, Gaston Leroux: racconti che fanno dubitare di ciò che si vede." },
    pt: { title: "Fantástico e arrepios (em francês)", description: "O Horla, a Vénus de Ille, Poe traduzido por Baudelaire, Gaston Leroux: histórias que fazem duvidar do que se vê." },
    nl: { title: "Fantastiek en huiver (in het Frans)", description: "De Horla, de Venus van Ille, Poe vertaald door Baudelaire, Gaston Leroux: verhalen die je doen twijfelen aan wat je ziet." },
  },
  "poesie-francaise-incontournables": {
    en: { title: "Essential French poetry", description: "Baudelaire, Hugo, Rimbaud, Musset and La Fontaine: the collections still quoted today, to read line by line." },
    es: { title: "Poesía francesa imprescindible", description: "Baudelaire, Hugo, Rimbaud, Musset y La Fontaine: los poemarios que todavía se citan, para leer verso a verso." },
    de: { title: "Französische Lyrik: die Klassiker", description: "Baudelaire, Hugo, Rimbaud, Musset und La Fontaine: die Gedichtbände, die bis heute zitiert werden, Vers für Vers zu lesen." },
    it: { title: "Poesia francese: gli imperdibili", description: "Baudelaire, Hugo, Rimbaud, Musset e La Fontaine: le raccolte ancora citate oggi, da leggere verso dopo verso." },
    pt: { title: "Poesia francesa essencial", description: "Baudelaire, Hugo, Rimbaud, Musset e La Fontaine: as coletâneas ainda citadas hoje, para ler verso a verso." },
    nl: { title: "Onmisbare Franse poëzie", description: "Baudelaire, Hugo, Rimbaud, Musset en La Fontaine: de bundels die nog altijd geciteerd worden, vers voor vers te lezen." },
  },
  "theatre-classique-de-moliere-a-rostand": {
    en: { title: "Classic French theatre, from Molière to Rostand", description: "Molière's comedies, Racine's tragedy, Beaumarchais's Figaro and Cyrano: the most performed plays of the repertoire." },
    es: { title: "El teatro clásico francés, de Molière a Rostand", description: "Comedias de Molière, tragedia de Racine, el Fígaro de Beaumarchais y Cyrano: las obras más representadas del repertorio." },
    de: { title: "Klassisches französisches Theater, von Molière bis Rostand", description: "Komödien von Molière, Tragödie von Racine, Beaumarchais' Figaro und Cyrano: die meistgespielten Stücke des Repertoires." },
    it: { title: "Il teatro classico francese, da Molière a Rostand", description: "Commedie di Molière, tragedia di Racine, il Figaro di Beaumarchais e Cyrano: le opere più rappresentate del repertorio." },
    pt: { title: "O teatro clássico francês, de Molière a Rostand", description: "Comédias de Molière, tragédia de Racine, o Fígaro de Beaumarchais e Cyrano: as peças mais representadas do repertório." },
    nl: { title: "Klassiek Frans theater, van Molière tot Rostand", description: "Komedies van Molière, een tragedie van Racine, Beaumarchais' Figaro en Cyrano: de meest gespeelde stukken van het repertoire." },
  },
  "aventures-et-voyages-extraordinaires": {
    en: { title: "Adventures and extraordinary voyages (in French)", description: "Dumas and Jules Verne: musketeers, revenge, submarines, balloons and journeys around the world. The great adventure novels." },
    es: { title: "Aventuras y viajes extraordinarios (en francés)", description: "Dumas y Julio Verne: mosqueteros, venganza, submarinos, globos y vueltas al mundo. Las grandes novelas de aventuras." },
    de: { title: "Abenteuer und außergewöhnliche Reisen (auf Französisch)", description: "Dumas und Jules Verne: Musketiere, Rache, U-Boote, Ballons und Reisen um die Welt. Die großen Abenteuerromane." },
    it: { title: "Avventure e viaggi straordinari (in francese)", description: "Dumas e Jules Verne: moschettieri, vendetta, sottomarini, mongolfiere e giri del mondo. I grandi romanzi d'avventura." },
    pt: { title: "Aventuras e viagens extraordinárias (em francês)", description: "Dumas e Júlio Verne: mosqueteiros, vingança, submarinos, balões e voltas ao mundo. Os grandes romances de aventura." },
    nl: { title: "Avonturen en buitengewone reizen (in het Frans)", description: "Dumas en Jules Verne: musketiers, wraak, onderzeeërs, ballonnen en reizen rond de wereld. De grote avonturenromans." },
  },
  "grands-romans-realistes": {
    en: { title: "The great French realist novels", description: "Balzac, Flaubert, Stendhal, Zola and Maupassant: the 19th century told by those who lived it. The most studied novels." },
    es: { title: "Las grandes novelas realistas francesas", description: "Balzac, Flaubert, Stendhal, Zola y Maupassant: el siglo XIX contado por quienes lo vivieron. Las novelas más estudiadas." },
    de: { title: "Die großen französischen Romane des Realismus", description: "Balzac, Flaubert, Stendhal, Zola und Maupassant: das 19. Jahrhundert, erzählt von denen, die es erlebt haben. Die meiststudierten Romane." },
    it: { title: "I grandi romanzi realisti francesi", description: "Balzac, Flaubert, Stendhal, Zola e Maupassant: l'Ottocento raccontato da chi lo ha vissuto. I romanzi più studiati." },
    pt: { title: "Os grandes romances realistas franceses", description: "Balzac, Flaubert, Stendhal, Zola e Maupassant: o século XIX contado por quem o viveu. Os romances mais estudados." },
    nl: { title: "De grote Franse realistische romans", description: "Balzac, Flaubert, Stendhal, Zola en Maupassant: de 19e eeuw verteld door wie haar beleefde. De meest bestudeerde romans." },
  },
};

/** Titre et description de la collection dans la langue de la page (repli : texte en base). */
export function localizeCollection<T extends { slug: string; title: string; description?: string | null }>(
  locale: Locale,
  c: T
): T {
  if (locale === "fr") return c;
  const tr = COLLECTIONS[c.slug]?.[locale];
  return tr ? { ...c, title: tr.title, description: tr.description } : c;
}
