// Miguel de Unamuno, « San Manuel Bueno, mártir » (La Novela de Hoy, 1931), texte de Wikisource sans le prologue de 1933.
// Les étapes sont les nôtres : le roman n'a pas de chapitres. Les pages sont celles du PDF du site.
import type { StudyPath } from "./study-paths";

export const SAN_MANUEL_BUENO: StudyPath = {
  lang: "es",
  bookSlug: "san-manuel-bueno-martir-miguel-de-unamuno",
  title: "San Manuel Bueno, mártir",
  author: "Miguel de Unamuno",
  year: 1931,
  exam: "PAU 2027, Lengua Castellana y Literatura II (Canarias)",
  theme: "La fe, la duda y el consuelo",
  source: { label: "Antología literaria PAU 2027, Gobierno de Canarias (PDF)", url: "https://www.gobiernodecanarias.org/cmsgob1/export/sites/educacion/web/bachillerato/_galerias/descargas/pau-2026/20260622_antologia-literaria-pau-27.pdf" },
  metaTitle: "San Manuel Bueno, mártir: resumen, test y análisis",
  metaDescription:
    "San Manuel Bueno, mártir de Unamuno: resumen por etapas, test de 20 preguntas con la página, citas, símbolos del lago y la montaña, análisis y ficha.",
  lead: "Es una novela corta, que se lee en una tarde. No tiene capítulos, por eso la dividimos en once etapas. Busca el secreto de Don Manuel, pero sobre todo pregúntate por qué lo calla.",
  unit: { one: "Etapa", many: "Etapas" },
  unitNames: [
    "El párroco de Valverde", "La voz y el pueblo", "Huir de la soledad", "Ángela se confiesa", "El regreso de Lázaro", "El secreto",
    "¿Cree usted?", "La tentación del lago", "La muerte de Don Manuel", "La herencia del santo", "Epílogo",
  ],
  chapterPages: [2, 3, 5, 7, 9, 11, 13, 14, 16, 19, 22],
  chapterEnds: [3, 5, 7, 9, 11, 13, 14, 16, 19, 21, 22],
  lastPage: 22,
  parts: [
    {
      title: "Un santo en la aldea",
      from: 1,
      to: 3,
      summary:
        "Ángela Carballino, ya mayor de cincuenta años, recuerda a Don Manuel, el párroco de Valverde de Lucerna. El obispo quiere declararlo beato. Don Manuel ayuda a todos: casa parejas, visita enfermos, corta leña, toca el tamboril en el baile. Pero cuando el pueblo reza el Credo, él se calla al llegar a la vida perdurable. Nunca quiere estar solo ni sin hacer nada.",
      points: [
        "La narradora es una testigo que lo admira: no es neutral.",
        "El silencio en el Credo es la primera pista.",
        "Su actividad continua esconde un pensamiento que le persigue.",
      ],
    },
    {
      title: "Ángela y Lázaro",
      from: 4,
      to: 5,
      summary:
        "Ángela vuelve del colegio con dieciséis años y cuenta sus dudas a Don Manuel, que evita responder. Años después regresa de América su hermano Lázaro, progresista y sin fe. Critica al clero, pero pronto ve que este cura es distinto. Cuando la madre se muere, Don Manuel pide a Lázaro que le prometa rezar por ella, y Lázaro lo hace.",
      points: [
        "Ángela siente lástima por el cura, y luego un afecto maternal.",
        "Lázaro representa la razón y el progreso.",
        "La muerte de la madre acerca a los dos hombres.",
      ],
    },
    {
      title: "La verdad terrible",
      from: 6,
      to: 7,
      summary:
        "Lázaro comulga ante todo el pueblo, que lo cree convertido. En casa, cuenta la verdad a Ángela: Don Manuel no cree en la otra vida, y finge para que los demás vivan felices. Ángela pregunta al cura si cree. Él responde que sí, pero llora. Al final, es ella quien le da la absolución.",
      points: [
        "Para Don Manuel, la verdad sería mortal para la gente sencilla.",
        "Lázaro no se convierte a la fe, sino a la obra de Don Manuel.",
        "Ángela y el cura cambian de papel en la confesión.",
      ],
    },
    {
      title: "La agonía y la muerte",
      from: 8,
      to: 9,
      summary:
        "Don Manuel confiesa a Lázaro que el lago le llama: lucha desde siempre contra la idea del suicidio. Rechaza el sindicato que propone Lázaro, porque su misión es consolar. Sus fuerzas bajan. Muere en la iglesia, delante de su pueblo, de la mano de Blasillo, justo cuando todos rezan la resurrección de la carne. Blasillo muere con él.",
      points: [
        "La religión aparece como un consuelo necesario, incluso como opio.",
        "Don Manuel se compara con Moisés, que no entró en la tierra prometida.",
        "Muere en el momento del Credo en que siempre callaba.",
      ],
    },
    {
      title: "Lo que queda",
      from: 10,
      to: 11,
      summary:
        "El pueblo guarda reliquias y convierte la tumba en lugar de culto. Lázaro continúa la obra del cura y muere poco después. Ángela se queda sola con el secreto, que no cuenta al obispo. Piensa que los dos murieron creyendo no creer, pero creyendo. En el epílogo, Unamuno dice que recibió el manuscrito y que cree en Don Manuel más que en sí mismo.",
      points: [
        "Ángela duda hasta de sus propios recuerdos.",
        "La nieve borra las diferencias entre verdad y mentira.",
        "El autor entra en la novela y juega con lo real y lo inventado.",
      ],
    },
  ],
  quiz: [
    { question: "¿Qué proceso promueve el obispo al principio?", options: ["La beatificación de Don Manuel", "El cierre de la iglesia", "Un juicio contra Lázaro"], answer: 0, proof: "promoviendo el proceso para *la beatificación de nuestro Don Manuel*", page: 2 },
    { question: "¿Dónde estaba Lázaro durante la infancia de Ángela?", options: ["En Madrid", "En América", "En Renada"], answer: 1, proof: "mi hermano Lázaro, que *estaba en América*", page: 2 },
    { question: "¿Por qué se hizo cura Don Manuel, según se decía?", options: ["Por orden de su padre", "Para llegar a obispo", "Para atender a sus sobrinos"], answer: 2, proof: "con el fin de *atender a los hijos de una su hermana* recién viuda", page: 3 },
    { question: "¿Qué hace Don Manuel cuando el Credo llega a la vida perdurable?", options: ["Se calla", "Canta más fuerte", "Sale del templo"], answer: 0, proof: "y era que *él se callaba*.", page: 4 },
    { question: "¿Quién repite por las calles las palabras de Cristo?", options: ["Perote", "Blasillo", "El sacristán"], answer: 1, proof: "Luego *Blasillo el tonto iba repitiendo* en tono patético por las callejas", page: 4 },
    { question: "¿Qué guarda Don Manuel al pie de su cama?", options: ["Un libro prohibido", "Una carta", "Seis tablas de nogal"], answer: 2, proof: "después de labrar en él *seis tablas, que guardaba al pie de su lecho*", page: 5 },
    { question: "¿A quién llama santo Don Manuel?", options: ["A un payaso", "A un juez", "A un médico"], answer: 0, proof: "*El santo eres tú, honrado payaso*", page: 6 },
    { question: "¿Qué dice temer Don Manuel?", options: ["La pobreza", "La soledad", "Al obispo"], answer: 1, proof: "«*Le temo a la soledad*», repetía.", page: 7 },
    { question: "¿Qué siente Ángela después de su primera confesión?", options: ["Rabia", "Alegría", "Lástima"], answer: 2, proof: "trocóse en *una lástima profunda*.", page: 8 },
    { question: "¿Qué responde Don Manuel cuando Ángela pregunta si hay infierno?", options: ["Que para ella no", "Que para todos sí", "Que nunca lo ha pensado"], answer: 0, proof: "—¿Para ti, hija? *No*.", page: 8 },
    { question: "¿Para qué vuelve Lázaro a la aldea?", options: ["Para casarse", "Para llevarse a su familia a la ciudad", "Para hacerse cura"], answer: 1, proof: "con el propósito *de llevarnos a mí y a nuestra madre a vivir a la ciudad*", page: 9 },
    { question: "¿Qué pide Don Manuel a Lázaro junto a su madre?", options: ["Que se confiese", "Que vuelva a América", "Que prometa rezar por ella"], answer: 2, proof: "*Dile que rezarás por ella*.", page: 10 },
    { question: "¿Qué ocurre en la comunión de Lázaro?", options: ["A Don Manuel se le cae la hostia", "Lázaro se niega a comulgar", "Ángela sale de la iglesia"], answer: 0, proof: "*se le cayó la forma* a tiempo que le daba un vahído.", page: 11 },
    { question: "¿Qué animal canta en ese momento?", options: ["Un perro", "Un gallo", "Un ruiseñor"], answer: 1, proof: "pues era la madrugada, *cantó un gallo*.", page: 11 },
    { question: "Según Don Manuel, ¿qué pasaría si la gente sencilla supiera la verdad?", options: ["Se iría del pueblo", "Lo echaría de la iglesia", "No podría vivir con ella"], answer: 2, proof: "*la gente sencilla no podría vivir con ella*", page: 12 },
    { question: "¿Qué pide Don Manuel a Ángela en nombre del pueblo?", options: ["La absolución", "Que se vaya", "Dinero"], answer: 0, proof: "en nombre del pueblo, *¿me absuelves?*", page: 14 },
    { question: "¿Qué tentación heredó Don Manuel de su padre?", options: ["El juego", "El suicidio", "El dinero"], answer: 1, proof: "torturado por *la tentación del suicidio*", page: 14 },
    { question: "¿Cuál es nuestro pecado, según Don Manuel?", options: ["Mentir", "Dudar", "Haber nacido"], answer: 2, proof: "Ese es, hija, nuestro pecado: *el de haber nacido*.", page: 17 },
    { question: "¿Quién muere al mismo tiempo que Don Manuel?", options: ["Blasillo", "Lázaro", "El sacristán"], answer: 0, proof: "Así que hubo luego que *enterrar dos cuerpos*.", page: 18 },
    { question: "¿Qué hace Ángela con el secreto cuando la interroga el obispo?", options: ["Lo cuenta todo", "Lo calla", "Lo escribe en una carta para él"], answer: 1, proof: "*me he callado siempre el secreto trágico* de Don Manuel y de mi hermano", page: 21 },
  ],
  quotes: [
    { start: "¡Dios mío, Dios mío!,", end: "¿por qué me has abandonado?", theme: "La duda", use: "Para comparar a Don Manuel con Cristo en la cruz. La frase vuelve en toda la novela.", page: 4 },
    { start: "Yo no debo vivir solo;", end: "yo no debo morir solo.", theme: "El pueblo", use: "Para explicar que Don Manuel vive para los demás y teme quedarse consigo mismo.", page: 7 },
    { start: "yo no nací para ermitaño, para anacoreta;", end: "la soledad me mataría el alma", theme: "La soledad", use: "Para mostrar que su entrega también es una huida.", page: 7 },
    { start: "La verdad, Lázaro, es acaso algo terrible,", end: "algo intolerable, algo mortal", theme: "La verdad", use: "La cita central para el dilema entre verdad y felicidad.", page: 12 },
    { start: "Todas las religiones son verdaderas", end: "en cuanto hacen vivir espiritualmente a los pueblos que las profesan", theme: "La religión", use: "Para explicar que la religión vale por el consuelo que da.", page: 12 },
    { start: "La mía es consolarme en consolar a los demás,", end: "aunque el consuelo que les doy no sea el mío", theme: "El consuelo", use: "Para definir la religión personal de Don Manuel.", page: 12 },
    { start: "Mi vida, Lázaro, es una especie de suicidio continuo,", end: "un combate contra el suicidio", theme: "La tentación", use: "Para hablar del lago, hermoso y peligroso.", page: 14 },
    { start: "Opio, sí. Démosle opio,", end: "y que duerma y que sueñe.", theme: "La religión", use: "Don Manuel recoge la frase de Marx y le da la vuelta: el opio es un acto de piedad.", page: 16 },
    { start: "Y hasta nunca más ver,", end: "pues se acaba este sueño de la vida", theme: "La muerte", use: "Para su despedida, sin esperanza de otro mundo.", page: 17 },
    { start: "se murieron creyendo no creer lo que más nos interesa,", end: "pero sin creer creerlo, creyéndolo en una desolación activa y resignada", theme: "La fe", use: "Para la paradoja final de Ángela: quizá tenían fe sin saberlo.", page: 21 },
  ],
  oral: [
    {
      question: "¿Hace bien Don Manuel en ocultar que no cree?",
      hints: [
        { label: "Sí: da paz", text: "El pueblo vive contento gracias a él.", page: 12 },
        { label: "No: engaña", text: "Ángela habla de sacrilegio cuando conoce el secreto.", page: 12 },
        { label: "El precio", text: "Lo paga él solo, con una tristeza que nadie ve.", page: 6 },
      ],
    },
    {
      question: "¿Qué significan el lago y la montaña?",
      hints: [
        { label: "El lago", text: "Refleja el cielo, pero llama a Don Manuel hacia la muerte.", page: 14 },
        { label: "La villa sumergida", text: "Lázaro la compara con el fondo del alma del cura.", page: 11 },
        { label: "La nieve", text: "Desaparece en el lago y cubre la montaña: duda y fe.", page: 15 },
      ],
    },
    {
      question: "¿Por qué tiene importancia el nombre de Lázaro?",
      hints: [
        { label: "El Evangelio", text: "Él mismo se llama resucitado.", page: 19 },
        { label: "Un cambio", text: "Pasa del progreso al consuelo de los demás.", page: 19 },
        { label: "El heredero", text: "Don Manuel le pide que sea su Josué.", page: 18 },
      ],
    },
    {
      question: "¿Podemos fiarnos de Ángela como narradora?",
      hints: [
        { label: "Una testigo", text: "Escribe como una confesión, con mucho afecto.", page: 2 },
        { label: "La memoria", text: "Ya no sabe qué vio y qué soñó.", page: 21 },
        { label: "El autor", text: "Dice que corrigió un poco el texto que recibió.", page: 22 },
      ],
    },
  ],
  sheet: {
    story:
      "Ángela recuerda a Don Manuel, párroco querido por toda su aldea. Su hermano Lázaro, sin fe, descubre el secreto del cura: no cree en la vida eterna, pero finge para consolar a su pueblo. Lázaro decide ayudarle. Don Manuel muere como un santo ante los suyos, y Ángela escribe la verdad sin enseñarla al obispo.",
    people: [
      { name: "Don Manuel Bueno", text: "párroco adorado, que no logra creer en la otra vida" },
      { name: "Ángela Carballino", text: "narradora, hija espiritual y casi madre del cura" },
      { name: "Lázaro", text: "hermano de Ángela, progresista que se une a la obra del cura" },
      { name: "Blasillo", text: "el inocente que repite la voz de Don Manuel" },
      { name: "La madre, Simona", text: "representa la fe sencilla" },
      { name: "El pueblo", text: "una sola voz, como un personaje más" },
    ],
    themes: [
      { name: "Fe y duda", text: "querer creer y no poder" },
      { name: "Verdad y felicidad", text: "una mentira puede hacer vivir" },
      { name: "La inmortalidad", text: "el miedo a desaparecer del todo" },
      { name: "El pueblo", text: "vivir para los otros como salvación" },
    ],
    quotes: [0, 1, 3, 5, 9],
    passages: [
      { name: "El silencio en el Credo", page: 4 },
      { name: "La confesión de Lázaro", page: 12 },
      { name: "La muerte de Don Manuel", page: 18 },
      { name: "La nieve y las dudas de Ángela", page: 21 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "Miguel de Unamuno nace en Bilbao en 1864 y muere en Salamanca en 1936. Es uno de los grandes nombres de la Generación del 98, profesor y rector de la Universidad de Salamanca. Fecha la novela en noviembre de 1930 y la publica en marzo de 1931 en La Novela de Hoy, una colección popular.",
          "El tema le preocupa toda la vida: la razón dice que morimos del todo, pero el corazón no lo acepta. Ya lo había tratado en el ensayo Del sentimiento trágico de la vida. Aquí lo convierte en la historia de un hombre.",
        ],
      },
      {
        title: "Símbolos",
        paragraphs: [
          "Los nombres hablan. Manuel viene de Emmanuel, uno de los nombres de Cristo. Ángela significa mensajera, y trae hasta nosotros la noticia. Lázaro es, en el Evangelio, el hombre resucitado.",
          "La montaña suele leerse como la fe firme, y el lago como la duda y el fondo del alma. Bajo el agua hay una villa con campanas: son los muertos del pueblo, y lo que Don Manuel esconde dentro de sí. El nogal es su infancia, cuando aún creía.",
        ],
      },
      {
        title: "Narrador y estilo",
        paragraphs: [
          "Toda la historia llega por Ángela, y parte de ella por lo que le contó Lázaro. Ella ama a Don Manuel y reconoce que su memoria puede fallar. Por eso el lector no tiene una prueba segura de lo que creía el cura.",
          "Unamuno describe muy poco y deja hablar a los personajes. Usa repeticiones, preguntas y paradojas, como creer no creer. En el epílogo usa el viejo recurso del manuscrito encontrado, que ya aparece en el Quijote, y nombra a Augusto Pérez, personaje de su novela Niebla.",
        ],
      },
    ],
    passages: [
      { title: "La voz del pueblo", quote: "Y no era un coro, sino una sola voz, una voz simple y unida, fundidas todas en una y haciendo como una montaña", comment: "El pueblo se vuelve montaña, es decir, fe sólida. Don Manuel es la cumbre, pero una cumbre perdida a veces en nubes: la imagen ya anuncia su duda.", page: 4 },
      { title: "La alegría que esconde la tristeza", quote: "la alegría imperturbable de Don Manuel era la forma temporal y terrena de una infinita y eterna tristeza", comment: "La frase opone alegría y tristeza, temporal y eterna. Lo que todos ven es lo contrario de lo que hay dentro. El cura se parece al payaso que acaba de consolar.", page: 6 },
      { title: "La nieve en el lago", quote: "¿Has visto, Lázaro, misterio mayor que el de la nieve cayendo en el lago y muriendo en él mientras cubre con su toca a la montaña?", comment: "La misma nieve muere en el agua y se queda en la cima. Así pasa con la fe: se deshace en Don Manuel y permanece en el pueblo.", page: 15 },
      { title: "Cara a cara con el sueño", quote: "el que le ve al sueño los ojos de la cara con que nos mira, se muere sin remedio y para siempre", comment: "Don Manuel habla de Dios como de un sueño. Ver la verdad mata. Por eso pide que el pueblo no la vea mientras viva.", page: 18 },
    ],
    questions: [
      { question: "¿Es Don Manuel un santo, un mentiroso o un mártir?", plan: ["Santo: dedica cada hora de su vida a los demás.", "Mentiroso: predica lo que no cree.", "Mártir: sufre en silencio para que otros tengan paz, y el título lo dice."] },
      { question: "Compara la fe de Ángela, de Lázaro y de Don Manuel.", plan: ["Ángela cree, pero la verdad del cura le trae dudas.", "Lázaro no cree en otra vida, sino en el consuelo de esta.", "Don Manuel quiere creer y no puede: esa lucha es su agonía."] },
      { question: "¿Qué aporta el epílogo a la novela?", plan: ["Unamuno finge ser solo el editor de una memoria.", "Mezcla personajes inventados y personas reales.", "Deja la última palabra al lector: no hay una respuesta cerrada."] },
    ],
  },
  checked: "2027-01-01",
};
