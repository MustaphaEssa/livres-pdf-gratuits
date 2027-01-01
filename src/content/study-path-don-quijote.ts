// Miguel de Cervantes, « Don Quijote de la Mancha » (1605 et 1615) : seulement les chapitres retenus pour
// la PAU 2027 en Catalogne. Les pages sont celles du PDF du site.
import type { StudyPath } from "./study-paths";

const part = (n: 1 | 2, chapters: number[]) => [`${n}.ª parte, prólogo`, ...chapters.map((c) => `${n}.ª parte, cap. ${c}`)];

export const DON_QUIJOTE: StudyPath = {
  lang: "es",
  bookSlug: "don-quijote",
  title: "Don Quijote de la Mancha",
  author: "Miguel de Cervantes",
  year: 1605,
  exam: "PAU 2027, Literatura castellana (Cataluña), capítulos seleccionados",
  theme: "Locura, ficción y realidad",
  source: { label: "Lecturas PAU 2027, Generalitat de Catalunya (PDF)", url: "https://universitats.gencat.cat/web/.content/01_acces_i_admissio/proves-acces-PAU-PAP/ambits/literatura-castellana/02_PAU27_LiteCastellana_Lectures-Obligatories.pdf" },
  metaTitle: "Don Quijote, capítulos de la PAU 2027: resumen y test",
  metaDescription:
    "Los capítulos de Don Quijote para la PAU 2027 en Cataluña: plan de lectura, resumen, test de 20 preguntas con la página, citas, análisis y ficha.",
  lead: "Este recorrido sigue solo los prólogos y capítulos que pide la lista oficial: once textos de la primera parte y once de la segunda. Cada respuesta remite a la página exacta.",
  unitNames: [...part(1, [1, 7, 8, 9, 20, 21, 22, 25, 31, 44]), ...part(2, [3, 10, 23, 29, 41, 48, 62, 64, 73, 74])],
  chapterPages: [9, 15, 35, 38, 43, 90, 97, 104, 121, 164, 243, 287, 299, 324, 382, 409, 454, 483, 546, 559, 586, 589],
  chapterEnds: [12, 18, 38, 43, 46, 97, 104, 110, 130, 169, 248, 289, 304, 329, 388, 413, 460, 487, 553, 561, 589, 593],
  lastPage: 593,
  parts: [
    {
      title: "Un lector se hace caballero",
      units: [1, 2, 3, 4, 5],
      summary:
        "En el prólogo, Cervantes se burla de los libros llenos de citas y dice que quiere acabar con la fama de los libros de caballerías. Un hidalgo de la Mancha pierde el juicio de tanto leerlos y decide hacerse caballero andante. Con Sancho Panza como escudero, ataca unos molinos que toma por gigantes. En el combate con el vizcaíno, la historia se corta: el narrador encuentra el resto en un manuscrito árabe de Cide Hamete Benengeli.",
      points: [
        "Don Quijote inventa su nombre, el de su caballo y el de su dama.",
        "Cuando la realidad lo desmiente, culpa a los encantadores.",
        "Cervantes juega con varios autores y narradores.",
      ],
    },
    {
      title: "Aventuras de la primera parte",
      units: [6, 7, 8, 9, 10, 11],
      summary:
        "Una noche, un ruido terrible asusta a los dos: son los mazos de un batán. Don Quijote quita a un barbero su bacía y la llama yelmo de Mambrino. Libera a unos presos condenados a galeras, que le pagan a pedradas. En Sierra Morena hace penitencia por amor y envía a Sancho con una carta para Dulcinea. Sancho no la entrega e inventa la visita. En la venta, el barbero reclama su bacía.",
      points: [
        "Sancho ríe, tiene miedo y miente.",
        "Dulcinea es Aldonza Lorenzo, una labradora.",
        "Sancho inventa la palabra «baciyelmo».",
      ],
    },
    {
      title: "Un personaje ya famoso",
      units: [12, 13, 14],
      summary:
        "En el prólogo de la segunda parte, Cervantes responde al autor de un Quijote falso, que lo había insultado. El bachiller Sansón Carrasco cuenta a don Quijote que su historia está impresa y que todos la leen. Camino del Toboso, Sancho tiene que encontrar a Dulcinea. Señala a tres labradoras y dice que una es ella. Don Quijote solo ve campesinas y cree que un encantador la ha transformado.",
      points: [
        "Los personajes comentan su propio libro.",
        "Los papeles se invierten: ahora es Sancho quien inventa.",
        "Dulcinea encantada será la preocupación de toda la segunda parte.",
      ],
    },
    {
      title: "Sueños, burlas y engaños",
      units: [15, 16, 17, 18, 19],
      summary:
        "Don Quijote cuenta lo que ha visto en la cueva de Montesinos, y Sancho no lo cree. Un barco los lleva hacia unas aceñas y casi se ahogan. En casa de los duques, suben con los ojos vendados a un caballo de madera, Clavileño, y creen volar. De noche, la dueña doña Rodríguez pide ayuda a don Quijote. En Barcelona, don Antonio Moreno les enseña una falsa cabeza encantada, y don Quijote visita una imprenta.",
      points: [
        "Otros preparan ahora las aventuras para reírse.",
        "Don Quijote duda y se cansa.",
        "La realidad y la mentira son cada vez más difíciles de separar.",
      ],
    },
    {
      title: "La derrota y la muerte",
      units: [20, 21, 22],
      summary:
        "En la playa de Barcelona, el Caballero de la Blanca Luna vence a don Quijote. El vencido debe volver a su pueblo durante un año, pero se niega a decir que Dulcinea no es la más hermosa. De regreso, piensa en hacerse pastor. Cae enfermo, recupera el juicio y vuelve a ser Alonso Quijano. Sancho, llorando, le pide que no muera. Muere en su cama después de hacer testamento.",
      points: [
        "Vencido, sigue fiel a Dulcinea.",
        "Sancho defiende ahora el sueño de su amo.",
        "Cervantes lo hace morir para que nadie continúe la historia.",
      ],
    },
  ],
  quiz: [
    { question: "¿Contra qué se escribe el libro, según el prólogo?", options: ["Contra los libros de caballerías", "Contra los poetas", "Contra los curas"], answer: 0, proof: "todo él es *una invectiva contra los libros de caballerías*", page: 12 },
    { question: "¿Por qué pierde el juicio el hidalgo?", options: ["Por un golpe en la cabeza", "Por dormir poco y leer mucho", "Por un amor imposible"], answer: 1, proof: "*del poco dormir y del mucho leer, se le secó el celebro*", page: 16 },
    { question: "¿Qué nombre da a su dama?", options: ["Belerma", "Dorotea", "Dulcinea del Toboso"], answer: 2, proof: "vino a llamarla *Dulcinea del Toboso*", page: 18 },
    { question: "¿Qué son en realidad los gigantes?", options: ["Molinos de viento", "Torres", "Árboles"], answer: 0, proof: "no son gigantes, sino *molinos de viento*", page: 39 },
    { question: "¿Quién es el autor del manuscrito encontrado?", options: ["Sansón Carrasco", "Cide Hamete Benengeli", "Un fraile de Toledo"], answer: 1, proof: "escrita por *Cide Hamete Benengeli, historiador arábigo*", page: 45 },
    { question: "¿Qué producía el ruido espantoso de la noche?", options: ["Una tormenta", "Un ejército", "Los mazos de un batán"], answer: 2, proof: "*seis mazos de batán*, que con sus alternativos golpes aquel estruendo formaban", page: 96 },
    { question: "¿Por qué lleva el barbero la bacía en la cabeza?", options: ["Para que la lluvia no manche su sombrero", "Para parecer caballero", "Para esconderse"], answer: 0, proof: "*porque no se le manchase el sombrero*, que debía de ser nuevo, se puso la bacía sobre la cabeza", page: 98 },
    { question: "¿Por qué libera don Quijote a los galeotes?", options: ["Porque le pagan", "Porque cree que nacieron libres", "Porque son caballeros"], answer: 1, proof: "me parece duro caso *hacer esclavos a los que Dios y naturaleza hizo libres*", page: 108 },
    { question: "¿Quién es en realidad Dulcinea?", options: ["Una princesa", "Una actriz", "Aldonza Lorenzo"], answer: 2, proof: "la señora Dulcinea del Toboso, *llamada por otro nombre Aldonza Lorenzo*", page: 127 },
    { question: "¿Qué hacía Dulcinea, según el relato de Sancho?", options: ["Limpiaba trigo", "Bordaba con oro", "Leía una carta"], answer: 0, proof: "No la hallé —respondió Sancho— sino *ahechando dos hanegas de trigo*", page: 164 },
    { question: "¿Qué palabra inventa Sancho en la venta?", options: ["Yelmobacía", "Baciyelmo", "Albardón"], answer: 1, proof: "si no fuera por *este baciyelmo*, no lo pasara entonces muy bien", page: 248 },
    { question: "¿De qué insulto se defiende Cervantes en el segundo prólogo?", options: ["De ser pobre", "De copiar a otros", "De ser viejo y manco"], answer: 2, proof: "es que me note *de viejo y de manco*", page: 288 },
    { question: "¿Cuántos ejemplares se han impreso, según Sansón Carrasco?", options: ["Más de doce mil", "Unos cien", "Un millón"], answer: 0, proof: "*más de doce mil libros* de la tal historia", page: 300 },
    { question: "¿Qué ve don Quijote cuando Sancho le muestra a Dulcinea?", options: ["Una princesa", "Tres labradoras", "Un castillo"], answer: 1, proof: "sino a *tres labradoras sobre tres borricos*", page: 327 },
    { question: "¿Cuánto tiempo cree don Quijote que estuvo en la cueva?", options: ["Una hora", "Un año", "Tres días"], answer: 2, proof: "a mi cuenta, *tres días he estado en aquellas partes remotas*", page: 386 },
    { question: "¿Cómo le pareció la tierra a Sancho desde Clavileño?", options: ["Como un grano de mostaza", "Como una luna", "Como una naranja"], answer: 0, proof: "toda ella *no era mayor que un grano de mostaza*", page: 459 },
    { question: "¿Qué lleva don Quijote en la espalda en Barcelona, sin saberlo?", options: ["Una espada", "Un letrero con su nombre", "Una corona"], answer: 1, proof: "*Éste es don Quijote de la Mancha*", page: 547 },
    { question: "¿Qué pide don Quijote cuando está vencido?", options: ["Un caballo nuevo", "Perdón para Sancho", "Que le quiten la vida"], answer: 2, proof: "*quítame la vida, pues me has quitado la honra*", page: 561 },
    { question: "¿Quién es don Quijote cuando recupera el juicio?", options: ["Alonso Quijano", "Amadís de Gaula", "El pastor Quijotiz"], answer: 0, proof: "ya yo no soy don Quijote de la Mancha, *sino Alonso Quijano*", page: 590 },
    { question: "¿Cuál es la mayor locura, según Sancho?", options: ["Hacerse pastor", "Dejarse morir", "Hacer testamento"], answer: 1, proof: "la mayor locura que puede hacer un hombre en esta vida es *dejarse morir, sin más ni más*", page: 592 },
  ],
  quotes: [
    { start: "En un lugar de la Mancha,", end: "de cuyo nombre no quiero acordarme", theme: "Comienzo", use: "Para el juego del narrador, que esconde información desde la primera frase.", page: 15 },
    { start: "del poco dormir y del mucho leer,", end: "se le secó el celebro, de manera que vino a perder el juicio", theme: "Locura", use: "Para la causa de la locura: los libros.", page: 16 },
    { start: "ha vuelto estos gigantes en molinos", end: "por quitarme la gloria de su vencimiento", theme: "Realidad y ficción", use: "Para mostrar cómo don Quijote explica sus fracasos.", page: 39 },
    { start: "la verdad, cuya madre es la historia,", end: "émula del tiempo, depósito de las acciones", theme: "Verdad", use: "Para la reflexión irónica sobre quien cuenta la historia.", page: 45 },
    { start: "me parece duro caso hacer esclavos", end: "a los que Dios y naturaleza hizo libres", theme: "Libertad", use: "Para el ideal de justicia de don Quijote.", page: 108 },
    { start: "el poeta puede contar, o cantar las cosas,", end: "no como fueron, sino como debían ser", theme: "Literatura", use: "Para la diferencia entre poesía e historia.", page: 301 },
    { start: "los niños la manosean, los mozos la leen,", end: "los hombres la entienden y los viejos la celebran", theme: "Fama", use: "Para el éxito de la primera parte dentro de la segunda.", page: 302 },
    { start: "En efecto, yo nací", end: "para ejemplo de desdichados", theme: "Desengaño", use: "Para el dolor de don Quijote ante la Dulcinea encantada.", page: 328 },
    { start: "Dulcinea del Toboso es la más hermosa mujer del mundo,", end: "y yo el más desdichado caballero de la tierra", theme: "Fidelidad", use: "Para la dignidad del vencido.", page: 561 },
    { start: "ya en los nidos de antaño no hay pájaros hogaño:", end: "yo fui loco, y ya soy cuerdo", theme: "Cordura", use: "Para la despedida del personaje.", page: 592 },
  ],
  oral: [
    {
      question: "¿Cómo ve don Quijote la realidad?",
      hints: [
        { label: "La transformación", text: "Ve brazos donde hay aspas.", page: 39 },
        { label: "La excusa", text: "Después del barco, culpa a dos encantadores enemigos.", page: 412 },
        { label: "El cambio", text: "En la segunda parte ve labradoras, y es Sancho quien inventa.", page: 327 },
      ],
    },
    {
      question: "¿Cómo evoluciona Sancho Panza?",
      hints: [
        { label: "El miedo", text: "Ata las patas de Rocinante para no quedarse solo.", page: 91 },
        { label: "La invención", text: "Decide hacer pasar a una labradora por Dulcinea.", page: 326 },
        { label: "El cariño", text: "Llora y pide a su amo que viva.", page: 592 },
      ],
    },
    {
      question: "¿Qué dice la obra sobre los libros y la lectura?",
      hints: [
        { label: "El peligro", text: "El hidalgo se vuelve loco leyendo.", page: 16 },
        { label: "El juego", text: "El narrador compra un manuscrito en Toledo.", page: 44 },
        { label: "El éxito", text: "Todos leen la primera parte.", page: 302 },
      ],
    },
    {
      question: "¿El final es triste?",
      hints: [
        { label: "La derrota", text: "Don Quijote pierde, pero no traiciona a Dulcinea.", page: 561 },
        { label: "La lucidez", text: "Recupera el juicio, libre y claro.", page: 590 },
        { label: "El epitafio", text: "Murió cuerdo y vivió loco.", page: 593 },
      ],
    },
  ],
  sheet: {
    story:
      "Un hidalgo que ha leído demasiados libros de caballerías se hace caballero andante con el nombre de don Quijote. Con Sancho, toma molinos por gigantes y bacías por yelmos. En la segunda parte ya es famoso, y otros organizan burlas para él. Vencido en Barcelona, vuelve a casa, recupera la razón y muere como Alonso Quijano.",
    people: [
      { name: "Don Quijote", text: "hidalgo loco por los libros, valiente y generoso" },
      { name: "Sancho Panza", text: "escudero práctico, gracioso y cada vez más fiel" },
      { name: "Dulcinea del Toboso", text: "dama imaginada a partir de Aldonza Lorenzo" },
      { name: "Sansón Carrasco", text: "bachiller, que se disfraza de Caballero de la Blanca Luna" },
      { name: "Los duques", text: "nobles que se divierten a costa de los dos" },
      { name: "Cide Hamete Benengeli", text: "autor árabe inventado por Cervantes" },
    ],
    themes: [
      { name: "Locura y cordura", text: "un loco que a menudo habla con razón" },
      { name: "Realidad y ficción", text: "lo que se ve, lo que se lee y lo que se inventa" },
      { name: "La libertad y la justicia", text: "un ideal noble que suele acabar mal" },
      { name: "La literatura", text: "un libro que habla de libros y de sí mismo" },
    ],
    quotes: [0, 1, 4, 8, 9],
    passages: [
      { name: "Los molinos de viento", page: 39 },
      { name: "La liberación de los galeotes", page: 108 },
      { name: "La Dulcinea encantada", page: 327 },
      { name: "La muerte de don Quijote", page: 590 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "La primera parte sale en 1605 y la segunda en 1615. Entre las dos aparece un Quijote escrito por otro autor. Cervantes le responde en el segundo prólogo y dentro de la propia novela.",
          "Los libros de caballerías contaban hazañas de héroes perfectos. Cervantes los imita para reírse de ellos: su héroe tiene casi cincuenta años, armas viejas y un caballo flaco.",
        ],
      },
      {
        title: "Construcción",
        paragraphs: [
          "En la primera parte, don Quijote transforma lo que ve. En la segunda suele ver la realidad, y son los demás quienes la disfrazan: Sancho, los duques, don Antonio.",
          "La historia pasa por varias voces: un narrador, un traductor y Cide Hamete. El lector no sabe a quién creer, y ese juego es parte del placer de la novela.",
        ],
      },
      {
        title: "Lenguaje y humor",
        paragraphs: [
          "Don Quijote usa a veces palabras antiguas, como en los libros que ha leído. Sancho habla con refranes y cambia algunas palabras. El diálogo entre los dos da vida al libro.",
          "El humor nace del contraste entre las grandes palabras y las cosas sencillas: un batán, una bacía, un caballo de madera.",
        ],
      },
    ],
    passages: [
      { title: "El autor padrastro", quote: "aunque parezco padre, soy padrastro de Don Quijote", comment: "Desde el prólogo, Cervantes toma distancia. Finge que la historia no es del todo suya.", page: 9 },
      { title: "Un amor de papel", quote: "el caballero andante sin amores era árbol sin hojas y sin fruto y cuerpo sin alma", comment: "Don Quijote necesita una dama porque los libros lo exigen. El amor es una regla antes de ser un sentimiento.", page: 17 },
      { title: "El cansancio", quote: "que todo este mundo es máquinas y trazas, contrarias unas de otras", comment: "Después del barco, don Quijote parece agotado. El mundo se le ha vuelto incomprensible.", page: 412 },
      { title: "Un trato entre los dos", quote: "pues vos queréis que se os crea lo que habéis visto en el cielo, yo quiero que vos me creáis a mí lo que vi en la cueva de Montesinos", comment: "Don Quijote propone un intercambio de creencias. Quizá él también sabe que su relato es difícil de creer.", page: 460 },
    ],
    questions: [
      { question: "Explica la relación entre don Quijote y Sancho.", plan: ["Dos personajes opuestos: el ideal y lo práctico.", "El diálogo que los acerca.", "El final: Sancho quiere seguir soñando."] },
      { question: "¿Es don Quijote un loco ridículo o un héroe?", plan: ["Las derrotas y los golpes que hacen reír.", "El valor, la justicia y la fidelidad.", "Una segunda parte donde los burladores parecen menos nobles que él."] },
      { question: "Muestra que el Quijote es una novela sobre la literatura.", plan: ["Un héroe creado por sus lecturas.", "El manuscrito encontrado y los varios autores.", "Una segunda parte que comenta la primera."] },
    ],
  },
  checked: "2027-01-01",
};
