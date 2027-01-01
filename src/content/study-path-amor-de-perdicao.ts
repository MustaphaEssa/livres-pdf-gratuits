// Camilo Castelo Branco, « Amor de Perdição » (1862). Les pages sont celles du PDF du site (première édition,
// orthographe ancienne) : la phrase « Amou, perdeu-se, e morreu amando » n'y figure pas.
import type { StudyPath } from "./study-paths";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export const AMOR_DE_PERDICAO: StudyPath = {
  lang: "pt",
  bookSlug: "amor-de-perdicao-memorias-d-uma-familia",
  title: "Amor de Perdição",
  author: "Camilo Castelo Branco",
  year: 1862,
  exam: "Português, 11.º ano",
  theme: "O amor-paixão e o herói romântico",
  source: { label: "Aprendizagens Essenciais, Português 11.º ano (DGE)", url: "https://www.dge.mec.pt/sites/default/files/es_11_portugues.pdf" },
  metaTitle: "Amor de Perdição: resumo, quiz e análise da obra",
  metaDescription:
    "Amor de Perdição de Camilo Castelo Branco: plano de leitura, resumo por partes, quiz de 20 perguntas com a página, citações, análise e ficha para imprimir.",
  lead: "Siga Simão, Teresa e Mariana capítulo a capítulo e treine para as perguntas sobre a obra. Cada resposta remete para a página certa.",
  unit: { one: "Capítulo", many: "Capítulos" },
  unitNames: [...ROMAN.map((n) => `1.ª parte, ${n}`), ...ROMAN.map((n) => `2.ª parte, ${n}`), "Conclusão"],
  chapterPages: [4, 8, 11, 15, 18, 23, 30, 37, 43, 47, 55, 60, 64, 69, 73, 77, 81, 84, 88, 91, 95],
  lastPage: 99,
  parts: [
    {
      title: "Duas famílias inimigas",
      from: 1,
      to: 3,
      summary:
        "Simão Botelho, filho do corregedor de Viseu, é um estudante violento e desordeiro. Apaixona-se por Teresa de Albuquerque, a vizinha de quinze anos, e muda de vida. Mas os pais odeiam-se por causa de uma questão de tribunal. Teresa recusa casar com o primo Baltasar Coutinho.",
      points: [
        "A introdução anuncia logo que Simão vai perder tudo por amor.",
        "O amor transforma o rapaz briguento em aluno aplicado.",
        "Os apaixonados comunicam por cartas, com a ajuda de uma mendiga.",
      ],
    },
    {
      title: "A emboscada e o convento",
      from: 4,
      to: 7,
      summary:
        "Tadeu de Albuquerque quer obrigar a filha a casar. Simão volta em segredo e esconde-se em casa do ferrador João da Cruz. Depois de um encontro falhado, os criados de Baltasar atacam-no e ele fica ferido num ombro. Teresa é fechada num convento de Viseu, à espera de ir para o de Monchique, no Porto.",
      points: [
        "João da Cruz ajuda Simão porque deve um favor ao pai dele.",
        "Teresa não cede: prefere morrer a casar contra a vontade.",
        "A vida das freiras é contada com ironia.",
      ],
    },
    {
      title: "Mariana e o crime",
      from: 8,
      to: 10,
      summary:
        "Mariana, a filha do ferrador, trata de Simão e ama-o em silêncio. Ela própria leva as cartas a Teresa. Quando sabe que Teresa vai partir para o Porto, Simão espera-a à porta do convento. Baltasar insulta-o e agarra-o pelo pescoço. Simão mata-o com um tiro.",
      points: [
        "Mariana ajuda a rival por amor a Simão.",
        "Ela pressente a desgraça antes de ela acontecer.",
        "Simão podia ter fugido, mas não quer.",
      ],
    },
    {
      title: "A prisão e a condenação",
      from: 11,
      to: 16,
      summary:
        "Simão entrega-se à justiça. O pai recusa ajudá-lo. É condenado à forca e Mariana perde a razão por algum tempo. Teresa adoece no convento de Monchique. Simão é transferido para a cadeia do Porto e volta a receber cartas dela. Um capítulo conta também os amores do irmão, Manuel, com uma açoriana.",
      points: [
        "O pai de Simão põe o cargo e o orgulho à frente do filho.",
        "Mariana sustenta Simão na prisão.",
        "As cartas mantêm vivos os dois apaixonados.",
      ],
    },
    {
      title: "O degredo e a morte",
      from: 17,
      to: 21,
      summary:
        "João da Cruz é assassinado. A pena de Simão passa a dez anos de degredo na Índia. Teresa pede-lhe que fique preso em Portugal, mas ele escolhe partir. Do mirante do convento, ela vê o navio e morre. Simão morre de febre no mar. Quando lançam o corpo à água, Mariana atira-se e morre com ele.",
      points: [
        "Simão prefere o degredo à cadeia, porque quer ver o céu.",
        "A última carta de Teresa só é lida depois da morte dela.",
        "As três personagens morrem de amor.",
      ],
    },
  ],
  quiz: [
    { question: "Que perde Simão, segundo a introdução?", options: ["Tudo, por amor da primeira mulher que amou", "Apenas a fortuna do pai", "A memória, durante a prisão"], answer: 0, proof: "perdêra honra, rehabilitação, patria, liberdade, irmãs, mãe, *tudo, por amor da primeira mulher*", page: 3 },
    { question: "Que faz Simão para defender um criado junto à fonte?", options: ["Chama o pai", "Parte muitas cabeças", "Paga os cântaros"], answer: 1, proof: "armado d'um fueiro que descravou d'um carro, *partiu muitas cabeças*", page: 8 },
    { question: "Que idade tem Teresa quando começa o amor?", options: ["Vinte anos", "Dezoito anos", "Quinze anos"], answer: 2, proof: "Amava Simão uma sua visinha, *menina de quinze annos*", page: 9 },
    { question: "Porque odeia Tadeu de Albuquerque a família de Simão?", options: ["Por causa de sentenças de tribunal", "Por causa de uma herança comum", "Por causa da política"], answer: 0, proof: "eram odiosos ao pae de Thereza, *por motivos de litigios* em que Domingos Botelho lhe deu sentenças contra", page: 10 },
    { question: "Porque recusa Teresa o primo Baltasar?", options: ["Porque ele é pobre", "Porque o estima, mas não o ama", "Porque quer ser freira"], answer: 1, proof: "não devo ser esposa d'um *amigo a quem não posso amar*", page: 13 },
    { question: "Com que ameaça Tadeu a filha?", options: ["Com a prisão", "Com uma viagem à Índia", "Com a maldição e o convento"], answer: 2, proof: "*amaldiçoada serás para sempre*, Thereza! Morrerás n'um convento!", page: 16 },
    { question: "Porque ajuda João da Cruz Simão?", options: ["Deve um favor ao pai dele", "Quer casar a filha com ele", "É criado de Teresa"], answer: 0, proof: "*eu devo um favor a seu pae*, e um favor d'aquella casta", page: 21 },
    { question: "Onde é ferido Simão na emboscada?", options: ["Na perna", "Num ombro", "Na cabeça"], answer: 1, proof: "o senhor doutor *está ferido n'um hombro*", page: 27 },
    { question: "Que diz Teresa ao entrar no convento?", options: ["Que quer voltar para o pai", "Que aceita casar", "Que está mais livre do que nunca"], answer: 2, proof: "*Estou mais livre que nunca.* A liberdade do coração é tudo.", page: 32 },
    { question: "Que pressente Mariana ao pôr a mesa?", options: ["Que é a última vez que serve Simão em casa dela", "Que Teresa vai chegar", "Que o pai vai ser preso"], answer: 0, proof: "É *a ultima vez que ponho a mesa* ao senhor Simão em minha casa!", page: 51 },
    { question: "Como morre Baltasar Coutinho?", options: ["Num duelo à espada", "Com uma bala na cabeça", "Envenenado"], answer: 1, proof: "Balthazar tinha *o alto do craneo aberto por uma bala*", page: 55 },
    { question: "Que responde Simão quando lhe dizem para fugir?", options: ["Que fugirá à noite", "Que precisa de um cavalo", "Que não foge"], answer: 2, proof: "*Já lhe disse que não fujo*--replicou o amante de Thereza", page: 55 },
    { question: "Como reage o pai de Simão ao crime?", options: ["Fala como corregedor e não como pai", "Corre a abraçar o filho", "Paga a fuga do filho"], answer: 0, proof: "*Eu não sou pae: sou corregedor.*", page: 56 },
    { question: "A que pena é primeiro condenado Simão?", options: ["A prisão perpétua", "À forca", "A uma multa"], answer: 1, proof: "Simão tinha sido *condemnado a morrer na forca*", page: 61 },
    { question: "Quem mata João da Cruz?", options: ["Um criado de Baltasar", "Tadeu de Albuquerque", "O filho de um almocreve que ele matara"], answer: 2, proof: "*Meu pae era um recoveiro de Garção*, chamado Bento Machado.", page: 83 },
    { question: "Que decide Mariana quando Simão é degredado?", options: ["Ir com ele", "Casar na aldeia", "Entrar no convento"], answer: 0, proof: "*Vou para o degredo*, se v. s.^a me quizer na sua companhia.", page: 84 },
    { question: "Em que é comutada a pena de morte?", options: ["Em vinte anos de prisão", "Em dez anos de degredo para a Índia", "Em trabalhos no Porto"], answer: 1, proof: "commutou a pena ultima em *dez annos de degredo para a India*", page: 87 },
    { question: "De onde vê Teresa partir o navio?", options: ["Do cais", "Da janela da prisão", "Do mirante do convento"], answer: 2, proof: "Morreu, álem, *no mirante, d'onde lhe estava acenando*.", page: 93 },
    { question: "Quando beija Mariana o rosto de Simão?", options: ["Depois da morte dele", "No dia do julgamento", "Ao sair de Viseu"], answer: 0, proof: "Marianna curvou-se sobre o cadaver, e beijou-lhe a face. *Era o primeiro beijo.*", page: 99 },
    { question: "Que parentesco há entre a história e o autor?", options: ["Simão era o seu pai", "O irmão de Simão era o seu pai", "Mariana era a sua avó"], answer: 1, proof: "foi *Manoel Botelho, pae do author d'este livro*", page: 99 },
  ],
  quotes: [
    { start: "perdêra honra, rehabilitação, patria, liberdade, irmãs, mãe, tudo,", end: "por amor da primeira mulher que o despertou", theme: "Destino", use: "Para mostrar que o fim é anunciado desde a introdução.", page: 3 },
    { start: "Simão Botelho amava.", end: "Ahi está uma palavra unica, explicando o que parecia absurda reforma aos dezesete annos.", theme: "Amor", use: "Para o poder transformador do amor.", page: 9 },
    { start: "Estou mais livre que nunca.", end: "A liberdade do coração é tudo.", theme: "Liberdade", use: "Para a resistência de Teresa à autoridade do pai.", page: 32 },
    { start: "A desgraça não abala a minha firmeza,", end: "nem deve intimidar os teus projectos.", theme: "Firmeza", use: "Para mostrar que Teresa não é uma heroína passiva.", page: 37 },
    { start: "Ninguem sente em si o pêso do amor", end: "que inspira e não comparte.", theme: "Amor não correspondido", use: "Para a relação entre Simão e Mariana, comentada pelo narrador.", page: 43 },
    { start: "Eu não sou pae: sou corregedor.", end: "Não me incumbe a mim interrogal-o", theme: "Honra social", use: "Para a crítica de uma família que põe o cargo antes do afeto.", page: 56 },
    { start: "A vida é tudo.", end: "Posso amar-te no degredo.", theme: "Esperança", use: "Para um Simão que ainda quer viver.", page: 68 },
    { start: "Tenho a demencia da dignidade:", end: "por amor da minha dignidade me perdi", theme: "Herói romântico", use: "Para definir o orgulho do herói.", page: 91 },
    { start: "É já o meu espirito que te falla, Simão.", end: "A tua amiga morreu.", theme: "Morte", use: "Para a carta póstuma e o amor para além da morte.", page: 95 },
    { start: "não para resistir á morte,", end: "mas para abraçar-se ao cadáver de Simão", theme: "Sacrifício", use: "Para o fim de Mariana.", page: 99 },
  ],
  oral: [
    {
      question: "Simão é um herói romântico?",
      hints: [
        { label: "A violência", text: "No início é um rapaz briguento, pronto a bater.", page: 8 },
        { label: "A recusa da fuga", text: "Mata e fica à espera da justiça.", page: 55 },
        { label: "A dignidade", text: "Ele próprio fala da demência da dignidade.", page: 91 },
      ],
    },
    {
      question: "Teresa e Mariana: duas maneiras de amar?",
      hints: [
        { label: "Teresa", text: "Ama por cartas e resiste ao pai.", page: 32 },
        { label: "Mariana", text: "Ama em silêncio e age todos os dias.", page: 46 },
        { label: "O fim", text: "As duas morrem por Simão, uma longe e outra junto dele.", page: 99 },
      ],
    },
    {
      question: "Que crítica faz a obra à sociedade?",
      hints: [
        { label: "Os pais", text: "Tadeu prefere o convento à felicidade da filha.", page: 16 },
        { label: "O convento", text: "A prioresa chama-lhe paraíso, mas o narrador mostra o contrário.", page: 33 },
        { label: "A justiça", text: "O corregedor protege o cargo e abandona o filho.", page: 56 },
      ],
    },
    {
      question: "Para que servem as cartas no romance?",
      hints: [
        { label: "Comunicar", text: "A primeira carta chega pela mão de uma mendiga.", page: 10 },
        { label: "Dar a ouvir a paixão", text: "As cartas da prisão falam de morte e de esperança.", page: 67 },
        { label: "Fechar a história", text: "A última carta é lida depois da morte de Teresa.", page: 95 },
      ],
    },
  ],
  sheet: {
    story:
      "Em Viseu, Simão Botelho e Teresa de Albuquerque amam-se, mas as famílias são inimigas. Simão mata Baltasar, o primo que o pai de Teresa lhe queria impor. Condenado à forca e depois ao degredo, morre no mar, pouco depois de Teresa. Mariana, que o amou em silêncio, atira-se à água com o corpo dele.",
    people: [
      { name: "Simão Botelho", text: "estudante impetuoso, herói da história" },
      { name: "Teresa de Albuquerque", text: "jovem fidalga, firme e fechada em conventos" },
      { name: "Mariana", text: "filha do ferrador, ama sem esperar nada" },
      { name: "João da Cruz", text: "ferrador, rude, leal e generoso" },
      { name: "Baltasar Coutinho", text: "primo de Teresa, rival de Simão" },
      { name: "Domingos Botelho e Tadeu de Albuquerque", text: "os pais inimigos" },
    ],
    themes: [
      { name: "O amor-paixão", text: "mais forte do que a lei e a família" },
      { name: "A honra", text: "das famílias e do herói" },
      { name: "O destino", text: "uma desgraça anunciada" },
      { name: "A crítica social", text: "pais, justiça, conventos" },
    ],
    quotes: [0, 2, 4, 5, 9],
    passages: [
      { name: "O início do amor", page: 9 },
      { name: "A morte de Baltasar", page: 55 },
      { name: "A partida do navio", page: 92 },
      { name: "A morte de Simão e de Mariana", page: 98 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "O romance sai em 1862. Camilo apresenta-o como as memórias de uma família, a sua: Simão seria irmão do pai do autor. A última frase do livro lembra esse parentesco.",
          "A ação passa-se no início do século XIX, entre Viseu, Coimbra, o Porto e o mar. O navio dos degredados parte em março de 1807.",
        ],
      },
      {
        title: "Construção",
        paragraphs: [
          "A história avança depressa, em linha reta, da paixão até à morte. A introdução revela o fim: o leitor não pergunta o que vai acontecer, mas como.",
          "Três lugares fechados marcam o caminho: o quarto em casa do ferrador, a prisão e o navio. Teresa vive o mesmo fechamento no convento.",
        ],
      },
      {
        title: "O narrador e a linguagem",
        paragraphs: [
          "O narrador comenta, dirige-se às leitoras e tem pena das personagens. Também sabe ser irónico, por exemplo quando descreve as freiras.",
          "As cartas têm um tom elevado e sentimental. João da Cruz fala uma língua popular e viva. Este contraste dá verdade à história.",
        ],
      },
    ],
    passages: [
      { title: "O casamento recusado", quote: "já lhe disse que o estimava muito, e por isso mesmo não devo ser esposa d'um amigo a quem não posso amar", comment: "Teresa responde com calma e lógica. Não foge à pergunta: defende o direito de escolher.", page: 13 },
      { title: "A compaixão do narrador", quote: "O que tu soffrias, nobre coração de mulher pura!", comment: "O narrador fala diretamente a Mariana. Mostra de que lado está.", page: 46 },
      { title: "A morte como descanso", quote: "a morte é mais que uma necessidade, é uma misericordia divina", comment: "Na última carta, a morte deixa de ser um castigo e passa a ser uma libertação.", page: 96 },
      { title: "O primeiro beijo", quote: "Marianna curvou-se sobre o cadaver, e beijou-lhe a face. Era o primeiro beijo.", comment: "Uma frase muito curta basta para dizer toda uma vida de silêncio.", page: 99 },
    ],
    questions: [
      { question: "Mostre que Simão é ao mesmo tempo culpado e vítima.", plan: ["Um carácter violento e um crime.", "Uma família e uma sociedade sem piedade.", "O amor e a dignidade como explicação."] },
      { question: "Compare Teresa e Mariana.", plan: ["A condição social: fidalga e filha de um ferrador.", "A palavra das cartas e a ação de todos os dias.", "O mesmo fim: morrer de amor."] },
      { question: "Em que medida a obra critica a sociedade do seu tempo?", plan: ["O poder dos pais sobre os filhos.", "A hipocrisia do convento.", "A justiça e o orgulho das famílias."] },
    ],
  },
  checked: "2027-01-01",
};
