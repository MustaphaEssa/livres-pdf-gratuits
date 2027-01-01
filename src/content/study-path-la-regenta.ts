// Leopoldo Alas, Clarín, « La Regenta » (1884-1885), édition de 1900. Les pages sont celles du PDF du site.
import type { StudyPath } from "./study-paths";

export const LA_REGENTA: StudyPath = {
  lang: "es",
  bookSlug: "la-regenta",
  title: "La Regenta",
  author: "Leopoldo Alas, Clarín",
  year: 1885,
  exam: "PAU 2027, Lengua Castellana y Literatura II (Baleares)",
  theme: "Una mujer frente a una ciudad",
  source: { label: "Lecturas propuestas PAU 2027, Universitat de les Illes Balears (PDF)", url: "https://estudis.uib.es/documents/d/estudis-de-la-uib/lecturas_propuestas" },
  metaTitle: "La Regenta de Clarín: resumen, personajes, test y análisis",
  metaDescription:
    "La Regenta de Clarín: plan de lectura de los 30 capítulos, resumen por partes, personajes, test de 20 preguntas con la página, citas, análisis y ficha.",
  lead: "Es una novela larga: avanza capítulo a capítulo y apóyate en los resúmenes. Aquí seguirás a Ana Ozores, atrapada entre un marido distante, un sacerdote ambicioso y un seductor. El texto es el de la edición de 1900, con el prólogo de Galdós.",
  unit: { one: "Capítulo", many: "Capítulos" },
  chapterPages: [8, 27, 38, 50, 63, 83, 95, 109, 128, 142, 153, 172, 199, 222, 233, 251, 274, 288, 301, 317, 339, 360, 381, 392, 404, 416, 434, 454, 472, 496],
  chapterEnds: [27, 38, 50, 63, 83, 95, 109, 128, 142, 153, 172, 199, 222, 233, 250, 274, 288, 301, 317, 339, 360, 381, 392, 404, 416, 434, 454, 472, 496, 526],
  lastPage: 526,
  parts: [
    {
      title: "Vetusta y la infancia de Ana",
      from: 1,
      to: 5,
      summary:
        "Don Fermín de Pas, Magistral de la catedral, observa Vetusta con un catalejo desde la torre. Ana Ozores, llamada la Regenta, pasa a ser su hija de confesión. Por la noche, Ana recuerda su niñez sin madre, la calumnia de la barca de Trébol y los años con sus tías. Ellas se burlaron de sus versos y buscaron para ella un buen matrimonio. Ana se casó con don Víctor Quintanar, mucho mayor, sin amarlo.",
      points: [
        "El Magistral mira la ciudad como una presa.",
        "Una calumnia infantil marca a Ana para siempre.",
        "Ana se casa por falta de otra salida.",
      ],
    },
    {
      title: "El Casino, los marqueses y la tentación",
      from: 6,
      to: 10,
      summary:
        "Conocemos el Casino y a su presidente, don Álvaro Mesía, famoso seductor. En casa de los marqueses de Vegallana prepara la conquista de la Regenta. Ana sale contenta de su confesión general, porque el Magistral le ha hablado como un hermano. Pero la tristeza vuelve. Una noche, sola en casa, ve a Mesía junto a la verja del parque y huye a su alcoba.",
      points: [
        "El Casino es el centro del chisme masculino.",
        "Ana busca en la religión algo que dé sentido a su vida.",
        "El deseo por Mesía la atrae y la asusta.",
      ],
    },
    {
      title: "Un día en la vida del Magistral",
      from: 11,
      to: 15,
      summary:
        "Seguimos a don Fermín durante un solo día: su trabajo, sus visitas, su poder sobre el Obispo y sus rumores de negocios. Come en casa de los marqueses, donde muestra su fuerza al bajar a Obdulia de un columpio. Espera con celos noticias de Ana. De noche discute con su madre, doña Paula, que lo sacó de la pobreza y lo domina. Desde el balcón oye a don Santos, arruinado, que lo llama ladrón.",
      points: [
        "El Magistral manda en la ciudad, pero obedece a su madre.",
        "Su interés por Ana deja de ser solo espiritual.",
        "Don Santos encarna a las víctimas de su negocio.",
      ],
    },
    {
      title: "Entre la fe y el deseo",
      from: 16,
      to: 25,
      summary:
        "Ana se emociona con el Don Juan Tenorio en el teatro. El Magistral la recibe como hermana del alma y le aconseja leer a Santa Teresa. Una enfermedad la lleva al misticismo. Don Santos muere sin sacramentos y el pueblo culpa al Magistral, cuyo prestigio se hunde. En el baile del Casino, Ana se desmaya en brazos de Mesía. Don Fermín no puede ocultar sus celos y Ana comprende que él también la ama.",
      points: [
        "Ana pasa de un extremo a otro.",
        "El baile muestra lo que ella intenta negar.",
        "El confesor se revela como un hombre enamorado.",
      ],
    },
    {
      title: "La procesión, la caída y el castigo",
      from: 26,
      to: 30,
      summary:
        "Para defender al Magistral, Ana camina descalza en la procesión y se arrepiente. Después se aleja de él, mejora en el campo y cede a Mesía. Petra, la criada, avisa al Magistral y adelanta el reloj para que don Víctor descubra a los amantes. Hay un duelo: don Víctor muere y Mesía huye a Madrid. Toda Vetusta abandona a Ana, salvo Frígilis. Cuando vuelve a la catedral, el Magistral la rechaza con furia.",
      points: [
        "La procesión es el triunfo público del Magistral.",
        "Petra actúa por venganza y por interés.",
        "La ciudad castiga el escándalo, no el engaño.",
      ],
    },
  ],
  quiz: [
    { question: "¿Qué hace Vetusta al empezar la novela?", options: ["Duerme la siesta", "Celebra una fiesta", "Va a misa"], answer: 0, proof: "La heroica ciudad *dormía la siesta*.", page: 8 },
    { question: "¿Qué lleva el Magistral a la torre?", options: ["Un libro de rezos", "Un anteojo", "Una campana pequeña"], answer: 1, proof: "había mirado *por el anteojo del Provisor*", page: 13 },
    { question: "¿Qué es Vetusta para don Fermín?", options: ["Su cárcel", "Su familia", "Su pasión y su presa"], answer: 2, proof: "Vetusta era *su pasión y su presa*.", page: 13 },
    { question: "¿Dónde pasó Ana una noche, de niña, con Germán?", options: ["En la barca de Trébol", "En la catedral", "En el bosque"], answer: 0, proof: "se encontró *en la barca de Trébol*, a medianoche, al lado de Germán", page: 42 },
    { question: "¿Cómo reaccionan las tías al descubrir los versos de Ana?", options: ["Los publican", "Se quedan escandalizadas", "Los leen con orgullo"], answer: 1, proof: "no hubiera sido mayor *la estupefacción de aquellas solteronas*", page: 75 },
    { question: "¿Qué edad tenía Ana cuando conoció a don Víctor?", options: ["Quince años", "Treinta años", "Diecinueve años"], answer: 2, proof: "Tenía entonces la señorita doña Ana Ozores *diez y nueve años*", page: 77 },
    { question: "¿Qué siente Ana por su marido al casarse?", options: ["No lo ama, pero quiere intentarlo", "Un amor apasionado", "Odio"], answer: 0, proof: "No le amaba, no; pero *procuraría amarle*", page: 82 },
    { question: "¿Qué animal mira a Ana junto a la fuente y le da asco?", options: ["Una serpiente", "Un sapo", "Un cuervo"], answer: 1, proof: "*Un sapo* en cuclillas, miraba a la Regenta", page: 133 },
    { question: "¿Qué hace Ana cuando ve a Mesía junto al parque?", options: ["Le abre la verja", "Llama a su marido", "Se esconde en su alcoba"], answer: 2, proof: "corrió a *esconderse en su alcoba*", page: 150 },
    { question: "¿Qué negocio atribuyen al Magistral sus enemigos?", options: ["Un bazar de artículos de iglesia", "Una mina", "El Casino"], answer: 0, proof: "*el bazar de artículos de iglesia*", page: 155 },
    { question: "¿Con qué objeto abandonado se compara Ana?", options: ["Con una flor seca", "Con un cigarro", "Con un libro viejo"], answer: 1, proof: "Ella era también *como aquel cigarro*", page: 251 },
    { question: "¿Cómo aparece Mesía en la plaza el día de los Santos?", options: ["A pie, con una capa", "En un coche cerrado", "Montado en un caballo blanco"], answer: 2, proof: "jinete en soberbio *caballo blanco*", page: 257 },
    { question: "¿Cómo se presenta don Pompeyo Guimarán ante la ciudad?", options: ["Como el único ateo", "Como un santo", "Como un poeta"], answer: 0, proof: "Don Pompeyo era *el ateo de Vetusta*.", page: 318 },
    { question: "¿Qué le ocurre a Ana en el baile del Casino?", options: ["Discute con Obdulia", "Se desmaya", "Se marcha sin bailar"], answer: 1, proof: "vio que *estaba desmayada*", page: 403 },
    { question: "¿Con qué se compara el Magistral durante la procesión?", options: ["Con un rey", "Con un soldado", "Con la cáscara de un sacerdote"], answer: 2, proof: "Él era *la cáscara de un sacerdote*", page: 432 },
    { question: "¿Qué descubre don Víctor por culpa del reloj adelantado?", options: ["A Mesía, que sale de su casa", "A un ladrón en la cocina", "A Petra con una carta"], answer: 0, proof: "*¡Es Álvaro!*» pensó don Víctor", page: 488 },
    { question: "¿Cómo está Quintanar antes de disparar en el duelo?", options: ["Furioso", "Triste, pero sin miedo", "Aterrorizado"], answer: 1, proof: "no tenía miedo, pero *desfallecía de tristeza*", page: 515 },
    { question: "¿Qué hace Mesía después del duelo?", options: ["Se entrega a la justicia", "Visita a Ana", "Toma el tren de Madrid"], answer: 2, proof: "pocas horas después *tomaba el tren de Madrid*", page: 515 },
    { question: "¿Quién acompaña a Ana cuando todos la abandonan?", options: ["Frígilis", "Visitación", "Obdulia"], answer: 0, proof: "*Frígilis era el amigo constante*, el compañero de sus tristezas.", page: 523 },
    { question: "¿Quién besa a Ana al final, mientras está desmayada?", options: ["El Magistral", "Celedonio", "Mesía"], answer: 1, proof: "*Celedonio* sintió un deseo miserable", page: 526 },
  ],
  quotes: [
    { start: "La heroica ciudad", end: "dormía la siesta.", theme: "Vetusta", use: "Para la ironía del comienzo: una ciudad heroica que solo duerme.", page: 8 },
    { start: "Vetusta era su pasión", end: "y su presa.", theme: "El poder", use: "Para el retrato del Magistral, que quiere dominar la ciudad.", page: 13 },
    { start: "Él era", end: "el amo del amo.", theme: "El poder", use: "Para su autoridad real, superior a la del Obispo.", page: 14 },
    { start: "No he conocido ninguna literata", end: "que fuese mujer de bien.", theme: "La mujer", use: "Para mostrar cómo la sociedad castiga a una mujer que escribe.", page: 75 },
    { start: "No le amaba, no;", end: "pero procuraría amarle", theme: "El matrimonio", use: "Para explicar el origen de la insatisfacción de Ana.", page: 82 },
    { start: "Sólo ella estaba allí", end: "como en un destierro.", theme: "La soledad", use: "Para oponer a Ana y a los demás vetustenses, contentos con su vida.", page: 144 },
    { start: "¡si yo tuviese que confesarle los míos!...", end: "¡Qué asco le darían!", theme: "La hipocresía", use: "El confesor reconoce en secreto sus propios pecados.", page: 250 },
    { start: "Me cegó la vanidad,", end: "no la piedad,", theme: "La religión", use: "Ana juzga su propio sacrificio en plena procesión.", page: 432 },
    { start: "algo que interrumpía la monotonía eterna", end: "de la ciudad triste.", theme: "La hipocresía", use: "Para el placer secreto que la ciudad siente con el escándalo.", page: 519 },
    { start: "Había creído sentir sobre la boca", end: "el vientre viscoso y frío de un sapo.", theme: "Vetusta", use: "La última frase: la ciudad entera parece resumida en ese asco.", page: 526 },
  ],
  oral: [
    {
      question: "¿Es Ana Ozores culpable o víctima?",
      hints: [
        { label: "La infancia", text: "Crece sin madre y sufre una calumnia.", page: 42 },
        { label: "El matrimonio", text: "Se casa sin amor con un hombre mucho mayor.", page: 82 },
        { label: "El juicio", text: "Otras mujeres engañan también, pero sin escándalo.", page: 519 },
      ],
    },
    {
      question: "¿Por qué se puede decir que Vetusta es un personaje?",
      hints: [
        { label: "El comienzo", text: "La ciudad duerme y hace la digestión.", page: 8 },
        { label: "La mirada", text: "Todos devoran a Ana con los ojos en la procesión.", page: 428 },
        { label: "El castigo", text: "Después de la muerte de don Víctor, nadie entra en su casa.", page: 519 },
      ],
    },
    {
      question: "¿Cómo es el Magistral: un hombre malvado o un hombre atrapado?",
      hints: [
        { label: "La ambición", text: "Quiso llegar muy alto y se conforma con Vetusta.", page: 14 },
        { label: "La sotana", text: "Se agita dentro de ella como entre cadenas.", page: 408 },
        { label: "El final", text: "Da un paso de asesino y luego huye temblando.", page: 525 },
      ],
    },
    {
      question: "¿Qué diferencia a Frígilis del resto de Vetusta?",
      hints: [
        { label: "La naturaleza", text: "Planta eucaliptos y vive al aire libre.", page: 144 },
        { label: "La lealtad", text: "Duerme en el caserón para velar a Ana.", page: 521 },
        { label: "La ayuda", text: "Consigue para ella la paga de viuda.", page: 523 },
      ],
    },
  ],
  sheet: {
    story:
      "Ana Ozores, casada con un antiguo regente mucho mayor que ella, se ahoga en Vetusta. Busca consuelo en la religión con el Magistral, que se enamora de ella, y termina cediendo a don Álvaro Mesía. Una criada descubre el secreto. Don Víctor muere en un duelo y la ciudad da la espalda a Ana.",
    people: [
      { name: "Ana Ozores", text: "la Regenta, sensible, sola e insatisfecha" },
      { name: "Don Fermín de Pas", text: "Magistral de la catedral, ambicioso y celoso" },
      { name: "Don Álvaro Mesía", text: "presidente del Casino, seductor y cobarde" },
      { name: "Don Víctor Quintanar", text: "marido de Ana, aficionado a la caza y al teatro" },
      { name: "Doña Paula", text: "madre del Magistral, dominante y codiciosa" },
      { name: "Frígilis", text: "Tomás Crespo, amigo fiel y amante de la naturaleza" },
    ],
    themes: [
      { name: "La hipocresía", text: "importa la apariencia, no la virtud" },
      { name: "La insatisfacción", text: "Ana busca un ideal que Vetusta no ofrece" },
      { name: "La religión y el poder", text: "la fe se mezcla con la ambición" },
      { name: "La condición de la mujer", text: "pocas salidas y un juicio más duro" },
    ],
    quotes: [0, 1, 4, 8, 9],
    passages: [
      { name: "El Magistral en la torre", page: 13 },
      { name: "El cigarro y las campanas", page: 251 },
      { name: "La procesión del Viernes Santo", page: 428 },
      { name: "El final en la catedral", page: 524 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "Leopoldo Alas, que firma Clarín, nace en Zamora en 1852 y muere en Oviedo en 1901. Es profesor de Derecho y un crítico literario temido. Publica La Regenta en dos tomos, entre 1884 y 1885. Oviedo le sirve de modelo para Vetusta.",
          "España vive la Restauración, una época de orden aparente. En la novela, la nobleza, el clero y los políticos se reparten la ciudad. El libro se compara a menudo con Madame Bovary, de Flaubert, por el tema de la mujer casada e insatisfecha.",
        ],
      },
      {
        title: "Construcción",
        paragraphs: [
          "La novela tiene dos partes de quince capítulos. La primera ocupa solo tres días y presenta a los personajes y su pasado. La segunda abarca unos tres años y avanza más deprisa hacia el desastre.",
          "El relato forma un círculo. Empieza y termina en otoño, con viento sur y en la catedral. El sapo que Ana ve junto a la fuente vuelve en la última frase.",
        ],
      },
      {
        title: "Narrador y estilo",
        paragraphs: [
          "Un narrador que lo sabe todo entra en la mente de los personajes. Usa mucho el estilo indirecto libre: el pensamiento aparece en tercera persona, mezclado con la voz del narrador. En esta edición suele ir entre comillas.",
          "La ironía está en todas partes, desde la primera frase. Del naturalismo, Clarín toma el peso de la educación, del ambiente y de los nervios. Pero no reduce a Ana a esas causas: también la vemos dudar y decidir.",
        ],
      },
    ],
    passages: [
      { title: "El hambre de poder", quote: "Lo que sentía en presencia de la heroica ciudad era gula;", comment: "Gula es un pecado capital, y aquí lo comete un sacerdote. El narrador vuelve a llamar heroica a la ciudad y repite la ironía del principio.", page: 13 },
      { title: "El cigarro apagado", quote: "una cosa que no había servido para uno y que ya no podía servir para otro.", comment: "Ana se ve como un objeto abandonado por su marido. Un resto de la vida diaria se convierte en símbolo de una existencia.", page: 251 },
      { title: "El triunfo del confesor", quote: "prisionera con cadenas invisibles", comment: "El Magistral ve la procesión como una victoria propia. La imagen de las cadenas descubre que confunde la fe de Ana con su dominio.", page: 432 },
      { title: "La ciudad satisfecha", quote: "Todas somos iguales", comment: "Es lo que dicen las miradas de Obdulia. La caída de Ana tranquiliza a quienes envidiaban su virtud.", page: 519 },
    ],
    questions: [
      { question: "Explica la función del espacio en La Regenta.", plan: ["La torre: dominar con la mirada.", "El caserón y el parque: encierro y tentación.", "La catedral: lugar del principio y del final."] },
      { question: "Compara al Magistral y a Mesía.", plan: ["Los dos ven a Ana como una conquista.", "Uno usa la palabra religiosa, el otro la seducción.", "Ninguno la ayuda cuando cae."] },
      { question: "¿Qué critica Clarín en la sociedad de Vetusta?", plan: ["Una nobleza ociosa y un clero ambicioso.", "Una moral que solo castiga el escándalo.", "La falta de salidas para una mujer inteligente."] },
    ],
  },
  checked: "2027-01-01",
};
