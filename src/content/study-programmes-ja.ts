// Textes japonais de la page /preparer et de la section « Au programme » de l'accueil.
import type { ProgrammesLanguage } from "./study-programmes-i18n";

export const JA: ProgrammesLanguage = {
  ui: {
    metaTitle: (n) => `文学の試験対策：${n}か国の課題図書リスト`,
    metaDescription: (n) => `${n}か国の文学の課題図書リスト。各リストの出典、無料の学習コース、オンラインで読めるパブリックドメインの本を掲載しています。`,
    crumb: "試験対策",
    eyebrow: "無料で学習、登録不要",
    h1: "文学の試験に備える",
    lead: "国と学年を選び、次にリストの作品を選んでください。パブリックドメインの本には学習コースがあり、自分のペースで全文を読み、理解を確かめ、試験の練習ができます。クイズの答えと引用は、ここで無料で読める本の該当ページを示します。",
    count: (n) => `${n}の学習コースを公開中です。今後も追加します。`,
    toc: "リスト",
    source: "リストの出典：",
    study: "この本を学習する",
    read: "本を読む",
    soon: "学習コースは近日公開",
    protectedWork: "著作権保護中：お手持ちの版で読んでください",
    outro: "作品リストは年によって変わります。必ず学校のリストを確認してください。足りない作品や、変更されたリストがありますか？",
    outroLink: "ご連絡ください",
    sep: "：",
  },
  inLanguage: {
    fr: "フランス語",
    en: "英語",
    pt: "ポルトガル語",
    de: "ドイツ語",
    it: "イタリア語",
    es: "スペイン語",
  },
  home: {
    eyebrow: "課題図書",
    title: "文学の授業で読む本",
    lead: "国を選び、作品を開いて全文を読みましょう。学習コースがある本は、該当ページを示すクイズで復習できます。",
    study: "学習する",
    soon: "学習コースは近日公開",
    read: "本を読む",
    report: "リストの誤りや苦情がありますか？",
    reportLink: "お知らせください",
    reportSubject: "苦情：課題図書の欄",
    countries: "国",
    levels: "段階",
    stages: { all: "すべての段階", college: "中学校", lycee: "高校", universite: "大学" },
    source: "出典：",
    unsourced: "参考用の選択です。学校のリストを確認してください。",
    live: "{country}：{total}作品中{shown}作品を表示",
    more: "リストをすべて見る：{country}",
    shown: "{total}作品中{shown}作品",
  },
  texts: {
    "bac-france-2027": {
      country: "フランス",
      title: "フランス語バカロレア 2027（Bac de français）",
      level: "高校の最終学年の前年、普通科と技術科",
      intro:
        "フランス語の先行試験では、四つのテーマに分かれた十二作品が対象です。これらの本の学習コースは、試験と同じくフランス語です。",
    },
    "college-france": {
      country: "フランス",
      title: "中学校：授業でよく読まれる古典",
      level: "11〜15歳",
      intro:
        "フランスの中学校に必読リストはありません。学習指導要領がテーマを示し、教師が本を選びます。ここでは授業でよく読まれるパブリックドメインの古典を、フランス語の全文で紹介します。",
    },
    "college-maroc": {
      country: "モロッコ",
      title: "中学校：童話、演劇、短編",
      level: "中学校の三年間",
      intro:
        "モロッコの中学校には統一された図書リストがなく、フランス語は主に教科書で学びます。これらのパブリックドメインの作品は、学習するジャンル（演劇、物語）に合い、高校への準備になります。",
    },
    "maroc-tronc-commun": {
      country: "モロッコ",
      title: "Tronc commun",
      level: "モロッコの高校1年目",
      intro:
        "1年目のフランス語作品は、19世紀の写実的または幻想的な短編と、モリエールの喜劇です。短い作品なので、要約や一節の読解の練習に向いています。",
    },
    "maroc-1-bac": {
      country: "モロッコ",
      title: "バカロレア1年目",
      level: "モロッコの高校、フランス語の地域試験",
      intro:
        "地域試験では三作品を全文で学びます。パブリックドメインなのは一作品だけで、ここで全文を読めます。死刑に反対するヴィクトル・ユゴーの作品です。",
    },
    "maroc-2-bac": {
      country: "モロッコ",
      title: "バカロレア2年目",
      level: "モロッコの高校",
      intro:
        "バカロレア2年目には、啓蒙時代の哲学的な物語と写実主義の長編小説、そして現代モロッコの作品を読みます。",
    },
    "universite-maroc": {
      country: "モロッコ",
      title: "大学：フランス語・フランス文学",
      level: "学士課程、文学部",
      intro:
        "大学には全国共通のリストはなく、教員が作品を選びます。ここでは参考として、学士課程でよく挙げられる19世紀の長編小説を全文で紹介します。",
    },
    "gcse-english-literature": {
      country: "イギリス",
      title: "GCSE English Literature",
      level: "14〜16歳、AQAの19世紀小説リスト",
      intro:
        "AQAのGCSEでは、七作品のリストから19世紀の小説を一つ選んで読みます。すべてパブリックドメインです。学習コースは、試験と同じく英語です。",
    },
    "a-level-french": {
      country: "イギリス",
      title: "A-level French：フランス文学",
      level: "16〜18歳、外国語としてのフランス語",
      intro:
        "フランスの作品をフランス語で読みます。試験（AQAまたはEdexcel）のリストから、二作品、または一作品と映画一本を選びます。ここにはパブリックドメインの作品とフランス語の学習コース、そしてまだ保護されている作品がいくつかあります。",
      sourceLabel: "A-level Frenchの作品リスト、AQA（英語）",
    },
    "leaving-cert-irlande": {
      country: "アイルランド",
      title: "Leaving Certificate English 2027",
      level: "アイルランドの中等学校の最終学年",
      intro:
        "一作品を単独で学び、ほかの三作品を互いに比較します。ここにあるのは、2027年のリストのうち英語の全文を読める作品です。",
      sourceLabel: "Prescribed Material for the Leaving Certificate English Examination 2027（英語）",
    },
    "portugal-10-ano": {
      country: "ポルトガル",
      title: "Português：10.º ano",
      level: "高校1年目",
      intro:
        "10年生の読書リストにはカモンイスの叙事詩があり、ここでポルトガル語で読めます。",
      sourceLabel: "Aprendizagens Essenciais, Português 10.º ano（DGE、2026年3月、ポルトガル語）",
    },
    "portugal-11-ano": {
      country: "ポルトガル",
      title: "Português：11.º ano",
      level: "高校2年目",
      intro:
        "19世紀の演劇、小説、詩です。作家によっては、三作品から一つをクラスで選びます。",
      sourceLabel: "Aprendizagens Essenciais, Português 11.º ano（DGE、2026年3月、ポルトガル語）",
    },
    "abitur-allemagne": {
      country: "ドイツ",
      title: "Abitur Deutsch 2026〜2028",
      level: "高校の修了段階、複数の州の共通作品",
      intro:
        "2026〜2028年のアビトゥーアの共通作品は、クライストの喜劇とジェニー・エルペンベックの小説です。喜劇はパブリックドメインで、ここでドイツ語で読めます。この版には、試験で同じく求められる第十二場の「Variant」が含まれていません。学校用の版で読んでください。",
      sourceLabel: "共通作品に関するバイエルン州教育省の文書",
    },
    "italie-licei": {
      country: "イタリア",
      title: "Liceo：lettere italiane",
      level: "イタリアの高校",
      intro:
        "イタリアの高校向けの国の指針では、最初の二年間にマンゾーニの『I promessi sposi』、最後の三年間にダンテの『Commedia』を読みます。どちらもここでイタリア語で読めます。",
      sourceLabel: "Indicazioni nazionali, D.M. 211、2010年（イタリア語）",
    },
    "espagne-pau-catalogne-2027": {
      country: "スペイン",
      title: "PAU 2027、スペイン文学（カタルーニャ）",
      level: "バチジェラート修了、大学入学",
      intro:
        "カタルーニャは毎年、スペイン文学の試験の課題図書を発表します。2027年は『Fuenteovejuna』と『Romancero gitano』が、『La vida es sueño』と『Luces de bohemia』に代わりました。六作品のうち五作品に、スペイン語の学習コースがあります。",
      sourceLabel: "PAU 2027の課題図書リスト、Generalitat de Catalunya（PDF、カタルーニャ語）",
    },
    "espagne-pau-baleares-2027": {
      country: "スペイン",
      title: "PAU 2027、スペイン語と文学 II（バレアレス諸島）",
      level: "バチジェラート修了、大学入学",
      intro:
        "バレアレス諸島大学が、スペイン語の共通試験のために作品を推薦しています。リストにはマチャード、サリナス、ロルカ、セルヌーダ、フィゲラ、ゴンサレスの詩もあります。",
      sourceLabel: "PAU 2027の推薦図書、Universitat de les Illes Balears（PDF、スペイン語）",
    },
    "espagne-pau-pays-basque-2027": {
      country: "スペイン",
      title: "PAU 2027、スペイン語と文学 II（バスク州）",
      level: "バチジェラート修了、大学入学",
      intro:
        "バスク州では、小説、戯曲、詩の選集の三つが必読です。試験ではそのうち二つが問われます。",
      sourceLabel: "PAU 2027の試験説明、バスク大学（PDF、スペイン語）",
    },
    "espagne-pau-canaries-2027": {
      country: "スペイン",
      title: "PAU 2027、スペイン語と文学 II（カナリア諸島）",
      level: "バチジェラート修了、大学入学",
      intro:
        "カナリア諸島の公式アンソロジーは、ジャンルと時代ごとに複数の作品を挙げています。ここにあるのは特に有名なものです。どれを読むかは学校が決めます。",
      sourceLabel: "Antología literaria PAU 2027、Gobierno de Canarias（PDF、スペイン語）",
    },
    "espagne-bachibac-2027": {
      country: "スペイン",
      title: "Bachibac 2027・2028：フランス文学",
      level: "バチジェラート修了、スペインとフランスの二重資格",
      intro:
        "Bachibacではフランス文学をフランス語で読みます。2027年と2028年は、国がアイデンティティというテーマと近年の小説二作品を定めました。まだ保護されているため、ここでは提供できません。",
      sourceLabel: "2026年7月17日の決定、Boletín Oficial del Estado（PDF、スペイン語）",
    },
    "malte-am-italien-2027": {
      country: "マルタ",
      title: "MATSEC Advanced、イタリア語 2027",
      level: "中等教育の修了段階",
      intro:
        "上級イタリア語の試験は、ダンテからピランデッロまでの選集に基づきます。挙げられた作品のうち三つは、ここで全文を読めます。準備する歌、詩、抜粋は試験要項に示されています。",
      sourceLabel: "AM Italian 2027の要項、マルタ大学（PDF、英語とイタリア語）",
    },
    "australie-vce-2027": {
      country: "オーストラリア",
      title: "VCE 2027、English と Literature（ビクトリア州）",
      level: "中等学校の最終学年（Year 12）",
      intro:
        "ビクトリア州のリストで、各学校がここから選びます。オーストラリアのほかの州には独自のリストがあります。ここではパブリックドメインの作品を英語で読めます。近年の作品は保護されているため、ありません。",
      sourceLabel: "VCE Literature Text List 2027、VCAA（Word文書、英語）",
    },
    "afrique-ouest-wassce-2030": {
      country: "西アフリカ",
      title: "WASSCE 2026〜2030、Literature-in-English",
      level: "ナイジェリア、ガーナ、シエラレオネ、ガンビア、リベリア",
      intro:
        "西アフリカ試験評議会（WAEC）の一つのリストが、この五か国に共通です。シェイクスピアの戯曲はパブリックドメインで、ほかの作品の多くは保護されています。",
      sourceLabel: "WAECの公式リスト 2026-2030（PDF、英語）",
    },
    "ecosse-english-2026": {
      country: "イギリス",
      title: "スコットランド：National 5 と Higher English",
      level: "中等教育の修了段階、スコットランドの作品",
      intro:
        "スコットランドには独自の作品リストがあり、2026年以降の試験に向けて改訂されました。スティーヴンソンの小説は両方のレベルに入っています。",
      sourceLabel: "Scottish texts for National 5 and Higher English（PDF、英語）",
    },
    "etats-unis-ap-literature": {
      country: "アメリカ合衆国",
      title: "AP English Literature",
      level: "アメリカの高校の修了段階",
      intro:
        "参考用の選択です。アメリカには全国共通のリストがなく、AP試験では作品を自由に選べます。ここにあるのは、問題でよく挙げられるパブリックドメインの英語の古典です。まず先生のリストを確認してください。",
      sourceLabel: "AP Literature Reading List、PrepScholar（受験対策サイト、非公式、英語）",
    },
    "canada-cegep-quebec": {
      country: "カナダ",
      title: "ケベック州のCégep：フランス語と文学",
      level: "中等教育の後、フランス語の共通科目",
      intro:
        "参考用の選択です。cégepでは、教員が授業の作品を選びます。ここにあるのは、フランスの古典とケベックの小説一作品で、すべてパブリックドメインのフランス語作品です。授業の計画を確認してください。",
    },
    "bresil-fuvest": {
      country: "ブラジル",
      title: "Fuvest：必読作品",
      level: "サンパウロ大学の入学試験",
      intro:
        "Fuvestは必読作品を数年前に発表します。リストにはマシャード・デ・アシスのパブリックドメインの小説が二つあり、ここでポルトガル語で読めます。リストにある新しい作品は保護されているため、ありません。",
      sourceLabel: "リストの発表、Jornal da USP（ポルトガル語）",
    },
    "pologne-matura": {
      country: "ポーランド",
      title: "Matura、język polski：外国の作品",
      level: "ポーランドの中等教育の修了段階",
      intro:
        "Maturaの必読作品は主にポーランドの作品で、このサイトにはまだありません。ここにあるのは、リストの外国作品のうち、このサイトでフランス語または英語で読めるものです。ポーランドでは翻訳で読まれます。",
      sourceLabel: "公式の試験案内、CKE（PDF、ポーランド語）",
    },
    "suisse-maturite-professionnelle": {
      country: "スイス",
      title: "職業マトゥリテ：連邦フランス語試験",
      level: "連邦職業マトゥリテ試験",
      intro:
        "公式リストには数十の作品があり、受験者が自分で選びます。ここにあるのは、このサイトで学習できる作品と、まだ保護されている20世紀の戯曲一作品です。全リストと規則はリンク先にあります。",
      sourceLabel: "文学作品の公式リスト、SEFRI（PDF、フランス語）",
    },
    "senegal-terminale": {
      country: "セネガル",
      title: "最終学年のフランス語",
      level: "中等学校の最終学年、L科とS科",
      intro:
        "ジャンルごとに、リストからフランスの作品とアフリカの作品を一つずつ読みます。パブリックドメインのフランス作品には学習コースがあります。アフリカの作品はまだ保護されています。お手持ちの版で読んでください。",
      sourceLabel: "最終学年のフランス語の学習指導要領、Office du bac（PDF、フランス語）",
    },
    "cambridge-o-level-2027": {
      country: "国際試験",
      title: "Cambridge O Level：Literature in English (2010)",
      level: "2027年の試験、16歳前後",
      intro:
        "多くの国で受験される資格で、各学校がリストから作品を選びます。ここにあるのは、2027年のリストのパブリックドメインの古典三作品と、まだ保護されている作品いくつかです。",
      sourceLabel: "2027年の試験要項、Cambridge International（PDF、英語）",
    },
    "cambridge-a-level-2027": {
      country: "国際試験",
      title: "Cambridge International AS & A Level：Literature in English (9695)",
      level: "2027年と2028年の試験、中等教育の修了段階",
      intro:
        "各学校が公式リストから作品を選びます。リストにはシェイクスピア、チョーサー、ジョージ・エリオット、トマス・ハーディもあります。このサイトでは、1900年以前の作品の一つ『Mansfield Park』から始めます。",
      sourceLabel: "2027-2028年の試験要項、Cambridge International（PDF、英語）",
    },
  },
  notes: {
    Roman: "小説",
    "Court roman": "短い小説",
    "Roman réaliste": "写実主義小説",
    "Roman naturaliste": "自然主義小説",
    "Roman du Québec": "ケベックの小説",
    "Roman, au choix": "小説、選択",
    "Roman à thèse contre la peine de mort": "死刑に反対する小説",
    "Roman : étudié en édition bilingue": "中世の物語、対訳版で学習",
    "Roman, voie générale : dévoiler les rouages de la société": "小説、普通科：社会の仕組みを明らかにする",
    "Roman, voie technologique : anatomie des passions": "小説、技術科：情念の解剖",
    Théâtre: "演劇",
    "Théâtre : la farce": "演劇：笑劇",
    "Théâtre : la comédie": "演劇：喜劇",
    "Théâtre : mensonge et comédie": "演劇：嘘と喜劇",
    "Théâtre : les jeux du cœur et de la parole": "演劇：心と言葉の戯れ",
    "Théâtre, traduction de F. Storr": "演劇、F. Storr訳",
    "Théâtre, dans le tome 1 du Teatro selecto": "演劇、Teatro selecto第1巻に収録",
    Comédie: "喜劇",
    "Comédie-ballet": "コメディ・バレエ",
    "Drame, lecture intégrale": "戯曲、全文を読む",
    Poésie: "詩",
    "Poésie : émancipations créatrices": "詩：創造的な解放",
    "Poésie : quatre sonnets à choisir": "詩：四つのソネットから選択",
    "Épopée : les réflexions du poète": "叙事詩：詩人の省察",
    "Littérature d'idées : défendre et entretenir la liberté": "思想の文学：自由を守り育てる",
    "Littérature d'idées : le goût de la science": "思想の文学：科学への関心",
    "Littérature d'idées : la découverte d'un nouvel univers": "思想の文学：新しい世界の発見",
    "Poésie : dix poèmes de la liste, sept dans notre parcours": "詩：リストの十編、うち七編がこのサイトのコースに",
    "Conte philosophique": "哲学的な物語",
    "Récits et morales": "物語と教訓",
    "Récit et morale": "物語と教訓",
    "Récit contre l'injustice": "不正に抗議する物語",
    "Nouvelle réaliste": "写実的な短編",
    "Nouvelle réaliste, dans les Contes de la Bécasse": "写実的な短編、Contes de la Bécasseに収録",
    "Nouvelle réaliste, dans le recueil Miss Harriet": "写実的な短編、Miss Harrietに収録",
    "Nouvelle fantastique": "幻想的な短編",
    "Nouvelle fantastique, dans Romans et contes": "幻想的な短編、Romans et contesに収録",
    "Étude seule ou comparée": "単独または比較で学習",
    "Étude comparée": "比較で学習",
    English: "English",
    Literature: "Literature",
    "Literature, traduction de F. Storr": "Literature、F. Storr訳",
    "Literature, nouvelle du recueil The Wife": "Literature、短編、The Wifeに収録",
    "Chapitres choisis": "選ばれた章",
    "Poèmes choisis": "選ばれた詩",
    "Extraits des chapitres I, VIII et XXI": "第1、8、21章からの抜粋",
    "Chants I, III, V, XXVI et XXXIII, en partie": "第1、3、5、26、33歌、一部",
    "L'infinito, A Silvia, Il sabato del villaggio": "L'infinito, A Silvia, Il sabato del villaggio",
    "Annoncé pour la Fuvest 2029": "Fuvest 2029向けに発表済み",
    "Annoncé pour les listes suivantes, année à vérifier auprès de la Fuvest": "以降のリスト向けに発表済み。年はFuvestで確認してください",
    "Niveau de base": "基礎レベル",
    "AQA et Edexcel": "AQAとEdexcel",
    "AQA et Edexcel, avec d'autres contes de guerre": "AQAとEdexcel、ほかの戦争の物語とともに",
    AQA: "AQA",
    "Thème : l'identité": "テーマ：アイデンティティ",
    "Niveau de base, en anglais": "基礎レベル",
    "Niveau de base, en anglais dans le recueil des pièces de Sophocle": "基礎レベル、ソポクレス戯曲集に収録",
    "Niveau avancé, un roman européen au choix": "上級レベル、ヨーロッパの小説を一つ選択",
  },
};
