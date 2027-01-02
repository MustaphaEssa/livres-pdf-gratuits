// Textes arabes de la page /preparer et de la section « Au programme » de l'accueil.
import type { ProgrammesLanguage } from "./study-programmes-i18n";

export const AR: ProgrammesLanguage = {
  ui: {
    metaTitle: (n) => `التحضير لامتحان الأدب: المؤلفات المقررة في ${n} بلدًا`,
    metaDescription: (n) => `المؤلفات الأدبية المقررة في ${n} بلدًا، من المغرب إلى فرنسا، مع مصدر كل لائحة ومسارات مراجعة مجانية وكتب من الملك العام للقراءة على الإنترنت.`,
    crumb: "التحضير للامتحان",
    eyebrow: "مراجعة مجانية، دون تسجيل",
    h1: "أحضّر لامتحان الأدب",
    lead: "اختر بلدك ومستواك، ثم المؤلَّف المقرر. لكل كتاب من الملك العام يساعدك مسار المراجعة على قراءة النص كاملًا بإيقاعك، ويتحقق من فهمك له، ويدربك على الامتحان. كل جواب في الاختبار وكل اقتباس يحيلان إلى الصفحة الدقيقة من الكتاب، ويمكنك قراءته هنا مجانًا.",
    count: (n) => `عدد المسارات الكاملة المتاحة: ${n}، وأخرى قيد الإعداد.`,
    toc: "البرامج",
    source: "مصدر اللائحة:",
    study: "راجع هذا الكتاب",
    read: "اقرأ الكتاب",
    soon: "المسار قريبًا",
    protectedWork: "مؤلَّف محمي: اقرأه في طبعتك",
    outro: "تتغير لوائح المؤلفات من سنة إلى أخرى: تحقق دائمًا من لائحة مؤسستك. هل ينقص مؤلَّف أو تغيرت لائحة؟",
    outroLink: "راسلنا",
    sep: ": ",
  },
  inLanguage: {
    fr: "بالفرنسية",
    en: "بالإنجليزية",
    pt: "بالبرتغالية",
    de: "بالألمانية",
    it: "بالإيطالية",
    es: "بالإسبانية",
  },
  home: {
    eyebrow: "في البرنامج الدراسي",
    title: "كتب دروس الأدب",
    lead: "اختر بلدًا وافتح المؤلَّف واقرأه كاملًا. وعندما يكون المسار جاهزًا، راجع باختبار يحيلك إلى صفحة الكتاب.",
    study: "مراجعة",
    soon: "المسار قريبًا",
    read: "اقرأ الكتاب",
    report: "هل يوجد خطأ في برنامج أو لديك شكوى؟",
    reportLink: "أخبرنا",
    reportSubject: "شكوى: قسم البرنامج الدراسي",
    countries: "البلد",
    levels: "المستوى",
    stages: { all: "كل المستويات", college: "الإعدادي", lycee: "الثانوي", universite: "الجامعة" },
    source: "المصدر:",
    unsourced: "اختيار للاستئناس: تحقق من لائحة مؤسستك.",
    live: "المؤلفات المعروضة: {shown} من {total}، {country}",
    more: "عرض البرنامج كاملًا: {country}",
    shown: "المؤلفات المعروضة: {shown} من {total}",
  },
  texts: {
    "bac-france-2027": {
      country: "فرنسا",
      title: "باكالوريا اللغة الفرنسية 2027",
      level: "السنة ما قبل الأخيرة من الثانوي، المسلكان العام والتكنولوجي",
      intro:
        "يضم برنامج الامتحان المسبق في اللغة الفرنسية اثني عشر مؤلفًا موزعة على أربعة محاور. مسارات المراجعة الخاصة بهذه الكتب باللغة الفرنسية، مثل الامتحان.",
    },
    "college-france": {
      country: "فرنسا",
      title: "الإعدادي: كلاسيكيات تُدرَّس كثيرًا",
      level: "من 11 إلى 15 سنة",
      intro:
        "لا توجد لائحة إلزامية في الإعدادي الفرنسي: يحدد البرنامج المحاور ويختار كل أستاذ الكتب. هذه كلاسيكيات من الملك العام تُقرأ كثيرًا في القسم، كاملة وباللغة الفرنسية.",
    },
    "college-maroc": {
      country: "المغرب",
      title: "الإعدادي: حكايات ومسرح وقصص قصيرة",
      level: "السنوات الثلاث للتعليم الإعدادي",
      intro:
        "لا توجد لائحة كتب موحدة في الإعدادي المغربي: تُدرَّس الفرنسية أساسًا بالكتب المدرسية. هذه النصوص من الملك العام توافق الأجناس المدروسة (المسرح والقصة) وتهيئ للثانوي.",
    },
    "maroc-tronc-commun": {
      country: "المغرب",
      title: "الجذع المشترك",
      level: "السنة الأولى من الثانوي التأهيلي بالمغرب",
      intro:
        "المؤلفات الفرنسية للسنة الأولى: قصص واقعية أو عجائبية من القرن التاسع عشر ومسرحية هزلية لموليير. النصوص قصيرة ومناسبة للتدرب على التلخيص وشرح مقطع.",
    },
    "maroc-1-bac": {
      country: "المغرب",
      title: "السنة الأولى من الباكالوريا",
      level: "الثانوي التأهيلي بالمغرب، الامتحان الجهوي في اللغة الفرنسية",
      intro:
        "يشمل الامتحان الجهوي ثلاثة مؤلفات كاملة. واحد منها فقط من الملك العام وهو متاح هنا كاملًا: نص فيكتور هوغو ضد عقوبة الإعدام.",
    },
    "maroc-2-bac": {
      country: "المغرب",
      title: "السنة الثانية من الباكالوريا",
      level: "الثانوي التأهيلي بالمغرب",
      intro:
        "في السنة الثانية من الباكالوريا يقرأ التلاميذ حكاية فلسفية من عصر الأنوار ورواية واقعية كبرى، إضافة إلى نص مغربي معاصر.",
    },
    "universite-maroc": {
      country: "المغرب",
      title: "الجامعة: الدراسات الفرنسية",
      level: "الإجازة، كليات الآداب",
      intro:
        "لا توجد لائحة وطنية في الجامعة: يختار كل أستاذ المؤلفات. للاستئناس، نقدم هنا روايات كبرى من القرن التاسع عشر يكثر ذكرها في الإجازة، بنصها الكامل.",
    },
    "gcse-english-literature": {
      country: "المملكة المتحدة",
      title: "GCSE English Literature",
      level: "من 14 إلى 16 سنة، لائحة AQA لروايات القرن التاسع عشر",
      intro:
        "في امتحان GCSE لدى AQA تُقرأ رواية واحدة من القرن التاسع عشر تُختار من لائحة من سبع روايات، وكلها من الملك العام. مسارات المراجعة باللغة الإنجليزية، مثل الامتحان.",
    },
    "a-level-french": {
      country: "المملكة المتحدة",
      title: "A-level French: الأدب الفرنسي",
      level: "من 16 إلى 18 سنة، الفرنسية لغة أجنبية",
      intro:
        "تُقرأ هنا مؤلفات فرنسية بلغتها الأصلية: نصان، أو نص وفيلم، من لائحة الامتحان (AQA أو Edexcel). تجد هنا نصوص الملك العام مع مسار مراجعة بالفرنسية، وبعض المؤلفات التي لا تزال محمية.",
      sourceLabel: "لائحة مؤلفات A-level French، AQA (بالإنجليزية)",
    },
    "leaving-cert-irlande": {
      country: "أيرلندا",
      title: "Leaving Certificate English 2027",
      level: "السنة الأخيرة من الثانوي في أيرلندا",
      intro:
        "يُدرس مؤلَّف واحد على حدة، وتُقارن ثلاثة مؤلفات أخرى فيما بينها. هذه نصوص لائحة 2027 المتاحة كاملة بالإنجليزية.",
      sourceLabel: "Prescribed Material for the Leaving Certificate English Examination 2027 (بالإنجليزية)",
    },
    "portugal-10-ano": {
      country: "البرتغال",
      title: "Português: 10.º ano",
      level: "السنة الأولى من الثانوي",
      intro:
        "تضم لائحة قراءات السنة العاشرة ملحمة كامويس، ويمكنك قراءتها هنا بالبرتغالية.",
      sourceLabel: "Aprendizagens Essenciais, Português 10.º ano (DGE، مارس 2026، بالبرتغالية)",
    },
    "portugal-11-ano": {
      country: "البرتغال",
      title: "Português: 11.º ano",
      level: "السنة الثانية من الثانوي",
      intro:
        "مسرح ورواية وشعر من القرن التاسع عشر. بالنسبة إلى بعض الكتّاب، يختار القسم مؤلَّفًا واحدًا من ثلاثة.",
      sourceLabel: "Aprendizagens Essenciais, Português 11.º ano (DGE، مارس 2026، بالبرتغالية)",
    },
    "abitur-allemagne": {
      country: "ألمانيا",
      title: "Abitur Deutsch من 2026 إلى 2028",
      level: "نهاية الثانوي، قراءات مشتركة بين عدة ولايات",
      intro:
        "القراءات المشتركة في الأبيتور من 2026 إلى 2028 هي مسرحية هزلية لكلايست ورواية لجيني إربنبك. المسرحية من الملك العام ومتاحة هنا بالألمانية. لا تتضمن هذه الطبعة صيغة المشهد الثاني عشر المعروفة باسم «Variant»، وهي مطلوبة أيضًا في الامتحان: اقرأها في طبعتك المدرسية.",
      sourceLabel: "رسالة وزارة التعليم في بافاريا حول القراءات المشتركة",
    },
    "italie-licei": {
      country: "إيطاليا",
      title: "Liceo: lettere italiane",
      level: "الثانوي الإيطالي",
      intro:
        "تنص التوجيهات الوطنية للثانويات الإيطالية على قراءة I promessi sposi لمانزوني في السنتين الأوليين، والكوميديا لدانتي في السنوات الثلاث الأخيرة. المؤلَّفان متاحان هنا بالإيطالية.",
      sourceLabel: "Indicazioni nazionali, D.M. 211 لسنة 2010 (بالإيطالية)",
    },
    "espagne-pau-catalogne-2027": {
      country: "إسبانيا",
      title: "PAU 2027، الأدب القشتالي (كتالونيا)",
      level: "نهاية البكالوريا، ولوج الجامعة",
      intro:
        "تنشر كتالونيا كل سنة قراءات امتحان الأدب القشتالي. في 2027 حلّ Fuenteovejuna وRomancero gitano محل La vida es sueño وLuces de bohemia. لخمسة من المؤلفات الستة مسار مراجعة هنا بالإسبانية.",
      sourceLabel: "لائحة قراءات PAU 2027، Generalitat de Catalunya (PDF، بالكتالونية)",
    },
    "espagne-pau-baleares-2027": {
      country: "إسبانيا",
      title: "PAU 2027، اللغة القشتالية والأدب II (جزر البليار)",
      level: "نهاية البكالوريا، ولوج الجامعة",
      intro:
        "تقترح جامعة جزر البليار قراءات للامتحان المشترك في اللغة الإسبانية. وتضم اللائحة أيضًا قصائد لماتشادو وساليناس ولوركا وثيرنودا وفيغيرا وغونثاليث.",
      sourceLabel: "القراءات المقترحة PAU 2027، Universitat de les Illes Balears (PDF، بالإسبانية)",
    },
    "espagne-pau-pays-basque-2027": {
      country: "إسبانيا",
      title: "PAU 2027، اللغة القشتالية والأدب II (إقليم الباسك)",
      level: "نهاية البكالوريا، ولوج الجامعة",
      intro:
        "في إقليم الباسك ثلاث قراءات إلزامية: رواية ومسرحية ومختارات شعرية. ويتناول الامتحان اثنتين من الثلاث.",
      sourceLabel: "تقديم امتحان PAU 2027، جامعة إقليم الباسك (PDF، بالإسبانية)",
    },
    "espagne-pau-canaries-2027": {
      country: "إسبانيا",
      title: "PAU 2027، اللغة القشتالية والأدب II (جزر الكناري)",
      level: "نهاية البكالوريا، ولوج الجامعة",
      intro:
        "تقترح المختارات الرسمية لجزر الكناري عدة عناوين لكل جنس أدبي ولكل عصر. هذه أشهرها. مدرستك هي التي تحدد ما ستقرؤه.",
      sourceLabel: "Antología literaria PAU 2027، Gobierno de Canarias (PDF، بالإسبانية)",
    },
    "espagne-bachibac-2027": {
      country: "إسبانيا",
      title: "Bachibac 2027 و2028: الأدب الفرنسي",
      level: "نهاية البكالوريا، شهادة مزدوجة إسبانية فرنسية",
      intro:
        "في الباشيباك يُقرأ الأدب الفرنسي بالفرنسية. لسنتي 2027 و2028 حددت الدولة موضوع الهوية وروايتين حديثتين. لا تزال الروايتان محميتين ولا يمكن تقديمهما هنا.",
      sourceLabel: "قرار 17 يوليوز 2026، Boletín Oficial del Estado (PDF، بالإسبانية)",
    },
    "malte-am-italien-2027": {
      country: "مالطا",
      title: "MATSEC Advanced، الإيطالية 2027",
      level: "نهاية الثانوي",
      intro:
        "يعتمد امتحان الإيطالية للمستوى المتقدم على مختارات من دانتي إلى بيرانديلو. ثلاثة من المؤلفات المذكورة متاحة هنا كاملة، ويحدد البرنامج الأناشيد والقصائد والمقاطع المطلوب تحضيرها.",
      sourceLabel: "برنامج AM Italian 2027، جامعة مالطا (PDF، بالإنجليزية والإيطالية)",
    },
    "australie-vce-2027": {
      country: "أستراليا",
      title: "VCE 2027, English and Literature (فيكتوريا)",
      level: "السنة الأخيرة من الثانوي (Year 12)",
      intro:
        "هذه لوائح ولاية فيكتوريا، وتختار منها كل مدرسة. وللولايات الأسترالية الأخرى لوائحها الخاصة. تجد هنا نصوص الملك العام بالإنجليزية؛ أما النصوص الحديثة فمحمية وغير متاحة.",
      sourceLabel: "VCE Literature Text List 2027، VCAA (ملف Word، بالإنجليزية)",
    },
    "afrique-ouest-wassce-2030": {
      country: "غرب أفريقيا",
      title: "WASSCE من 2026 إلى 2030، Literature-in-English",
      level: "نيجيريا وغانا وسيراليون وغامبيا وليبيريا",
      intro:
        "لائحة واحدة يضعها مجلس امتحانات غرب أفريقيا (WAEC) تسري على هذه البلدان الخمسة. مسرحية شكسبير من الملك العام، ومعظم النصوص الأخرى محمية.",
      sourceLabel: "اللائحة الرسمية WAEC 2026-2030 (PDF، بالإنجليزية)",
    },
    "ecosse-english-2026": {
      country: "المملكة المتحدة",
      title: "اسكتلندا: National 5 وHigher English",
      level: "نهاية الثانوي، نصوص اسكتلندية",
      intro:
        "لاسكتلندا لائحتها الخاصة من النصوص الاسكتلندية، وقد جُددت لامتحانات 2026 وما بعدها. رواية ستيفنسون مقررة في المستويين.",
      sourceLabel: "Scottish texts for National 5 and Higher English (PDF، بالإنجليزية)",
    },
    "etats-unis-ap-literature": {
      country: "الولايات المتحدة",
      title: "AP English Literature",
      level: "نهاية الثانوي الأمريكي",
      intro:
        "اختيار للاستئناس: لا توجد لائحة وطنية في الولايات المتحدة، ويترك امتحان AP اختيار المؤلفات حرًّا. هذه كلاسيكيات من الملك العام بالإنجليزية يكثر اقتراحها في الأسئلة. لائحة أستاذك هي المرجع أولًا.",
      sourceLabel: "AP Literature Reading List، PrepScholar (موقع تدريب غير رسمي، بالإنجليزية)",
    },
    "canada-cegep-quebec": {
      country: "كندا",
      title: "Cégep في كيبيك: الفرنسية والأدب",
      level: "بعد الثانوي، دروس الفرنسية المشتركة",
      intro:
        "اختيار للاستئناس: في السيجيب يختار كل أستاذ مؤلفات درسه. هذه كلاسيكيات فرنسية ورواية من كيبيك، من الملك العام وبالفرنسية. راجع برنامج درسك.",
    },
    "bresil-fuvest": {
      country: "البرازيل",
      title: "Fuvest: القراءات الإلزامية",
      level: "امتحان ولوج جامعة ساو باولو",
      intro:
        "تعلن Fuvest قراءاتها الإلزامية قبل عدة سنوات. في لوائحها روايتان من الملك العام لماشادو دي أسيس، ويمكن قراءتهما هنا بالبرتغالية. أما المؤلفات الأحدث في هذه اللوائح فمحمية وغير متاحة.",
      sourceLabel: "إعلان اللوائح، Jornal da USP (بالبرتغالية)",
    },
    "pologne-matura": {
      country: "بولندا",
      title: "Matura، język polski: المؤلفات الأجنبية",
      level: "نهاية الثانوي البولندي",
      intro:
        "القراءات الإلزامية في الماتورا هي أساسًا مؤلفات بولندية لا نتوفر عليها بعد. هذه المؤلفات الأجنبية من اللائحة الموجودة على هذا الموقع، بالفرنسية أو الإنجليزية. في بولندا تُقرأ مترجمة.",
      sourceLabel: "الدليل الرسمي للامتحان، CKE (PDF، بالبولندية)",
    },
    "suisse-maturite-professionnelle": {
      country: "سويسرا",
      title: "الباكالوريا المهنية: الامتحان الاتحادي في الفرنسية",
      level: "الامتحان الاتحادي للباكالوريا المهنية",
      intro:
        "تضم اللائحة الرسمية عشرات المؤلفات يختار منها المترشح. هذه المؤلفات التي يمكنك مراجعتها على هذا الموقع، ومسرحية من القرن العشرين لا تزال محمية. تجد اللائحة الكاملة والقواعد في الرابط.",
      sourceLabel: "اللائحة الرسمية للمؤلفات الأدبية، SEFRI (PDF، بالفرنسية)",
    },
    "senegal-terminale": {
      country: "السنغال",
      title: "الفرنسية في السنة النهائية",
      level: "السنة الأخيرة من الثانوي، الشعبتان L وS",
      intro:
        "لكل جنس أدبي يقرأ القسم مؤلَّفًا فرنسيًا وآخر أفريقيًا من اللائحة. للمؤلفات الفرنسية من الملك العام مسار مراجعة هنا. أما المؤلفات الأفريقية فلا تزال محمية: اقرأها في طبعتك.",
      sourceLabel: "برنامج الفرنسية للسنة النهائية، Office du bac (PDF، بالفرنسية)",
    },
    "cambridge-o-level-2027": {
      country: "دولي",
      title: "Cambridge O Level: Literature in English (2010)",
      level: "امتحان 2027، في سن 16 تقريبًا",
      intro:
        "تُجتاز هذه الشهادة في بلدان كثيرة، وتختار كل مدرسة نصوصها من اللائحة. هذه الكلاسيكيات الثلاث من الملك العام في لائحة 2027، وبعض المؤلفات التي لا تزال محمية.",
      sourceLabel: "برنامج 2027، Cambridge International (PDF، بالإنجليزية)",
    },
    "cambridge-a-level-2027": {
      country: "دولي",
      title: "Cambridge International AS & A Level: Literature in English (9695)",
      level: "امتحانات 2027 و2028، نهاية الثانوي",
      intro:
        "تختار كل مدرسة نصوصها من اللائحة الرسمية، وفيها أيضًا شكسبير وتشوسر وجورج إليوت وتوماس هاردي. نبدأ برواية Mansfield Park، وهي من مؤلفات ما قبل 1900.",
      sourceLabel: "برنامج 2027-2028، Cambridge International (PDF، بالإنجليزية)",
    },
  },
  notes: {
    Roman: "رواية",
    "Court roman": "رواية قصيرة",
    "Roman réaliste": "رواية واقعية",
    "Roman naturaliste": "رواية طبيعية",
    "Roman du Québec": "رواية من كيبيك",
    "Roman, au choix": "رواية، اختيارية",
    "Roman à thèse contre la peine de mort": "رواية ضد عقوبة الإعدام",
    "Roman : étudié en édition bilingue": "رواية من العصور الوسطى تُدرس في طبعة ثنائية اللغة",
    "Roman, voie générale : dévoiler les rouages de la société": "رواية، المسلك العام: كشف آليات المجتمع",
    "Roman, voie technologique : anatomie des passions": "رواية، المسلك التكنولوجي: تشريح الأهواء",
    Théâtre: "مسرح",
    "Théâtre : la farce": "مسرح: المسرحية الهزلية القصيرة",
    "Théâtre : la comédie": "مسرح: الكوميديا",
    "Théâtre : mensonge et comédie": "مسرح: الكذب والكوميديا",
    "Théâtre : les jeux du cœur et de la parole": "مسرح: لعبة القلب والكلام",
    "Théâtre, traduction de F. Storr": "مسرح، ترجمة F. Storr",
    "Théâtre, dans le tome 1 du Teatro selecto": "مسرح، في الجزء الأول من Teatro selecto",
    Comédie: "كوميديا",
    "Comédie-ballet": "كوميديا باليه",
    "Drame, lecture intégrale": "دراما، قراءة كاملة",
    Poésie: "شعر",
    "Poésie : émancipations créatrices": "شعر: تحررات إبداعية",
    "Poésie : quatre sonnets à choisir": "شعر: أربع سونيتات للاختيار",
    "Épopée : les réflexions du poète": "ملحمة: تأملات الشاعر",
    "Littérature d'idées : défendre et entretenir la liberté": "أدب الأفكار: الدفاع عن الحرية وصونها",
    "Littérature d'idées : le goût de la science": "أدب الأفكار: حب العلم",
    "Littérature d'idées : la découverte d'un nouvel univers": "أدب الأفكار: اكتشاف عالم جديد",
    "Poésie : dix poèmes de la liste, sept dans notre parcours": "شعر: عشر قصائد في اللائحة، سبع منها في مسارنا",
    "Conte philosophique": "حكاية فلسفية",
    "Récits et morales": "حكايات وعِبر",
    "Récit et morale": "حكاية وعبرة",
    "Récit contre l'injustice": "قصة ضد الظلم",
    "Nouvelle réaliste": "قصة قصيرة واقعية",
    "Nouvelle réaliste, dans les Contes de la Bécasse": "قصة قصيرة واقعية، ضمن Contes de la Bécasse",
    "Nouvelle réaliste, dans le recueil Miss Harriet": "قصة قصيرة واقعية، ضمن مجموعة Miss Harriet",
    "Nouvelle fantastique": "قصة قصيرة عجائبية",
    "Nouvelle fantastique, dans Romans et contes": "قصة قصيرة عجائبية، ضمن Romans et contes",
    "Étude seule ou comparée": "دراسة منفردة أو مقارنة",
    "Étude comparée": "دراسة مقارنة",
    English: "English",
    Literature: "Literature",
    "Literature, traduction de F. Storr": "Literature، ترجمة F. Storr",
    "Literature, nouvelle du recueil The Wife": "Literature، قصة من مجموعة The Wife",
    "Chapitres choisis": "فصول مختارة",
    "Poèmes choisis": "قصائد مختارة",
    "Extraits des chapitres I, VIII et XXI": "مقاطع من الفصول 1 و8 و21",
    "Chants I, III, V, XXVI et XXXIII, en partie": "الأناشيد 1 و3 و5 و26 و33، جزئيًا",
    "L'infinito, A Silvia, Il sabato del villaggio": "L'infinito, A Silvia, Il sabato del villaggio",
    "Annoncé pour la Fuvest 2029": "أُعلن عنها لامتحان Fuvest 2029",
    "Annoncé pour les listes suivantes, année à vérifier auprès de la Fuvest": "أُعلن عنها للوائح اللاحقة؛ تحقق من السنة لدى Fuvest",
    "Niveau de base": "المستوى الأساسي",
    "AQA et Edexcel": "AQA وEdexcel",
    "AQA et Edexcel, avec d'autres contes de guerre": "AQA وEdexcel، مع قصص حرب أخرى",
    AQA: "AQA",
    "Thème : l'identité": "الموضوع: الهوية",
    "Niveau de base, en anglais": "المستوى الأساسي",
    "Niveau de base, en anglais dans le recueil des pièces de Sophocle": "المستوى الأساسي، ضمن مجموعة مسرحيات سوفوكليس",
    "Niveau avancé, un roman européen au choix": "المستوى المتقدم، رواية أوروبية للاختيار",
  },
};
