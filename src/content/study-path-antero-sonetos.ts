// Antero de Quental, « Os Sonetos Completos » (1886). As páginas são as do PDF do site (46 páginas).
// As citações mantêm a ortografia da edição do PDF.
import type { StudyPath } from "./study-paths";

export const ANTERO_SONETOS: StudyPath = {
  lang: "pt",
  bookSlug: "os-sonetos-completos-de-anthero-de-quental",
  title: "Sonetos completos",
  author: "Antero de Quental",
  year: 1886,
  exam: "Português, 11.º ano",
  theme: "A angústia existencial e a busca do ideal",
  source: { label: "Aprendizagens Essenciais, Português 11.º ano (DGE)", url: "https://www.dge.mec.pt/sites/default/files/es_11_portugues.pdf" },
  metaTitle: "Sonetos de Antero de Quental: análise, quiz e citações",
  metaDescription:
    "Os sonetos de Antero de Quental por séries: resumo dos temas, quiz de 20 perguntas com a página, citações, análise de sonetos e ficha para imprimir.",
  lead: "Percorra as cinco séries de sonetos, das dúvidas de juventude à paz final, e treine a análise. Cada resposta remete para a página certa.",
  unit: { one: "Série", many: "Séries" },
  unitNames: ["1860-1862", "1862-1866", "1864-1874", "1874-1880", "1880-1884"],
  chapterPages: [17, 22, 29, 33, 40],
  lastPage: 45,
  parts: [
    {
      title: "1860-1862: a procura de Deus e do amor",
      from: 1,
      to: 1,
      summary:
        "Os primeiros sonetos abrem com « Ignoto Deo »: o poeta procura um Deus clemente e só encontra um altar vazio. Seguem-se poemas de amor idealizado e dedicatórias a amigos, já atravessados pela dúvida e pela tristeza.",
      points: [
        "O ideal procurado não é mortal.",
        "A beleza da terra lembra sempre outra, mais pura.",
        "A fé alterna com o desânimo.",
      ],
    },
    {
      title: "1862-1866: o amor, o sonho e a ventura",
      from: 2,
      to: 2,
      summary:
        "É a série mais colorida: há poemas de amor vivo, idílios e um sonho oriental. Em « O Palácio da Ventura », o cavaleiro que procura a felicidade encontra apenas silêncio e escuridão.",
      points: [
        "O amor é desejado como algo vivo e não como simples sonho.",
        "« Idyllio » mostra uma harmonia rara.",
        "A busca do ideal acaba em desilusão.",
      ],
    },
    {
      title: "1864-1874: a Ideia e a revolta",
      from: 3,
      to: 3,
      summary:
        "O poeta rejeita os antigos deuses e procura a Ideia, que só se revela na consciência. A noite e o Não-ser atraem-no, mas os sonetos « A um poeta » e « Hymno á Razão » chamam à ação e à justiça.",
      points: [
        "A Razão é irmã do Amor e da Justiça.",
        "O poeta é chamado a ser soldado do futuro.",
        "A luz da manhã pode ser símbolo de ilusão.",
      ],
    },
    {
      title: "1874-1880: o pessimismo",
      from: 4,
      to: 4,
      summary:
        "Dominam a dúvida e a ironia. O homem não sabe quem é, o Inconsciente não sabe como se chama e os deuses não respondem. A Morte aparece como cavaleiro, como libertadora e até como amor.",
      points: [
        "Deus e o homem são postos em diálogo irónico.",
        "« Nirvâna » imagina um lugar onde o ser termina.",
        "A Morte é associada à liberdade.",
      ],
    },
    {
      title: "1880-1884: a paz",
      from: 5,
      to: 5,
      summary:
        "Depois da luta, o coração sossega. O poeta passa pelo elogio da morte, mas encontra também o amor, a comunhão com os que amou e, no último soneto, o descanso « Na mão de Deus ».",
      points: [
        "O bem não está no vasto mundo, mas no invisível.",
        "A evolução leva da rocha ao homem que aspira à liberdade.",
        "O livro fecha com uma imagem de repouso.",
      ],
    },
  ],
  quiz: [
    { question: "Quem publica os Sonetos completos e escreve o prefácio?", options: ["Oliveira Martins", "Eça de Queirós", "João de Deus"], answer: 0, proof: "OS SONETOS COMPLETOS DE Anthero de Quental publicados por *J. P. Oliveira Martins*", page: 2 },
    { question: "Segundo o prefácio, como é o poeta Antero?", options: ["Não pensa, só sente", "Pensa o que sente e sente o que pensa", "Só descreve a natureza"], answer: 1, proof: "*Pensa o que sente; sente o que pensa.*", page: 3 },
    { question: "Que encontra o poeta quando procura um Deus clemente?", options: ["Uma resposta", "Um anjo", "Um altar nu e velho"], answer: 2, proof: "Mas a ara só lhe encontro... *nua e velha*...", page: 17 },
    { question: "Em « Tormento do Ideal », que fica o poeta depois de conhecer a Beleza?", options: ["Triste", "Feliz", "Rico"], answer: 0, proof: "Conheci a Belleza que não morre *E fiquei triste.*", page: 18 },
    { question: "Segundo o soneto « A Germano Meyrelles », qual é o pior mal?", options: ["A pobreza", "Ter nascido", "A solidão"], answer: 1, proof: "sempre *o mal peor é ter nascido!*", page: 20 },
    { question: "Que amor deseja o poeta em « Amor vivo »?", options: ["Um amor feito de sonhos", "Um amor distante", "Um amor que tenha vida"], answer: 2, proof: "Amar! mas *d'um amor que tenha vida*...", page: 22 },
    { question: "No « Sonho oriental », o que sonha ser o poeta?", options: ["Rei numa ilha do Oriente", "Marinheiro perdido", "Monge num convento"], answer: 0, proof: "Sonho-me ás vezes *rei, n'alguma ilha*", page: 23 },
    { question: "Que encontra o cavaleiro no Palácio da Ventura?", options: ["Um tesouro", "Silêncio e escuridão", "A mulher amada"], answer: 1, proof: "Silencio e escuridão--*e nada mais!*", page: 26 },
    { question: "Como se apresenta o cavaleiro ao bater à porta do palácio?", options: ["O Vencedor", "O Soldado", "O Vagabundo, o Deserdado"], answer: 2, proof: "Eu sou *o Vagabundo, o Desherdado*...", page: 26 },
    { question: "Onde quer o poeta que o seu coração seja sepultado em « Sepultura romantica »?", options: ["Onde o mar quebra", "Numa capela", "No alto de um monte"], answer: 0, proof: "Ali, *onde o mar quebra*, n'um cachão", page: 28 },
    { question: "Onde se revela a Ideia?", options: ["No céu estrelado", "No céu da Consciência", "Nos templos antigos"], answer: 1, proof: "Só se revela aos homens e ás nações *No céo incorruptivel da Consciencia!*", page: 31 },
    { question: "Em « Mais luz! », que amará o poeta?", options: ["A noite silenciosa", "A lua", "A santa madrugada"], answer: 2, proof: "*Eu amarei a santa madrugada*, E o meio-dia", page: 31 },
    { question: "A quem é comparada a Razão no « Hymno á Razão »?", options: ["É irmã do Amor e da Justiça", "É mãe da Ilusão", "É filha da Noite"], answer: 0, proof: "Razão, *irmã do Amor e da Justiça*", page: 33 },
    { question: "Em « A um poeta », o que deve o poeta fazer do sonho?", options: ["Uma canção de embalar", "Uma espada de combate", "Um refúgio"], answer: 1, proof: "Sonhador, faze *espada de combate!*", page: 33 },
    { question: "Que responde o Inconsciente sobre o seu nome?", options: ["Que é a Morte", "Que é o Amor", "Que não sabe como se chama"], answer: 2, proof: "Mas eu por mim *não sei como me chamo*...", page: 34 },
    { question: "Em « Mors-Amor », quem monta o corcel negro?", options: ["O Amor", "A Razão", "O Tédio"], answer: 0, proof: "Responde o cavalleiro: *«Eu sou o Amor!»*", page: 35 },
    { question: "Que perguntam os homens aos deuses em « Divina comedia »?", options: ["Porque há guerras", "Porque os criaram", "Onde está a felicidade"], answer: 1, proof: "*Porque é que nos criastes?!* Incessante Corre o tempo", page: 35 },
    { question: "Que se abre para além do Universo luminoso em « Nirvâna »?", options: ["Um paraíso", "Um mar calmo de luz", "Um vácuo tenebroso"], answer: 2, proof: "Abre-se como *um vacuo tenebroso.*", page: 39 },
    { question: "Em « Evolução », o que foi o « eu » em tempo antigo?", options: ["Rocha", "Estrela", "Rei"], answer: 0, proof: "*Fui rocha*, em tempo, e fui, no mundo antigo", page: 40 },
    { question: "Onde descansa o coração no último soneto?", options: ["No palácio da ilusão", "Na mão de Deus", "No fundo do mar"], answer: 1, proof: "*Na mão de Deus, na sua mão direita*, Descançou a final meu coração.", page: 45 },
  ],
  quotes: [
    { start: "Não é mortal o que eu em ti adoro.", end: "Que és tu aqui? olhar de piedade", theme: "Ideal", use: "Para mostrar que o ideal está acima da terra.", page: 17 },
    { start: "Conheci a Belleza que não morre", end: "E fiquei triste.", theme: "Ideal", use: "Para ligar o ideal ao sofrimento.", page: 18 },
    { start: "Sonho que sou um cavalleiro andante.", end: "Por desertos, por sóes, por noite escura", theme: "Busca", use: "Para a metáfora da procura da felicidade.", page: 26 },
    { start: "Abrem-se as portas d'ouro, com fragor...", end: "Mas dentro encontro só, cheio de dor, Silencio e escuridão--e nada mais!", theme: "Desilusão", use: "Para o contraste entre sonho e realidade.", page: 26 },
    { start: "A Idea, o summo Bem, o Verbo, a Essencia,", end: "Só se revela aos homens e ás nações", theme: "Razão", use: "Para a fase em que a Ideia substitui os deuses.", page: 31 },
    { start: "Razão, irmã do Amor e da Justiça,", end: "Mais uma vez escuta a minha prece.", theme: "Razão", use: "Para a Razão invocada como divindade.", page: 33 },
    { start: "Ergue-te pois, soldado do Futuro,", end: "E dos raios de luz sonho puro", theme: "Ação", use: "Para o poeta comprometido com o seu tempo.", page: 33 },
    { start: "Já socega, depois de tanta lucta,", end: "Já me descança em paz o coração.", theme: "Paz", use: "Para abrir a última série.", page: 40 },
    { start: "Interrogo o infinito e ás vezes chóro...", end: "Mas, estendendo as mãos no vacuo, adoro E aspiro unicamente á liberdade.", theme: "Liberdade", use: "Para concluir sobre a evolução do homem.", page: 40 },
    { start: "Dorme o teu somno, coração liberto,", end: "Dorme na não de Deus eternamente!", theme: "Paz", use: "Para o fecho do livro (o PDF imprime « na não »).", page: 45 },
  ],
  oral: [
    {
      question: "Como evolui o pensamento do poeta ao longo das séries?",
      hints: [
        { label: "A dúvida", text: "Procura um Deus que não responde.", page: 17 },
        { label: "A revolta", text: "Procura a Ideia e chama à ação.", page: 31 },
        { label: "A paz", text: "O coração acaba por repousar.", page: 40 },
      ],
    },
    {
      question: "Em « O Palácio da Ventura », o que simboliza o palácio?",
      hints: [
        { label: "A figura", text: "Um cavaleiro andante em busca.", page: 26 },
        { label: "O obstáculo", text: "Já exausto, quase desiste antes de o ver.", page: 26 },
        { label: "O fim", text: "Por dentro não há nada do que esperava.", page: 26 },
      ],
    },
    {
      question: "A Razão consola o poeta?",
      hints: [
        { label: "A prece", text: "No « Hymno á Razão » é invocada como irmã do Amor e da Justiça.", page: 33 },
        { label: "A consciência", text: "A Ideia só se revela na consciência.", page: 31 },
        { label: "O limite", text: "A dúvida e o vazio regressam depois.", page: 39 },
      ],
    },
    {
      question: "Que imagem da morte dão os sonetos?",
      hints: [
        { label: "Libertadora", text: "« Mors liberatrix » chama à Morte a Liberdade.", page: 34 },
        { label: "Companheira", text: "No « Elogio da Morte » é amiga e irmã.", page: 41 },
        { label: "Consoladora", text: "Em « O que diz a Morte » as dores desaparecem nela.", page: 45 },
      ],
    },
  ],
  sheet: {
    story:
      "O livro reúne os sonetos de Antero por períodos, de 1860 a 1884. Vai da procura de Deus e do amor ideal à desilusão, à crença na Razão e na justiça, ao pessimismo e, por fim, a uma paz serena.",
    people: [
      { name: "O eu poético", text: "inquieto, dividido entre a fé e a razão" },
      { name: "Deus", text: "procurado, contestado, por fim refúgio" },
      { name: "A Ideia e a Razão", text: "o absoluto racional" },
      { name: "A Morte", text: "temida e desejada como libertação" },
    ],
    themes: [
      { name: "O ideal", text: "a distância entre o sonho e o real" },
      { name: "A razão e a justiça", text: "o combate pelo futuro" },
      { name: "O pessimismo", text: "dor, dúvida, Não-ser" },
      { name: "A paz", text: "o descanso final" },
    ],
    quotes: [1, 3, 5, 8, 9],
    passages: [
      { name: "O Palácio da Ventura", page: 26 },
      { name: "Hymno á Razão", page: 33 },
      { name: "Evolução", page: 40 },
      { name: "Na mão de Deus", page: 45 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "Antero pertence à geração que, em Coimbra e depois em Lisboa, rompeu com o romantismo sentimental. A edição do PDF, de 1886, é apresentada por Oliveira Martins, que lê os sonetos como a biografia de um espírito.",
          "Por isso o livro está organizado por datas: permite seguir a evolução de um pensamento.",
        ],
      },
      {
        title: "A forma do soneto",
        paragraphs: [
          "Catorze versos, duas quadras e dois tercetos. Em Antero, as quadras costumam apresentar uma situação ou uma pergunta e os tercetos trazem a viragem ou a conclusão.",
          "Em « O Palácio da Ventura » a viragem é brusca: a porta abre-se e, no último verso, a esperança desfaz-se.",
        ],
      },
      {
        title: "Imagens",
        paragraphs: [
          "Regressam a noite e a luz, o mar e o vento, o cavaleiro, o templo e o palácio. São alegorias: dão corpo a ideias abstratas como o Ideal, a Razão ou a Morte, muitas vezes escritas com maiúscula.",
        ],
      },
    ],
    passages: [
      { title: "A procura", quote: "O mundo é grande--e esta ancia me aconselha A buscar-te na terra", comment: "A ânsia de absoluto move o poeta desde o primeiro soneto.", page: 17 },
      { title: "A desilusão", quote: "Quebrada a espada já, roda a armadura...", comment: "O herói está vencido antes mesmo de chegar ao palácio.", page: 26 },
      { title: "A Razão", quote: "E é por ti que a virtude prevalece", comment: "A Razão é apresentada como fundamento moral.", page: 33 },
      { title: "A paz", quote: "Como criança, em lobrega jornada, Que a mãe leva ao collo agasalhada", comment: "A comparação infantil exprime o abandono confiante.", page: 45 },
    ],
    questions: [
      { question: "A poesia de Antero é uma poesia de ideias? Justifique.", plan: ["Os conceitos com maiúscula: Ideal, Razão, Morte.", "As imagens que lhes dão vida.", "A emoção pessoal por trás do pensamento."] },
      { question: "Analise o contraste entre esperança e desilusão.", plan: ["A procura do ideal.", "O vazio encontrado.", "A paz final como outra resposta."] },
      { question: "Que relação há entre a luz e a noite nos sonetos?", plan: ["A luz da razão e do dia.", "A noite como repouso e Não-ser.", "A tensão que dura até ao fim."] },
    ],
  },
  checked: "2027-01-01",
};
