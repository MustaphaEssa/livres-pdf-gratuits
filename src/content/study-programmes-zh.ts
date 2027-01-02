// Textes chinois de la page /preparer et de la section « Au programme » de l'accueil.
import type { ProgrammesLanguage } from "./study-programmes-i18n";

export const ZH: ProgrammesLanguage = {
  ui: {
    metaTitle: (n) => `文学考试备考：${n}个国家的书单`,
    metaDescription: (n) => `${n}个国家的文学课程与考试书单，附每份书单的来源、免费学习路线和可在线阅读的公版图书。`,
    crumb: "备考",
    eyebrow: "免费复习，无需注册",
    h1: "准备文学考试",
    lead: "选择你的国家和年级，再选择书单上的作品。每部公版图书都有学习路线，帮助你按自己的节奏读完全文，检查是否读懂，并进行考试练习。测验的每个答案和每段引文都指向书中的准确页码，你可以在这里免费阅读。",
    count: (n) => `已有${n}条完整学习路线上线，更多正在准备。`,
    toc: "书单",
    source: "书单来源：",
    study: "学习这本书",
    read: "阅读本书",
    soon: "学习路线即将推出",
    protectedWork: "受版权保护：请阅读你自己的版本",
    outro: "书单每年都会变化：请务必核对你学校的书单。缺少作品或书单有变动？",
    outroLink: "联系我们",
    sep: "：",
  },
  inLanguage: {
    fr: "法语",
    en: "英语",
    pt: "葡萄牙语",
    de: "德语",
    it: "意大利语",
    es: "西班牙语",
  },
  home: {
    eyebrow: "课程书单",
    title: "文学课上的书",
    lead: "选择一个国家，打开作品，通读全文。学习路线准备好后，可用测验复习，答案会指向书中的页码。",
    study: "复习",
    soon: "学习路线即将推出",
    read: "阅读本书",
    report: "书单有误，或想投诉？",
    reportLink: "告诉我们",
    reportSubject: "投诉：课程书单栏目",
    countries: "国家",
    levels: "阶段",
    stages: { all: "全部阶段", college: "初中", lycee: "高中", universite: "大学" },
    source: "来源：",
    unsourced: "参考选目：请核对你学校的书单。",
    live: "{country}：共{total}部作品，显示{shown}部",
    more: "查看完整书单：{country}",
    shown: "共{total}部作品，显示{shown}部",
  },
  texts: {
    "bac-france-2027": {
      country: "法国",
      title: "2027年法语会考（Bac de français）",
      level: "高中倒数第二年，普通类和技术类",
      intro:
        "法语提前考试的书目共十二部作品，分为四个主题。这些书的学习路线与考试一样，使用法语。",
    },
    "college-france": {
      country: "法国",
      title: "初中：课堂常读的经典",
      level: "11至15岁",
      intro:
        "法国初中没有必读书单：课程大纲规定主题，由教师选书。这里收录课堂上常读的公版经典，均为法语全文。",
    },
    "college-maroc": {
      country: "摩洛哥",
      title: "初中：童话、戏剧和短篇小说",
      level: "初中三年",
      intro:
        "摩洛哥初中没有统一书单：法语主要通过课本学习。这些公版作品符合所学体裁（戏剧、故事），也为高中做准备。",
    },
    "maroc-tronc-commun": {
      country: "摩洛哥",
      title: "Tronc commun",
      level: "摩洛哥高中第一年",
      intro:
        "第一年的法语作品：十九世纪的现实主义或奇幻短篇小说，以及莫里哀的一部喜剧。篇幅较短，适合练习概括和段落分析。",
    },
    "maroc-1-bac": {
      country: "摩洛哥",
      title: "高中会考第一年",
      level: "摩洛哥高中，法语地区考试",
      intro:
        "地区考试要求通读三部作品。其中只有一部属于公版，本站提供全文：维克多·雨果反对死刑的作品。",
    },
    "maroc-2-bac": {
      country: "摩洛哥",
      title: "高中会考第二年",
      level: "摩洛哥高中",
      intro:
        "会考第二年，学生阅读一篇启蒙时代的哲理小说、一部重要的现实主义长篇小说，以及一部摩洛哥当代作品。",
    },
    "universite-maroc": {
      country: "摩洛哥",
      title: "大学：法语研究",
      level: "本科，文学院",
      intro:
        "大学没有全国统一书单，作品由教师选定。这里列出本科阶段常被提到的十九世纪重要长篇小说，提供全文，供参考。",
    },
    "gcse-english-literature": {
      country: "英国",
      title: "GCSE English Literature",
      level: "14至16岁，AQA十九世纪小说书单",
      intro:
        "AQA的GCSE考试要求从七部作品中选读一部十九世纪小说，七部均为公版。学习路线与考试一样，使用英语。",
    },
    "a-level-french": {
      country: "英国",
      title: "A-level French：法国文学",
      level: "16至18岁，法语作为外语",
      intro:
        "考生用法语阅读法国作品：从考试书单（AQA或Edexcel）中选两部作品，或一部作品加一部电影。这里有公版作品及法语学习路线，也列出几部仍受版权保护的作品。",
      sourceLabel: "A-level French作品书单，AQA（英语）",
    },
    "leaving-cert-irlande": {
      country: "爱尔兰",
      title: "Leaving Certificate English 2027",
      level: "爱尔兰中学最后一年",
      intro:
        "一部作品单独研读，另外三部相互比较。这里是2027年书单中可以读到英语全文的作品。",
      sourceLabel: "Prescribed Material for the Leaving Certificate English Examination 2027（英语）",
    },
    "portugal-10-ano": {
      country: "葡萄牙",
      title: "Português：10.º ano",
      level: "高中第一年",
      intro:
        "十年级书单包括卡蒙斯的史诗，可在此阅读葡萄牙语原文。",
      sourceLabel: "Aprendizagens Essenciais, Português 10.º ano（DGE，2026年3月，葡萄牙语）",
    },
    "portugal-11-ano": {
      country: "葡萄牙",
      title: "Português：11.º ano",
      level: "高中第二年",
      intro:
        "十九世纪的戏剧、小说和诗歌。部分作家由班级从三部作品中选读一部。",
      sourceLabel: "Aprendizagens Essenciais, Português 11.º ano（DGE，2026年3月，葡萄牙语）",
    },
    "abitur-allemagne": {
      country: "德国",
      title: "Abitur Deutsch 2026至2028年",
      level: "高中毕业阶段，多个联邦州的共同书目",
      intro:
        "2026至2028年德国高中毕业考试的共同书目是克莱斯特的一部喜剧和燕妮·埃彭贝克的一部小说。喜剧为公版，本站提供德语原文。此版本不含第十二场的“Variant”版本，而考试也要求阅读它：请在学校版本中阅读。",
      sourceLabel: "巴伐利亚州教育部关于共同书目的公函",
    },
    "italie-licei": {
      country: "意大利",
      title: "Liceo：lettere italiane",
      level: "意大利高中",
      intro:
        "意大利高中的国家指导纲要规定，前两年读曼佐尼的《I promessi sposi》，后三年读但丁的《Commedia》。两部作品在此均有意大利语原文。",
      sourceLabel: "Indicazioni nazionali, D.M. 211，2010年（意大利语）",
    },
    "espagne-pau-catalogne-2027": {
      country: "西班牙",
      title: "PAU 2027，西班牙文学（加泰罗尼亚）",
      level: "高中毕业，大学入学考试",
      intro:
        "加泰罗尼亚每年公布西班牙文学考试书目。2027年，《Fuenteovejuna》和《Romancero gitano》取代了《La vida es sueño》和《Luces de bohemia》。六部作品中有五部在此配有西班牙语学习路线。",
      sourceLabel: "PAU 2027书单，Generalitat de Catalunya（PDF，加泰罗尼亚语）",
    },
    "espagne-pau-baleares-2027": {
      country: "西班牙",
      title: "PAU 2027，西班牙语与文学II（巴利阿里群岛）",
      level: "高中毕业，大学入学考试",
      intro:
        "巴利阿里群岛大学为西班牙语共同考试推荐书目。书单还包括马查多、萨利纳斯、洛尔迦、塞尔努达、菲格拉和冈萨雷斯的诗歌。",
      sourceLabel: "PAU 2027推荐书目，Universitat de les Illes Balears（PDF，西班牙语）",
    },
    "espagne-pau-pays-basque-2027": {
      country: "西班牙",
      title: "PAU 2027，西班牙语与文学II（巴斯克地区）",
      level: "高中毕业，大学入学考试",
      intro:
        "巴斯克地区有三部必读作品：一部小说、一部戏剧和一组诗选。考试涉及其中两部。",
      sourceLabel: "PAU 2027考试说明，巴斯克大学（PDF，西班牙语）",
    },
    "espagne-pau-canaries-2027": {
      country: "西班牙",
      title: "PAU 2027，西班牙语与文学II（加那利群岛）",
      level: "高中毕业，大学入学考试",
      intro:
        "加那利群岛的官方选集为每种体裁和每个时期列出多部作品。这里是其中最知名的几部。具体读哪些由你的学校决定。",
      sourceLabel: "Antología literaria PAU 2027，Gobierno de Canarias（PDF，西班牙语）",
    },
    "espagne-bachibac-2027": {
      country: "西班牙",
      title: "Bachibac 2027和2028年：法国文学",
      level: "高中毕业，西班牙与法国双文凭",
      intro:
        "Bachibac课程用法语阅读法国文学。2027和2028年，国家规定的主题是“身份认同”，并指定了两部近年的小说。它们仍受版权保护，本站无法提供。",
      sourceLabel: "2026年7月17日决定，Boletín Oficial del Estado（PDF，西班牙语）",
    },
    "malte-am-italien-2027": {
      country: "马耳他",
      title: "MATSEC Advanced，意大利语2027",
      level: "中学毕业",
      intro:
        "高级意大利语考试以从但丁到皮兰德娄的选文为基础。其中三部作品在此有全文：需要准备的歌、诗和段落以考试大纲为准。",
      sourceLabel: "AM Italian 2027大纲，马耳他大学（PDF，英语和意大利语）",
    },
    "australie-vce-2027": {
      country: "澳大利亚",
      title: "VCE 2027，English和Literature（维多利亚州）",
      level: "中学最后一年（Year 12）",
      intro:
        "这是维多利亚州的书单，各校从中选择。澳大利亚其他州有各自的书单。这里提供公版作品的英语原文；近年的作品受版权保护，未收录。",
      sourceLabel: "VCE Literature Text List 2027，VCAA（Word文件，英语）",
    },
    "afrique-ouest-wassce-2030": {
      country: "西非",
      title: "WASSCE 2026至2030年，Literature-in-English",
      level: "尼日利亚、加纳、塞拉利昂、冈比亚和利比里亚",
      intro:
        "西非考试委员会（WAEC）的同一份书单适用于这五个国家。莎士比亚的剧本为公版，其他作品大多受版权保护。",
      sourceLabel: "WAEC 2026-2030官方书单（PDF，英语）",
    },
    "ecosse-english-2026": {
      country: "英国",
      title: "苏格兰：National 5和Higher English",
      level: "中学毕业阶段，苏格兰作品",
      intro:
        "苏格兰有自己的苏格兰作品书单，并为2026年起的考试做了更新。史蒂文森的小说在两个级别中都有。",
      sourceLabel: "Scottish texts for National 5 and Higher English（PDF，英语）",
    },
    "etats-unis-ap-literature": {
      country: "美国",
      title: "AP English Literature",
      level: "美国高中毕业阶段",
      intro:
        "参考选目：美国没有全国统一书单，AP考试也不限定作品。这里是试题中经常推荐的公版英语经典。请以你老师的书单为准。",
      sourceLabel: "AP Literature Reading List，PrepScholar（备考网站，非官方，英语）",
    },
    "canada-cegep-quebec": {
      country: "加拿大",
      title: "魁北克Cégep：法语与文学",
      level: "中学之后，法语公共课",
      intro:
        "参考选目：在cégep，每位教师自行选定课程作品。这里有法国经典和一部魁北克小说，均为公版法语作品。请查看你的课程大纲。",
    },
    "bresil-fuvest": {
      country: "巴西",
      title: "Fuvest：必读作品",
      level: "圣保罗大学入学考试",
      intro:
        "Fuvest提前数年公布必读书目。书单中有马查多·德·阿西斯的两部公版小说，可在此阅读葡萄牙语原文。书单中较新的作品受版权保护，未收录。",
      sourceLabel: "书单公告，Jornal da USP（葡萄牙语）",
    },
    "pologne-matura": {
      country: "波兰",
      title: "Matura，język polski：外国作品",
      level: "波兰中学毕业阶段",
      intro:
        "Matura考试的必读书目以波兰作品为主，本站目前还没有。这里是书单中本站已有的外国作品，为法语或英语版本。在波兰，学生阅读的是译本。",
      sourceLabel: "官方考试指南，CKE（PDF，波兰语）",
    },
    "suisse-maturite-professionnelle": {
      country: "瑞士",
      title: "职业高中会考：联邦法语考试",
      level: "联邦职业高中会考",
      intro:
        "官方书单有数十部作品，由考生自选。这里是可以在本站复习的作品，以及一部仍受版权保护的二十世纪戏剧。完整书单和规则见链接。",
      sourceLabel: "官方文学作品书单，SEFRI（PDF，法语）",
    },
    "senegal-terminale": {
      country: "塞内加尔",
      title: "毕业班法语",
      level: "中学最后一年，L和S方向",
      intro:
        "每种体裁，班级从书单中选读一部法国作品和一部非洲作品。公版的法国作品在此配有学习路线。非洲作品仍受版权保护：请使用你自己的版本阅读。",
      sourceLabel: "毕业班法语大纲，Office du bac（PDF，法语）",
    },
    "cambridge-o-level-2027": {
      country: "国际考试",
      title: "Cambridge O Level：Literature in English (2010)",
      level: "2027年考试，约16岁",
      intro:
        "许多国家都有学生参加这项考试，各校从书单中选择作品。这里是2027年书单中的三部公版经典，以及几部仍受版权保护的作品。",
      sourceLabel: "2027年大纲，Cambridge International（PDF，英语）",
    },
    "cambridge-a-level-2027": {
      country: "国际考试",
      title: "Cambridge International AS & A Level：Literature in English (9695)",
      level: "2027和2028年考试，中学毕业阶段",
      intro:
        "各校从官方书单中选择作品，书单中还有莎士比亚、乔叟、乔治·艾略特和托马斯·哈代。我们从《Mansfield Park》开始，它是1900年以前的作品之一。",
      sourceLabel: "2027-2028年大纲，Cambridge International（PDF，英语）",
    },
  },
  notes: {
    Roman: "长篇小说",
    "Court roman": "篇幅较短的小说",
    "Roman réaliste": "现实主义小说",
    "Roman naturaliste": "自然主义小说",
    "Roman du Québec": "魁北克小说",
    "Roman, au choix": "小说，可选",
    "Roman à thèse contre la peine de mort": "反对死刑的小说",
    "Roman : étudié en édition bilingue": "中世纪小说，使用双语版本学习",
    "Roman, voie générale : dévoiler les rouages de la société": "小说，普通类：揭示社会的运作",
    "Roman, voie technologique : anatomie des passions": "小说，技术类：剖析激情",
    Théâtre: "戏剧",
    "Théâtre : la farce": "戏剧：闹剧",
    "Théâtre : la comédie": "戏剧：喜剧",
    "Théâtre : mensonge et comédie": "戏剧：谎言与喜剧",
    "Théâtre : les jeux du cœur et de la parole": "戏剧：心灵与言语的游戏",
    "Théâtre, traduction de F. Storr": "戏剧，F. Storr译",
    "Théâtre, dans le tome 1 du Teatro selecto": "戏剧，收录于Teatro selecto第一卷",
    Comédie: "喜剧",
    "Comédie-ballet": "芭蕾喜剧",
    "Drame, lecture intégrale": "正剧，通读全文",
    Poésie: "诗歌",
    "Poésie : émancipations créatrices": "诗歌：创作的解放",
    "Poésie : quatre sonnets à choisir": "诗歌：四首十四行诗任选",
    "Épopée : les réflexions du poète": "史诗：诗人的思考",
    "Littérature d'idées : défendre et entretenir la liberté": "思想文学：捍卫并维护自由",
    "Littérature d'idées : le goût de la science": "思想文学：对科学的兴趣",
    "Littérature d'idées : la découverte d'un nouvel univers": "思想文学：发现新世界",
    "Poésie : dix poèmes de la liste, sept dans notre parcours": "诗歌：书单中的十首，其中七首在本站路线中",
    "Conte philosophique": "哲理小说",
    "Récits et morales": "故事与寓意",
    "Récit et morale": "故事与寓意",
    "Récit contre l'injustice": "反对不公的故事",
    "Nouvelle réaliste": "现实主义短篇小说",
    "Nouvelle réaliste, dans les Contes de la Bécasse": "现实主义短篇小说，收录于Contes de la Bécasse",
    "Nouvelle réaliste, dans le recueil Miss Harriet": "现实主义短篇小说，收录于Miss Harriet",
    "Nouvelle fantastique": "奇幻短篇小说",
    "Nouvelle fantastique, dans Romans et contes": "奇幻短篇小说，收录于Romans et contes",
    "Étude seule ou comparée": "单独研读或比较阅读",
    "Étude comparée": "比较阅读",
    English: "English",
    Literature: "Literature",
    "Literature, traduction de F. Storr": "Literature，F. Storr译",
    "Literature, nouvelle du recueil The Wife": "Literature，短篇小说，收录于The Wife",
    "Chapitres choisis": "选读章节",
    "Poèmes choisis": "选读诗歌",
    "Extraits des chapitres I, VIII et XXI": "第一、八、二十一章节选",
    "Chants I, III, V, XXVI et XXXIII, en partie": "第一、三、五、二十六、三十三歌，节选",
    "L'infinito, A Silvia, Il sabato del villaggio": "L'infinito, A Silvia, Il sabato del villaggio",
    "Annoncé pour la Fuvest 2029": "已公布，用于Fuvest 2029",
    "Annoncé pour les listes suivantes, année à vérifier auprès de la Fuvest": "已公布，用于之后的书单；具体年份请向Fuvest确认",
    "Niveau de base": "基础级",
    "AQA et Edexcel": "AQA和Edexcel",
    "AQA et Edexcel, avec d'autres contes de guerre": "AQA和Edexcel，另有其他战争故事",
    AQA: "AQA",
    "Thème : l'identité": "主题：身份认同",
    "Niveau de base, en anglais": "基础级",
    "Niveau de base, en anglais dans le recueil des pièces de Sophocle": "基础级，收录于索福克勒斯戏剧集",
    "Niveau avancé, un roman européen au choix": "高级，欧洲小说任选一部",
  },
};
