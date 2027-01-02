// Textes turcs de la page /preparer et de la section « Au programme » de l'accueil.
import type { ProgrammesLanguage } from "./study-programmes-i18n";

export const TR: ProgrammesLanguage = {
  ui: {
    metaTitle: (n) => `Edebiyat sınavına hazırlık: ${n} ülkenin okuma listeleri`,
    metaDescription: (n) => `${n} ülkenin edebiyat okuma listeleri, her listenin kaynağı, ücretsiz çalışma rotaları ve çevrim içi okunabilen kamu malı kitaplar.`,
    crumb: "Sınava hazırlık",
    eyebrow: "Ücretsiz çalışma, kayıt gerekmez",
    h1: "Edebiyat sınavıma hazırlanıyorum",
    lead: "Ülkenizi ve düzeyinizi, ardından listenizdeki eseri seçin. Kamu malı her kitapta çalışma rotası, metnin tamamını kendi hızınızda okumanıza yardım eder, anlayıp anlamadığınızı sınar ve sizi sınava hazırlar. Testteki her yanıt ve her alıntı, burada ücretsiz okuyabileceğiniz kitabın tam sayfasına götürür.",
    count: (n) => `Yayında ${n} tam çalışma rotası var, yenileri hazırlanıyor.`,
    toc: "Programlar",
    source: "Listenin kaynağı:",
    study: "Bu kitaba çalış",
    read: "Kitabı oku",
    soon: "Çalışma rotası yakında",
    protectedWork: "Koruma altında: kendi baskınızdan okuyun",
    outro: "Eser listeleri yıldan yıla değişir: her zaman okulunuzun listesini kontrol edin. Eksik bir eser mi var ya da bir liste mi değişti?",
    outroLink: "Bize yazın",
    sep: ": ",
  },
  inLanguage: {
    fr: "Fransızca",
    en: "İngilizce",
    pt: "Portekizce",
    de: "Almanca",
    it: "İtalyanca",
    es: "İspanyolca",
  },
  home: {
    eyebrow: "Okuma listeleri",
    title: "Edebiyat derslerinizin kitapları",
    lead: "Bir ülke seçin, eseri açın ve tamamını okuyun. Çalışma rotası hazırsa, kitabın sayfasını gösteren bir testle tekrar yapın.",
    study: "Çalış",
    soon: "Çalışma rotası yakında",
    read: "Kitabı oku",
    report: "Bir listede hata mı var ya da şikâyetiniz mi var?",
    reportLink: "Bize bildirin",
    reportSubject: "Şikâyet: Okuma listeleri bölümü",
    countries: "Ülke",
    levels: "Düzey",
    stages: { all: "Tüm düzeyler", college: "Ortaokul", lycee: "Lise", universite: "Üniversite" },
    source: "Kaynak:",
    unsourced: "Fikir veren seçki: okulunuzun listesini kontrol edin.",
    live: "{country}: {total} eserden {shown} tanesi gösteriliyor",
    more: "Programın tamamı: {country}",
    shown: "{total} eserden {shown} tanesi",
  },
  texts: {
    "bac-france-2027": {
      country: "Fransa",
      title: "Bac de français 2027",
      level: "Lisenin sondan bir önceki yılı, genel ve teknolojik bölümler",
      intro:
        "Erken yapılan Fransızca sınavının programında dört temaya ayrılmış on iki eser var. Bu kitapların çalışma rotaları, sınav gibi Fransızcadır.",
    },
    "college-france": {
      country: "Fransa",
      title: "Collège: sık okunan klasikler",
      level: "11-15 yaş",
      intro:
        "Fransız ortaokulunda zorunlu bir liste yoktur: program temaları belirler, kitapları öğretmen seçer. Burada derste sık okunan, kamu malı klasikler tam metin olarak ve Fransızca yer alıyor.",
    },
    "college-maroc": {
      country: "Fas",
      title: "Collège: masallar, tiyatro ve öyküler",
      level: "Ortaokulun üç yılı",
      intro:
        "Fas ortaokulunda tek bir kitap listesi yoktur: Fransızca daha çok ders kitaplarıyla öğrenilir. Kamu malı olan bu metinler işlenen türlere (tiyatro, öykü) uygundur ve liseye hazırlar.",
    },
    "maroc-tronc-commun": {
      country: "Fas",
      title: "Tronc commun",
      level: "Fas lisesinin birinci yılı",
      intro:
        "Birinci yılın Fransızca eserleri: 19. yüzyıldan gerçekçi veya fantastik öyküler ve Molière'in bir komedisi. Metinler kısadır; özet çıkarma ve parça inceleme alıştırmaları için uygundur.",
    },
    "maroc-1-bac": {
      country: "Fas",
      title: "Bakalorya 1. yıl",
      level: "Fas lisesi, bölgesel Fransızca sınavı",
      intro:
        "Bölgesel sınavda üç eserin tamamından sorumlu olunur. Bunlardan yalnızca biri kamu malıdır ve burada tam metin olarak bulunur: Victor Hugo'nun ölüm cezasına karşı yazdığı metin.",
    },
    "maroc-2-bac": {
      country: "Fas",
      title: "Bakalorya 2. yıl",
      level: "Fas lisesi",
      intro:
        "Bakaloryanın ikinci yılında öğrenciler Aydınlanma döneminden felsefi bir öykü, büyük bir gerçekçi roman ve çağdaş bir Fas metni okur.",
    },
    "universite-maroc": {
      country: "Fas",
      title: "Üniversite: Fransız dili ve edebiyatı",
      level: "Lisans, edebiyat fakülteleri",
      intro:
        "Üniversitede ulusal bir liste yoktur: eserleri öğretim üyesi seçer. Fikir vermesi için, lisans programlarında sık anılan büyük 19. yüzyıl romanlarını tam metin olarak sunuyoruz.",
    },
    "gcse-english-literature": {
      country: "Birleşik Krallık",
      title: "GCSE English Literature",
      level: "14-16 yaş, AQA 19. yüzyıl romanları listesi",
      intro:
        "AQA'nın GCSE sınavı için yedi kitaplık bir listeden bir 19. yüzyıl romanı okunur. Hepsi kamu malıdır. Çalışma rotaları, sınav gibi İngilizcedir.",
    },
    "a-level-french": {
      country: "Birleşik Krallık",
      title: "A-level French: Fransız edebiyatı",
      level: "16-18 yaş, yabancı dil olarak Fransızca",
      intro:
        "Burada Fransız eserleri Fransızca okunur: sınav listesinden (AQA veya Edexcel) iki metin ya da bir metin ve bir film. Kamu malı metinleri Fransızca çalışma rotasıyla, ayrıca hâlâ koruma altında olan birkaç eseri burada bulabilirsiniz.",
      sourceLabel: "A-level French eser listesi, AQA (İngilizce)",
    },
    "leaving-cert-irlande": {
      country: "İrlanda",
      title: "Leaving Certificate English 2027",
      level: "İrlanda ortaöğretiminin son yılı",
      intro:
        "Bir eser tek başına incelenir, üç eser de birbiriyle karşılaştırılır. Burada 2027 listesinden İngilizce tam metni bulunan eserler var.",
      sourceLabel: "Prescribed Material for the Leaving Certificate English Examination 2027 (İngilizce)",
    },
    "portugal-10-ano": {
      country: "Portekiz",
      title: "Português: 10.º ano",
      level: "Lisenin birinci yılı",
      intro:
        "10. sınıf okuma listesinde Camões'in destanı yer alır; burada Portekizce okuyabilirsiniz.",
      sourceLabel: "Aprendizagens Essenciais, Português 10.º ano (DGE, Mart 2026, Portekizce)",
    },
    "portugal-11-ano": {
      country: "Portekiz",
      title: "Português: 11.º ano",
      level: "Lisenin ikinci yılı",
      intro:
        "19. yüzyıldan tiyatro, roman ve şiir. Bazı yazarlarda sınıf üç eserden birini seçer.",
      sourceLabel: "Aprendizagens Essenciais, Português 11.º ano (DGE, Mart 2026, Portekizce)",
    },
    "abitur-allemagne": {
      country: "Almanya",
      title: "Abitur Deutsch 2026-2028",
      level: "Lise sonu, birkaç eyaletin ortak eserleri",
      intro:
        "2026-2028 Abitur sınavının ortak eserleri Kleist'ın bir komedisi ile Jenny Erpenbeck'in bir romanıdır. Komedi kamu malıdır ve burada Almanca yer alır. Bu baskıda, sınavda da istenen ve “Variant” adıyla bilinen on ikinci sahne metni yoktur: onu okul baskınızdan okuyun.",
      sourceLabel: "Bavyera Eğitim Bakanlığının ortak eserlerle ilgili yazısı",
    },
    "italie-licei": {
      country: "İtalya",
      title: "Liceo: lettere italiane",
      level: "İtalyan lisesi",
      intro:
        "İtalya'nın liseler için ulusal yönergesi ilk iki yılda Manzoni'nin I promessi sposi romanını, son üç yılda Dante'nin Commedia'sını öngörür. İki eser de burada İtalyanca bulunur.",
      sourceLabel: "Indicazioni nazionali, D.M. 211, 2010 (İtalyanca)",
    },
    "espagne-pau-catalogne-2027": {
      country: "İspanya",
      title: "PAU 2027, Literatura castellana (Katalonya)",
      level: "Bachillerato sonu, üniversiteye giriş",
      intro:
        "Katalonya, İspanyol edebiyatı sınavının okuma listesini her yıl yayımlar. 2027'de Fuenteovejuna ve Romancero gitano, La vida es sueño ile Luces de bohemia'nın yerini aldı. Altı eserin beşi için burada İspanyolca bir çalışma rotası var.",
      sourceLabel: "PAU 2027 okuma listesi, Generalitat de Catalunya (PDF, Katalanca)",
    },
    "espagne-pau-baleares-2027": {
      country: "İspanya",
      title: "PAU 2027, Lengua Castellana y Literatura II (Balear Adaları)",
      level: "Bachillerato sonu, üniversiteye giriş",
      intro:
        "Balear Adaları Üniversitesi ortak İspanyolca sınavı için eserler önerir. Listede Machado, Salinas, Lorca, Cernuda, Figuera ve González'in şiirleri de var.",
      sourceLabel: "önerilen eserler PAU 2027, Universitat de les Illes Balears (PDF, İspanyolca)",
    },
    "espagne-pau-pays-basque-2027": {
      country: "İspanya",
      title: "PAU 2027, Lengua Castellana y Literatura II (Bask Bölgesi)",
      level: "Bachillerato sonu, üniversiteye giriş",
      intro:
        "Bask Bölgesi'nde üç eser zorunludur: bir roman, bir oyun ve bir şiir seçkisi. Sınavda üç eserden ikisi sorulur.",
      sourceLabel: "PAU 2027 sınav tanıtımı, Bask Bölgesi Üniversitesi (PDF, İspanyolca)",
    },
    "espagne-pau-canaries-2027": {
      country: "İspanya",
      title: "PAU 2027, Lengua Castellana y Literatura II (Kanarya Adaları)",
      level: "Bachillerato sonu, üniversiteye giriş",
      intro:
        "Kanarya Adaları'nın resmî antolojisi her tür ve dönem için birkaç eser önerir. Burada en bilinenleri var. Hangilerini okuyacağınızı okulunuz belirler.",
      sourceLabel: "Antología literaria PAU 2027, Gobierno de Canarias (PDF, İspanyolca)",
    },
    "espagne-bachibac-2027": {
      country: "İspanya",
      title: "Bachibac 2027 ve 2028: Fransız edebiyatı",
      level: "Bachillerato sonu, İspanyol-Fransız çift diploması",
      intro:
        "Bachibac'ta Fransız edebiyatı Fransızca okunur. Devlet, 2027 ve 2028 için kimlik temasını ve yakın dönemden iki romanı belirledi. Bu romanlar hâlâ koruma altında olduğu için burada sunulamıyor.",
      sourceLabel: "17 Temmuz 2026 tarihli karar, Boletín Oficial del Estado (PDF, İspanyolca)",
    },
    "malte-am-italien-2027": {
      country: "Malta",
      title: "MATSEC Advanced, İtalyanca 2027",
      level: "Ortaöğretim sonu",
      intro:
        "İleri düzey İtalyanca sınavı, Dante'den Pirandello'ya uzanan bir metin seçkisine dayanır. Anılan eserlerden üçü burada tam metin olarak bulunur: hazırlanacak kantoları, şiirleri ve parçaları program belirtir.",
      sourceLabel: "AM Italian 2027 programı, Malta Üniversitesi (PDF, İngilizce ve İtalyanca)",
    },
    "australie-vce-2027": {
      country: "Avustralya",
      title: "VCE 2027, English ve Literature (Victoria)",
      level: "Lisenin son yılı (Year 12)",
      intro:
        "Bunlar Victoria eyaletinin listeleridir; her okul bu listelerden seçim yapar. Avustralya'nın diğer eyaletlerinin kendi listeleri vardır. Burada kamu malı metinleri İngilizce bulabilirsiniz; yeni metinler koruma altında olduğundan yer almıyor.",
      sourceLabel: "VCE Literature Text List 2027, VCAA (Word belgesi, İngilizce)",
    },
    "afrique-ouest-wassce-2030": {
      country: "Batı Afrika",
      title: "WASSCE 2026-2030, Literature-in-English",
      level: "Nijerya, Gana, Sierra Leone, Gambiya ve Liberya",
      intro:
        "Batı Afrika Sınav Konseyinin (WAEC) tek bir listesi bu beş ülkede geçerlidir. Shakespeare'in oyunu kamu malıdır; diğer metinlerin çoğu koruma altındadır.",
      sourceLabel: "resmî WAEC listesi 2026-2030 (PDF, İngilizce)",
    },
    "ecosse-english-2026": {
      country: "Birleşik Krallık",
      title: "İskoçya: National 5 ve Higher English",
      level: "Ortaöğretim sonu, İskoç metinleri",
      intro:
        "İskoçya'nın, 2026'dan itibaren yapılan sınavlar için yenilenen kendi İskoç metinleri listesi var. Stevenson'ın romanı her iki düzeyde de yer alıyor.",
      sourceLabel: "Scottish texts for National 5 and Higher English (PDF, İngilizce)",
    },
    "etats-unis-ap-literature": {
      country: "Amerika Birleşik Devletleri",
      title: "AP English Literature",
      level: "Amerikan lisesinin sonu",
      intro:
        "Fikir vermek için hazırlanmış seçki: ABD'de ulusal bir liste yoktur ve AP sınavı eser seçimini serbest bırakır. Burada sorularda sık önerilen, kamu malı İngilizce klasikler var. Önce öğretmeninizin listesine bakın.",
      sourceLabel: "AP Literature Reading List, PrepScholar (hazırlık sitesi, resmî değil, İngilizce)",
    },
    "canada-cegep-quebec": {
      country: "Kanada",
      title: "Québec'te Cégep: Fransızca ve edebiyat",
      level: "Ortaöğretimden sonra, ortak Fransızca dersleri",
      intro:
        "Fikir vermek için hazırlanmış seçki: cégep'te her öğretmen dersinin eserlerini kendisi seçer. Burada kamu malı Fransız klasikleri ve Québec'ten bir roman, Fransızca olarak yer alıyor. Dersinizin programına bakın.",
    },
    "bresil-fuvest": {
      country: "Brezilya",
      title: "Fuvest: zorunlu eserler",
      level: "São Paulo Üniversitesi giriş sınavı",
      intro:
        "Fuvest zorunlu eserlerini birkaç yıl önceden duyurur. Listelerde Machado de Assis'in kamu malı iki romanı var ve burada Portekizce okunabilir. Bu listelerdeki daha yeni eserler koruma altında olduğundan yer almıyor.",
      sourceLabel: "listelerin duyurusu, Jornal da USP (Portekizce)",
    },
    "pologne-matura": {
      country: "Polonya",
      title: "Matura, język polski: yabancı eserler",
      level: "Polonya ortaöğretiminin sonu",
      intro:
        "Matura sınavının zorunlu eserleri çoğunlukla Lehçedir ve bunlar henüz bizde yok. Burada listedeki yabancı eserlerden bu sitede bulunanlar Fransızca veya İngilizce yer alıyor. Polonya'da bunlar çeviriden okunur.",
      sourceLabel: "resmî sınav kılavuzu, CKE (PDF, Lehçe)",
    },
    "suisse-maturite-professionnelle": {
      country: "İsviçre",
      title: "Meslek maturası: federal Fransızca sınavı",
      level: "Federal meslek maturası sınavı",
      intro:
        "Resmî listede onlarca eser var ve aday kendisi seçer. Burada bu sitede çalışabileceğiniz eserler ile hâlâ koruma altında olan bir 20. yüzyıl oyunu var. Listenin tamamı ve kurallar bağlantıda.",
      sourceLabel: "resmî edebî eserler listesi, SEFRI (PDF, Fransızca)",
    },
    "senegal-terminale": {
      country: "Senegal",
      title: "Son sınıfta Fransızca",
      level: "Lisenin son yılı, L ve S bölümleri",
      intro:
        "Sınıf, her tür için listeden bir Fransız ve bir Afrika eseri okur. Kamu malı Fransız eserlerinin burada çalışma rotası var. Afrika eserleri hâlâ koruma altında: onları kendi baskınızdan okuyun.",
      sourceLabel: "son sınıf Fransızca programı, Office du bac (PDF, Fransızca)",
    },
    "cambridge-o-level-2027": {
      country: "Uluslararası",
      title: "Cambridge O Level: Literature in English (2010)",
      level: "2027 sınavı, yaklaşık 16 yaş",
      intro:
        "Bu sınava birçok ülkede girilir. Her okul metinlerini listeden seçer. Burada 2027 listesindeki kamu malı üç klasik ile hâlâ koruma altında olan birkaç eser var.",
      sourceLabel: "2027 programı, Cambridge International (PDF, İngilizce)",
    },
    "cambridge-a-level-2027": {
      country: "Uluslararası",
      title: "Cambridge International AS & A Level: Literature in English (9695)",
      level: "2027 ve 2028 sınavları, ortaöğretim sonu",
      intro:
        "Her okul metinlerini resmî listeden seçer; listede Shakespeare, Chaucer, George Eliot ve Thomas Hardy de var. Biz, 1900 öncesi eserlerden biri olan Mansfield Park ile başlıyoruz.",
      sourceLabel: "2027-2028 programı, Cambridge International (PDF, İngilizce)",
    },
  },
  notes: {
    Roman: "Roman",
    "Court roman": "Kısa roman",
    "Roman réaliste": "Gerçekçi roman",
    "Roman naturaliste": "Doğalcı roman",
    "Roman du Québec": "Québec romanı",
    "Roman, au choix": "Roman, seçmeli",
    "Roman à thèse contre la peine de mort": "Ölüm cezasına karşı roman",
    "Roman : étudié en édition bilingue": "Orta Çağ romanı, iki dilli baskıdan okunur",
    "Roman, voie générale : dévoiler les rouages de la société": "Roman, genel bölüm: toplumun işleyişini göstermek",
    "Roman, voie technologique : anatomie des passions": "Roman, teknolojik bölüm: tutkuların anatomisi",
    Théâtre: "Tiyatro",
    "Théâtre : la farce": "Tiyatro: fars",
    "Théâtre : la comédie": "Tiyatro: komedi",
    "Théâtre : mensonge et comédie": "Tiyatro: yalan ve komedi",
    "Théâtre : les jeux du cœur et de la parole": "Tiyatro: kalbin ve sözün oyunları",
    "Théâtre, traduction de F. Storr": "Tiyatro, F. Storr çevirisi",
    "Théâtre, dans le tome 1 du Teatro selecto": "Tiyatro, Teatro selecto 1. ciltte",
    Comédie: "Komedi",
    "Comédie-ballet": "Bale-komedi",
    "Drame, lecture intégrale": "Dram, tamamı okunur",
    Poésie: "Şiir",
    "Poésie : émancipations créatrices": "Şiir: yaratıcı özgürleşmeler",
    "Poésie : quatre sonnets à choisir": "Şiir: seçmeli dört sone",
    "Épopée : les réflexions du poète": "Destan: şairin düşünceleri",
    "Littérature d'idées : défendre et entretenir la liberté": "Düşünce edebiyatı: özgürlüğü savunmak ve yaşatmak",
    "Littérature d'idées : le goût de la science": "Düşünce edebiyatı: bilim zevki",
    "Littérature d'idées : la découverte d'un nouvel univers": "Düşünce edebiyatı: yeni bir dünyanın keşfi",
    "Poésie : dix poèmes de la liste, sept dans notre parcours": "Şiir: listeden on şiir, yedisi bizim rotamızda",
    "Conte philosophique": "Felsefi öykü",
    "Récits et morales": "Öyküler ve dersleri",
    "Récit et morale": "Öykü ve dersi",
    "Récit contre l'injustice": "Adaletsizliğe karşı anlatı",
    "Nouvelle réaliste": "Gerçekçi öykü",
    "Nouvelle réaliste, dans les Contes de la Bécasse": "Gerçekçi öykü, Contes de la Bécasse içinde",
    "Nouvelle réaliste, dans le recueil Miss Harriet": "Gerçekçi öykü, Miss Harriet kitabında",
    "Nouvelle fantastique": "Fantastik öykü",
    "Nouvelle fantastique, dans Romans et contes": "Fantastik öykü, Romans et contes içinde",
    "Étude seule ou comparée": "Tek başına veya karşılaştırmalı",
    "Étude comparée": "Karşılaştırmalı",
    English: "English",
    Literature: "Literature",
    "Literature, traduction de F. Storr": "Literature, F. Storr çevirisi",
    "Literature, nouvelle du recueil The Wife": "Literature, The Wife kitabından öykü",
    "Chapitres choisis": "Seçilmiş bölümler",
    "Poèmes choisis": "Seçilmiş şiirler",
    "Extraits des chapitres I, VIII et XXI": "I, VIII ve XXI. bölümlerden parçalar",
    "Chants I, III, V, XXVI et XXXIII, en partie": "I, III, V, XXVI ve XXXIII. kantolar, kısmen",
    "L'infinito, A Silvia, Il sabato del villaggio": "L'infinito, A Silvia, Il sabato del villaggio",
    "Annoncé pour la Fuvest 2029": "Fuvest 2029 için duyuruldu",
    "Annoncé pour les listes suivantes, année à vérifier auprès de la Fuvest": "Sonraki listeler için duyuruldu; yılı Fuvest'ten doğrulayın",
    "Niveau de base": "Temel düzey",
    "AQA et Edexcel": "AQA ve Edexcel",
    "AQA et Edexcel, avec d'autres contes de guerre": "AQA ve Edexcel, başka savaş öyküleriyle",
    AQA: "AQA",
    "Thème : l'identité": "Tema: kimlik",
    "Niveau de base, en anglais": "Temel düzey",
    "Niveau de base, en anglais dans le recueil des pièces de Sophocle": "Temel düzey, Sofokles'in oyunlarının toplandığı kitapta",
    "Niveau avancé, un roman européen au choix": "İleri düzey, seçmeli bir Avrupa romanı",
  },
};
