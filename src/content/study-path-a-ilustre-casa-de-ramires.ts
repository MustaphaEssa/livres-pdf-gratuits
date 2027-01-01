// Eça de Queirós, « A Ilustre Casa de Ramires » (1900). Les pages sont celles du PDF du site (orthographe d'époque conservée).
import type { StudyPath } from "./study-paths";

export const A_ILUSTRE_CASA_DE_RAMIRES: StudyPath = {
  lang: "pt",
  bookSlug: "a-illustre-casa-de-ramires",
  title: "A Ilustre Casa de Ramires",
  author: "Eça de Queirós",
  year: 1900,
  exam: "Português, 11.º ano",
  theme: "Um fidalgo, os seus antepassados e Portugal",
  source: { label: "Aprendizagens Essenciais, Português 11.º ano (DGE)", url: "https://www.dge.mec.pt/sites/default/files/es_11_portugues.pdf" },
  metaTitle: "A Ilustre Casa de Ramires: resumo, quiz e análise",
  metaDescription:
    "A Ilustre Casa de Ramires de Eça de Queirós: plano de leitura, resumo por partes, quiz de 20 perguntas com a página, citações, análise e ficha.",
  lead: "Siga Gonçalo e a novela que ele escreve sobre os seus avós e treine para as perguntas sobre a obra. Cada resposta remete para a página certa.",
  unit: { one: "Capítulo", many: "Capítulos" },
  unitNames: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"],
  chapterPages: [2, 11, 28, 44, 64, 96, 113, 130, 140, 153, 182, 193],
  lastPage: 202,
  parts: [
    {
      title: "O Fidalgo da Torre",
      from: 1,
      to: 2,
      summary:
        "Gonçalo Mendes Ramires vem de uma das famílias mais antigas de Portugal, mas tem pouco dinheiro. Num domingo de junho, tenta escrever uma novela sobre o seu antepassado Tructesindo. Serve-se de um poema do tio Duarte. Discute com o lavrador José Casco a renda da quinta. Odeia André Cavaleiro, que abandonou a sua irmã Gracinha.",
      points: [
        "A novela conta a coragem dos avós, a vida mostra a fraqueza do neto.",
        "Gonçalo copia o tio, mas encontra razões para se desculpar.",
        "Tem medo de um barulho de noite e fecha-se no quarto.",
      ],
    },
    {
      title: "A palavra quebrada",
      from: 3,
      to: 4,
      summary:
        "Gonçalo escreve cenas em que o velho Tructesindo defende a honra contra tudo. No mesmo momento, aluga a quinta a outro lavrador, o Pereira, apesar do que combinara com o Casco. Vai depois a Oliveira, a casa da irmã e do cunhado Barrolo. O Cavaleiro passa a cavalo debaixo das janelas.",
      points: [
        "O contraste entre a novela e a vida é irónico.",
        "Gonçalo sabe que faltou à palavra, mas não insiste na ideia.",
        "Gracinha ainda não esqueceu o Cavaleiro.",
      ],
    },
    {
      title: "O medo e a ambição",
      from: 5,
      to: 7,
      summary:
        "O Casco ameaça Gonçalo na estrada e ele foge. Depois conta aos criados uma versão em que se defendeu. O deputado Sanches Lucena morre de repente. Para ficar com o lugar, Gonçalo reconcilia-se com o Cavaleiro. Manda também soltar o Casco e cuida do filho doente dele. O Casco vem agradecer a chorar.",
      points: [
        "A mentira cresce cada vez que Gonçalo a conta.",
        "A ambição política passa à frente da honra da irmã.",
        "A bondade dele é verdadeira, mas ele descobre que também é útil.",
      ],
    },
    {
      title: "A humilhação e o chicote",
      from: 8,
      to: 10,
      summary:
        "Gonçalo ouve no mirante a irmã e o Cavaleiro e vai-se embora em silêncio. Uma noite, pensa na sua cobardia e sonha com os antepassados. No dia seguinte, um homem insulta-o outra vez. Desta vez ele responde com o chicote e vence. Acaba então a novela, com a terrível vingança de Tructesindo.",
      points: [
        "O sonho dos avós prepara a mudança.",
        "A coragem aparece de repente, no corpo.",
        "A crueldade do passado também assusta Gonçalo.",
      ],
    },
    {
      title: "A eleição e a África",
      from: 11,
      to: 12,
      summary:
        "Gonçalo é eleito com uma votação enorme, mas pergunta para que serve ser deputado. Recusa com ironia o título de marquês. A novela é publicada e elogiada. Ele hipoteca uma quinta e parte para África. Quatro anos depois, volta: a sua terra prospera. Os amigos comparam o seu carácter ao de Portugal.",
      points: [
        "O sucesso político parece-lhe pequeno.",
        "A partida é uma tentativa de começar de novo.",
        "O retrato final dá ao herói um valor de símbolo.",
      ],
    },
  ],
  quiz: [
    { question: "Que faz Gonçalo no início do romance?", options: ["Escreve uma novela histórica", "Prepara um discurso", "Faz as contas da quinta"], answer: 0, proof: "trabalhava *n'uma Novella Historica*, _A Torre de D. Ramires_", page: 2 },
    { question: "Como é apresentado Gonçalo entre os nobres?", options: ["O mais rico", "O mais genuíno e antigo", "O mais corajoso"], answer: 1, proof: "era certamente *o mais genuino e antigo fidalgo* de Portugal", page: 3 },
    { question: "Com que escritor é comparado em Coimbra?", options: ["Victor Hugo", "Camões", "Walter Scott"], answer: 2, proof: "*o nosso Walter Scott!*", page: 5 },
    { question: "Que faz Gonçalo quando ouve barulho de noite?", options: ["Fecha-se no quarto", "Sai com a espada", "Chama a guarda"], answer: 0, proof: "atarantado, *correu ao quarto, que fechou á chave*", page: 10 },
    { question: "Que escolhe Tructesindo entre o rei e a honra?", options: ["O rei", "A honra", "O dinheiro"], answer: 1, proof: "De mal com o Reino e com o Rei, mas *de bem com a honra* e commigo!", page: 35 },
    { question: "Que promete Gonçalo ao Pereira?", options: ["Um emprego", "A mão da irmã", "O arrendamento da quinta"], answer: 2, proof: "Toque! Agora sim! *Agora fica palavra dada!*", page: 34 },
    { question: "Que grita o Casco a Gonçalo na estrada?", options: ["Que fuja", "Que pague", "Que lhe perdoe"], answer: 0, proof: "*Fuja, fidalgo, que me perco!*", page: 70 },
    { question: "Como conta Gonçalo a cena aos criados?", options: ["Diz que fugiu", "Diz que um bêbedo o atacou com uma foice", "Não conta nada"], answer: 1, proof: "um bebedo, que me não conheceu, *veiu para mim _com uma foice_*", page: 71 },
    { question: "Porque fica livre o lugar de deputado?", options: ["O deputado demite-se", "O governo cai", "Sanches Lucena morre"], answer: 2, proof: "*O Sanches Lucena!* --O quê? --Morreu!", page: 74 },
    { question: "Como acaba a visita de Gonçalo ao Cavaleiro?", options: ["Com um abraço", "Com um duelo", "Com um insulto"], answer: 0, proof: "Então ambos se apertaram *n'um abraço que fundiu de novo*", page: 85 },
    { question: "Que promete Gonçalo à mulher do Casco?", options: ["Uma casa nova", "Que o marido será solto", "Uma viagem a Lisboa"], answer: 1, proof: "ámanhã cedo, *o seu homem está solto!*", page: 89 },
    { question: "Que pensa Gonçalo depois dos agradecimentos do Casco?", options: ["Que é difícil ser bom", "Que o Casco mente", "Que é fácil ser rei"], answer: 2, proof: "Ah! *como era facil ser Rei*--e ser Rei popular!", page: 115 },
    { question: "Quem está no mirante com o Cavaleiro?", options: ["Gracinha", "D. Ana", "Maria Mendonça"], answer: 0, proof: "*Era Gracinha! Era o Cavalleiro!*", page: 140 },
    { question: "Que defeito reconhece Gonçalo em si?", options: ["A avareza", "A fraqueza diante do perigo", "A inveja"], answer: 1, proof: "elle nascera com a _falha_, a falha de peor desdouro, *essa irremediavel fraqueza da carne*", page: 154 },
    { question: "Que diz Gonçalo aos avós no sonho?", options: ["Que quer mais terras", "Que não acredita neles", "Que lhe falta a alma deles"], answer: 2, proof: "de que me servem as vossas armas--*se me falta a vossa alma?*", page: 156 },
    { question: "Que insulto ouve Gonçalo na estrada?", options: ["Que o caminho não é para asnos", "Que é um ladrão", "Que é um traidor"], answer: 0, proof: "*Este caminho por aqui não é para asnos!*", page: 159 },
    { question: "Com que arma se defende Gonçalo?", options: ["Com uma espada", "Com um chicote", "Com uma pistola"], answer: 1, proof: "Lançou a egoa, *com o chicote alto*", page: 159 },
    { question: "Que título lhe anuncia o Cavaleiro?", options: ["Conde de Oliveira", "Duque da Torre", "Marquês de Treixedo"], answer: 2, proof: "vaes ser *Marquez de Treixedo*", page: 188 },
    { question: "Que consegue Gonçalo em África?", options: ["A concessão de uma grande terra", "Um lugar de governador", "Uma mina de ouro"], answer: 0, proof: "arranjára *a concessão d'um vasto praso* de Macheque, na Zambezia", page: 193 },
    { question: "Com quem é comparado Gonçalo no fim?", options: ["Com Tructesindo", "Com Portugal", "Com o rei"], answer: 1, proof: "sabem vocês *quem elle me lembra?* --Quem?... --Portugal.", page: 202 },
  ],
  quotes: [
    { start: "era certamente o mais genuino", end: "e antigo fidalgo de Portugal", theme: "Nobreza", use: "Para o peso dos antepassados desde o início.", page: 3 },
    { start: "De mal com o Reino e com o Rei,", end: "mas de bem com a honra e commigo!", theme: "Honra", use: "Para opor Tructesindo ao seu descendente.", page: 35 },
    { start: "O fidalgo", end: "deu a sua palavra!", theme: "Palavra dada", use: "Para a acusação do Casco, um homem do povo.", page: 70 },
    { start: "Ah! como era facil", end: "ser Rei--e ser Rei popular!", theme: "Política", use: "Para mostrar que a bondade se torna cálculo.", page: 115 },
    { start: "essa irremediavel fraqueza da carne", end: "que, irremediavelmente, deante de um perigo", theme: "Medo", use: "Para a lucidez de Gonçalo sobre si mesmo.", page: 154 },
    { start: "de que me servem", end: "as vossas armas--se me falta a vossa alma?", theme: "Herança", use: "Para o momento que prepara a mudança.", page: 156 },
    { start: "o nome de Ramires, de novo temido,", end: "repossuido do seu prestigio heroico", theme: "Coragem", use: "Para a vitória depois do insulto.", page: 160 },
    { start: "lhe parecia ainda", end: "menos immoral que risivel", theme: "Desilusão", use: "Para o vazio do triunfo eleitoral.", page: 192 },
    { start: "A desconfiança terrivel de si mesmo,", end: "que o acobarda, o encolhe", theme: "Retrato", use: "Para o retrato final, com defeitos e qualidades.", page: 202 },
    { start: "sabem vocês quem elle me lembra?", end: "--Quem?... --Portugal.", theme: "Símbolo", use: "Para ler Gonçalo como imagem do país.", page: 202 },
  ],
  oral: [
    {
      question: "Gonçalo é um cobarde ou um herói?",
      hints: [
        { label: "O medo", text: "Foge do Casco e mente depois.", page: 70 },
        { label: "A consciência", text: "De noite, reconhece a sua falha.", page: 154 },
        { label: "A reação", text: "O insulto desperta nele a coragem.", page: 159 },
      ],
    },
    {
      question: "Para que serve a novela dentro do romance?",
      hints: [
        { label: "O modelo", text: "Tructesindo põe a honra acima do rei.", page: 35 },
        { label: "O contraste", text: "Gonçalo acaba de dar a quinta a outro lavrador.", page: 34 },
        { label: "O limite", text: "A vingança dos avós é cruel.", page: 178 },
      ],
    },
    {
      question: "Como é mostrada a vida política?",
      hints: [
        { label: "A ocasião", text: "Uma morte abre um lugar de deputado.", page: 74 },
        { label: "O preço", text: "Gonçalo abraça o homem que fez sofrer a irmã.", page: 85 },
        { label: "O vazio", text: "Depois de eleito, pergunta para quê.", page: 192 },
      ],
    },
    {
      question: "Porque lembra Gonçalo Portugal?",
      hints: [
        { label: "A antiguidade", text: "A sua família é mais velha do que o reino.", page: 3 },
        { label: "As contradições", text: "É bom, vaidoso, fraco e capaz de grandes gestos.", page: 202 },
        { label: "A partida", text: "Procura em África um novo começo.", page: 193 },
      ],
    },
  ],
  sheet: {
    story:
      "Gonçalo Mendes Ramires, fidalgo antigo e com pouco dinheiro, escreve uma novela sobre a coragem dos seus avós. Na vida, falta à palavra, tem medo e alia-se a um inimigo para ser deputado. Um dia reage a um insulto e descobre que é corajoso. Eleito, acha a política vazia, parte para África e volta mudado.",
    people: [
      { name: "Gonçalo Mendes Ramires", text: "o Fidalgo da Torre, bom e fraco" },
      { name: "Gracinha", text: "a irmã, casada, ainda presa ao passado" },
      { name: "André Cavaleiro", text: "governador civil, antigo namorado dela" },
      { name: "José Barrolo", text: "o cunhado, rico e ingénuo" },
      { name: "José Casco", text: "lavrador, homem de palavra" },
      { name: "Tructesindo Ramires", text: "o antepassado, herói da novela" },
    ],
    themes: [
      { name: "A honra", text: "a dos avós e a do neto" },
      { name: "O medo e a coragem", text: "uma luta dentro da mesma pessoa" },
      { name: "A política", text: "favores, votos e títulos" },
      { name: "Portugal", text: "um passado grande e um presente incerto" },
    ],
    quotes: [1, 4, 5, 6, 9],
    passages: [
      { name: "A ameaça do Casco", page: 70 },
      { name: "O mirante", page: 139 },
      { name: "O insulto e o chicote", page: 159 },
      { name: "O retrato final", page: 202 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "O romance sai em livro em 1900, no fim da vida de Eça. O autor olha para Portugal com ironia, mas também com ternura.",
          "A ação mostra a vida de província no fim do século XIX: eleições combinadas, pequenas vilas, famílias antigas com pouco dinheiro.",
        ],
      },
      {
        title: "Construção",
        paragraphs: [
          "Há duas histórias numa só: a vida de Gonçalo e a novela medieval que ele escreve. As duas avançam ao mesmo tempo e respondem uma à outra.",
          "O cruzamento é muitas vezes irónico: Gonçalo celebra a palavra de honra no preciso momento em que falta à sua.",
        ],
      },
      {
        title: "O estilo",
        paragraphs: [
          "O narrador segue os pensamentos de Gonçalo e deixa o leitor ver as suas desculpas. O discurso indireto livre torna a ironia discreta.",
          "A novela imita a língua dos romances históricos, com palavras antigas e gestos grandiosos. O contraste com a linguagem do dia a dia faz sorrir.",
        ],
      },
    ],
    passages: [
      { title: "A fuga", quote: "n'uma carreira furiosa de lebre acossada", comment: "O descendente de guerreiros é comparado a uma lebre. A imagem destrói toda a pose de fidalgo.", page: 70 },
      { title: "A vergonha", quote: "o forçava a recuar, a fugir... A fugir d'um Casco.", comment: "A repetição do verbo fugir mostra um pensamento que dói. É o discurso indireto livre.", page: 154 },
      { title: "A resposta ao rei", quote: "com que auctoridade me faz El-Rei Marquez de Treixedo?", comment: "Com uma pergunta educada, Gonçalo lembra que a sua família é mais antiga do que a do rei.", page: 188 },
      { title: "O símbolo", quote: "Assim todo completo, com o bem, com o mal", comment: "O retrato junta defeitos e qualidades. Prepara a comparação com o país, na última palavra.", page: 202 },
    ],
    questions: [
      { question: "Explique a relação entre a novela de Gonçalo e a sua vida.", plan: ["Um modelo de honra e de coragem.", "Um contraste irónico com os atos do autor.", "Uma ajuda para mudar, mas um passado cruel."] },
      { question: "Mostre a evolução de Gonçalo.", plan: ["O medo, a mentira e as concessões.", "A noite de consciência e o combate.", "A desilusão política e a partida."] },
      { question: "Em que medida Gonçalo representa Portugal?", plan: ["Uma história antiga e gloriosa.", "Um presente de fraquezas e de sonhos.", "Um futuro aberto, entre a esperança e a ironia."] },
    ],
  },
  checked: "2027-01-01",
};
