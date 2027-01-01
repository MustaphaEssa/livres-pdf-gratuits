// Luís de Camões, « Os Lusíadas » (1572). Les pages sont celles du PDF du site (103 pages).
// Le programme de 10.º ano insiste sur les réflexions du poète : elles guident les parties et l'analyse.
import type { StudyPath } from "./study-paths";

export const OS_LUSIADAS: StudyPath = {
  lang: "pt",
  bookSlug: "os-lusiadas",
  title: "Os Lusíadas",
  author: "Luís de Camões",
  year: 1572,
  exam: "Português, 10.º ano",
  theme: "As reflexões do poeta",
  source: { label: "Aprendizagens Essenciais, Português 10.º ano (DGE)", url: "https://www.dge.mec.pt/sites/default/files/es_10_portugues.pdf" },
  metaTitle: "Os Lusíadas: resumo por cantos, quiz e reflexões do poeta",
  metaDescription:
    "Os Lusíadas de Camões: plano de leitura por cantos, resumo, quiz de 20 perguntas com a página, reflexões do poeta explicadas, citações e ficha para imprimir.",
  lead: "Percorra os dez cantos e pare nas estâncias em que o poeta fala em seu nome. Cada resposta remete para a página certa.",
  unit: { one: "Canto", many: "Cantos" },
  unitNames: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"],
  chapterPages: [2, 11, 22, 35, 44, 54, 63, 71, 80, 89],
  lastPage: 103,
  parts: [
    {
      title: "A viagem já começou (cantos I e II)",
      from: 1,
      to: 2,
      summary:
        "O poeta diz o que vai cantar, pede ajuda às ninfas do Tejo e dedica a obra ao rei D. Sebastião. A ação começa com as naus de Vasco da Gama já no Índico. Os deuses discutem: Júpiter e Vénus apoiam os portugueses, Baco é contra. Depois das ciladas de Moçambique e de Mombaça, a frota chega a Melinde, onde é bem recebida.",
      points: [
        "Proposição, invocação, dedicatória e narração abrem a epopeia.",
        "Baco teme que os seus feitos no Oriente sejam esquecidos.",
        "Reflexão no fim do canto I: a vida humana é frágil (estâncias 105 e 106).",
      ],
    },
    {
      title: "A história de Portugal (cantos III e IV)",
      from: 3,
      to: 4,
      summary:
        "O rei de Melinde quer conhecer Portugal. Vasco da Gama conta-lhe a história do reino: as batalhas, os reis, a morte de Inês de Castro, a batalha de Aljubarrota e o sonho de D. Manuel. Na partida das naus, um velho condena a viagem e a ambição.",
      points: [
        "O narrador é agora Vasco da Gama.",
        "O episódio de Inês é lírico: fala de amor e de injustiça.",
        "O Velho do Restelo dá voz aos que não acreditam na empresa.",
      ],
    },
    {
      title: "Os perigos do mar (cantos V e VI)",
      from: 5,
      to: 6,
      summary:
        "Gama conta a viagem até Melinde: as novidades do mar, a aventura de Fernão Veloso, o gigante Adamastor e a doença. A frota parte para a Índia. Veloso conta a história dos Doze de Inglaterra. Baco provoca uma tempestade, mas Vénus manda as ninfas acalmar os ventos. A Índia aparece.",
      points: [
        "Adamastor representa o cabo e o medo do desconhecido.",
        "Reflexão no fim do canto V: os portugueses desprezam a poesia.",
        "Reflexão no fim do canto VI: a verdadeira glória conquista-se com esforço.",
      ],
    },
    {
      title: "Na Índia (cantos VII e VIII)",
      from: 7,
      to: 8,
      summary:
        "Os portugueses chegam a Calecut. O mouro Monçaide serve de intérprete e Gama é recebido pelo Samorim. Paulo da Gama explica ao Catual as figuras das bandeiras. Baco e os muçulmanos conspiram. Gama fica retido em terra e só é libertado em troca de mercadorias.",
      points: [
        "Reflexão no fim do canto VII: o poeta queixa-se da sua sorte e da ingratidão dos poderosos.",
        "Reflexão no fim do canto VIII: o dinheiro corrompe todos.",
        "Os dois discursos são feitos em nome do poeta.",
      ],
    },
    {
      title: "A recompensa e o regresso (cantos IX e X)",
      from: 9,
      to: 10,
      summary:
        "No regresso, Vénus prepara uma ilha cheia de ninfas para recompensar os marinheiros. Tétis mostra a Gama a máquina do mundo e anuncia as conquistas futuras. Os portugueses voltam a Lisboa. O poeta, cansado e triste, acaba com um conselho ao rei e oferece-se para o servir.",
      points: [
        "O poeta explica a ilha: os seus prazeres são a imagem da glória.",
        "Reflexão no fim do canto IX: como merecer a fama.",
        "O fim junta o elogio do passado e a crítica do presente.",
      ],
    },
  ],
  quiz: [
    { question: "Quem canta o poeta na proposição?", options: ["As armas e os homens ilustres que partiram de Portugal", "Um único herói grego", "Os deuses do Olimpo"], answer: 0, proof: "*As armas e os barões assinalados*, Que da ocidental praia Lusitana", page: 2 },
    { question: "A quem pede inspiração?", options: ["A Apolo", "Às Tágides, ninfas do Tejo", "A Vasco da Gama"], answer: 1, proof: "*E vós, Tágides minhas*, pois criado Tendes em mim um novo engenho ardente", page: 2 },
    { question: "Que deus se opõe aos portugueses?", options: ["Júpiter", "Marte", "Baco"], answer: 2, proof: "*O padre Baco ali não consentia* No que Júpiter disse", page: 4 },
    { question: "Porque gosta Vénus dos portugueses?", options: ["Porque lhe lembram os Romanos", "Porque são ricos", "Porque nasceu em Lisboa"], answer: 0, proof: "Por quantas qualidades via nela *Da antiga tão amada sua Romana*", page: 5 },
    { question: "Que imagem do homem fecha o canto I?", options: ["Um leão", "Um pequeno bicho da terra", "Uma árvore"], answer: 1, proof: "Contra *um bicho da terra tão pequeno*?", page: 11 },
    { question: "Que pede o rei de Melinde a Vasco da Gama?", options: ["Que lhe dê ouro", "Que fique para sempre", "Que conte a história da sua gente"], answer: 2, proof: "*Mandas-me, ó Rei, que conte declarando* De minha gente a grão genealogia", page: 22 },
    { question: "Porque quer o rei a morte de Inês?", options: ["Para libertar o filho desse amor", "Por ela ter roubado a coroa", "Por ser estrangeira e espia"], answer: 0, proof: "Tirar Inês ao mundo determina, *Por lhe tirar o filho que tem preso*", page: 33 },
    { question: "De onde vem o saber do velho que fala na praia?", options: ["Dos livros", "Da experiência", "De um sonho"], answer: 1, proof: "C'um *saber só de experiências feito*", page: 43 },
    { question: "Que condena o velho?", options: ["A poesia", "O amor", "O desejo de poder e de fama"], answer: 2, proof: "*Ó glória de mandar! Ó vã cobiça* Desta vaidade, a quem chamamos Fama!", page: 43 },
    { question: "Quem é o gigante que aparece numa nuvem?", options: ["O cabo Tormentório, chamado Adamastor", "O deus Neptuno", "O rei de Mombaça"], answer: 0, proof: "*Eu sou aquele oculto e grande Cabo*, A quem chamais vós outros Tormentório", page: 49 },
    { question: "Segundo o poeta, porque faltam poetas em Portugal?", options: ["Porque a língua é difícil", "Porque não se estima a arte que não se conhece", "Porque o rei proíbe os versos"], answer: 1, proof: "Porque, *quem não sabe arte, não na estima*.", page: 53 },
    { question: "Que história conta Veloso durante a noite?", options: ["A morte de Inês", "A fundação de Lisboa", "Os Doze de Inglaterra"], answer: 2, proof: "E *estes sejam os doze de Inglaterra*.", page: 58 },
    { question: "Como se alcança a verdadeira glória, no fim do canto VI?", options: ["Com perigos e trabalhos", "Com a nobreza dos antepassados", "Com festas e manjares"], answer: 0, proof: "*Por meio destes hórridos perigos*, Destes trabalhos graves e temores", page: 63 },
    { question: "Como se descreve o poeta no canto VII?", options: ["Como um rei sem trono", "Com a espada numa mão e a pena na outra", "Como um mercador"], answer: 1, proof: "*Numa mão sempre a espada, e noutra a pena.*", page: 70 },
    { question: "Que recebeu o poeta em troca dos seus versos?", options: ["Louros e descanso", "Terras na Índia", "Novos trabalhos"], answer: 2, proof: "*Trabalhos nunca usados me inventaram*, Com que em tão duro estado me deitaram.", page: 70 },
    { question: "Que força denuncia o poeta no fim do canto VIII?", options: ["O poder do dinheiro", "A violência do mar", "A astúcia dos deuses"], answer: 0, proof: "Pode o vil interesse e *sede inimiga Do dinheiro, que a tudo nos obriga*.", page: 80 },
    { question: "Que significam os prazeres da Ilha dos Amores?", options: ["Um castigo", "As honras que tornam a vida sublime", "Uma armadilha de Baco"], answer: 1, proof: "Outra coisa não é que *as deleitosas Honras que a vida fazem sublimada*.", page: 88 },
    { question: "Que mostra Tétis a Vasco da Gama?", options: ["O túmulo de Baco", "O palácio do Samorim", "A máquina do mundo"], answer: 2, proof: "*Vês aqui a grande máquina do Mundo*", page: 96 },
    { question: "Porque quer o poeta parar de cantar?", options: ["Porque ninguém o ouve", "Porque não sabe o fim", "Porque o rei lho ordena"], answer: 0, proof: "ver que venho *Cantar a gente surda e endurecida*.", page: 102 },
    { question: "Que oferece o poeta ao rei no fim?", options: ["Um navio", "O seu braço e a sua poesia", "O ouro da Índia"], answer: 1, proof: "*Pera servir-vos, braço às armas feito*, Pera cantar-vos, mente às Musas dada", page: 103 },
  ],
  quotes: [
    { start: "E aqueles, que por obras valerosas", end: "Se vão da lei da morte libertando", theme: "Imortalidade", use: "Para explicar o que é um herói na obra (I, 2).", page: 2 },
    { start: "Cesse tudo o que a Musa antígua canta,", end: "Que outro valor mais alto se alevanta.", theme: "Epopeia", use: "Para a superioridade dos portugueses sobre os antigos (I, 3).", page: 2 },
    { start: "Ó grandes e gravíssimos perigos!", end: "Ó caminho de vida nunca certo", theme: "Fragilidade humana", use: "Para a primeira reflexão do poeta (I, 105).", page: 11 },
    { start: "Estavas, linda Inês, posta em sossego,", end: "De teus anos colhendo doce fruto", theme: "Amor", use: "Para o tom lírico do episódio de Inês (III, 120).", page: 32 },
    { start: "Ó glória de mandar! Ó vã cobiça", end: "Desta vaidade, a quem chamamos Fama!", theme: "Ambição", use: "Para o discurso do Velho do Restelo (IV, 95).", page: 43 },
    { start: "Sem vergonha o não digo, que a razão", end: "De algum não ser por versos excelente, É não se ver prezado o verso e rima", theme: "Poesia", use: "Para a crítica à falta de cultura (V, 97).", page: 53 },
    { start: "Não encostados sempre nos antigos", end: "Troncos nobres de seus antecessores", theme: "Mérito", use: "Para mostrar que a nobreza não basta (VI, 95).", page: 63 },
    { start: "Despertai já do sono do ócio ignavo,", end: "Que o ânimo de livre faz escravo.", theme: "Esforço", use: "Para os conselhos a quem quer ser famoso (IX, 92).", page: 89 },
    { start: "Melhor é, merecê-los sem os ter,", end: "Que possuí-los sem os merecer.", theme: "Mérito", use: "Para a diferença entre honra e riqueza (IX, 93).", page: 89 },
    { start: "No gosto da cobiça e na rudeza", end: "Düa austera, apagada e vil tristeza.", theme: "Desencanto", use: "Para o retrato da pátria no fim da obra (X, 145).", page: 102 },
  ],
  oral: [
    {
      question: "O que é, para Camões, um verdadeiro herói?",
      hints: [
        { label: "A obra", text: "Liberta-se da morte quem faz grandes obras.", page: 2 },
        { label: "O esforço", text: "A glória vem dos perigos e não do conforto.", page: 63 },
        { label: "A recompensa", text: "A ilha é a imagem da fama merecida.", page: 88 },
      ],
    },
    {
      question: "Os Lusíadas são só um elogio dos portugueses?",
      hints: [
        { label: "O elogio", text: "A musa antiga deve calar-se.", page: 2 },
        { label: "A crítica da cultura", text: "Os portugueses não dão valor ao verso.", page: 53 },
        { label: "O desencanto", text: "A pátria está metida na cobiça.", page: 102 },
      ],
    },
    {
      question: "Como fala o poeta de si próprio?",
      hints: [
        { label: "O soldado e o escritor", text: "Uma mão na espada, a outra na pena.", page: 70 },
        { label: "A ingratidão", text: "Esperava louros e recebeu novos trabalhos.", page: 70 },
        { label: "O serviço", text: "No fim, oferece-se ainda ao rei.", page: 103 },
      ],
    },
    {
      question: "Que pensa o poeta do dinheiro e do poder?",
      hints: [
        { label: "O velho", text: "Condena o desejo de mandar.", page: 43 },
        { label: "O ouro", text: "Faz traidores e compra consciências.", page: 80 },
        { label: "O conselho", text: "É preciso pôr um freio na cobiça.", page: 89 },
      ],
    },
  ],
  sheet: {
    story:
      "A epopeia conta a viagem de Vasco da Gama até à Índia e, dentro dela, a história de Portugal. Os deuses ajudam ou impedem a frota. No regresso, Vénus recompensa os navegadores. Entre os episódios, o poeta para e reflete sobre a vida, a fama, a poesia, o dinheiro e a pátria.",
    people: [
      { name: "Vasco da Gama", text: "capitão da frota e narrador de três cantos" },
      { name: "O poeta", text: "conta, comenta, queixa-se e aconselha" },
      { name: "Vénus", text: "protetora dos portugueses" },
      { name: "Baco", text: "o deus adversário" },
      { name: "Adamastor", text: "o gigante que guarda o cabo" },
      { name: "O Velho do Restelo", text: "a voz contra a viagem" },
    ],
    themes: [
      { name: "A fragilidade da vida", text: "fim do canto I" },
      { name: "O valor da poesia", text: "fim dos cantos V e VII" },
      { name: "A verdadeira glória", text: "fim dos cantos VI e IX" },
      { name: "O dinheiro e a pátria", text: "fim dos cantos VIII e X" },
    ],
    quotes: [0, 2, 5, 7, 9],
    passages: [
      { name: "A proposição", page: 2 },
      { name: "A morte de Inês de Castro", page: 32 },
      { name: "O Adamastor", page: 49 },
      { name: "O poeta fala de si", page: 70 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Uma epopeia",
        paragraphs: [
          "Publicado em 1572, o poema segue o modelo de Homero e de Virgílio: proposição, invocação, narração começada a meio da viagem, deuses que intervêm. A novidade é a dedicatória ao rei e um herói coletivo, os portugueses.",
          "As estâncias têm oito versos de dez sílabas. Os seis primeiros alternam duas rimas e os dois últimos rimam entre si. Este par final serve muitas vezes para uma conclusão forte.",
        ],
      },
      {
        title: "Quatro planos",
        paragraphs: [
          "A viagem, a mitologia, a história de Portugal e as reflexões do poeta cruzam-se ao longo da obra.",
          "As reflexões surgem sobretudo no fim dos cantos. O que acabou de acontecer serve de exemplo e o poeta tira daí uma ideia geral.",
        ],
      },
      {
        title: "O poeta que avisa",
        paragraphs: [
          "Camões louva os heróis, mas não esconde a cobiça, a ignorância e a ingratidão. O elogio do passado serve também para exigir mais do presente.",
          "Nos últimos versos, a tristeza não apaga o desejo de agir: o poeta ainda espera do jovem rei uma empresa digna de ser cantada.",
        ],
      },
    ],
    passages: [
      { title: "A vida insegura", quote: "Onde pode acolher-se um fraco humano, Onde terá segura a curta vida", comment: "Depois da cilada de Mombaça, a pergunta vale para todos os homens, no mar e em terra (I, 106).", page: 11 },
      { title: "As armas e as letras", quote: "Mas, numa mão a pena e noutra a lança, Igualava de Cícero a eloquência.", comment: "César é o modelo que falta em Portugal: o chefe que também sabe escrever (V, 96).", page: 53 },
      { title: "O poder do ouro", quote: "Este rende munidas fortalezas, Faz tredores e falsos os amigos", comment: "A repetição de « este » acusa o dinheiro em cada verso (VIII, 98).", page: 80 },
      { title: "O canto cansado", quote: "Nô mais, Musa, nô mais, que a Lira tenho Destemperada e a voz enrouquecida", comment: "O poeta que pedia um som sublime no início já não tem voz: falta-lhe quem o oiça (X, 145).", page: 102 },
    ],
    questions: [
      { question: "Explique como as reflexões do poeta completam a narração.", plan: ["O lugar: o fim dos cantos.", "A passagem do caso particular à ideia geral.", "O efeito: um elogio que também critica."] },
      { question: "Que condições impõe Camões a quem quer alcançar a fama?", plan: ["Recusar o ócio e o conforto.", "Dominar a cobiça e a ambição.", "Merecer as honras antes de as ter."] },
      { question: "Mostre como o poeta apresenta a sua própria situação.", plan: ["Uma vida dividida entre a guerra e a escrita.", "A ingratidão dos senhores.", "O desencanto e a última oferta ao rei."] },
    ],
  },
  checked: "2027-01-01",
};
