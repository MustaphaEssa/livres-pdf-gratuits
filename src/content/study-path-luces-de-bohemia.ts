// Ramón del Valle-Inclán, « Luces de Bohemia » (1924). Les pages sont celles du PDF du site.
import type { StudyPath } from "./study-paths";

export const LUCES_DE_BOHEMIA: StudyPath = {
  lang: "es",
  bookSlug: "luces-de-bohemia-esperpento",
  title: "Luces de Bohemia",
  author: "Ramón del Valle-Inclán",
  year: 1924,
  exam: "PAU 2027, Lengua Castellana y Literatura II (Baleares y Canarias)",
  theme: "El esperpento y la crítica de España",
  source: { label: "Lecturas propuestas PAU 2027, Universitat de les Illes Balears (PDF)", url: "https://estudis.uib.es/documents/d/estudis-de-la-uib/lecturas_propuestas" },
  metaTitle: "Luces de Bohemia: resumen por escenas, test y análisis",
  metaDescription:
    "Luces de Bohemia de Valle-Inclán: plan de lectura, resumen por escenas, test de 20 preguntas con la página, citas, análisis del esperpento y ficha.",
  lead: "Sigue a Max Estrella en su última noche, escena a escena, y prepárate para explicar el esperpento. Cada respuesta remite a la página exacta.",
  unit: { one: "Escena", many: "Escenas" },
  unitNames: ["1.ª", "2.ª", "3.ª", "4.ª", "5.ª", "6.ª", "7.ª", "8.ª", "9.ª", "10.ª", "11.ª", "12.ª", "13.ª", "14.ª", "última"],
  chapterPages: [4, 11, 17, 26, 37, 41, 47, 54, 63, 70, 77, 81, 88, 96, 103],
  lastPage: 110,
  parts: [
    {
      title: "La buhardilla, la librería y la taberna",
      from: 1,
      to: 3,
      summary:
        "Max Estrella, poeta ciego y pobre, pierde las cuatro crónicas que le daban de comer. Propone a su mujer, Madama Collet, morir juntos. Don Latino de Hispalis se lo lleva a la calle. Van a la librería de Zaratustra, donde los libros de Max se han vendido por tres pesetas. En la taberna, Max empeña la capa para recuperar un décimo de lotería.",
      points: [
        "La muerte aparece desde la primera escena.",
        "Zaratustra y don Latino engañan a Max.",
        "El décimo termina en 5775.",
      ],
    },
    {
      title: "La calle, la comisaría y el calabozo",
      from: 4,
      to: 6,
      summary:
        "Es una noche de protestas en Madrid. Max se encuentra con los jóvenes modernistas, compra por fin el décimo y grita contra la Academia. Los guardias lo detienen por borracho. En el calabozo conoce a un obrero catalán, anarquista, que sabe que lo van a matar. Los dos hombres se abrazan.",
      points: [
        "Max se siente pueblo y se burla del poder.",
        "El preso anuncia su propia muerte.",
        "El abrazo es uno de los momentos más serios de la obra.",
      ],
    },
    {
      title: "El periódico, el ministro y el café",
      from: 7,
      to: 9,
      summary:
        "Los modernistas piden ayuda en la redacción de un periódico. Max sale libre y va a protestar ante el ministro, un antiguo compañero de estudios. El ministro le ofrece un sueldo que sale de los fondos de la Policía. Max lo acepta y se avergüenza. Después cena en el café con Rubén Darío, con quien habla de la muerte.",
      points: [
        "La prensa dice lo que le mandan.",
        "Max se vende, y lo sabe.",
        "Rubén teme a la muerte; Max la corteja.",
      ],
    },
    {
      title: "El niño muerto y la muerte de Max",
      from: 10,
      to: 12,
      summary:
        "En un paseo, Max habla con una joven prostituta, la Lunares. Más tarde ve a una madre con su hijo muerto en brazos, víctima de un tiro. Se oye que han matado al preso catalán. En la puerta de su casa, Max explica a don Latino qué es el esperpento. Luego muere de frío, y don Latino le quita la cartera.",
      points: [
        "La escena 11.ª es trágica, sin burla para la madre.",
        "La escena 12.ª contiene la teoría del esperpento.",
        "Don Latino cree, o finge creer, que su amigo está borracho.",
      ],
    },
    {
      title: "El velatorio, el cementerio y el décimo",
      from: 13,
      to: 15,
      summary:
        "En el velatorio, Basilio Soulinake afirma que Max no está muerto. Una cerilla demuestra que sí. En el cementerio hablan los sepultureros, Rubén y el marqués de Bradomín. En la taberna, don Latino gasta el dinero del décimo, que ha salido premiado. Un periódico cuenta que han muerto dos mujeres por el tufo de un brasero: parecen ser la mujer y la hija de Max.",
      points: [
        "El dolor de la familia se mezcla con lo ridículo.",
        "El premio llega demasiado tarde y a manos de un ladrón.",
        "La última palabra importante es «esperpento».",
      ],
    },
  ],
  quiz: [
    { question: "¿Cómo es el Madrid de la obra, según la acotación inicial?", options: ["Absurdo, brillante y hambriento", "Alegre, rico y tranquilo", "Antiguo, triste y vacío"], answer: 0, proof: "La acción en un *Madrid absurdo, brillante y hambriento*.", page: 4 },
    { question: "¿Qué pierde la familia al principio?", options: ["La casa", "El dinero de cuatro crónicas", "Un décimo premiado"], answer: 1, proof: "¡Collet, *mal vamos a vernos sin esas cuatro crónicas*!", page: 5 },
    { question: "¿Cuánto han dado por los libros de Max?", options: ["Cien pesetas", "Diez pesetas", "Tres pesetas"], answer: 2, proof: "¡Tres pesetas, Max! *¡Tres cochinas pesetas!*", page: 9 },
    { question: "¿Dónde ve Max la gran miseria de España?", options: ["En su manera de ver la vida y la muerte", "En la falta de ferrocarriles", "En el clima de Castilla"], answer: 0, proof: "la gran miseria moral, está en su *chabacana sensibilidad ante los enigmas de la vida y de la muerte*.", page: 15 },
    { question: "¿Qué número lleva el décimo?", options: ["El 1924", "El 5775", "El 7557"], answer: 1, proof: "*¡5775!* ¡El número de la suerte!", page: 27 },
    { question: "¿Con quién se identifica Max en la calle?", options: ["Con los académicos", "Con los guardias", "Con el pueblo"], answer: 2, proof: "*¡Yo me siento pueblo!*", page: 29 },
    { question: "¿Qué seudónimo se da Max en la comisaría?", options: ["Mala Estrella", "Homero", "El Ciego"], answer: 0, proof: "Mi nombre es Máximo Estrella. *Mi seudónimo Mala Estrella.*", page: 38 },
    { question: "¿Por qué se rebeló el preso catalán?", options: ["Por una deuda de juego", "Por no querer dejar el telar para ir a la guerra", "Por un robo en la fábrica"], answer: 1, proof: "*No quise dejar el telar por ir a la guerra*", page: 45 },
    { question: "¿Qué muerte espera el preso?", options: ["La horca", "Una enfermedad", "Que le disparen diciendo que huía"], answer: 2, proof: "*Cuatro tiros por intento de fuga.*", page: 45 },
    { question: "¿Qué dirá la prensa al día siguiente, según Max?", options: ["Lo que le manden", "Toda la verdad", "Nada"], answer: 0, proof: "¿Qué dirá mañana esa prensa canalla? MAX *Lo que le manden.*", page: 46 },
    { question: "¿De qué vive un escritor como Max, según él mismo?", options: ["De las letras, que dan fama y dinero", "De las letras, que son hambre", "De la política"], answer: 1, proof: "*¡Las letras son colorín, pingajo y hambre!*", page: 58 },
    { question: "¿De dónde sale el dinero que da el ministro?", options: ["De una herencia", "De la Academia", "De los fondos de Policía"], answer: 2, proof: "*de los fondos de Policía*", page: 63 },
    { question: "¿Qué espera Max después de la muerte?", options: ["Nada", "El paraíso", "La fama"], answer: 0, proof: "Para mí, *no hay nada tras la última mueca*.", page: 69 },
    { question: "¿A quién lleva en brazos la verdulera?", options: ["A su marido herido", "A su hijo muerto", "A un guardia"], answer: 1, proof: "Una verdulera, que tiene a *su chico muerto en los brazos*.", page: 78 },
    { question: "¿Quién inventó el esperpentismo, según Max?", options: ["Cervantes", "Rubén Darío", "Goya"], answer: 2, proof: "*El esperpentismo lo ha inventado Goya.*", page: 83 },
    { question: "¿Qué hace don Latino cuando Max muere?", options: ["Le quita la cartera", "Llama a un médico", "Reza junto a él"], answer: 0, proof: "Max, *me llevo tu cartera*, y te la devolveré mañana.", page: 87 },
    { question: "¿De qué acusa Claudinita a don Latino?", options: ["De haber vendido los libros", "De ser el asesino de Max", "De no pagar el entierro"], answer: 1, proof: "¡Ese hombre es *el asesino de papá*!", page: 92 },
    { question: "¿Qué se premia en España, según la conversación del cementerio?", options: ["El mérito", "La paciencia", "Robar y ser sinvergüenza"], answer: 2, proof: "En España el mérito no se premia. *Se premia el robar y el ser sinvergüenza.*", page: 96 },
    { question: "¿De dónde viene el dinero de don Latino en la última escena?", options: ["Del décimo premiado", "De una crónica", "Del ministro"], answer: 0, proof: "*Usted ha cobrado un décimo* que yo he vendido.", page: 105 },
    { question: "¿Qué noticia trae el periódico al final?", options: ["La caída del Gobierno", "La muerte de dos señoras asfixiadas", "El premio de la lotería"], answer: 1, proof: "El tufo de un brasero. *Dos señoras asfixiadas.*", page: 109 },
  ],
  quotes: [
    { start: "La acción en un Madrid", end: "absurdo, brillante y hambriento.", theme: "Madrid", use: "Para presentar el espacio: tres adjetivos resumen la obra.", page: 4 },
    { start: "Yo soy el dolor", end: "de un mal sueño.", theme: "Identidad", use: "Para el sufrimiento de Max en el calabozo.", page: 43 },
    { start: "En España el trabajo y la inteligencia", end: "siempre se han visto menospreciados.", theme: "Crítica social", use: "Para la alianza entre el obrero y el poeta.", page: 43 },
    { start: "¡Las letras son", end: "colorín, pingajo y hambre!", theme: "Bohemia", use: "Para la pobreza del escritor.", page: 58 },
    { start: "La Leyenda Negra en estos días menguados", end: "es la Historia de España.", theme: "España", use: "Para la desesperación de Max después de ver al niño muerto.", page: 81 },
    { start: "Los héroes clásicos reflejados en los espejos cóncavos", end: "dan el Esperpento.", theme: "Esperpento", use: "La definición que hay que saber: la deformación de lo noble.", page: 83 },
    { start: "El sentido trágico de la vida española", end: "solo puede darse con una estética sistemáticamente deformada.", theme: "Esperpento", use: "Para explicar que la deformación sirve para decir la verdad.", page: 83 },
    { start: "España es una deformación grotesca", end: "de la civilización europea.", theme: "España", use: "Para mostrar que lo deforme es el país, no solo el estilo.", page: 83 },
    { start: "Las imágenes más bellas", end: "en un espejo cóncavo son absurdas.", theme: "Esperpento", use: "Para explicar la imagen del espejo.", page: 84 },
    { start: "¡Hoy hemos enterrado", end: "al primer poeta de España!", theme: "Gloria y olvido", use: "Para la ironía del final: quien lo dice se ha quedado con su dinero.", page: 103 },
  ],
  oral: [
    {
      question: "¿Qué es el esperpento y cómo se ve en la obra?",
      hints: [
        { label: "La teoría", text: "Los héroes clásicos se miran en un espejo que los deforma.", page: 83 },
        { label: "El objetivo", text: "Deformar la expresión para mostrar la vida miserable de España.", page: 84 },
        { label: "Un ejemplo", text: "La prueba de la cerilla en el velatorio.", page: 96 },
      ],
    },
    {
      question: "¿Max Estrella es un héroe?",
      hints: [
        { label: "La dignidad", text: "Responde con orgullo a la autoridad.", page: 38 },
        { label: "La solidaridad", text: "Abraza al preso como a un hermano.", page: 46 },
        { label: "La caída", text: "Acepta el dinero del ministro y se llama canalla.", page: 61 },
      ],
    },
    {
      question: "¿Qué instituciones critica Valle-Inclán?",
      hints: [
        { label: "La Policía", text: "Max dice que está reclutada entre la canalla.", page: 56 },
        { label: "La prensa", text: "Escribe lo que le mandan.", page: 46 },
        { label: "El Gobierno", text: "Un ministro ayuda a un amigo con dinero público.", page: 63 },
      ],
    },
    {
      question: "¿Qué papel tiene don Latino?",
      hints: [
        { label: "El mal amigo", text: "Trae a Max las tres pesetas por sus libros.", page: 9 },
        { label: "El ladrón", text: "Se lleva la cartera del muerto.", page: 87 },
        { label: "El superviviente", text: "Gasta el premio en la taberna.", page: 105 },
      ],
    },
  ],
  sheet: {
    story:
      "En una noche de Madrid, el poeta ciego Max Estrella recorre librerías, tabernas, un calabozo, un ministerio y un café con don Latino. Ve la injusticia, conoce a un preso al que matan y a una madre con su hijo muerto. Define el esperpento y muere en la puerta de su casa. Don Latino cobra su décimo premiado.",
    people: [
      { name: "Max Estrella", text: "poeta ciego, pobre, orgulloso y lúcido" },
      { name: "Don Latino de Hispalis", text: "compañero de Max, cínico y aprovechado" },
      { name: "Madama Collet y Claudinita", text: "mujer e hija de Max" },
      { name: "El preso catalán", text: "obrero anarquista, condenado de antemano" },
      { name: "El ministro", text: "antiguo compañero de Max que dejó las letras por la política" },
      { name: "Rubén Darío", text: "el gran poeta modernista, convertido en personaje" },
    ],
    themes: [
      { name: "El esperpento", text: "deformar para mostrar la verdad" },
      { name: "La crítica de España", text: "poder, policía, prensa y religión" },
      { name: "La bohemia", text: "talento sin dinero ni reconocimiento" },
      { name: "La muerte", text: "anunciada desde la primera escena" },
    ],
    quotes: [0, 2, 5, 6, 7],
    passages: [
      { name: "El abrazo en el calabozo", page: 46 },
      { name: "El niño muerto", page: 78 },
      { name: "La teoría del esperpento", page: 83 },
      { name: "El final en la taberna", page: 109 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "El libro sale en 1924. Valle-Inclán retrata un Madrid de huelgas, represión y miseria, en la España de principios del siglo XX. Muchas alusiones remiten a la actualidad de la época.",
          "Max Estrella recuerda a los escritores bohemios de ese tiempo. Junto a los personajes inventados aparece un poeta real, Rubén Darío, que encarna el Modernismo.",
        ],
      },
      {
        title: "Construcción",
        paragraphs: [
          "Son quince escenas breves, cada una en un lugar distinto. El viaje empieza y termina cerca de la casa de Max: el propio personaje habla de un círculo dantesco.",
          "El protagonista muere en la escena 12.ª, pero la obra sigue. Las tres últimas escenas muestran que el mundo continúa igual de injusto sin él.",
        ],
      },
      {
        title: "Lenguaje y estética",
        paragraphs: [
          "Conviven la lengua literaria, el habla popular de Madrid, los insultos y las citas cultas. Max compara a los aduladores con un verso de Calderón sobre Segismundo.",
          "Las acotaciones son pequeños textos literarios. Describen con pocas palabras, a menudo sin verbo, y convierten a las personas en figuras o muñecos.",
        ],
      },
    ],
    passages: [
      { title: "Una presentación irónica", quote: "Cesante de hombre libre, y pájaro cantor.", comment: "Max responde a la autoridad como si tuviera un oficio. La broma dice algo serio: ha perdido la libertad.", page: 38 },
      { title: "El abrazo", quote: "De impotencia y de rabia. Abracémonos, hermano.", comment: "Por un momento desaparece la burla. El poeta y el obrero son iguales ante la injusticia.", page: 46 },
      { title: "La invitación de Max", quote: "Te invito a regenerarte con un vuelo.", comment: "Max usa una palabra de la política, regenerar, para hablar de suicidio. El humor negro expresa su desesperación.", page: 81 },
      { title: "La expresión deformada", quote: "deformemos la expresión en el mismo espejo que nos deforma las caras y toda la vida miserable de España.", comment: "El esperpento no inventa la fealdad: usa el mismo espejo que ya deforma la realidad.", page: 84 },
    ],
    questions: [
      { question: "Explica la teoría del esperpento a partir de la escena 12.ª.", plan: ["La tragedia ya no sirve para hablar de España.", "El espejo cóncavo: héroes convertidos en figuras absurdas.", "Ejemplos en la obra: el velatorio, la taberna, don Latino."] },
      { question: "¿Es Luces de Bohemia una tragedia?", plan: ["Elementos trágicos: la ceguera, la muerte anunciada, el niño.", "Elementos grotescos que rompen la tragedia.", "El resultado: el esperpento, que une los dos."] },
      { question: "Analiza la imagen de los intelectuales en la obra.", plan: ["El talento pobre: Max.", "El talento vendido: el ministro y los periodistas.", "Los jóvenes modernistas: admiración y burla."] },
    ],
  },
  checked: "2027-01-01",
};
