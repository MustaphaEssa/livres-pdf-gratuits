// Pedro Calderón de la Barca, « La vida es sueño » (1635), dans le tome 1 du « Teatro selecto ».
// Les pages sont celles du PDF du site (orthographe ancienne).
import type { StudyPath } from "./study-paths";

export const LA_VIDA_ES_SUENO: StudyPath = {
  lang: "es",
  bookSlug: "teatro-selecto-tomo-1-de-4",
  title: "La vida es sueño",
  author: "Pedro Calderón de la Barca",
  year: 1635,
  exam: "PAU 2026, Literatura castellana (Cataluña)",
  theme: "Destino, libertad y apariencia",
  source: { label: "Lecturas PAU 2026, Generalitat de Catalunya (PDF)", url: "https://www.gencat.cat/recercaiuniversitats/accesuniversitat/centres/PAU_2026_lectures_literatura_castellana.pdf" },
  metaTitle: "La vida es sueño: resumen por jornadas, test y análisis",
  metaDescription:
    "La vida es sueño de Calderón: plan de lectura, resumen de las tres jornadas, test de 20 preguntas con la página, citas, análisis y ficha para imprimir.",
  lead: "Lee la historia de Segismundo jornada a jornada y prepárate para hablar de libertad, sueño y poder. El texto está en el tomo 1 del Teatro selecto de Calderón, con la ortografía antigua.",
  unit: { one: "Jornada", many: "Jornadas" },
  unitNames: [
    "Jornada I, escenas 1 a 4", "Jornada I, escenas 5 a 8", "Jornada II, escenas 1 y 2", "Jornada II, escenas 3 a 10", "Jornada II, escenas 11 a 16",
    "Jornada II, escenas 17 a 19", "Jornada III, escenas 1 a 4", "Jornada III, escenas 5 a 9", "Jornada III, escenas 10 a 12", "Jornada III, escenas 13 y 14",
  ],
  chapterPages: [30, 37, 44, 47, 60, 65, 69, 74, 80, 84],
  chapterEnds: [37, 44, 47, 60, 65, 69, 74, 80, 84, 88],
  lastPage: 88,
  parts: [
    {
      title: "La torre y el secreto del rey",
      units: [1, 2],
      summary:
        "Rosaura, vestida de hombre, llega a Polonia con su criado Clarín para vengar una ofensa. En una torre descubren a Segismundo, encadenado y vestido de pieles. Clotaldo, su guardián, reconoce la espada de Rosaura y cree que ella es su hijo. En la corte, el rey Basilio cuenta su secreto: encerró a su hijo Segismundo porque las estrellas anunciaban que sería un tirano. Quiere ponerlo a prueba un día.",
      points: [
        "Segismundo se queja de tener menos libertad que los animales.",
        "Basilio cree en los astros, pero duda.",
        "Astolfo y Estrella, sobrinos del rey, aspiran al trono.",
      ],
    },
    {
      title: "Segismundo en palacio",
      units: [3, 4],
      summary:
        "Segismundo bebe un narcótico y despierta en palacio. Clotaldo le dice que es el príncipe heredero. Furioso por tantos años de prisión, desafía a todos y tira a un criado por el balcón. Basilio le reprocha su violencia y le avisa de que quizá está soñando.",
      points: [
        "Se duerme en la torre y despierta rodeado de lujo.",
        "El príncipe confunde la libertad con hacer su gusto.",
        "El padre y el hijo se acusan mutuamente.",
      ],
    },
    {
      title: "El retrato y la vuelta a la torre",
      units: [5, 6],
      summary:
        "Rosaura sirve en palacio con el nombre de Astrea. Con astucia recupera su retrato, que llevaba Astolfo, el hombre que la abandonó. Mientras tanto, Segismundo vuelve dormido a la torre. Clotaldo le hace creer que todo ha sido un sueño y le enseña que hacer el bien nunca se pierde. Segismundo termina con el gran monólogo del sueño.",
      points: [
        "Clarín acaba preso porque sabe secretos.",
        "Segismundo recuerda un amor que no le parece soñado.",
        "El monólogo cierra la jornada II.",
      ],
    },
    {
      title: "La rebelión",
      units: [7, 8],
      summary:
        "El pueblo no quiere un rey extranjero y los soldados van a liberar a Segismundo. Él teme soñar otra vez, pero acepta con una condición: obrar bien. Deja marchar a Clotaldo, que sigue fiel al rey. Basilio comprende que él mismo ha provocado lo que temía.",
      points: [
        "Los soldados toman primero a Clarín por el príncipe.",
        "Segismundo ya no actúa como en palacio.",
        "El miedo al destino ha ayudado a cumplirlo.",
      ],
    },
    {
      title: "La victoria sobre sí mismo",
      units: [9, 10],
      summary:
        "Rosaura cuenta su historia a Segismundo y le pide ayuda. Él la desea, pero elige defender su honor. En la batalla, Clarín se esconde y una bala lo mata. Basilio se rinde a los pies de su hijo. Segismundo lo perdona, casa a Rosaura con Astolfo y toma la mano de Estrella. Al soldado rebelde lo encierra en la torre.",
      points: [
        "Clarín muere por querer huir de la muerte.",
        "La mayor victoria es vencerse a uno mismo.",
        "El orden vuelve, aunque el castigo del soldado sorprende.",
      ],
    },
  ],
  quiz: [
    { question: "¿A qué compara Rosaura su caballo al principio?", options: ["A un hipogrifo", "A un león", "A un barco"], answer: 0, proof: "*Hipogrifo violento* Que corriste parejas con el viento", page: 30 },
    { question: "¿Cuál es el mayor delito del hombre, según Segismundo?", options: ["Mentir", "Haber nacido", "Matar a un rey"], answer: 1, proof: "Pues *el delito mayor Del hombre es haber nacido*.", page: 32 },
    { question: "¿Por qué viene Rosaura a Polonia?", options: ["Para casarse", "Para buscar trabajo", "Para vengarse de un agravio"], answer: 2, proof: "Vengo á Polonia á *vengarme De un agravio*", page: 36 },
    { question: "¿A quién cree reconocer Clotaldo por la espada?", options: ["A su hijo", "A un espía", "Al príncipe"], answer: 0, proof: "*Este es mi hijo*, y las señas Dicen bien", page: 37 },
    { question: "¿Qué pasó cuando nació Segismundo?", options: ["Hubo una gran fiesta", "Murió su madre", "El rey abdicó"], answer: 1, proof: "Pues *dió la muerte á su madre*", page: 40 },
    { question: "¿Qué pueden hacer los astros, según Basilio?", options: ["Obligar al hombre", "Nada en absoluto", "Inclinar, pero no forzar"], answer: 2, proof: "*Sólo el albedrío inclinan, No fuerzan el albedrío.*", page: 41 },
    { question: "¿Cómo llevan a Segismundo a palacio?", options: ["Dormido con una bebida", "Engañado con una carta", "Atado en un carro"], answer: 0, proof: "Con *la apacible bebida*, Que de confecciones llena Hacer mandaste", page: 45 },
    { question: "¿Qué cree Segismundo al despertar en palacio?", options: ["Que ha muerto", "Que está despierto", "Que sigue en la torre"], answer: 1, proof: "Decir que sueño es engaño: *Bien sé que despierto estoy.*", page: 47 },
    { question: "¿Qué regla sigue Segismundo en palacio?", options: ["La ley del rey", "El consejo de Clotaldo", "Su gusto"], answer: 2, proof: "Nada me parece justo *En siendo contra mi gusto*.", page: 52 },
    { question: "¿Qué hace Segismundo con un criado?", options: ["Lo tira por el balcón", "Lo encierra", "Lo nombra consejero"], answer: 0, proof: "*Cayó del balcon al mar*: ¡Vive Dios! que pudo ser", page: 53 },
    { question: "¿De qué le avisa Basilio?", options: ["De una guerra", "De que quizá está soñando", "De la traición de Astolfo"], answer: 1, proof: "Porque *quizá estás soñando*, Aunque ves que estás despierto.", page: 54 },
    { question: "¿Cómo se define Segismundo?", options: ["Como un dios", "Como un esclavo feliz", "Como mitad hombre, mitad fiera"], answer: 2, proof: "*Un compuesto de hombre y fiera.*", page: 55 },
    { question: "¿Por qué encierran a Clarín?", options: ["Porque conoce secretos", "Porque ha robado", "Porque insultó al rey"], answer: 0, proof: "*Clarin que secretos sabe*", page: 66 },
    { question: "¿Qué enseña Clotaldo al prisionero?", options: ["Que debe vengarse", "Que ni en sueños se pierde hacer el bien", "Que los sueños anuncian el futuro"], answer: 1, proof: "que áun en sueños *No se pierde el hacer bien*.", page: 69 },
    { question: "¿Por qué se rebela el pueblo?", options: ["Por los impuestos", "Por el hambre", "Porque no quiere un rey extranjero"], answer: 2, proof: "*No quiere que un extranjero Venga á mandarle.*", page: 72 },
    { question: "¿Qué decide Segismundo, sea verdad o sueño?", options: ["Obrar bien", "Huir de Polonia", "Matar a su padre"], answer: 0, proof: "Mas sea verdad ó sueño, *Obrar bien es lo que importa*", page: 74 },
    { question: "¿Qué reconoce Basilio?", options: ["Que Astolfo lo ha traicionado", "Que él mismo ha destruido su patria", "Que no cree en las estrellas"], answer: 1, proof: "*Yo mismo, yo mi patria he destruido.*", page: 75 },
    { question: "¿Cómo muere Clarín?", options: ["En un duelo", "En la torre", "Por esconderse de la muerte"], answer: 2, proof: "Que *por quererme guardar De la muerte, la busqué*.", page: 84 },
    { question: "¿Cuál es la victoria más alta para Segismundo?", options: ["Vencerse a sí mismo", "Vencer a Astolfo", "Ganar la corona"], answer: 0, proof: "Hoy ha de ser la más alta *Vencerme á mí*.", page: 87 },
    { question: "¿Qué recibe el soldado que empezó la rebelión?", options: ["Un título", "La torre", "Una bolsa de oro"], answer: 1, proof: "*La torre*; y porque no salgas Della nunca", page: 88 },
  ],
  quotes: [
    { start: "Pues el delito mayor", end: "Del hombre es haber nacido.", theme: "Culpa", use: "Para el primer monólogo: el sufrimiento de vivir sin saber por qué.", page: 32 },
    { start: "¿Y teniendo yo más alma,", end: "Tengo ménos libertad?", theme: "Libertad", use: "Para la queja de Segismundo, que se compara con la naturaleza.", page: 32 },
    { start: "Sólo el albedrío inclinan,", end: "No fuerzan el albedrío.", theme: "Destino", use: "La frase clave sobre los astros y la voluntad.", page: 41 },
    { start: "Porque en el mundo, Clotaldo,", end: "Todos los que viven sueñan.", theme: "Sueño", use: "Para mostrar que Basilio ya piensa lo que su hijo aprenderá.", page: 46 },
    { start: "En lo que no es justa ley", end: "No ha de obedecer al Rey", theme: "Poder", use: "Para el debate sobre la obediencia en palacio.", page: 49 },
    { start: "¿Qué es la vida? Una ilusion,", end: "Una sombra, una ficcion", theme: "Sueño", use: "Para analizar la enumeración del monólogo final de la jornada II.", page: 69 },
    { start: "Que toda la vida es sueño,", end: "Y los sueños sueños son.", theme: "Sueño", use: "La conclusión del monólogo, que da título a la obra.", page: 69 },
    { start: "Mas sea verdad ó sueño,", end: "Obrar bien es lo que importa;", theme: "Moral", use: "Para el cambio del personaje y la lección de la obra.", page: 74 },
    { start: "La fortuna no se vence", end: "Con injusticia y venganza", theme: "Destino", use: "Para la respuesta de Segismundo al error de su padre.", page: 86 },
    { start: "Que toda la dicha humana", end: "En fin pasa como un sueño", theme: "Desengaño", use: "Para el desenlace y el tema barroco del paso del tiempo.", page: 88 },
  ],
  oral: [
    {
      question: "¿El destino de Segismundo está escrito?",
      hints: [
        { label: "El anuncio", text: "Basilio ve en los astros a un príncipe cruel.", page: 40 },
        { label: "La libertad", text: "Las estrellas inclinan, no obligan.", page: 41 },
        { label: "La prueba", text: "Segismundo vence su carácter.", page: 87 },
      ],
    },
    {
      question: "¿Cómo cambia Segismundo a lo largo de la obra?",
      hints: [
        { label: "En la torre", text: "Se describe como fiera y hombre a la vez.", page: 33 },
        { label: "En palacio", text: "Solo obedece a su gusto.", page: 52 },
        { label: "Después del sueño", text: "Decide obrar bien.", page: 74 },
      ],
    },
    {
      question: "¿Es Basilio un buen rey y un buen padre?",
      hints: [
        { label: "El engaño", text: "Hizo publicar que su hijo había nacido muerto.", page: 40 },
        { label: "El reproche", text: "Su hijo lo acusa de quitarle lo que le dio.", page: 54 },
        { label: "La culpa", text: "Reconoce que ha destruido su patria.", page: 75 },
      ],
    },
    {
      question: "¿Para qué sirve la historia de Rosaura?",
      hints: [
        { label: "El honor", text: "Clotaldo dice que una vida sin honra no es vida.", page: 43 },
        { label: "El retrato", text: "Recupera su imagen y su identidad.", page: 65 },
        { label: "La prueba moral", text: "Segismundo la ayuda en lugar de aprovecharse.", page: 82 },
      ],
    },
  ],
  sheet: {
    story:
      "El rey Basilio encerró a su hijo Segismundo porque los astros anunciaban un tirano. Lo lleva un día a palacio, donde actúa con violencia. De vuelta a la torre, Segismundo cree que lo ha soñado. El pueblo lo libera, vence a su padre y, en vez de vengarse, lo perdona. Rosaura recupera su honor.",
    people: [
      { name: "Segismundo", text: "príncipe encerrado, que aprende a dominarse" },
      { name: "Basilio", text: "rey de Polonia, sabio y demasiado seguro de su ciencia" },
      { name: "Rosaura", text: "dama que busca recuperar su honor" },
      { name: "Clotaldo", text: "guardián de Segismundo y padre de Rosaura" },
      { name: "Astolfo y Estrella", text: "sobrinos del rey, aspirantes al trono" },
      { name: "Clarín", text: "criado gracioso, que muere por esconderse" },
    ],
    themes: [
      { name: "El sueño", text: "la vida es breve y engañosa" },
      { name: "Destino y libertad", text: "los astros no deciden por el hombre" },
      { name: "El poder", text: "un príncipe debe dominarse antes de mandar" },
      { name: "El honor", text: "el motor de la historia de Rosaura" },
    ],
    quotes: [0, 2, 6, 7, 8],
    passages: [
      { name: "El primer monólogo", page: 32 },
      { name: "El secreto de Basilio", page: 40 },
      { name: "El monólogo del sueño", page: 69 },
      { name: "El perdón final", page: 87 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "La obra es de 1635, en pleno Barroco. En esa época el teatro es un espectáculo para todos los públicos. Mezcla lo serio y lo cómico, el rey y el criado.",
          "El desengaño es una idea central del Barroco: las riquezas y el poder pasan pronto. Calderón la convierte en una historia, la de un príncipe que no sabe si vive o sueña.",
        ],
      },
      {
        title: "Construcción",
        paragraphs: [
          "Hay tres jornadas y dos historias que se cruzan: la de Segismundo y la de Rosaura. Ella está presente al comienzo y vuelve en el momento decisivo de la tercera jornada.",
          "La torre y el palacio se oponen: sombra y luz, cadenas y lujo. Segismundo pasa de una a otro dormido, y por eso duda de la realidad.",
        ],
      },
      {
        title: "Verso y estilo",
        paragraphs: [
          "La obra está escrita en verso. Los monólogos están llenos de antítesis, como cuna y sepulcro, hombre y fiera, vida y sueño.",
          "Las preguntas y las enumeraciones dan fuerza a los monólogos. En el del sueño, Segismundo responde varias veces a la misma pregunta: qué es la vida.",
        ],
      },
    ],
    passages: [
      { title: "Cuna y sepulcro", quote: "Que cuna y sepulcro fué Esta torre para mí", comment: "La antítesis une el nacimiento y la muerte. Segismundo vive, pero como si estuviera enterrado.", page: 33 },
      { title: "El criado adulador", quote: "Soy un grande agradador De todos los Segismundos.", comment: "Clarín hace reír, pero dice una verdad sobre la corte. Valle-Inclán retoma esta frase en Luces de Bohemia.", page: 50 },
      { title: "El rey que sueña", quote: "Sueña el rey que es rey, y vive Con este engaño mandando", comment: "El monólogo empieza por la persona más poderosa. Si el rey sueña, todos sueñan.", page: 69 },
      { title: "El maestro", quote: "¿Qué os admira? ¿qué os espanta, Si fué mi maestro un sueño", comment: "Segismundo explica su cambio: no lo ha educado un libro, sino la experiencia de perderlo todo.", page: 88 },
    ],
    questions: [
      { question: "Comenta el tema de la libertad en La vida es sueño.", plan: ["Un preso que se compara con las aves y los animales.", "Una libertad mal usada en palacio.", "Una libertad verdadera: elegir el bien."] },
      { question: "Explica por qué el sueño es la clave de la obra.", plan: ["El engaño que organiza Basilio.", "La lección del monólogo: todo pasa.", "La consecuencia moral: obrar bien, sea verdad o sueño."] },
      { question: "¿Es un final feliz?", plan: ["El perdón, las bodas y la paz.", "Lo que molesta: la muerte de Clarín y el soldado en la torre.", "Un orden recuperado que invita a discutir sobre el poder."] },
    ],
  },
  checked: "2027-01-01",
};
