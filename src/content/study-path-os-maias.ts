// Eça de Queirós, « Os Maias » (1888). Les pages sont celles du PDF du site (orthographe d'époque conservée).
import type { StudyPath } from "./study-paths";

export const OS_MAIAS: StudyPath = {
  lang: "pt",
  bookSlug: "os-maias-episodios-da-vida-romantica",
  title: "Os Maias",
  author: "Eça de Queirós",
  year: 1888,
  exam: "Português, 11.º ano",
  theme: "A tragédia de uma família e a crónica de Lisboa",
  source: { label: "Aprendizagens Essenciais, Português 11.º ano (DGE)", url: "https://www.dge.mec.pt/sites/default/files/es_11_portugues.pdf" },
  metaTitle: "Os Maias: resumo por capítulos, quiz e análise",
  metaDescription:
    "Os Maias de Eça de Queirós: plano de leitura, resumo por partes, quiz de 20 perguntas com a página, citações, análise e ficha para imprimir.",
  lead: "Siga a família Maia ao longo dos dezoito capítulos e treine para as perguntas sobre a obra. Cada resposta remete para a página certa.",
  unit: { one: "Capítulo", many: "Capítulos" },
  unitNames: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII"],
  chapterPages: [2, 18, 29, 49, 64, 82, 105, 124, 143, 171, 198, 219, 242, 258, 290, 336, 362, 398],
  lastPage: 415,
  parts: [
    {
      title: "Os antepassados e a infância de Carlos",
      from: 1,
      to: 3,
      summary:
        "Em 1875, Afonso da Maia e o neto Carlos instalam-se no Ramalhete, em Lisboa. A narrativa recua: Pedro, filho de Afonso, casou com Maria Monforte contra a vontade do pai. Ela foge com um estrangeiro e leva a filha. Pedro suicida-se. Afonso educa Carlos à maneira inglesa, com ar livre e disciplina.",
      points: [
        "Uma lenda diz que o Ramalhete é fatal aos Maias.",
        "Pedro teve uma educação religiosa e fechada, Carlos tem a educação oposta.",
        "Julga-se que a irmã de Carlos morreu em criança.",
      ],
    },
    {
      title: "Carlos e Ega em Lisboa",
      from: 4,
      to: 7,
      summary:
        "Carlos forma-se em Medicina em Coimbra, onde conhece João da Ega. Em Lisboa, monta um consultório e um laboratório, mas trabalha pouco. No jantar do Hotel Central, discute-se literatura, dinheiro e o futuro do país. É aí que Carlos vê pela primeira vez uma mulher alta e loura que o deslumbra.",
      points: [
        "Carlos tem talento, mas dispersa-se: é um diletante.",
        "Ega anuncia um livro, as Memórias de um Átomo.",
        "O jantar junta a crítica literária e a crítica política.",
      ],
    },
    {
      title: "O encontro com Maria Eduarda",
      from: 8,
      to: 12,
      summary:
        "Carlos procura a desconhecida em Sintra, sem a encontrar. Ega é expulso do baile dos Cohen. Nas corridas de cavalos, a alta sociedade mostra-se ridícula. Chamado como médico, Carlos entra por fim em casa de Maria Eduarda. Deixa a condessa de Gouvarinho, declara o seu amor e arranja uma casa nos Olivais.",
      points: [
        "Ega é humilhado por causa da paixão por Raquel Cohen.",
        "As corridas mostram um país que imita mal o estrangeiro.",
        "A relação com Maria Eduarda nasce nas visitas de médico.",
      ],
    },
    {
      title: "A felicidade e a revelação",
      from: 13,
      to: 16,
      summary:
        "Carlos e Maria são felizes na Toca. Castro Gomes revela que não é marido dela. Maria conta a sua vida e Carlos perdoa-lhe: quer casar. Um jornal, a Corneta do Diabo, ataca-os. Depois do sarau da Trindade, Guimarães fala a Ega de uma caixa de papéis. Ega percebe que Carlos e Maria são irmãos.",
      points: [
        "Dâmaso pagou o artigo e assina uma carta humilhante.",
        "O avô é o grande obstáculo ao casamento.",
        "A verdade chega por acaso, no fim de uma noite de festa.",
      ],
    },
    {
      title: "A tragédia e dez anos depois",
      from: 17,
      to: 18,
      summary:
        "Carlos sabe a verdade, mas volta ainda a casa de Maria. Afonso descobre tudo e morre no jardim. Maria parte para França. Carlos viaja e instala-se em Paris. Regressa quase dez anos depois e passeia com Ega por uma Lisboa que pouco mudou. Os dois dizem que falharam a vida.",
      points: [
        "O incesto, primeiro ignorado, torna-se consciente.",
        "A morte do avô é o castigo de Carlos.",
        "O fim é irónico: dizem que nada vale a pena e correm atrás de um transporte.",
      ],
    },
  ],
  quiz: [
    { question: "Quando vêm os Maias habitar o Ramalhete?", options: ["No outono de 1875", "Na primavera de 1820", "No fim de 1886"], answer: 0, proof: "A casa que os Maias vieram habitar em Lisboa, *no outono de 1875*", page: 2 },
    { question: "Que diz a lenda sobre o Ramalhete?", options: ["Que guarda um tesouro", "Que as suas paredes são fatais aos Maias", "Que foi um convento"], answer: 1, proof: "*eram sempre fataes aos Maias* as paredes do Ramalhete", page: 4 },
    { question: "Com quem foge Maria Monforte?", options: ["Com Alencar", "Com Castro Gomes", "Com Tancredo"], answer: 2, proof: "É uma fatalidade, *parto para sempre com Tancredo*", page: 25 },
    { question: "Como morre Pedro da Maia?", options: ["Mata-se com um tiro", "Morre num duelo", "Morre de febre em Paris"], answer: 0, proof: "Affonso encontrou seu filho morto, *apertando uma pistola na mão*", page: 29 },
    { question: "Que deve dar primeiro uma boa educação, segundo Afonso?", options: ["O latim", "A saúde e a força", "A doutrina cristã"], answer: 1, proof: "Toda a educação sensata consiste n'isto: *crear a saude, a força* e os seus habitos", page: 36 },
    { question: "Que critica o abade na educação de Carlos?", options: ["É demasiado cara", "É demasiado triste", "Faz atletas, mas não cristãos"], answer: 2, proof: "Esta educação faz athletas mas *não faz christãos*.", page: 38 },
    { question: "Que defeito tem Carlos como estudante?", options: ["O diletantismo", "A preguiça de ler", "A timidez"], answer: 0, proof: "Mas tinha nas veias *o veneno do dilettantismo*", page: 51 },
    { question: "Que diz Ega sobre a civilização em Portugal?", options: ["Que nasceu em Coimbra", "Que é importada e em segunda mão", "Que é a melhor da Europa"], answer: 1, proof: "A civilisação custa-nos carissima com os direitos da alfandega: e *é em segunda mão*", page: 62 },
    { question: "Onde vê Carlos Maria Eduarda pela primeira vez?", options: ["Em Sintra", "Nas corridas", "À porta do Hotel Central"], answer: 2, proof: "offereceu a mão a *uma senhora alta, loura*, com um meio véo muito apertado", page: 89 },
    { question: "De que precisa Portugal, segundo a provocação de Ega?", options: ["Da invasão espanhola", "De mais impostos", "De um novo rei"], answer: 0, proof: "Portugal o que precisa é *a invasão hespanhola*.", page: 95 },
    { question: "Quem diz que as corridas são a vergonha da civilização?", options: ["Afonso", "Dâmaso", "Craft"], answer: 1, proof: "Palavra, venho nú! *Isto é a vergonha da civilisação*, esta terra!", page: 193 },
    { question: "Que deve fazer em Portugal um homem de gosto, segundo Ega?", options: ["Entrar na política", "Escrever nos jornais", "Plantar legumes"], answer: 2, proof: "deve limitar-se a *plantar com cuidado os seus legumes*", page: 221 },
    { question: "Que pede Carlos a Craft?", options: ["Que lhe venda a casa dos Olivais", "Que seja testemunha num duelo", "Que o acompanhe a Paris"], answer: 0, proof: "*Você quer-me vender tudo isto*, Craft?", page: 238 },
    { question: "Que revela Castro Gomes a Carlos?", options: ["Que está arruinado", "Que Maria não é mulher dele", "Que Rosa é adotada"], answer: 1, proof: "*aquella senhora não é minha mulher*", page: 278 },
    { question: "Porque não quer Carlos confessar tudo ao avô?", options: ["Porque o avô está longe", "Porque o avô já sabe", "Porque o avô é inflexível"], answer: 2, proof: "O velho Affonso era *um bloco de granito*", page: 298 },
    { question: "Que desculpa dá a carta de Dâmaso?", options: ["Que estava completamente bêbedo", "Que o jornal mentiu", "Que estava doente"], answer: 0, proof: "no momento de me achar no *mais completo estado d'embriaguez*", page: 323 },
    { question: "Que compreende Ega ao ouvir Guimarães?", options: ["Que Dâmaso é um espião", "Que Carlos é amante da irmã", "Que o avô está arruinado"], answer: 1, proof: "esta certeza monstruosa:--*Carlos amante da irmã!*", page: 359 },
    { question: "Porque morre Afonso da Maia, segundo Carlos?", options: ["De velhice", "De uma queda", "Porque soube de tudo"], answer: 2, proof: "*O avô sabia tudo, d'isso morrera!*", page: 388 },
    { question: "Que conclui Ega, dez anos depois?", options: ["Que falharam a vida", "Que Lisboa é a melhor cidade", "Que devem casar"], answer: 0, proof: "*Falhámos a vida*, menino!", page: 414 },
    { question: "Que fazem os dois amigos no fim?", options: ["Deitam-se no jardim", "Correm atrás do «americano»", "Partem para Santa Olávia"], answer: 1, proof: "Lá vem um «americano», *ainda o apanhamos*.", page: 415 },
  ],
  quotes: [
    { start: "eram sempre fataes aos Maias", end: "as paredes do Ramalhete", theme: "Destino", use: "Para os sinais trágicos anunciados desde o início.", page: 4 },
    { start: "Esta educação faz athletas", end: "mas não faz christãos.", theme: "Educação", use: "Para opor a educação inglesa e a educação tradicional.", page: 38 },
    { start: "A civilisação custa-nos carissima", end: "com os direitos da alfandega", theme: "Crítica do país", use: "Para a imitação do estrangeiro.", page: 62 },
    { start: "Lisboa é Portugal, gritou o outro.", end: "Fóra de Lisboa não ha nada.", theme: "Sociedade", use: "Para o papel de Lisboa no retrato do país.", page: 97 },
    { start: "E de tudo resaltava esta", end: "certeza monstruosa:--Carlos amante da irmã!", theme: "Incesto", use: "Para o momento do reconhecimento, como na tragédia.", page: 359 },
    { start: "resistira tão formidavelmente, como um grande roble,", end: "aos annos e aos vendavaes", theme: "Afonso", use: "Para a grandeza do avô e o sentido da sua morte.", page: 387 },
    { start: "Já não ha nada genuino n'este miseravel paiz,", end: "nem mesmo o pão que comemos!", theme: "Decadência", use: "Para o balanço do passeio final.", page: 408 },
    { start: "falha-se sempre na realidade", end: "aquella vida que se planeou com a imaginação", theme: "Fracasso", use: "Para a distância entre o sonho e a vida.", page: 414 },
    { start: "individuos inferiores que se governam na vida", end: "pelo sentimento e não pela razão", theme: "Romantismo", use: "Para explicar o subtítulo: Episódios da Vida Romântica.", page: 414 },
    { start: "não vale a pena fazer um esforço,", end: "correr com ancia para coisa alguma", theme: "Ironia", use: "Para o fim, quando os atos desmentem as palavras.", page: 415 },
  ],
  oral: [
    {
      question: "Carlos falhou a vida por culpa sua ou do destino?",
      hints: [
        { label: "A lenda", text: "As paredes do Ramalhete são fatais à família.", page: 4 },
        { label: "O carácter", text: "O diletantismo impede Carlos de acabar o que começa.", page: 51 },
        { label: "O balanço", text: "Os dois amigos falam do fracasso de ambos.", page: 414 },
      ],
    },
    {
      question: "Porque se pode falar de tragédia?",
      hints: [
        { label: "Os presságios", text: "A lenda da casa anuncia a desgraça.", page: 4 },
        { label: "O reconhecimento", text: "Ega descobre que os amantes são irmãos.", page: 359 },
        { label: "A catástrofe", text: "Afonso morre no jardim.", page: 387 },
      ],
    },
    {
      question: "Que retrato de Lisboa faz Eça?",
      hints: [
        { label: "O jantar", text: "No Hotel Central, a bancarrota é tema de conversa.", page: 94 },
        { label: "As corridas", text: "A festa elegante é triste e acaba em desordem.", page: 180 },
        { label: "O passeio final", text: "Dez anos depois, as mesmas pessoas estão às mesmas portas.", page: 404 },
      ],
    },
    {
      question: "Que pensa a obra sobre a educação?",
      hints: [
        { label: "Pedro", text: "Foi educado com a cartilha, dentro de casa.", page: 10 },
        { label: "Carlos", text: "A saúde e a força vêm primeiro.", page: 36 },
        { label: "O limite", text: "A boa educação não salva Carlos da paixão.", page: 385 },
      ],
    },
  ],
  sheet: {
    story:
      "Carlos da Maia, educado pelo avô Afonso depois do suicídio do pai, instala-se em Lisboa com grandes projetos. Ama Maria Eduarda e quer casar com ela, mas descobre que é sua irmã. O avô morre, os amantes separam-se. Dez anos depois, Carlos e Ega passeiam por Lisboa e reconhecem que falharam a vida.",
    people: [
      { name: "Afonso da Maia", text: "o avô, figura de força e de honra" },
      { name: "Carlos da Maia", text: "médico rico, brilhante e diletante" },
      { name: "Maria Eduarda", text: "a mulher amada, irmã sem o saber" },
      { name: "João da Ega", text: "o amigo, escritor que não escreve" },
      { name: "Pedro da Maia e Maria Monforte", text: "os pais, uma primeira paixão infeliz" },
      { name: "Dâmaso Salcede", text: "gordo, vaidoso e cobarde" },
    ],
    themes: [
      { name: "O destino", text: "uma família marcada pela paixão" },
      { name: "A educação", text: "duas maneiras de formar um homem" },
      { name: "A crítica social", text: "política, jornais, alta sociedade" },
      { name: "O fracasso", text: "uma geração que não faz nada" },
    ],
    quotes: [0, 2, 4, 5, 7],
    passages: [
      { name: "O suicídio de Pedro", page: 29 },
      { name: "O jantar do Hotel Central", page: 89 },
      { name: "A revelação de Guimarães", page: 356 },
      { name: "O passeio final", page: 403 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "O romance sai em 1888. A ação principal começa no outono de 1875 e o último capítulo passa-se quase dez anos depois da separação.",
          "Eça observa a alta sociedade de Lisboa: políticos, banqueiros, jornalistas, nobres. O realismo mostra os hábitos e os ridículos de um país que se julga moderno.",
        ],
      },
      {
        title: "Construção",
        paragraphs: [
          "O título fala de uma família: é a intriga. O subtítulo, Episódios da Vida Romântica, anuncia a crónica de costumes: jantares, corridas, saraus.",
          "As duas linhas cruzam-se. É depois do sarau, uma cena de crítica social, que Ega ouve a revelação que destrói a família.",
        ],
      },
      {
        title: "O estilo",
        paragraphs: [
          "O narrador usa a ironia, o pormenor e o discurso indireto livre: o leitor ouve os pensamentos das personagens dentro da própria narração.",
          "Os adjetivos e os advérbios são escolhidos com precisão. Muitas vezes, uma palavra inesperada basta para tornar alguém ridículo.",
        ],
      },
    ],
    passages: [
      { title: "A carta de Maria Monforte", quote: "esquece-me que não sou digna de ti, e levo a Maria que me não posso separar d'ella", comment: "A frase parece um pormenor. Mas é por causa desta criança levada que a tragédia será possível.", page: 25 },
      { title: "A receita de Afonso", quote: "O primeiro dever do homem é viver. E para isso é necessario ser são, e ser forte.", comment: "Frases curtas e claras. Afonso quer evitar que o neto seja fraco como o pai.", page: 36 },
      { title: "O país importado", quote: "não foi feita para nós, fica-nos curta nas mangas", comment: "Ega compara a civilização a um fato mal cortado. A imagem faz rir e resume a crítica.", page: 62 },
      { title: "A última corrida", quote: "Nem para o amor, nem para a gloria, nem para o dinheiro, nem para o poder...", comment: "Os amigos dizem isto enquanto correm. O gesto contradiz a teoria: é a ironia final.", page: 415 },
    ],
    questions: [
      { question: "Mostre como se cruzam a intriga trágica e a crónica de costumes.", plan: ["A história da família e os seus presságios.", "Os episódios da vida de Lisboa.", "A revelação no fim do sarau."] },
      { question: "Compare a educação de Pedro e a de Carlos.", plan: ["Pedro: a cartilha e o medo do ar livre.", "Carlos: a saúde, a força e a disciplina.", "Dois resultados diferentes, dois fracassos."] },
      { question: "Em que sentido Carlos e Ega são românticos?", plan: ["Grandes projetos nunca acabados.", "O sentimento antes da razão.", "A ironia do último passeio."] },
    ],
  },
  checked: "2027-01-01",
};
