// Emilia Pardo Bazán, « Los pazos de Ulloa » (1886). Les pages sont celles du PDF du site.
import type { StudyPath } from "./study-paths";

export const LOS_PAZOS_DE_ULLOA: StudyPath = {
  lang: "es",
  bookSlug: "los-pazos-de-ulloa-g18005",
  title: "Los pazos de Ulloa",
  author: "Emilia Pardo Bazán",
  year: 1886,
  exam: "PAU 2027, Literatura castellana (Cataluña)",
  theme: "Naturaleza, violencia y caciquismo",
  source: { label: "Lecturas PAU 2027, Generalitat de Catalunya (PDF)", url: "https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/literatura-castellana/02_PAU27_LiteCastellana_Lectures-Obligatories.pdf" },
  metaTitle: "Los pazos de Ulloa: resumen por capítulos, test y análisis",
  metaDescription:
    "Los pazos de Ulloa de Emilia Pardo Bazán: plan de lectura, resumen por partes, test de 20 preguntas con la página, citas, análisis y ficha para imprimir.",
  lead: "Entra con Julián en el mundo violento de los pazos, capítulo a capítulo, y prepárate para explicar el Naturalismo de la novela. Cada respuesta remite a la página exacta.",
  chapterPages: [2, 6, 10, 15, 18, 22, 29, 34, 38, 43, 48, 54, 58, 62, 67, 71, 78, 81, 86, 92, 96, 99, 101, 105, 111, 116, 124, 130, 137, 139],
  lastPage: 141,
  parts: [
    {
      title: "Un capellán entre lobos",
      from: 1,
      to: 8,
      summary:
        "Julián, un cura joven y tímido, llega a los pazos de Ulloa para ser capellán y poner orden. La casa está en ruinas. El marqués, don Pedro Moscoso, vive para la caza. Quien manda de verdad es Primitivo, su mayordomo. Julián descubre que la criada Sabel, hija de Primitivo, es la amante de don Pedro, y que el pequeño Perucho es hijo de los dos. Después de ver a don Pedro golpear a Sabel, le aconseja que se case.",
      points: [
        "Primitivo hace beber vino a su propio nieto.",
        "El título de marqués no pertenece de verdad a don Pedro.",
        "Don Pedro no se atreve a echar a Primitivo.",
      ],
    },
    {
      title: "Una boda en Santiago",
      from: 9,
      to: 13,
      summary:
        "Don Pedro va a Santiago, a casa de su tío, que tiene cuatro hijas. Le gusta Rita, la más llamativa, pero sigue el consejo de Julián y se casa con Marcelina, llamada Nucha. Julián vuelve a los pazos para preparar la llegada. Primitivo finge obedecer. Don Pedro se aburre en la ciudad, donde no es nadie, y regresa con su mujer, que ya está embarazada.",
      points: [
        "Julián se siente responsable de este matrimonio.",
        "Nucha es buena y frágil.",
        "En la ciudad, don Pedro pierde su poder.",
      ],
    },
    {
      title: "La niña que no debía ser niña",
      from: 14,
      to: 20,
      summary:
        "Don Pedro quiere un hijo varón. Después de un parto muy difícil, nace una niña. El marqués se aleja de su mujer y vuelve con Sabel. Julián quiere marcharse, pero se queda por Nucha y por la pequeña. Nucha, débil y nerviosa, tiene miedo de la casa. Julián empieza a temer un crimen.",
      points: [
        "El nacimiento de la niña cambia la conducta de don Pedro.",
        "Julián siente ternura por la niña.",
        "El ambiente se vuelve de pesadilla: naipes, tormenta, sótano.",
      ],
    },
    {
      title: "El secreto y las elecciones",
      from: 21,
      to: 26,
      summary:
        "Nucha baña juntos a su hija y a Perucho. Por la cara de Julián comprende que son hermanos. Mientras tanto, la política llega a los pazos: don Pedro se presenta a las elecciones, apoyado por el cacique Barbacana contra el cacique Trampeta. Hay dinero, amenazas y trampas. Don Pedro pierde, y Barbacana sospecha de Primitivo.",
      points: [
        "Nadie habla de ideas: solo cuenta el poder.",
        "Julián ve señales de golpes en las muñecas de Nucha.",
        "Primitivo ha traicionado a su amo.",
      ],
    },
    {
      title: "La huida imposible",
      from: 27,
      to: 30,
      summary:
        "Nucha pide a Julián que la ayude a escapar con su hija. Primitivo lo descubre por Perucho y corre a avisar a don Pedro, pero un hombre lo mata de un tiro en el monte. Don Pedro sorprende a Nucha y a Julián en la capilla y los acusa. Julián tiene que marcharse y Nucha muere meses después. Diez años más tarde, Julián vuelve: Perucho va bien vestido y la hija de Nucha lleva los zapatos rotos.",
      points: [
        "Perucho cuenta el crimen y esconde a la niña.",
        "Julián es castigado por una falta que no cometió.",
        "El final muestra la injusticia con dos niños.",
      ],
    },
  ],
  quiz: [
    { question: "¿Qué piensa Julián del lugar al llegar?", options: ["Que es un país de lobos", "Que es un paraíso", "Que se parece a Santiago"], answer: 0, proof: "--*¡Qué país de lobos!*--dijo para sí, tétricamente impresionado.", page: 3 },
    { question: "¿Cómo es Perucho, a pesar de la suciedad?", options: ["Feo y enfermizo", "Muy hermoso", "Muy parecido a Primitivo"], answer: 1, proof: "era *el más hermoso angelote del mundo*", page: 7 },
    { question: "¿Qué efecto tiene la aldea en quien nunca sale de ella?", options: ["Lo hace sabio", "Lo hace feliz", "Lo envilece y lo embrutece"], answer: 2, proof: "La aldea, cuando se cría uno en ella y no sale de allí jamás, *envilece, empobrece y embrutece*.", page: 10 },
    { question: "¿Qué impresión da el archivo de la casa?", options: ["La de una ruina", "La de una biblioteca rica", "La de una iglesia"], answer: 0, proof: "la de *una ruina, ruina vasta y amenazadora*", page: 16 },
    { question: "¿Por qué golpea don Pedro a Sabel?", options: ["Porque roba", "Porque ha ido a bailar", "Porque maltrata a Perucho"], answer: 1, proof: "había sido derribada *la intrépida bailadora*", page: 30 },
    { question: "¿Quién manda de verdad en los pazos?", options: ["Julián", "Don Pedro", "Primitivo"], answer: 2, proof: "Pero al fin, señorito, *¡aquí le manda Primitivo!*", page: 34 },
    { question: "¿Con qué prima aconseja Julián casarse?", options: ["Marcelina", "Rita", "Carmen"], answer: 0, proof: "me quedaría con *la señorita Marcelina*.", page: 46 },
    { question: "¿Cómo entiende don Pedro el honor en el matrimonio?", options: ["Igual para los dos", "Blando para él y duro para ella", "Sin importancia"], answer: 1, proof: "*indulgentísima para el esposo e implacable para la esposa*", page: 47 },
    { question: "¿Qué es don Pedro en Santiago?", options: ["Un marqués admirado", "Un diputado", "Solo el marido de Nucha"], answer: 2, proof: "Don Pedro Moscoso a secas; menos aún: el yerno del señor de la Lage, *el marido de Nucha Pardo*.", page: 60 },
    { question: "¿Qué quiere don Pedro que sea su hijo?", options: ["Un varón", "Una niña", "Un cura"], answer: 0, proof: "*Tiene que ser un chiquillo*", page: 63 },
    { question: "¿Qué nace al final?", options: ["Dos gemelos", "Una niña", "Un niño"], answer: 1, proof: "Julián entendió únicamente dos palabras: --*Una niña.*", page: 80 },
    { question: "¿A quién ve salir Julián del cuarto de don Pedro?", options: ["A Nucha", "A la Sabia", "A Sabel"], answer: 2, proof: "*vio salir de allí a la moza*, en descuidado traje y soñolienta", page: 86 },
    { question: "¿Por qué grita Nucha una noche?", options: ["Por una araña", "Por un ladrón", "Por un incendio"], answer: 0, proof: "*una araña de desmesurado grandor*", page: 90 },
    { question: "¿Qué frase revela el secreto de los niños?", options: ["Una carta de Santiago", "Una pregunta de Nucha durante el baño", "Una confesión de Sabel"], answer: 1, proof: "*¿No parecen un par de hermanitos?*", page: 102 },
    { question: "¿Qué hay detrás de las elecciones de Cebre?", options: ["Un debate de ideas", "Una reforma agraria", "Una lucha sin ideas políticas"], answer: 2, proof: "*ninguno de los dos adversarios tenía ideas políticas*", page: 106 },
    { question: "¿Qué ve Julián en las muñecas de Nucha?", options: ["Una señal de golpes", "Unas pulseras", "Una quemadura"], answer: 0, proof: "se percibía *una señal circular, amoratada, oscura*", page: 111 },
    { question: "¿Cómo se pierde la elección?", options: ["Por falta de candidatos", "Con un cambio de urnas", "Por una huelga"], answer: 1, proof: "el secretario de la mesa *verificaba el trueque de pucheros*: ni visto ni oído", page: 119 },
    { question: "¿Qué pide Nucha a Julián?", options: ["Que la confiese", "Que escriba a su padre", "Que la ayude a salir de la casa"], answer: 2, proof: "*que me ayude usted a salir de aquí.* De esta casa.", page: 127 },
    { question: "¿Cuánto tiempo pasa antes del regreso de Julián?", options: ["Diez años", "Un año", "Veinte años"], answer: 0, proof: "*Diez años son una etapa*", page: 139 },
    { question: "¿Cómo va la hija de Nucha al final?", options: ["Con ropa de buen paño", "Con los zapatos rotos", "Vestida de luto"], answer: 1, proof: "*llevaba los zapatos tan rotos*, que puede decirse que iba descalza", page: 141 },
  ],
  quotes: [
    { start: "--¡Qué país", end: "de lobos!--dijo para sí, tétricamente impresionado.", theme: "Naturaleza", use: "Para la primera impresión de Julián y el anuncio de la violencia.", page: 3 },
    { start: "La aldea, cuando se cría uno en ella y no sale de allí jamás,", end: "envilece, empobrece y embrutece.", theme: "Medio", use: "La idea naturalista de la novela: el medio forma a las personas.", page: 10 },
    { start: "Entendía don Pedro el honor conyugal a la manera calderoniana, española neta,", end: "indulgentísima para el esposo e implacable para la esposa.", theme: "Matrimonio", use: "Para la desigualdad entre marido y mujer.", page: 47 },
    { start: "¡Horrible familia ilegal,", end: "enraizada en el viejo caserón solariego", theme: "Familia", use: "Para la mirada de Julián sobre Sabel, Primitivo y Perucho.", page: 64 },
    { start: "Entró allí cierta hechicera más poderosa que la señora María la Sabia:", end: "la política", theme: "Política", use: "Para la ironía de la narradora antes de las elecciones.", page: 105 },
    { start: "la verdadera batalla que allí se librase no sería en los campos,", end: "sino en las urnas", theme: "Política", use: "Para el caciquismo: el voto como guerra.", page: 106 },
    { start: "Recta había sido la intención,", end: "y amargo el fruto.", theme: "Culpa", use: "Para el fracaso de Julián, que quiso hacer el bien.", page: 117 },
    { start: "¡Paciencia y prudencia!", end: "Tengo cuanta cabe en una mujer.", theme: "Mujer", use: "Para el límite de la resignación de Nucha.", page: 127 },
    { start: "La gran huronera, desafiando al tiempo,", end: "permanece tan pesada, tan sombría, tan adusta como siempre.", theme: "Decadencia", use: "Para la casa como personaje que aplasta a los demás.", page: 139 },
    { start: "llevaba los zapatos tan rotos,", end: "que puede decirse que iba descalza.", theme: "Injusticia", use: "Para el contraste final entre los dos niños.", page: 141 },
  ],
  oral: [
    {
      question: "¿Por qué Los pazos de Ulloa es una novela naturalista?",
      hints: [
        { label: "El medio", text: "La aldea embrutece a quien vive siempre en ella.", page: 10 },
        { label: "El cuerpo", text: "La autora habla de temperamentos, sangre y nervios.", page: 90 },
        { label: "La herencia", text: "La voz de la narradora pregunta si la sangre de Moscoso guía a Perucho.", page: 131 },
      ],
    },
    {
      question: "¿Julián es culpable de la desgracia de Nucha?",
      hints: [
        { label: "El consejo", text: "Él recomienda a Marcelina.", page: 46 },
        { label: "La intención", text: "Quiere un hogar cristiano.", page: 56 },
        { label: "La debilidad", text: "Se reprocha su poca energía.", page: 87 },
      ],
    },
    {
      question: "¿Cómo se muestra la condición de la mujer?",
      hints: [
        { label: "Sabel", text: "Recibe golpes de culata.", page: 30 },
        { label: "El hijo varón", text: "Solo un niño interesa a don Pedro.", page: 63 },
        { label: "Nucha", text: "Tiene miedo en su propia casa.", page: 127 },
      ],
    },
    {
      question: "¿Qué dice la novela sobre la política?",
      hints: [
        { label: "Los caciques", text: "Barbacana y Trampeta se reparten la comarca.", page: 106 },
        { label: "El dinero", text: "Primitivo presta a su amo lo que le ha robado.", page: 112 },
        { label: "La trampa", text: "Cambian las urnas sin que nadie lo vea.", page: 119 },
      ],
    },
  ],
  sheet: {
    story:
      "Julián, un cura tímido, llega a una casa noble en ruinas, donde manda el mayordomo Primitivo. Convence a don Pedro para que se case con su prima Nucha. Ella da a luz a una niña, y su marido vuelve con la criada Sabel. Nucha quiere huir; Primitivo muere, Julián es expulsado y Nucha se apaga. Diez años después, nada ha mejorado.",
    people: [
      { name: "Julián Álvarez", text: "capellán bueno, débil e ingenuo" },
      { name: "Don Pedro Moscoso", text: "señor de los pazos, violento y dominado por Primitivo" },
      { name: "Nucha (Marcelina)", text: "esposa de don Pedro, víctima de la casa" },
      { name: "Primitivo", text: "mayordomo astuto, verdadero amo" },
      { name: "Sabel", text: "criada, hija de Primitivo y amante de don Pedro" },
      { name: "Perucho", text: "hijo de Sabel y de don Pedro" },
    ],
    themes: [
      { name: "El medio", text: "la naturaleza y la aldea transforman a las personas" },
      { name: "La decadencia", text: "una nobleza arruinada y sin título verdadero" },
      { name: "La mujer", text: "golpes, miedo y obligación de dar un varón" },
      { name: "El caciquismo", text: "elecciones compradas y manipuladas" },
    ],
    quotes: [1, 2, 6, 8, 9],
    passages: [
      { name: "La primera noche en los pazos", page: 7 },
      { name: "El baño de los niños", page: 102 },
      { name: "La petición de Nucha", page: 127 },
      { name: "El regreso al cementerio", page: 139 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "La novela es de 1886. La acción pasa en la Galicia rural, alrededor de la revolución de 1868: el narrador cuenta que la reina ya está en Francia.",
          "Emilia Pardo Bazán conoce el Naturalismo francés, que estudia el peso del medio y de la herencia. Lo combina con una mirada católica y deja a los personajes una parte de libertad.",
        ],
      },
      {
        title: "Construcción",
        paragraphs: [
          "La novela tiene treinta capítulos. Empieza con una llegada a caballo y termina con un regreso. Julián ve la misma casa diez años después, y casi nada ha cambiado.",
          "Una parte del final se cuenta a través de Perucho. El lector ve la muerte de Primitivo con los ojos de un niño, que no lo entiende todo.",
        ],
      },
      {
        title: "Narración y estilo",
        paragraphs: [
          "La voz narradora lo sabe todo y es irónica. Muchas veces sigue los pensamientos de Julián y deja ver que se equivoca.",
          "Hay palabras gallegas en los diálogos y muchos detalles físicos. La casa, el monte y la tormenta crean un ambiente casi de terror alrededor de Nucha.",
        ],
      },
    ],
    passages: [
      { title: "El jinete que llega", quote: "Iba el jinete colorado, no como un pimiento, sino como una fresa", comment: "La comparación cómica presenta a un hombre delicado. Ya se ve que no está hecho para este lugar.", page: 2 },
      { title: "Dos mundos opuestos", quote: "Esta lógica de la barbarie confundía a Julián.", comment: "En pocas palabras se oponen dos mundos: el de la moral y el de la fuerza.", page: 34 },
      { title: "El miedo de Nucha", quote: "Yo tengo miedo en esta casa, ya lo sabe usted, Julián; miedo horrible....", comment: "La repetición de la palabra miedo y los puntos suspensivos hacen oír una voz que tiembla.", page: 127 },
      { title: "La tumba de Nucha", quote: "se alzó de la cruz una mariposilla blanca", comment: "La mariposa puede leerse como el alma de Nucha. Es una imagen suave antes de la dureza del final.", page: 140 },
    ],
    questions: [
      { question: "Analiza el enfrentamiento entre civilización y barbarie en la novela.", plan: ["Julián y Nucha, educados en la ciudad.", "La fuerza de los pazos: caza, golpes, miedo.", "Una oposición con matices: la ciudad también es cruel y superficial."] },
      { question: "Estudia el personaje de Primitivo.", plan: ["Un hombre callado y astuto.", "El robo como camino hacia el poder.", "Una muerte violenta que no salva a nadie."] },
      { question: "¿Triunfa el mal en el desenlace?", plan: ["Nucha ha muerto y Julián ha sido desterrado.", "Perucho y la niña: los papeles cambiados.", "Una esperanza pequeña: los niños siguen juntos."] },
    ],
  },
  checked: "2027-01-01",
};
