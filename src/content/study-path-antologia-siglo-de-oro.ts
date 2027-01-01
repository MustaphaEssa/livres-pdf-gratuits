// Anthologie du Siècle d'or : les quinze poèmes de la liste PAU 2027 de Catalogne. Les pages sont celles du PDF du site.
import type { StudyPath } from "./study-paths";

export const ANTOLOGIA_SIGLO_DE_ORO: StudyPath = {
  lang: "es",
  bookSlug: "antologia-poetica-del-siglo-de-oro",
  title: "Antología poética del Siglo de Oro",
  author: "Garcilaso, Fray Luis, San Juan, Góngora, Lope de Vega y Quevedo",
  year: 1648,
  period: "siglos XVI y XVII",
  exam: "PAU 2027, Literatura castellana (Cataluña)",
  theme: "El amor, el tiempo y la vida retirada",
  source: { label: "Lecturas PAU 2027, Generalitat de Catalunya (PDF)", url: "https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/literatura-castellana/02_PAU27_LiteCastellana_Lectures-Obligatories.pdf" },
  metaTitle: "Antología poética del Siglo de Oro: los 15 poemas de la PAU",
  metaDescription:
    "Los 15 poemas del Siglo de Oro de la PAU 2027 en Cataluña: textos con vocabulario, resumen, test de 20 preguntas, citas, métrica, análisis y ficha.",
  lead: "Quince poemas, seis autores y dos siglos. Lee primero la frase de presentación y el vocabulario de cada poema. Después léelo en voz alta: muchas dudas desaparecen al oír el ritmo.",
  unit: { one: "Poema", many: "Poemas" },
  unitNames: [
    "En tanto que de rosa y azucena", "Escrito está en mi alma vuestro gesto", "¡Oh dulces prendas, por mi mal halladas", "¡Qué descansada vida",
    "Noche oscura", "Llama de amor viva", "La más bella niña", "Ándeme yo caliente", "Amarrado al duro banco", "Mira, Zaide, que te aviso",
    "Ir y quedarse, y con quedar partirse", "Un soneto me manda hacer Violante", "Érase un hombre a una nariz pegado", "¡Fue sueño ayer; mañana será tierra!", "Miré los muros de la patria mía",
  ],
  chapterPages: [2, 3, 4, 5, 8, 10, 11, 13, 15, 17, 19, 20, 21, 22, 23],
  chapterEnds: [2, 3, 4, 7, 9, 10, 12, 14, 16, 18, 19, 20, 21, 22, 23],
  lastPage: 23,
  parts: [
    {
      title: "Garcilaso: el amor del Renacimiento",
      units: [1, 2, 3],
      summary:
        "En el primer soneto, el poeta invita a una joven a vivir su belleza antes de que llegue la vejez. En el segundo, dice que lleva a la amada escrita en el alma y que ha nacido solo para quererla. En el tercero, unos objetos que guardaba de ella le devuelven un dolor muy fuerte.",
      points: [
        "El tema del primero es el carpe diem: aprovechar el momento.",
        "El amor es una lectura interior, casi una religión.",
        "El recuerdo feliz hace sufrir más.",
      ],
    },
    {
      title: "La paz y la unión con Dios",
      units: [4, 5, 6],
      summary:
        "Fray Luis de León elogia una vida sencilla en su huerto, lejos del poder y del dinero. San Juan de la Cruz cuenta cómo una amada sale de noche, a escondidas, al encuentro de su Amado. Después, el fuego del amor la hiere con dulzura. La amada es el alma y el Amado es Dios.",
      points: [
        "Vida retirada sigue el tema clásico del beatus ille.",
        "San Juan habla de Dios con las palabras del amor humano.",
        "La paradoja dice lo que no se puede explicar: una llaga es dulce.",
      ],
    },
    {
      title: "Góngora popular",
      units: [7, 8, 9],
      summary:
        "Una recién casada llora junto al mar porque su marido se va a la guerra. En una letrilla alegre, el poeta prefiere el pan tierno y la morcilla a la gloria. En el último poema, un prisionero que rema en una galera pregunta al mar si su esposa sigue viva.",
      points: [
        "Son versos cortos, con estribillo o rima asonante.",
        "El mar es testigo del dolor en dos de los tres poemas.",
        "La burla también toca los mitos, como Píramo y Tisbe.",
      ],
    },
    {
      title: "Lope: la vida hecha verso",
      units: [10, 11, 12],
      summary:
        "Zaida deja a Zaide, un moro valiente que presume en público de su amor. Después, un soneto define la ausencia con una serie de contrarios. El tercero es un juego: el poeta escribe un soneto mientras cuenta que lo escribe.",
      points: [
        "El romance morisco disfraza historias de amor con nombres árabes.",
        "Los infinitivos y las antítesis definen la ausencia.",
        "El último poema habla de sí mismo: es metapoesía.",
      ],
    },
    {
      title: "Quevedo: la burla y la muerte",
      units: [13, 14, 15],
      summary:
        "Quevedo se ríe de un hombre con una nariz enorme, comparada con objetos cada vez más exagerados. En los otros dos sonetos cambia de tono. La vida corre hacia la muerte sin detenerse, y todo lo que el poeta mira, los muros, el campo, su casa y su espada, le recuerda que se acaba.",
      points: [
        "La hipérbole convierte al hombre en una cosa.",
        "El tiempo es una herramienta que cava la tumba.",
        "El desengaño es un gran tema del Barroco.",
      ],
    },
  ],
  quiz: [
    { question: "¿Qué debe hacer la joven del primer soneto?", options: ["Coger el fruto de su primavera", "Entrar en un convento", "Olvidar al poeta"], answer: 0, proof: "*coged de vuestra alegre primavera el dulce fruto*", page: 2 },
    { question: "¿Qué hará el viento helado?", options: ["Mover el mar", "Marchitar la rosa", "Apagar el fuego"], answer: 1, proof: "*Marchitará la rosa* el viento helado", page: 2 },
    { question: "¿Dónde está escrito el rostro de la dama?", options: ["En un libro", "En un árbol", "En el alma del poeta"], answer: 2, proof: "*Escrito está en mi alma* vuestro gesto", page: 3 },
    { question: "¿Cómo eran las prendas en el pasado?", options: ["Dulces y alegres", "Frías y tristes", "Nuevas y caras"], answer: 0, proof: "*dulces y alegres* cuando Dios quería!", page: 4 },
    { question: "¿De qué huye quien tiene una vida descansada?", options: ["Del trabajo", "Del ruido del mundo", "De la noche"], answer: 1, proof: "la del que *huye el mundanal ruido*", page: 5 },
    { question: "¿Qué ha plantado Fray Luis con sus manos?", options: ["Un olivo", "Un rosal", "Un huerto"], answer: 2, proof: "*por mi mano plantado tengo un huerto*", page: 6 },
    { question: "¿Cómo sale el alma en la Noche oscura?", options: ["Sin que nadie la note", "Con su familia", "Cantando"], answer: 0, proof: "*salí sin ser notada* estando ya mi casa sosegada.", page: 8 },
    { question: "¿Qué guía al alma en la noche?", options: ["La luna", "La luz que arde en su corazón", "Una estrella"], answer: 1, proof: "sin otra luz y guía sino *la que en el corazón ardía*.", page: 8 },
    { question: "¿Cómo hiere la llama de amor?", options: ["Con rabia", "En silencio", "Con ternura"], answer: 2, proof: "que *tiernamente hieres*", page: 10 },
    { question: "¿Dónde quiere llorar la más bella niña?", options: ["A orillas del mar", "En la iglesia", "En su huerto"], answer: 0, proof: "Dejadme llorar, *orillas del mar*.", page: 11 },
    { question: "¿Por qué se ha quedado sola?", options: ["Porque su madre ha muerto", "Porque su marido va a la guerra", "Porque ha perdido su casa"], answer: 1, proof: "viendo que sus ojos *a la guerra van*", page: 11 },
    { question: "¿Qué prefiere el poeta de la letrilla en su mesa pobre?", options: ["Píldoras doradas", "Una naranja", "Una morcilla"], answer: 2, proof: "*quiero más una morcilla* que en el asador reviente", page: 13 },
    { question: "¿Dónde está el forzado de Dragut?", options: ["En la playa de Marbella", "En Granada", "En la isla de Malta"], answer: 0, proof: "un forzado de Dragut *en la playa de Marbella*", page: 15 },
    { question: "¿Cuánto tiempo lleva sin libertad?", options: ["Dos años", "Diez años", "Veinte años"], answer: 1, proof: "¡Pues *he vivido diez años* sin libertad y sin ella", page: 15 },
    { question: "¿Qué defecto reprocha Zaida a Zaide?", options: ["Es cobarde", "Es pobre", "Habla demasiado"], answer: 2, proof: "que eres *pródigo de lengua*", page: 17 },
    { question: "¿Qué enseñó Zaide a otro moro?", options: ["Una trenza de Zaida", "Una carta", "Un anillo"], answer: 0, proof: "me dijeron que enseñaste *la trenza de mis cabellos*", page: 18 },
    { question: "¿Cómo llama Lope a todos esos sentimientos contrarios?", options: ["Amistad", "Ausencia", "Libertad"], answer: 1, proof: "es lo que llaman *en el mundo ausencia*", page: 19 },
    { question: "¿Quién pide el soneto a Lope?", options: ["Zaida", "El rey", "Violante"], answer: 2, proof: "Un soneto *me manda hacer Violante*", page: 20 },
    { question: "¿Con qué monumento compara Quevedo la nariz?", options: ["Con una pirámide de Egipto", "Con un castillo", "Con un puente romano"], answer: 0, proof: "érase *una pirámide de Egipto*", page: 21 },
    { question: "¿Qué le recuerda todo lo que mira en el último soneto?", options: ["La guerra", "La muerte", "El amor"], answer: 1, proof: "que no fuese *recuerdo de la muerte*.", page: 23 },
  ],
  quotes: [
    { start: "todo lo mudará la edad ligera,", end: "por no hacer mudanza en su costumbre.", theme: "El tiempo", use: "Para el carpe diem: lo único que no cambia es que todo cambia.", page: 2 },
    { start: "por vos nací, por vos tengo la vida,", end: "por vos he de morir, y por vos muero.", theme: "El amor", use: "Para el amor total de Garcilaso, con la repetición de por vos.", page: 3 },
    { start: "y sigue la escondida senda", end: "por donde han ido los pocos sabios que en el mundo han sido!", theme: "La vida retirada", use: "Para el tema del beatus ille.", page: 5 },
    { start: "¡Oh noche que juntaste Amado con amada,", end: "amada en el Amado transformada!", theme: "La unión con Dios", use: "Para el momento central de la experiencia mística.", page: 8 },
    { start: "¡Oh cauterio suave!", end: "¡Oh regalada llaga!", theme: "La unión con Dios", use: "Para la paradoja: lo que quema y hiere da placer.", page: 10 },
    { start: "Ándeme yo caliente", end: "y ríase la gente.", theme: "La burla", use: "Para la defensa de una vida cómoda, sin pensar en la opinión de los demás.", page: 13 },
    { start: "un alcázar en el pecho,", end: "y en los labios un alcaide.", theme: "El amor", use: "Para decir que un buen amante es valiente y sabe callar.", page: 17 },
    { start: "fuego en el alma,", end: "y en la vida infierno.", theme: "El amor", use: "Para cerrar la definición de la ausencia.", page: 19 },
    { start: "Ya no es ayer;", end: "mañana no ha llegado;", theme: "El tiempo", use: "Para mostrar que el presente se escapa.", page: 22 },
    { start: "y no hallé cosa en que poner los ojos", end: "que no fuese recuerdo de la muerte.", theme: "La muerte", use: "Para el desengaño barroco.", page: 23 },
  ],
  oral: [
    {
      question: "¿Cómo cambia la idea del tiempo de Garcilaso a Quevedo?",
      hints: [
        { label: "Garcilaso", text: "El tiempo invita a disfrutar de la juventud.", page: 2 },
        { label: "Quevedo", text: "Cada hora cava una tumba.", page: 22 },
        { label: "La casa vieja", text: "Ya no queda nada que disfrutar.", page: 23 },
      ],
    },
    {
      question: "¿Cómo habla San Juan de Dios sin nombrarlo?",
      hints: [
        { label: "Los amantes", text: "Una amada sale a buscar a su Amado.", page: 8 },
        { label: "El fuego", text: "La llama da calor, luz y dolor dulce.", page: 10 },
        { label: "El abandono", text: "Al final todo cesa, entre azucenas.", page: 9 },
      ],
    },
    {
      question: "¿Qué papel tiene el humor en estos poemas?",
      hints: [
        { label: "Góngora", text: "Prefiere un pastel a un amor trágico.", page: 14 },
        { label: "Lope", text: "Se burla de la dificultad de escribir.", page: 20 },
        { label: "Quevedo", text: "Exagera una nariz hasta lo imposible.", page: 21 },
      ],
    },
    {
      question: "¿Cómo se expresa la separación de los amantes?",
      hints: [
        { label: "La joven casada", text: "Su cama es ahora demasiado grande.", page: 12 },
        { label: "El prisionero", text: "Pide al mar noticias de su esposa.", page: 15 },
        { label: "La definición", text: "Lope la explica con contrarios.", page: 19 },
      ],
    },
  ],
  sheet: {
    story:
      "La antología recorre dos siglos de poesía española. El Renacimiento de Garcilaso busca la belleza y el equilibrio. Fray Luis y San Juan miran hacia la paz interior y hacia Dios. Góngora y Lope unen lo culto y lo popular. Quevedo, en pleno Barroco, pasa de la risa más cruel al miedo a la muerte.",
    people: [
      { name: "Garcilaso de la Vega", text: "trae a España la poesía italiana; sonetos de amor" },
      { name: "Fray Luis de León", text: "elogio de la vida sencilla, en liras" },
      { name: "San Juan de la Cruz", text: "poesía mística: el alma y Dios" },
      { name: "Luis de Góngora", text: "aquí, su lado popular: romances y letrilla" },
      { name: "Lope de Vega", text: "amor, celos y juego, con gran facilidad" },
      { name: "Francisco de Quevedo", text: "burla feroz y reflexión sobre la muerte" },
    ],
    themes: [
      { name: "El amor", text: "ideal, ausente, celoso o divino" },
      { name: "El tiempo", text: "del carpe diem al desengaño" },
      { name: "La vida retirada", text: "la paz vale más que el poder" },
      { name: "La burla", text: "reírse de uno mismo, de los mitos o de los demás" },
    ],
    quotes: [0, 2, 3, 7, 9],
    passages: [
      { name: "Soneto XXIII de Garcilaso", page: 2 },
      { name: "El principio de Vida retirada", page: 5 },
      { name: "Noche oscura", page: 8 },
      { name: "Miré los muros de la patria mía", page: 23 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Del Renacimiento al Barroco",
        paragraphs: [
          "El Renacimiento, en el siglo XVI, mira a Italia y a los autores clásicos. Busca la armonía: una lengua clara, una naturaleza perfecta, un amor ideal. En la segunda mitad del siglo, la poesía de Fray Luis y de San Juan une esa belleza con la religión.",
          "En el Barroco, al final del siglo XVI y en el XVII, aumenta el contraste. Los poetas juegan con ideas y palabras difíciles, ríen con dureza y piensan en el paso del tiempo. Nada es lo que parece: eso es el desengaño.",
        ],
      },
      {
        title: "Temas heredados",
        paragraphs: [
          "Muchos poemas usan temas de la Antigüedad latina. Carpe diem significa aprovecha el día: es el soneto de la rosa y la azucena. Beatus ille significa dichoso aquel: es el elogio del campo en Fray Luis. Tempus fugit, el tiempo huye, aparece en Quevedo.",
          "Reconocer el tema no basta. Hay que explicar lo que cada autor hace con él. Góngora, por ejemplo, toma en broma la vida sencilla que Fray Luis trataba con seriedad.",
        ],
      },
      {
        title: "Métrica",
        paragraphs: [
          "El soneto tiene catorce versos de once sílabas: dos cuartetos y dos tercetos. Garcilaso, Lope y Quevedo lo usan aquí. La lira, de Vida retirada y Noche oscura, combina cinco versos de siete y once sílabas. Llama de amor viva usa estrofas de seis versos.",
          "El romance tiene versos de ocho sílabas con rima asonante en los pares: Amarrado al duro banco y Mira, Zaide. La más bella niña es un romancillo, con versos más cortos. Ándeme yo caliente es una letrilla, con un estribillo que vuelve al final de cada estrofa.",
        ],
      },
    ],
    passages: [
      { title: "El cabello de oro", quote: "por el hermoso cuello blanco, enhiesto, el viento mueve, esparce y desordena;", comment: "Tres verbos seguidos imitan el movimiento del pelo. El viento es aquí un juego, pero en el último terceto volverá helado y marchitará la rosa.", page: 2 },
      { title: "El final de la noche", quote: "cesó todo y dejéme, dejando mi cuidado entre las azucenas olvidado.", comment: "La acción se para. Dejéme y dejando repiten la idea de abandono. El alma ya no busca: ha encontrado.", page: 9 },
      { title: "El mar y las lágrimas", quote: "bien puedes al mar del Sur vencer en lucientes perlas.", comment: "El prisionero imagina que las lágrimas de su mujer son perlas. Si ella llora, este mar será más rico que los mares famosos por sus perlas.", page: 15 },
      { title: "La tumba de cada día", quote: "Azadas son la hora y el momento", comment: "La metáfora transforma el tiempo en una herramienta. Cada instante cava la tumba del poeta, y él paga el trabajo con su propia pena.", page: 22 },
    ],
    questions: [
      { question: "Compara el soneto XXIII de Garcilaso con Miré los muros de la patria mía.", plan: ["Los dos son sonetos sobre el paso del tiempo.", "Garcilaso habla a una joven y mira la belleza presente.", "Quevedo habla de sí mismo y solo ve ruina: del Renacimiento al Barroco."] },
      { question: "Explica la sátira en Érase un hombre a una nariz pegado.", plan: ["La repetición de érase construye un retrato por acumulación.", "Las metáforas son cada vez más exageradas.", "Algunas alusiones, como sayón y escriba o las doce tribus, repiten prejuicios contra los judíos propios de la época: hay que explicarlas, no celebrarlas."] },
      { question: "¿Qué tienen en común Vida retirada y Ándeme yo caliente?", plan: ["Los dos rechazan el poder y la riqueza.", "Fray Luis busca la paz del alma, con tono grave.", "Góngora defiende los placeres de la mesa, con humor y estribillo popular."] },
    ],
  },
  checked: "2027-01-01",
};
