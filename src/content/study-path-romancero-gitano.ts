// Federico García Lorca, « Romancero gitano » (1928), texte de la première édition. Les pages sont celles du PDF du site.
import type { StudyPath } from "./study-paths";

export const ROMANCERO_GITANO: StudyPath = {
  lang: "es",
  bookSlug: "romancero-gitano-federico-garcia-lorca",
  title: "Romancero gitano",
  author: "Federico García Lorca",
  year: 1928,
  exam: "PAU 2027, Literatura castellana (Cataluña)",
  theme: "La pena, la muerte y el mundo gitano",
  source: { label: "Lecturas PAU 2027, Generalitat de Catalunya (PDF)", url: "https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/literatura-castellana/02_PAU27_LiteCastellana_Lectures-Obligatories.pdf" },
  metaTitle: "Romancero gitano: resumen de los 18 romances, test y análisis",
  metaDescription:
    "Romancero gitano de Lorca: plan de lectura, resumen de los 18 romances, símbolos, test de 20 preguntas con la página, citas, análisis y ficha.",
  lead: "Lee los dieciocho romances, uno a uno, y aprende a reconocer sus símbolos: la luna, el verde, el caballo, el metal. No hace falta entenderlo todo a la primera. Cada respuesta te lleva a la página exacta.",
  unit: { one: "Romance", many: "Romances" },
  unitNames: [
    "Romance de la luna, luna", "Preciosa y el aire", "Reyerta", "Romance sonámbulo", "La monja gitana", "La casada infiel",
    "Romance de la pena negra", "San Miguel (Granada)", "San Rafael (Córdoba)", "San Gabriel (Sevilla)",
    "Prendimiento de Antoñito el Camborio", "Muerte de Antoñito el Camborio", "Muerto de amor", "El emplazado",
    "Romance de la Guardia Civil española", "Martirio de Santa Olalla", "Burla de Don Pedro a caballo", "Thamár y Amnón",
  ],
  chapterPages: [2, 3, 5, 6, 9, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 31, 33, 35],
  chapterEnds: [2, 4, 5, 8, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 30, 32, 34, 37],
  lastPage: 37,
  parts: [
    {
      title: "La luna, el viento y las navajas",
      from: 1,
      to: 3,
      summary:
        "La luna entra en una fragua y baila ante un niño. Cuando llegan los gitanos, el niño ha muerto y la luna se lo lleva por el cielo. En el segundo romance, el viento persigue a Preciosa como un hombre violento, y ella se refugia en casa del cónsul inglés. En Reyerta, una pelea con navajas deja muerto a Juan Antonio el de Montilla.",
      points: [
        "La luna anuncia la muerte.",
        "El viento es un personaje que desea y persigue.",
        "La violencia se repite desde siempre, como dice el poema.",
      ],
    },
    {
      title: "Mujeres que esperan",
      from: 4,
      to: 7,
      summary:
        "Un contrabandista herido busca a su amada, pero ella ya está muerta sobre el agua del aljibe. Una monja borda flores y sueña con dos jinetes. Un hombre cuenta su noche con una mujer que le ocultó que estaba casada. Soledad Montoya baja del monte de madrugada con una pena que no sabe explicar del todo.",
      points: [
        "El verde une el deseo y la muerte.",
        "La monja imagina la vida que no tiene.",
        "Soledad representa la pena de todo un pueblo.",
      ],
    },
    {
      title: "Los tres arcángeles",
      from: 8,
      to: 10,
      summary:
        "Cada arcángel corresponde a una ciudad andaluza. San Miguel, en Granada, aparece lleno de encajes en su torre. San Rafael, en Córdoba, va unido al río, al pez y al pasado romano. San Gabriel, en Sevilla, es un joven elegante que anuncia a Anunciación de los Reyes el nacimiento de un niño que tendrá tres heridas.",
      points: [
        "Lo religioso se mezcla con la fiesta popular.",
        "Córdoba es a la vez romana y árabe.",
        "La alegría del anuncio ya contiene la muerte.",
      ],
    },
    {
      title: "Hombres marcados por la muerte",
      from: 11,
      to: 14,
      summary:
        "Antoñito el Camborio va a los toros y corta limones por el camino. La Guardia Civil lo detiene y él no se defiende. Después, sus cuatro primos lo matan por envidia. Siguen dos romances de misterio: un joven que presiente su muerte mientras brillan luces en los corredores, y el Amargo, a quien anuncian que morirá dos meses más tarde.",
      points: [
        "Antoñito pierde primero la libertad y luego la vida.",
        "Llama al propio poeta por su nombre.",
        "El Amargo conoce la fecha de su muerte y la acepta.",
      ],
    },
    {
      title: "La ciudad destruida y los romances históricos",
      from: 15,
      to: 18,
      summary:
        "La Guardia Civil entra en la ciudad de los gitanos en plena fiesta y la destruye. Los tres últimos romances miran al pasado: el martirio de Santa Olalla en la Mérida romana, el viaje de Don Pedro hacia el olvido y la historia bíblica de Thamár, violada por su hermano Amnón.",
      points: [
        "La imaginación arde junto con la ciudad.",
        "La violencia contra los inocentes atraviesa los siglos.",
        "El libro termina con un arpa que calla.",
      ],
    },
  ],
  quiz: [
    { question: "¿Adónde llega la luna en el primer romance?", options: ["A la fragua", "Al mar", "A la iglesia"], answer: 0, proof: "La luna vino *a la fragua*", page: 2 },
    { question: "¿Cómo termina el niño del primer romance?", options: ["Se va con los gitanos", "Se va de la mano de la luna", "Se queda dormido en casa"], answer: 1, proof: "Por el cielo va la luna *con un niño de la mano*.", page: 2 },
    { question: "¿Qué toca Preciosa?", options: ["Una guitarra", "Una flauta", "Un pandero, su luna de pergamino"], answer: 2, proof: "Su *luna de pergamino* Preciosa tocando viene", page: 3 },
    { question: "¿Dónde se refugia Preciosa?", options: ["En casa del cónsul inglés", "En la iglesia", "En la fragua"], answer: 0, proof: "*el cónsul de los ingleses*.", page: 4 },
    { question: "¿Quién muere en Reyerta?", options: ["Antoñito el Camborio", "Juan Antonio el de Montilla", "El juez"], answer: 1, proof: "*Juan Antonio el de Montilla* rueda muerto la pendiente", page: 5 },
    { question: "En el Romance sonámbulo, ¿qué quiere cambiar el joven por la casa?", options: ["Su cuchillo", "Su montura", "Su caballo"], answer: 2, proof: "quiero cambiar, *mi caballo por su casa*", page: 6 },
    { question: "¿Dónde aparece la gitana al final del Romance sonámbulo?", options: ["Sobre el agua del aljibe", "En la montaña", "En el barco"], answer: 0, proof: "Sobre el rostro *del aljibe*, se mecía la gitana.", page: 7 },
    { question: "¿Qué hace la monja gitana?", options: ["Canta", "Borda", "Cocina"], answer: 1, proof: "*La monja borda* alhelíes sobre una tela pajiza.", page: 9 },
    { question: "¿Qué le oculta la mujer al narrador de La casada infiel?", options: ["Su nombre", "Su edad", "Que tenía marido"], answer: 2, proof: "creyendo que era mozuela, *pero tenía marido*.", page: 10 },
    { question: "¿Qué le regala el narrador al final?", options: ["Un costurero", "Un anillo", "Un caballo"], answer: 0, proof: "La regalé *un costurero* grande de raso pajizo", page: 11 },
    { question: "¿Qué dice buscar Soledad Montoya?", options: ["A su marido", "Su alegría y su persona", "El camino del mar"], answer: 1, proof: "Vengo a buscar lo que busco, *mi alegría y mi persona*.", page: 12 },
    { question: "¿Cuántas Córdobas une el pez de San Rafael?", options: ["Tres", "Siete", "Dos"], answer: 2, proof: "Un solo pez en el agua que a las *dos Córdobas* junta", page: 16 },
    { question: "¿Qué tendrá en el pecho el hijo de Anunciación?", options: ["Un lunar y tres heridas", "Una cruz de plata", "Una estrella"], answer: 0, proof: "Tu niño tendrá en el pecho *un lunar y tres heridas*.", page: 19 },
    { question: "¿Qué corta Antoñito a la mitad del camino?", options: ["Rosas", "Limones", "Aceitunas"], answer: 1, proof: "A la mitad del camino cortó *limones* redondos", page: 20 },
    { question: "¿Quién mata a Antoñito?", options: ["La Guardia Civil", "Un torero", "Sus cuatro primos"], answer: 2, proof: "Mis *cuatro primos* Heredias hijos de Benamejí.", page: 22 },
    { question: "¿A quién pide ayuda Antoñito antes de morir?", options: ["A Federico García", "A la Virgen", "A Soledad Montoya"], answer: 0, proof: "¡Ay *Federico García*! llama a la Guardia civil.", page: 22 },
    { question: "¿Cuánto tiempo le queda al Amargo cuando recibe el aviso?", options: ["Dos días", "Dos meses", "Dos años"], answer: 1, proof: "Porque *dentro de dos meses*", page: 26 },
    { question: "¿De qué son las calaveras de los guardias civiles?", options: ["De plata", "De piedra", "De plomo"], answer: 2, proof: "Tienen, por eso no lloran, *de plomo* las calaveras.", page: 28 },
    { question: "En Santa Olalla, ¿qué hacen los ángeles y serafines al final?", options: ["Dicen: Santo, Santo, Santo", "Lloran en silencio", "Apagan el fuego"], answer: 0, proof: "Ángeles y serafines *dicen: Santo, Santo, Santo*.", page: 32 },
    { question: "¿Qué hace David al final del libro?", options: ["Persigue a Amnón", "Corta las cuerdas del arpa", "Canta un salmo"], answer: 1, proof: "David con unas tijeras *cortó las cuerdas del arpa*.", page: 37 },
  ],
  quotes: [
    { start: "Huye luna, luna, luna.", end: "Si vinieran los gitanos,", theme: "La luna", use: "Para el diálogo entre el niño y la luna, con su repetición de canción infantil.", page: 2 },
    { start: "aquí pasó", end: "lo de siempre.", theme: "La violencia", use: "Para mostrar que la muerte violenta parece una costumbre antigua.", page: 5 },
    { start: "Verde que te quiero verde.", end: "Verde viento. Verdes ramas.", theme: "El deseo", use: "Para el símbolo del verde y el ritmo del estribillo.", page: 6 },
    { start: "Pero yo ya no soy yo,", end: "ni mi casa es ya mi casa.", theme: "La pérdida", use: "Para el joven o el padre que ya no pueden cambiar su destino.", page: 6 },
    { start: "galopan", end: "dos caballistas.", theme: "El deseo", use: "Para el sueño de libertad de la monja, que solo ocurre en sus ojos.", page: 9 },
    { start: "¡Oh pena de los gitanos!", end: "Pena limpia y siempre sola.", theme: "La pena", use: "La clave del libro: la pena es de un pueblo entero, no de una sola mujer.", page: 13 },
    { start: "¡Se acabaron los gitanos", end: "que iban por el monte solos!", theme: "La libertad", use: "Para el final de un mundo libre, cuando detienen a Antoñito.", page: 20 },
    { start: "Viva moneda que nunca", end: "se volverá a repetir.", theme: "La muerte", use: "Para decir que cada vida es única, con la imagen del perfil en una moneda.", page: 23 },
    { start: "Con el alma de charol", end: "vienen por la carretera.", theme: "La violencia", use: "Para el retrato de los guardias, duros y sin vida como un objeto.", page: 28 },
    { start: "donde joven y desnuda", end: "la imaginación se quema.", theme: "La libertad", use: "Para explicar que con la ciudad arde también la poesía.", page: 30 },
  ],
  oral: [
    {
      question: "¿Qué significa la luna en el Romancero gitano?",
      hints: [
        { label: "La muerte", text: "Se lleva al niño de la fragua.", page: 2 },
        { label: "El agua", text: "Sostiene a la gitana muerta sobre el aljibe.", page: 7 },
        { label: "El deseo", text: "Amnón mira la luna y piensa en su hermana.", page: 35 },
      ],
    },
    {
      question: "¿Por qué se dice que la pena es la protagonista del libro?",
      hints: [
        { label: "Soledad Montoya", text: "Busca algo que no puede nombrar.", page: 12 },
        { label: "La monja", text: "Su corazón se quiebra al mirar los montes.", page: 9 },
        { label: "El Amargo", text: "Vive con una soledad sin descanso.", page: 26 },
      ],
    },
    {
      question: "¿Cómo presenta Lorca a la Guardia Civil?",
      hints: [
        { label: "El retrato", text: "Negro, plomo y tinta: no parecen humanos.", page: 28 },
        { label: "Con Antoñito", text: "Beben limonada mientras él está preso.", page: 21 },
        { label: "La destrucción", text: "Avanzan sembrando hogueras en la ciudad.", page: 30 },
      ],
    },
    {
      question: "¿Cómo une Lorca la tradición popular y la poesía moderna?",
      hints: [
        { label: "El romance", text: "Estribillos y diálogos sin decir quién habla.", page: 6 },
        { label: "La metáfora", text: "El monte es un gato que eriza sus pitas.", page: 6 },
        { label: "La historia interrumpida", text: "Don Pedro tiene lagunas en lugar de explicaciones.", page: 33 },
      ],
    },
  ],
  sheet: {
    story:
      "Dieciocho romances crean una Andalucía de leyenda, donde los gitanos viven entre la fragua, el monte y la fiesta. Sobre ellos pesan la luna, el deseo, la envidia y la Guardia Civil. Casi todos los personajes acaban en la muerte o en la pena. El libro convierte esa pena en música e imágenes.",
    people: [
      { name: "La luna", text: "figura bella y peligrosa que se lleva al niño" },
      { name: "Preciosa", text: "joven perseguida por el viento" },
      { name: "La gitana del aljibe", text: "espera en la baranda hasta morir" },
      { name: "Soledad Montoya", text: "la pena negra hecha mujer" },
      { name: "Antoñito el Camborio", text: "gitano elegante, detenido y luego asesinado" },
      { name: "La Guardia Civil", text: "fuerza oscura que destruye la ciudad" },
    ],
    themes: [
      { name: "La pena", text: "un dolor sin causa clara, propio de todo un pueblo" },
      { name: "La muerte", text: "anunciada por la luna, el verde o el metal" },
      { name: "El deseo", text: "casi siempre imposible o violento" },
      { name: "La libertad", text: "el mundo gitano choca con la ley" },
    ],
    quotes: [0, 2, 5, 6, 9],
    passages: [
      { name: "El Romance de la luna, entero", page: 2 },
      { name: "El principio del Romance sonámbulo", page: 6 },
      { name: "El final de la pena negra", page: 13 },
      { name: "El ataque a la ciudad de los gitanos", page: 29 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "Federico García Lorca nace en Fuente Vaqueros, Granada, en 1898. Escribe estos poemas entre 1924 y 1927 y los publica en Madrid en 1928. El éxito es enorme. Lorca pertenece a la Generación del 27, que une la tradición española y la poesía nueva. Lo asesinan en 1936, al principio de la Guerra Civil.",
          "El libro no describe de forma realista la vida de los gitanos. Lorca crea un mito: el gitano representa la libertad, el instinto y el dolor frente a un mundo que lo rechaza.",
        ],
      },
      {
        title: "Símbolos",
        paragraphs: [
          "La luna suele anunciar la muerte. El verde une el deseo con lo que se pudre o muere. El caballo habla de pasión y de camino hacia el final. Los metales, como el cuchillo, el yunque o el plomo, traen frío y violencia.",
          "Un símbolo no tiene un solo significado. En cada romance hay que mirar lo que lo rodea: la misma agua puede ser vida, espejo o tumba.",
        ],
      },
      {
        title: "Métrica y estilo",
        paragraphs: [
          "Casi todos los poemas son romances: versos de ocho sílabas con rima asonante en los pares. Es la forma de la antigua poesía popular española. Burla de Don Pedro a caballo rompe esa regularidad, y su subtítulo lo avisa: romance con lagunas.",
          "Como en los romances viejos, la historia empieza cuando ya ha comenzado y a menudo queda sin explicar. Los diálogos no dicen siempre quién habla. A esa base Lorca añade metáforas atrevidas, que dan vida al viento, al monte o a la noche.",
        ],
      },
    ],
    passages: [
      { title: "La fragua en silencio", quote: "El aire la vela, vela. El aire la está velando.", comment: "Velar significa acompañar a un muerto, pero también cubrir con un velo. La repetición suena a nana y a duelo al mismo tiempo.", page: 2 },
      { title: "El monte vivo", quote: "y el monte, gato garduño, eriza sus pitas agrias.", comment: "El monte se convierte en un gato ladrón que eriza el pelo. La naturaleza está en alerta antes de la tragedia.", page: 6 },
      { title: "La pena de Soledad", quote: "Lloras zumo de limón agrio de espera y de boca.", comment: "Las lágrimas se vuelven zumo ácido. La pena se siente en la boca, como un sabor: lo interior pasa a ser físico.", page: 12 },
      { title: "El ruido de la noche", quote: "en la noche platinoche noche, que noche nochera.", comment: "Lorca inventa palabras a partir de noche. El juego suena a canción infantil, justo antes de la llegada de los guardias.", page: 28 },
    ],
    questions: [
      { question: "Comenta el papel de la muerte en tres romances.", plan: ["El niño y la luna: una muerte suave, casi un juego.", "El Romance sonámbulo: una muerte descubierta demasiado tarde.", "Antoñito: una muerte por envidia, con un toque de belleza."] },
      { question: "¿Qué relación hay entre los dos romances de Antoñito el Camborio?", plan: ["En el primero lo detienen y pierde su honor.", "En el segundo lucha y muere con dignidad.", "Juntos cuentan el final de un héroe popular."] },
      { question: "¿Es el Romancero gitano un libro costumbrista?", plan: ["Hay lugares, nombres y fiestas de Andalucía.", "Pero los personajes son símbolos, no retratos reales.", "El mito y la metáfora llevan el libro más allá del folclore."] },
    ],
  },
  checked: "2027-01-01",
};
