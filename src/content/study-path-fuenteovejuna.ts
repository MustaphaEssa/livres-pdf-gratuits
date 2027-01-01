// Lope de Vega, « Fuente Ovejuna » (1619), édition Américo Castro (Calpe, 1919). Les pages sont celles du PDF du site.
import type { StudyPath } from "./study-paths";

export const FUENTEOVEJUNA: StudyPath = {
  lang: "es",
  bookSlug: "fuente-ovejuna",
  title: "Fuenteovejuna",
  author: "Lope de Vega",
  year: 1619,
  exam: "PAU 2027, Literatura castellana (Cataluña)",
  theme: "Honor, poder y justicia del pueblo",
  source: { label: "Lecturas PAU 2027, Generalitat de Catalunya (PDF)", url: "https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/literatura-castellana/02_PAU27_LiteCastellana_Lectures-Obligatories.pdf" },
  metaTitle: "Fuenteovejuna: resumen por actos, test y análisis",
  metaDescription:
    "Fuenteovejuna de Lope de Vega: plan de lectura, resumen de los tres actos, test de 20 preguntas con la página, citas, análisis y ficha para imprimir.",
  lead: "Sigue la historia del pueblo que se levanta contra su comendador y prepárate para hablar de honor, poder y justicia. El texto es el de la edición de Américo Castro, con notas que explican las palabras difíciles.",
  unit: { one: "Parte", many: "Partes" },
  unitNames: [
    "Acto I: el comendador y el maestre", "Acto I: el debate sobre el amor", "Acto I: el recibimiento", "Acto I: los Reyes y el arroyo",
    "Acto II: la plaza", "Acto II: Jacinta, Mengo y la petición de mano", "Acto II: la boda interrumpida",
    "Acto III: la junta y la rebelión", "Acto III: la noticia y el ensayo", "Acto III: el tormento y el perdón",
  ],
  chapterPages: [3, 7, 14, 18, 23, 32, 41, 47, 57, 63],
  chapterEnds: [7, 14, 18, 23, 32, 41, 47, 57, 63, 74],
  lastPage: 74,
  parts: [
    {
      title: "Un señor temido",
      units: [1, 2],
      summary:
        "El comendador Fernán Gómez visita al joven maestre de Calatrava y lo convence para tomar Ciudad Real, contra Isabel y Fernando. En Fuente Ovejuna, Laurencia cuenta a Pascuala que el comendador la persigue desde hace un mes y que ella se resiste. Llegan Frondoso, Barrildo y Mengo, y todos discuten si el amor existe de verdad.",
      points: [
        "El comendador exige cortesía, pero él no la practica.",
        "Laurencia prefiere su vida sencilla a los regalos.",
        "Mengo cree que cada uno solo se ama a sí mismo.",
      ],
    },
    {
      title: "Los regalos y la ballesta",
      units: [3, 4],
      summary:
        "El comendador vuelve vencedor y el pueblo lo recibe con música y regalos. Él intenta encerrar a Laurencia y a Pascuala en su casa, pero ellas se defienden. Dos regidores de Ciudad Real piden ayuda a los Reyes, que envían tropas. En el arroyo, el comendador ataca a Laurencia. Frondoso toma su ballesta, lo apunta y la salva, sin disparar.",
      points: [
        "El pueblo cumple con su señor; él abusa.",
        "Los Reyes aparecen como protectores.",
        "Frondoso arriesga la vida por Laurencia.",
      ],
    },
    {
      title: "Los abusos del comendador",
      units: [5, 6],
      summary:
        "En la plaza, el comendador insulta a los villanos y dice que no tienen honor. Luego se marcha a la guerra. Sus criados quieren llevarse a Jacinta; Mengo la defiende y lo azotan. Jacinta es entregada al ejército. Laurencia, que ya quiere a Frondoso, acepta casarse con él, y Esteban, su padre, da su permiso con alegría.",
      points: [
        "Esteban responde al comendador con valor y respeto.",
        "Mengo, que negaba el amor, se sacrifica por otra persona.",
        "El amor de Laurencia nace de la valentía de Frondoso.",
      ],
    },
    {
      title: "De la boda a la rebelión",
      units: [7, 8],
      summary:
        "El maestre y el comendador pierden Ciudad Real. El comendador interrumpe la boda, manda detener a Frondoso, golpea a Esteban con su vara y se lleva a Laurencia. Los hombres se reúnen y dudan. Laurencia llega despeinada y herida, y los llama cobardes. El pueblo entero, también las mujeres, asalta la casa y mata al comendador.",
      points: [
        "La fiesta se convierte en luto.",
        "El discurso de Laurencia hace que todos actúen.",
        "El pueblo grita vivas a los Reyes mientras ataca.",
      ],
    },
    {
      title: "¿Quién mató al comendador?",
      units: [9, 10],
      summary:
        "Flores, herido, cuenta la muerte al rey, que envía a un juez. El pueblo ensaya la respuesta que dará: Fuente Ovejuna. El juez atormenta a trescientas personas, también a niños y ancianos, y nadie da un nombre. Los vecinos se presentan ante los Reyes. Como no se puede averiguar quién lo hizo, el rey los perdona y toma la villa bajo su protección.",
      points: [
        "Todos responden lo mismo bajo el tormento.",
        "Mengo, el más débil en apariencia, también resiste.",
        "El rey perdona, pero dice que el delito fue grave.",
      ],
    },
  ],
  quiz: [
    { question: "Según el comendador, ¿qué abre la voluntad de los demás?", options: ["La cortesía", "El dinero", "La espada"], answer: 0, proof: "Es llave la *cortesía* para abrir la voluntad", page: 4 },
    { question: "¿Qué ciudad aconseja tomar el comendador al maestre?", options: ["Granada", "Ciudad Real", "Córdoba"], answer: 1, proof: "y a *Ciudad Real* toméis", page: 6 },
    { question: "¿Cómo se describe Laurencia ante el comendador?", options: ["Agradecida", "Indecisa", "Muy dura"], answer: 2, proof: "Soy, aunque polla, *muy dura* yo para su reverencia.", page: 8 },
    { question: "¿Qué sostiene Mengo en la apuesta?", options: ["Que no hay amor", "Que el amor es eterno", "Que el amor es una locura"], answer: 0, proof: "Que *no hay amor*.", page: 11 },
    { question: "¿Qué dice amar Laurencia?", options: ["A Frondoso", "Su propio honor", "La vida en la ciudad"], answer: 1, proof: "Mi propio *honor*.", page: 13 },
    { question: "¿Qué hizo el maestre con los rebeldes de Ciudad Real?", options: ["Los perdonó", "Los expulsó", "Mandó cortarles la cabeza"], answer: 2, proof: "mandó *cortar las cabezas*", page: 14 },
    { question: "¿Qué deja en el suelo el comendador junto al arroyo?", options: ["Su ballesta", "Su cruz", "Su capa"], answer: 0, proof: "Pongo la *ballesta* en tierra", page: 21 },
    { question: "En la plaza, ¿qué pide el regidor que no les quite?", options: ["Las tierras", "El honor", "El trigo"], answer: 1, proof: "que no es justo que nos quitéis *el honor*.", page: 27 },
    { question: "¿Con qué quiere defender Mengo a Jacinta?", options: ["Con una espada", "Con una lanza", "Con piedras"], answer: 2, proof: "*Piedras* hay, Jacinta, aquí.", page: 34 },
    { question: "¿Qué castigo recibe Mengo?", options: ["Lo azotan", "Lo encierran", "Lo expulsan de la villa"], answer: 0, proof: "*Azotalde* hasta que salten los hierros de las correas.", page: 36 },
    { question: "¿Qué dote ofrece Esteban a Frondoso?", options: ["Una viña", "Cuatro mil maravedís", "Cien gallinas"], answer: 1, proof: "Que yo bien te puedo dar *cuatro mil maravedís*.", page: 41 },
    { question: "¿Qué manda quitar el comendador a Esteban en la boda?", options: ["El sombrero", "La espada", "La vara de alcalde"], answer: 2, proof: "¡Hola! *La vara* quitalde.", page: 46 },
    { question: "En su discurso, ¿qué dice Laurencia que son los hombres, por el nombre de la villa?", options: ["Ovejas", "Lobos", "Perros"], answer: 0, proof: "*Ovejas* sois, bien lo dice de Fuente Ovejuna el nombre.", page: 50 },
    { question: "¿Quiénes forman la escuadra que organiza Laurencia?", options: ["Los soldados", "Las mujeres", "Los muchachos"], answer: 1, proof: "responde de una escuadra de *mujeres*.", page: 52 },
    { question: "¿A quién reconocen los vecinos como señores?", options: ["Al maestre", "Al rey de Portugal", "A los Reyes Católicos"], answer: 2, proof: "Nuestros señores son los *Reyes Católicos*.", page: 55 },
    { question: "¿Cómo llega Flores ante el rey?", options: ["Herido", "Disfrazado", "Prisionero"], answer: 0, proof: "Sale FLORES, *herido*.", page: 58 },
    { question: "¿Qué aconseja Esteban responder al juez?", options: ["El nombre de Frondoso", "Fuente Ovejuna", "Nada"], answer: 1, proof: "Morir diciendo *Fuente Ovejuna*", page: 61 },
    { question: "¿Qué responde Mengo cuando parece que va a confesar?", options: ["Que fue Esteban", "Que no estaba allí", "Fuente Ovejunica"], answer: 2, proof: "Señor, *Fuente Ovejunica*.", page: 68 },
    { question: "¿A cuántas personas ha atormentado el juez?", options: ["A trescientas", "A diez", "A cien"], answer: 0, proof: "*Trecientos* he atormentado", page: 72 },
    { question: "¿Qué decide el rey al final?", options: ["Destruir la villa", "Perdonar el delito", "Castigar solo a Esteban"], answer: 1, proof: "por fuerza ha de *perdonarse*.", page: 74 },
  ],
  quotes: [
    { start: "Es llave la cortesía", end: "para abrir la voluntad;", theme: "Poder", use: "Para la ironía del comienzo: el comendador pide lo que él no da a sus vasallos.", page: 4 },
    { start: "De que nadie tiene amor", end: "mas que a su misma persona.", theme: "Amor", use: "La idea de Mengo, que sus propios actos van a desmentir.", page: 12 },
    { start: "que no es posible que den", end: "honra los que no la tienen.", theme: "Honor", use: "Para mostrar que el villano también habla de honra ante su señor.", page: 25 },
    { start: "Yo sí lo tengo de ser,", end: "porque tengo el ser y el nombre.", theme: "Valor", use: "Mengo decide portarse como un hombre y defender a Jacinta.", page: 34 },
    { start: "Morir, o dar la muerte a los tiranos,", end: "pues somos muchos, y ellos poca gente.", theme: "Rebelión", use: "Para el momento en que la junta piensa en la violencia.", page: 49 },
    { start: "El rey solo es señor después del cielo,", end: "y no bárbaros hombres inhumanos.", theme: "Poder", use: "La frase clave sobre la monarquía: el pueblo no se levanta contra el rey.", page: 49 },
    { start: "Ovejas sois, bien lo dice", end: "de Fuente Ovejuna el nombre.", theme: "Honor", use: "Para el discurso de Laurencia, que juega con el nombre de la villa.", page: 50 },
    { start: "Cuando se alteran los pueblos agraviados, y resuelven,", end: "nunca sin sangre o sin venganza vuelven.", theme: "Rebelión", use: "Para la fuerza del pueblo, vista por un criado del comendador.", page: 54 },
    { start: "Morir diciendo Fuente Ovejuna,", end: "y a nadie saquen de aquí.", theme: "Unidad", use: "El acuerdo que convierte al pueblo en un solo personaje.", page: 61 },
    { start: "aunque fué grave el delito,", end: "por fuerza ha de perdonarse.", theme: "Justicia", use: "Para el desenlace: el rey perdona porque no hay pruebas, no porque apruebe el crimen.", page: 74 },
  ],
  oral: [
    {
      question: "¿Quién es el verdadero protagonista de la obra?",
      hints: [
        { label: "El pueblo", text: "Todos acuerdan dar la misma respuesta.", page: 61 },
        { label: "Laurencia", text: "Su discurso provoca la rebelión.", page: 50 },
        { label: "Mengo", text: "El gracioso resiste el tormento como los demás.", page: 68 },
      ],
    },
    {
      question: "¿Presenta Lope la rebelión como justa?",
      hints: [
        { label: "Los abusos", text: "Esteban recuerda lo que sufrió la mujer de Pedro Redondo.", page: 39 },
        { label: "La violencia", text: "Flores cuenta una muerte muy cruel.", page: 58 },
        { label: "El perdón", text: "El rey perdona, pero habla de un delito grave.", page: 74 },
      ],
    },
    {
      question: "¿Qué significa el honor para los villanos?",
      hints: [
        { label: "En la plaza", text: "El comendador se burla de la idea de que tengan honor.", page: 27 },
        { label: "Jacinta", text: "Dice que su padre vence al comendador en las costumbres.", page: 36 },
        { label: "Laurencia", text: "Reprocha a los hombres que no defiendan la honra común.", page: 50 },
      ],
    },
    {
      question: "¿Qué papel tienen los Reyes Católicos?",
      hints: [
        { label: "El amparo", text: "Ciudad Real les pide ayuda.", page: 18 },
        { label: "Los verdaderos señores", text: "El pueblo los opone al comendador.", page: 55 },
        { label: "La justicia", text: "El rey cierra el conflicto y se queda con la villa.", page: 74 },
      ],
    },
  ],
  sheet: {
    story:
      "El comendador Fernán Gómez abusa de los vecinos de Fuente Ovejuna y persigue a las mujeres. Interrumpe la boda de Laurencia y Frondoso y se los lleva presos. Laurencia anima al pueblo a rebelarse y entre todos matan al comendador. Ante el juez, cada uno responde que lo hizo Fuente Ovejuna. El rey los perdona.",
    people: [
      { name: "Laurencia", text: "labradora valiente, hija del alcalde Esteban" },
      { name: "Frondoso", text: "labrador enamorado, que se enfrenta al comendador" },
      { name: "Fernán Gómez", text: "comendador de la orden de Calatrava, señor cruel" },
      { name: "Esteban", text: "alcalde y padre de Laurencia" },
      { name: "Mengo", text: "labrador gracioso, azotado por defender a Jacinta" },
      { name: "Los Reyes Católicos", text: "Isabel y Fernando, que representan la justicia" },
    ],
    themes: [
      { name: "El honor", text: "no pertenece solo a los nobles" },
      { name: "El abuso de poder", text: "un señor que no protege se vuelve tirano" },
      { name: "La unidad", text: "el pueblo vence porque habla con una sola voz" },
      { name: "El amor", text: "se prueba con actos, no con palabras" },
    ],
    quotes: [2, 5, 6, 8, 9],
    passages: [
      { name: "El debate sobre el amor", page: 11 },
      { name: "La escena del arroyo", page: 21 },
      { name: "El discurso de Laurencia", page: 50 },
      { name: "El tormento", page: 65 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "La obra parte de un hecho real de 1476: los vecinos de Fuente Ovejuna, en Córdoba, mataron a su comendador. Lope lo lleva al teatro más de un siglo después. El texto se imprimió en 1619.",
          "En la época de la historia, dos mujeres se disputan la corona de Castilla: Isabel y Juana. El maestre y el comendador apoyan a Juana y al rey de Portugal. Por eso Fernán Gómez es a la vez un mal señor y un enemigo de los Reyes.",
        ],
      },
      {
        title: "Construcción",
        paragraphs: [
          "Hay dos acciones que avanzan juntas: la guerra por Ciudad Real y los abusos en la villa. Las une el comendador, y las dos terminan ante los Reyes.",
          "Cada acto sube la tensión. El primero acaba con la ballesta de Frondoso, el segundo con la boda rota y el tercero con el perdón. Lope mezcla lo trágico y lo cómico: Mengo hace reír incluso después del tormento.",
        ],
      },
      {
        title: "Verso y estilo",
        paragraphs: [
          "La obra está en verso y la forma cambia según la escena. El relato de la batalla va en romance, la junta del pueblo en versos largos y Laurencia dice un soneto cuando teme por Frondoso.",
          "Las canciones marcan los momentos colectivos: la llegada del comendador, la boda y la victoria. En el tormento, la misma respuesta repetida da a la escena un ritmo que nadie olvida.",
        ],
      },
    ],
    passages: [
      { title: "El insulto en la plaza", quote: "¿Vosotros honor tenéis?", comment: "Con una sola pregunta, el comendador niega la dignidad de todo el pueblo. El resto de la obra demuestra que se equivoca.", page: 27 },
      { title: "El discurso de Laurencia", quote: "Dadme unas armas a mí, pues sois piedras, pues sois bronces,", comment: "Los imperativos y las repeticiones golpean a los hombres. Laurencia pide armas porque ellos no las usan: la vergüenza los hace actuar.", page: 50 },
      { title: "El asalto", quote: "Agravios nunca esperan.", comment: "El comendador pide tiempo para hablar. El pueblo contesta con una sola voz, indicada en el texto con la palabra TODOS. Ya es un personaje colectivo.", page: 55 },
      { title: "El tormento de los débiles", quote: "Niegan niños: ¿qué te espantas?", comment: "Frondoso y Laurencia escuchan las voces desde fuera. No vemos el tormento, lo oímos. El valor está en los niños, los viejos y las mujeres.", page: 66 },
    ],
    questions: [
      { question: "¿Es Fuenteovejuna una obra revolucionaria?", plan: ["Un pueblo mata a su señor y no recibe castigo.", "Pero no ataca al rey: lo llama su verdadero señor.", "La obra defiende un poder justo, no el fin del poder."] },
      { question: "¿Cómo cambia Mengo entre el primer y el tercer acto?", plan: ["Al principio dice que solo existe el amor propio.", "Después sufre azotes por defender a Jacinta.", "En el tormento protege a todos: sus actos contradicen su teoría."] },
      { question: "¿Qué lugar ocupan las mujeres en la obra?", plan: ["Son las primeras víctimas del comendador.", "Laurencia toma la palabra en la junta de los hombres.", "Las mujeres forman su propia escuadra y Pascuala resiste el tormento."] },
    ],
  },
  checked: "2027-01-01",
};
