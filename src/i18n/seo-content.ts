import type { Locale } from "./config";

// Contenu éditorial visible destiné au référencement :
//  - FAQ propre à chaque fiche livre (vise « {titre} pdf gratuit ») ;
//  - texte de présentation + FAQ de la page d'accueil (vise « livres pdf gratuits »).
// Rédigé par langue avec le mot-clé principal de chaque langue.
//
// Placeholders fiche livre : {title} {author} {formats}
// Placeholders accueil : {n} (nombre de livres)

export interface SeoContent {
  /** Libellé d'attribution sous un résumé repris de Wikipédia */
  summarySource: string;
  bookFaqTitle: string;
  bookFaq: { q: string; a: string }[];
  homeTitle: string;
  homeText: string[];
  homeFaqTitle: string;
  homeFaq: { q: string; a: string }[];
}

export const SEO_CONTENT: Record<Locale, SeoContent> = {
  fr: {
    summarySource: "Résumé : Wikipédia (licence CC BY-SA)",
    bookFaqTitle: "Questions sur ce livre",
    bookFaq: [
      {
        q: "Comment télécharger « {title} » en PDF gratuitement ?",
        a: "Cliquez sur « Télécharger le PDF » sur cette page : « {title} » de {author} se télécharge gratuitement, sans inscription. Formats disponibles : {formats}.",
      },
      {
        q: "Peut-on lire « {title} » en ligne sans le télécharger ?",
        a: "Oui. Le bouton « Lire en ligne » ouvre le livre directement dans votre navigateur, sur ordinateur, tablette ou téléphone, et retient la page où vous vous êtes arrêté.",
      },
      {
        q: "« {title} » est-il libre de droits ?",
        a: "« {title} » de {author} appartient au domaine public : vous pouvez le lire, le télécharger, l'imprimer et le partager librement et légalement.",
      },
    ],
    homeTitle: "Des livres PDF gratuits, légaux et sans inscription",
    homeText: [
      "Ce site est indépendant et il est édité depuis le Maroc. Il réunit près de 10 000 livres, surtout en français et en anglais. Presque tous sont d'auteurs morts depuis plus de 70 ans. Quand nous découvrons qu'un livre est encore protégé, nous le retirons.",
      "Les fiches ne sont pas toutes aussi complètes. Plusieurs centaines ont une vraie présentation : ce que contient le fichier, quel tome c'est, par où commencer. Les autres donnent le titre, l'auteur et le livre, et nous les complétons peu à peu.",
      "Si vous préparez un examen, allez plutôt voir les guides par pays. Chaque réponse du quiz vous renvoie à la page du livre où la vérifier.",
    ],
    homeFaqTitle: "Questions fréquentes",
    homeFaq: [
      {
        q: "Les livres PDF de ce site sont-ils vraiment gratuits ?",
        a: "Oui, tous, et sans compte. Nous suivons la règle européenne : 70 ans après la mort de l'auteur, et du traducteur s'il y en a un. Dans un autre pays, la durée peut être différente.",
      },
      {
        q: "Comment télécharger un livre PDF gratuitement ?",
        a: "Recherchez un titre ou un auteur, ouvrez la fiche du livre puis cliquez sur « Télécharger le PDF ». Vous pouvez aussi le lire directement en ligne ou choisir le format EPUB pour une liseuse.",
      },
      {
        q: "Puis-je lire les livres sur liseuse ou sur téléphone ?",
        a: "Oui. Le format PDF s'ouvre partout ; le format EPUB s'adapte à l'écran des liseuses (Kobo, Kindle via « Envoyer vers Kindle ») et des téléphones. Le lecteur en ligne fonctionne aussi sur mobile.",
      },
    ],
  },
  en: {
    summarySource: "Summary: Wikipedia (CC BY-SA license)",
    bookFaqTitle: "About this book",
    bookFaq: [
      {
        q: "How can I download “{title}” as a free PDF?",
        a: "Click “Download PDF” on this page: “{title}” by {author} downloads for free, no account needed. Available formats: {formats}.",
      },
      {
        q: "Can I read “{title}” online without downloading it?",
        a: "Yes. The “Read online” button opens the book right in your browser on a computer, tablet or phone, and remembers where you stopped.",
      },
      {
        q: "Is “{title}” copyright-free?",
        a: "“{title}” by {author} is in the public domain: you can read, download, print and share it freely and legally.",
      },
    ],
    homeTitle: "Free PDF books: legal, no sign-up",
    homeText: [
      "This is an independent site, run from Morocco. It holds nearly 10,000 books, about 4,200 of them in English. Almost all are by authors who died more than 70 years ago. When we find out that a book is still in copyright, we take it down.",
      "Some pages say more than others. Several hundred books have a proper introduction: what the file contains, which volume it is, where to start. The rest give you the title, the author and the book, and we are filling them in little by little.",
      "Revising for an exam? Try the study guides by country. Every quiz answer points to the page of the book where you can check it.",
    ],
    homeFaqTitle: "Frequently asked questions",
    homeFaq: [
      {
        q: "Are the PDF books on this site really free?",
        a: "Yes, all of them, and you don't need an account. We follow the European rule: 70 years after the death of the author, and of the translator if there is one. The term may be different in your country.",
      },
      {
        q: "How do I download a free PDF book?",
        a: "Search for a title or author, open the book's page and click “Download PDF”. You can also read it online or pick the EPUB format for an e-reader.",
      },
      {
        q: "Can I read the books on an e-reader or phone?",
        a: "Yes. PDF opens everywhere; EPUB adapts to e-readers (Kobo, Kindle via “Send to Kindle”) and phones. The online reader works on mobile too.",
      },
    ],
  },
  ar: {
    summarySource: "الملخص: ويكيبيديا (رخصة CC BY-SA)",
    bookFaqTitle: "أسئلة حول هذا الكتاب",
    bookFaq: [
      {
        q: "كيف أحمّل كتاب «{title}» PDF مجانًا؟",
        a: "اضغط على «تحميل PDF» في هذه الصفحة: يُحمَّل كتاب «{title}» لـ{author} مجانًا ودون تسجيل. الصيغ المتاحة: {formats}.",
      },
      {
        q: "هل يمكن قراءة «{title}» على الإنترنت دون تحميله؟",
        a: "نعم. يفتح زر «اقرأ على الإنترنت» الكتاب مباشرة في المتصفح على الحاسوب أو اللوحي أو الهاتف، ويحفظ الصفحة التي توقفت عندها.",
      },
      {
        q: "هل كتاب «{title}» حر الحقوق؟",
        a: "كتاب «{title}» لـ{author} من الملك العام: يمكنك قراءته وتحميله وطباعته ومشاركته بحرية وبشكل قانوني.",
      },
    ],
    homeTitle: "كتب PDF مجانية وقانونية ودون تسجيل",
    homeText: [
      "هذا موقع مستقل يُدار من المغرب. يضم قرابة 10 000 كتاب، معظمها بالفرنسية والإنجليزية، أما الكتب العربية فلا تزال قليلة جدًا: أقل من عشرة. جميعها تقريبًا لمؤلفين توفوا منذ أكثر من 70 عامًا. وإذا اكتشفنا أن كتابًا ما لا يزال محميًا، نحذفه.",
      "ليست كل الصفحات مكتملة بالقدر نفسه. لأكثر من ألف كتاب تقديم حقيقي، لكنه مكتوب بلغة الكتاب، لا بالعربية. أما الصفحات الأخرى فتعرض العنوان والمؤلف والكتاب، ونكملها شيئًا فشيئًا.",
      "هل تستعد لامتحان؟ اطّلع على مسارات الدراسة حسب البلد. كل إجابة في الاختبار تشير إلى صفحة الكتاب التي يمكنك التحقق منها.",
    ],
    homeFaqTitle: "أسئلة شائعة",
    homeFaq: [
      { q: "هل كتب PDF في هذا الموقع مجانية حقًا؟", a: "نعم، كلها، ودون حساب. نتبع القاعدة الأوروبية: 70 عامًا بعد وفاة المؤلف، والمترجم إن وُجد. وقد تختلف المدة في بلدك." },
      { q: "كيف أحمّل كتاب PDF مجانًا؟", a: "ابحث عن عنوان أو مؤلف، وافتح صفحة الكتاب ثم اضغط على «تحميل PDF». ويمكنك أيضًا قراءته على الإنترنت أو اختيار صيغة EPUB للقارئ الإلكتروني." },
      { q: "هل يمكنني قراءة الكتب على الهاتف أو القارئ الإلكتروني؟", a: "نعم. تفتح صيغة PDF على كل الأجهزة، وتتكيف صيغة EPUB مع شاشات القارئات الإلكترونية والهواتف. ويعمل القارئ على الإنترنت أيضًا على الهاتف." },
    ],
  },
  es: {
    summarySource: "Resumen: Wikipedia (licencia CC BY-SA)",
    bookFaqTitle: "Preguntas sobre este libro",
    bookFaq: [
      { q: "¿Cómo descargar «{title}» en PDF gratis?", a: "Pulsa «Descargar PDF» en esta página: «{title}» de {author} se descarga gratis y sin registro. Formatos disponibles: {formats}." },
      { q: "¿Se puede leer «{title}» en línea sin descargarlo?", a: "Sí. El botón «Leer en línea» abre el libro en tu navegador, en ordenador, tableta o móvil, y recuerda la página donde te quedaste." },
      { q: "¿«{title}» está libre de derechos?", a: "«{title}» de {author} es de dominio público: puedes leerlo, descargarlo, imprimirlo y compartirlo libre y legalmente." },
    ],
    homeTitle: "Libros PDF gratis, legales y sin registro",
    homeText: [
      "Este es un sitio independiente, editado desde Marruecos. Reúne casi 10 000 libros, sobre todo en francés y en inglés; algo más de 300 están en español. Casi todos son de autores fallecidos hace más de 70 años. Cuando descubrimos que un libro sigue protegido, lo retiramos.",
      "No todas las fichas están igual de completas. Varios cientos de libros tienen una presentación de verdad, pero la mayoría son libros en francés o en inglés; en español hay todavía unas treinta. Las demás fichas dan el título, el autor y el libro, y las vamos completando poco a poco.",
      "Si preparas un examen, mira mejor los recorridos de estudio por país. Cada respuesta del test te indica la página del libro donde comprobarla.",
    ],
    homeFaqTitle: "Preguntas frecuentes",
    homeFaq: [
      { q: "¿Los libros PDF de este sitio son realmente gratis?", a: "Sí, todos, y sin crear una cuenta. Seguimos la regla europea: 70 años después de la muerte del autor, y del traductor si lo hay. En tu país el plazo puede ser distinto." },
      { q: "¿Cómo descargar un libro en PDF gratis?", a: "Busca un título o autor, abre la ficha del libro y pulsa «Descargar PDF». También puedes leerlo en línea o elegir el formato EPUB para un lector electrónico." },
      { q: "¿Puedo leer los libros en un lector electrónico o en el móvil?", a: "Sí. El PDF se abre en cualquier dispositivo; el EPUB se adapta a lectores electrónicos y móviles. El lector en línea también funciona en el móvil." },
    ],
  },
  de: {
    summarySource: "Zusammenfassung: Wikipedia (Lizenz CC BY-SA)",
    bookFaqTitle: "Fragen zu diesem Buch",
    bookFaq: [
      { q: "Wie lade ich „{title}“ kostenlos als PDF herunter?", a: "Klicken Sie auf dieser Seite auf „PDF herunterladen“: „{title}“ von {author} ist kostenlos und ohne Anmeldung erhältlich. Verfügbare Formate: {formats}." },
      { q: "Kann ich „{title}“ online lesen, ohne es herunterzuladen?", a: "Ja. Die Schaltfläche „Online lesen“ öffnet das Buch direkt im Browser auf Computer, Tablet oder Handy und merkt sich, wo Sie aufgehört haben." },
      { q: "Ist „{title}“ urheberrechtsfrei?", a: "„{title}“ von {author} ist gemeinfrei: Sie dürfen es frei und legal lesen, herunterladen, ausdrucken und teilen." },
    ],
    homeTitle: "Kostenlose PDF-Bücher – legal und ohne Anmeldung",
    homeText: [
      "Diese Website ist unabhängig und wird von Marokko aus betrieben. Sie enthält fast 10 000 Bücher, vor allem auf Französisch und Englisch; rund 400 sind auf Deutsch. Fast alle stammen von Autoren, die seit mehr als 70 Jahren tot sind. Wenn wir merken, dass ein Buch noch geschützt ist, nehmen wir es herunter.",
      "Nicht alle Seiten sind gleich ausführlich. Mehrere Hundert Bücher haben eine richtige Vorstellung, die meisten davon auf Französisch oder Englisch; auf Deutsch sind es bisher gut vierzig. Die übrigen Seiten nennen Titel und Autor und bieten das Buch an. Wir ergänzen sie nach und nach.",
      "Sie bereiten sich auf eine Prüfung vor? Dann sehen Sie sich die Lernwege nach Ländern an. Jede Antwort im Quiz nennt die Seite im Buch, auf der Sie sie überprüfen können.",
    ],
    homeFaqTitle: "Häufige Fragen",
    homeFaq: [
      { q: "Sind die PDF-Bücher auf dieser Website wirklich kostenlos?", a: "Ja, alle, und ohne Konto. Wir folgen der europäischen Regel: 70 Jahre nach dem Tod des Autors und, falls es einen gibt, des Übersetzers. In Ihrem Land kann die Frist anders sein." },
      { q: "Wie lade ich ein PDF-Buch kostenlos herunter?", a: "Suchen Sie nach Titel oder Autor, öffnen Sie die Buchseite und klicken Sie auf „PDF herunterladen“. Sie können es auch online lesen oder EPUB für einen E-Reader wählen." },
      { q: "Kann ich die Bücher auf einem E-Reader oder Handy lesen?", a: "Ja. PDF öffnet sich überall; EPUB passt sich E-Readern und Handys an. Der Online-Reader funktioniert auch mobil." },
    ],
  },
  it: {
    summarySource: "Riassunto: Wikipedia (licenza CC BY-SA)",
    bookFaqTitle: "Domande su questo libro",
    bookFaq: [
      { q: "Come scaricare «{title}» in PDF gratis?", a: "Clicca su «Scarica PDF» in questa pagina: «{title}» di {author} si scarica gratis e senza registrazione. Formati disponibili: {formats}." },
      { q: "Si può leggere «{title}» online senza scaricarlo?", a: "Sì. Il pulsante «Leggi online» apre il libro nel browser su computer, tablet o telefono e ricorda la pagina in cui ti sei fermato." },
      { q: "«{title}» è libero da diritti?", a: "«{title}» di {author} è di pubblico dominio: puoi leggerlo, scaricarlo, stamparlo e condividerlo liberamente e legalmente." },
    ],
    homeTitle: "Libri PDF gratis, legali e senza registrazione",
    homeText: [
      "Questo è un sito indipendente, curato dal Marocco. Raccoglie quasi 10 000 libri, soprattutto in francese e in inglese; circa 470 sono in italiano. Quasi tutti sono di autori morti da più di 70 anni. Quando scopriamo che un libro è ancora protetto, lo togliamo.",
      "Non tutte le schede sono complete allo stesso modo. In italiano ogni libro ha una presentazione scritta da noi, con le pagine del PDF da cui cominciare. In francese e in inglese ne hanno una diverse centinaia di libri. Le altre schede danno il titolo, l'autore e il libro, e le completiamo poco a poco.",
      "Se prepari un esame, guarda piuttosto i percorsi di studio per paese. Ogni risposta del quiz ti indica la pagina del libro dove verificarla.",
    ],
    homeFaqTitle: "Domande frequenti",
    homeFaq: [
      { q: "I libri PDF di questo sito sono davvero gratis?", a: "Sì, tutti, e senza creare un account. Seguiamo la regola europea: 70 anni dopo la morte dell'autore, e del traduttore se c'è. Nel tuo paese la durata può essere diversa." },
      { q: "Come scaricare un libro PDF gratis?", a: "Cerca un titolo o un autore, apri la scheda del libro e clicca su «Scarica PDF». Puoi anche leggerlo online o scegliere il formato EPUB per un e-reader." },
      { q: "Posso leggere i libri su e-reader o telefono?", a: "Sì. Il PDF si apre ovunque; l'EPUB si adatta a e-reader e telefoni. Il lettore online funziona anche da mobile." },
    ],
  },
  pt: {
    summarySource: "Resumo: Wikipédia (licença CC BY-SA)",
    bookFaqTitle: "Perguntas sobre este livro",
    bookFaq: [
      { q: "Como baixar «{title}» em PDF grátis?", a: "Clique em «Baixar PDF» nesta página: «{title}» de {author} é baixado gratuitamente e sem cadastro. Formatos disponíveis: {formats}." },
      { q: "É possível ler «{title}» online sem baixar?", a: "Sim. O botão «Ler online» abre o livro no navegador, no computador, tablet ou celular, e lembra a página onde você parou." },
      { q: "«{title}» é livre de direitos autorais?", a: "«{title}» de {author} está em domínio público: você pode lê-lo, baixá-lo, imprimi-lo e compartilhá-lo livre e legalmente." },
    ],
    homeTitle: "Livros em PDF grátis, legais e sem cadastro",
    homeText: [
      "Este é um site independente, editado a partir do Marrocos. Reúne quase 10 000 livros, sobretudo em francês e em inglês; cerca de 240 estão em português. Quase todos são de autores falecidos há mais de 70 anos. Quando descobrimos que um livro ainda está protegido, nós o retiramos.",
      "Nem todas as páginas estão igualmente completas. Várias centenas de livros têm uma apresentação de verdade, mas a maioria são livros em francês ou em inglês; em português há, por enquanto, umas vinte. As outras páginas dão o título, o autor e o livro, e vamos completando aos poucos.",
      "Se você está se preparando para uma prova, veja antes os percursos de estudo por país. Cada resposta do quiz indica a página do livro onde conferi-la.",
    ],
    homeFaqTitle: "Perguntas frequentes",
    homeFaq: [
      { q: "Os livros em PDF deste site são mesmo grátis?", a: "Sim, todos, e sem criar conta. Seguimos a regra europeia: 70 anos após a morte do autor, e do tradutor, se houver. No seu país o prazo pode ser diferente." },
      { q: "Como baixar um livro em PDF grátis?", a: "Pesquise um título ou autor, abra a página do livro e clique em «Baixar PDF». Também pode lê-lo online ou escolher o formato EPUB para um leitor digital." },
      { q: "Posso ler os livros num leitor digital ou no celular?", a: "Sim. O PDF abre em qualquer aparelho; o EPUB se adapta a leitores digitais e celulares. O leitor online também funciona no celular." },
    ],
  },
  nl: {
    summarySource: "Samenvatting: Wikipedia (licentie CC BY-SA)",
    bookFaqTitle: "Vragen over dit boek",
    bookFaq: [
      { q: "Hoe download ik ‘{title}’ gratis als PDF?", a: "Klik op deze pagina op ‘PDF downloaden’: ‘{title}’ van {author} is gratis en zonder account te downloaden. Beschikbare formaten: {formats}." },
      { q: "Kan ik ‘{title}’ online lezen zonder te downloaden?", a: "Ja. De knop ‘Online lezen’ opent het boek direct in je browser op computer, tablet of telefoon en onthoudt waar je gebleven was." },
      { q: "Is ‘{title}’ rechtenvrij?", a: "‘{title}’ van {author} behoort tot het publieke domein: je mag het vrij en legaal lezen, downloaden, printen en delen." },
    ],
    homeTitle: "Gratis PDF-boeken, legaal en zonder account",
    homeText: [
      "Dit is een onafhankelijke site, gemaakt vanuit Marokko. Je vindt er bijna 10 000 boeken, vooral in het Frans en het Engels; ongeveer 275 zijn in het Nederlands. Bijna alle boeken zijn van schrijvers die meer dan 70 jaar geleden zijn overleden. Ontdekken we dat een boek nog beschermd is, dan halen we het weg.",
      "Niet elke pagina is even volledig. Een paar honderd boeken hebben een echte inleiding, maar de meeste daarvan zijn Frans of Engels; in het Nederlands zijn het er nog maar enkele. De andere pagina's geven de titel, de schrijver en het boek, en we vullen ze beetje bij beetje aan.",
      "Bereid je een examen voor? Bekijk dan de leerroutes per land. Elk antwoord van de quiz verwijst naar de pagina in het boek waar je het kunt nakijken.",
    ],
    homeFaqTitle: "Veelgestelde vragen",
    homeFaq: [
      { q: "Zijn de PDF-boeken op deze site echt gratis?", a: "Ja, allemaal, en zonder account. We volgen de Europese regel: 70 jaar na de dood van de schrijver, en van de vertaler als die er is. In jouw land kan de termijn anders zijn." },
      { q: "Hoe download ik gratis een PDF-boek?", a: "Zoek een titel of auteur, open de boekpagina en klik op ‘PDF downloaden’. Je kunt het ook online lezen of EPUB kiezen voor een e-reader." },
      { q: "Kan ik de boeken op een e-reader of telefoon lezen?", a: "Ja. PDF opent overal; EPUB past zich aan e-readers en telefoons aan. De online lezer werkt ook op mobiel." },
    ],
  },
  ru: {
    summarySource: "Краткое содержание: Википедия (лицензия CC BY-SA)",
    bookFaqTitle: "Вопросы об этой книге",
    bookFaq: [
      { q: "Как бесплатно скачать «{title}» в PDF?", a: "Нажмите «Скачать PDF» на этой странице: книга «{title}» ({author}) скачивается бесплатно и без регистрации. Доступные форматы: {formats}." },
      { q: "Можно ли читать «{title}» онлайн без скачивания?", a: "Да. Кнопка «Читать онлайн» открывает книгу прямо в браузере на компьютере, планшете или телефоне и запоминает, где вы остановились." },
      { q: "Свободна ли книга «{title}» от авторских прав?", a: "Книга «{title}» ({author}) находится в общественном достоянии: её можно свободно и законно читать, скачивать, печатать и распространять." },
    ],
    homeTitle: "Бесплатные книги в PDF — законно и без регистрации",
    homeText: [
      "Это независимый сайт, который ведётся из Марокко. Здесь почти 10 000 книг, в основном на французском и английском; книг на русском пока нет, на русский переведён только сам сайт. Почти все авторы умерли более 70 лет назад. Если мы узнаём, что книга ещё охраняется авторским правом, мы её убираем.",
      "Страницы заполнены по-разному. Более чем у тысячи книг есть настоящее описание, но оно написано на языке книги, а не по-русски. На остальных страницах указаны название и автор и доступна сама книга; мы дополняем их постепенно.",
      "Готовитесь к экзамену? Посмотрите учебные маршруты по странам. Каждый ответ в тесте указывает страницу книги, где его можно проверить.",
    ],
    homeFaqTitle: "Частые вопросы",
    homeFaq: [
      { q: "Книги в PDF на этом сайте действительно бесплатны?", a: "Да, все, и без регистрации. Мы следуем европейскому правилу: 70 лет после смерти автора и переводчика, если он есть. В вашей стране срок может быть другим." },
      { q: "Как бесплатно скачать книгу в PDF?", a: "Найдите название или автора, откройте страницу книги и нажмите «Скачать PDF». Также можно читать онлайн или выбрать формат EPUB для электронной книги." },
      { q: "Можно ли читать книги на электронной книге или телефоне?", a: "Да. PDF открывается на любом устройстве, EPUB подстраивается под экраны электронных книг и телефонов. Онлайн-читалка тоже работает на телефоне." },
    ],
  },
  tr: {
    summarySource: "Özet: Vikipedi (CC BY-SA lisansı)",
    bookFaqTitle: "Bu kitap hakkında sorular",
    bookFaq: [
      { q: "“{title}” ücretsiz PDF olarak nasıl indirilir?", a: "Bu sayfadaki “PDF indir” düğmesine tıklayın: {author} imzalı “{title}” ücretsiz ve kayıt olmadan indirilir. Mevcut biçimler: {formats}." },
      { q: "“{title}” indirmeden çevrimiçi okunabilir mi?", a: "Evet. “Çevrimiçi oku” düğmesi kitabı bilgisayar, tablet veya telefonda doğrudan tarayıcıda açar ve kaldığınız sayfayı hatırlar." },
      { q: "“{title}” telif hakkından muaf mı?", a: "{author} imzalı “{title}” kamu malıdır: onu özgürce ve yasal olarak okuyabilir, indirebilir, yazdırabilir ve paylaşabilirsiniz." },
    ],
    homeTitle: "Ücretsiz PDF kitaplar: yasal ve kayıtsız",
    homeText: [
      "Bu, Fas'tan yürütülen bağımsız bir sitedir. Çoğu Fransızca ve İngilizce olmak üzere yaklaşık 10 000 kitap içerir; henüz Türkçe kitap yok, yalnızca sitenin kendisi Türkçedir. Kitapların neredeyse tamamı, 70 yıldan uzun süre önce ölmüş yazarlara aittir. Bir kitabın hâlâ telif korumasında olduğunu öğrenirsek onu kaldırırız.",
      "Her sayfa aynı ölçüde ayrıntılı değil. Binden fazla kitabın gerçek bir tanıtımı var, ama bu tanıtım Türkçe değil, kitabın kendi dilinde. Diğer sayfalarda kitabın adı, yazarı ve kendisi bulunur; onları yavaş yavaş tamamlıyoruz.",
      "Sınava mı hazırlanıyorsunuz? Ülkelere göre çalışma rehberlerine bakın. Testteki her yanıt, onu kontrol edebileceğiniz kitap sayfasını gösterir.",
    ],
    homeFaqTitle: "Sık sorulan sorular",
    homeFaq: [
      { q: "Bu sitedeki PDF kitaplar gerçekten ücretsiz mi?", a: "Evet, hepsi, üstelik hesap açmadan. Avrupa kuralını izliyoruz: yazarın ve varsa çevirmenin ölümünden sonra 70 yıl. Ülkenizde bu süre farklı olabilir." },
      { q: "Ücretsiz PDF kitap nasıl indirilir?", a: "Bir başlık veya yazar arayın, kitap sayfasını açın ve “PDF indir”e tıklayın. Kitabı çevrimiçi de okuyabilir veya e-okuyucu için EPUB biçimini seçebilirsiniz." },
      { q: "Kitapları e-okuyucuda veya telefonda okuyabilir miyim?", a: "Evet. PDF her cihazda açılır; EPUB e-okuyuculara ve telefonlara uyum sağlar. Çevrimiçi okuyucu mobilde de çalışır." },
    ],
  },
  zh: {
    summarySource: "简介：维基百科（CC BY-SA 许可）",
    bookFaqTitle: "关于本书的问题",
    bookFaq: [
      { q: "如何免费下载《{title}》PDF？", a: "点击本页的“下载PDF”：{author}的《{title}》可免费下载，无需注册。可用格式：{formats}。" },
      { q: "可以不下载直接在线阅读《{title}》吗？", a: "可以。“在线阅读”按钮会在电脑、平板或手机的浏览器中直接打开本书，并记住您读到的页面。" },
      { q: "《{title}》是否没有版权限制？", a: "{author}的《{title}》属于公有领域：您可以自由、合法地阅读、下载、打印和分享。" },
    ],
    homeTitle: "免费PDF图书：合法、无需注册",
    homeText: [
      "这是一个在摩洛哥运营的独立网站，收录近10 000本书，以法语和英语为主；目前还没有中文书，只有网站界面是中文。几乎所有作者都已去世70年以上。如果发现某本书仍受版权保护，我们会将其下架。",
      "各页面的详细程度不同。一千多本书有真正的介绍，但用的是该书的语言，而不是中文。其他页面只有书名、作者和图书本身，我们会逐步补充。",
      "正在准备考试？请查看按国家分类的学习指南。测验的每个答案都标明书中的页码，方便您核对。",
    ],
    homeFaqTitle: "常见问题",
    homeFaq: [
      { q: "本站的PDF图书真的免费吗？", a: "是的，全部免费，也无需账号。我们遵循欧洲的规则：作者去世后满70年；如有译者，也须满70年。您所在国家的期限可能不同。" },
      { q: "如何免费下载PDF图书？", a: "搜索书名或作者，打开图书页面并点击“下载PDF”。也可以在线阅读，或为电子阅读器选择EPUB格式。" },
      { q: "可以在电子阅读器或手机上阅读吗？", a: "可以。PDF在任何设备上都能打开；EPUB会适配电子阅读器和手机屏幕。在线阅读器也支持手机。" },
    ],
  },
  ja: {
    summarySource: "あらすじ：ウィキペディア（CC BY-SA ライセンス）",
    bookFaqTitle: "この本についての質問",
    bookFaq: [
      { q: "『{title}』をPDFで無料ダウンロードするには？", a: "このページの「PDFをダウンロード」をクリックしてください。{author}の『{title}』は無料・登録不要でダウンロードできます。利用できる形式：{formats}。" },
      { q: "『{title}』はダウンロードせずにオンラインで読めますか？", a: "はい。「オンラインで読む」ボタンで、パソコン・タブレット・スマートフォンのブラウザで直接開けます。読んだページも記憶されます。" },
      { q: "『{title}』は著作権フリーですか？", a: "{author}の『{title}』はパブリックドメインです。自由かつ合法的に読み、ダウンロードし、印刷し、共有できます。" },
    ],
    homeTitle: "無料のPDF本：合法・登録不要",
    homeText: [
      "モロッコから運営している独立系のサイトです。約1万冊を収録していますが、ほとんどがフランス語と英語の本です。日本語の本はまだなく、日本語に対応しているのはサイトの表示だけです。著者のほぼ全員が、没後70年以上たっています。まだ著作権で保護されている本だとわかった場合は、公開を取りやめます。",
      "ページの充実度には差があります。1000冊以上の本にきちんとした紹介文がありますが、日本語ではなく、その本の言語で書かれています。そのほかのページには書名、著者名、本そのものを載せており、少しずつ書き足しています。",
      "試験の準備中ですか？国別の学習ガイドをご覧ください。クイズの答えには、本のどのページで確かめられるかが示されています。",
    ],
    homeFaqTitle: "よくある質問",
    homeFaq: [
      { q: "このサイトのPDF本は本当に無料ですか？", a: "はい、すべて無料で、アカウントも不要です。ヨーロッパの基準に従い、著者（翻訳者がいる場合は翻訳者も）の没後70年を目安にしています。お住まいの国では期間が異なる場合があります。" },
      { q: "PDF本を無料でダウンロードするには？", a: "書名または著者名で検索し、本のページを開いて「PDFをダウンロード」をクリックしてください。オンラインで読んだり、電子書籍リーダー用にEPUB形式を選んだりもできます。" },
      { q: "電子書籍リーダーやスマートフォンで読めますか？", a: "はい。PDFはどの端末でも開け、EPUBは電子書籍リーダーやスマートフォンの画面に合わせて表示されます。オンラインリーダーもスマートフォンに対応しています。" },
    ],
  },
};

export function seoContent(locale: Locale): SeoContent {
  return SEO_CONTENT[locale];
}

/** Remplace {clé} par sa valeur. */
export function fill(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}
