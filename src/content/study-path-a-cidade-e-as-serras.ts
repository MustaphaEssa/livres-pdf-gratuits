// Eça de Queirós, « A Cidade e as Serras » (1901, posthume). Les pages sont celles du PDF du site
// (orthographe d'époque conservée) ; une note finale y dit que la fin n'a pas été relue par l'auteur.
import type { StudyPath } from "./study-paths";

export const A_CIDADE_E_AS_SERRAS: StudyPath = {
  lang: "pt",
  bookSlug: "a-cidade-e-as-serras",
  title: "A Cidade e as Serras",
  author: "Eça de Queirós",
  year: 1901,
  exam: "Português, 11.º ano",
  theme: "O progresso, a natureza e a felicidade",
  source: { label: "Aprendizagens Essenciais, Português 11.º ano (DGE)", url: "https://www.dge.mec.pt/sites/default/files/es_11_portugues.pdf" },
  metaTitle: "A Cidade e as Serras: resumo, quiz e análise",
  metaDescription:
    "A Cidade e as Serras de Eça de Queirós: plano de leitura, resumo por partes, quiz de 20 perguntas com a página, citações, análise e ficha.",
  lead: "Acompanhe Jacinto de Paris até Tormes e treine para as perguntas sobre a obra. Cada resposta remete para a página certa.",
  unit: { one: "Capítulo", many: "Capítulos" },
  unitNames: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI"],
  chapterPages: [3, 10, 16, 24, 35, 42, 49, 57, 79, 97, 104, 107, 110, 116, 120, 122],
  lastPage: 130,
  parts: [
    {
      title: "O príncipe da civilização",
      from: 1,
      to: 3,
      summary:
        "José Fernandes conta a história do seu amigo Jacinto, um português muito rico nascido em Paris. Jacinto acredita que só o homem civilizado é feliz. O seu palácio, o 202, está cheio de máquinas e de livros. Mas os aparelhos avariam, as obrigações cansam-no e a agenda escraviza-o.",
      points: [
        "Jacinto resume a sua ideia numa equação: saber e poder dão felicidade.",
        "O narrador é um homem da serra, amigo e irónico.",
        "O excesso de objetos torna-se ridículo.",
      ],
    },
    {
      title: "O tédio em Paris",
      from: 4,
      to: 7,
      summary:
        "No jantar dado a um grão-duque, o peixe fica preso no elevador. Jacinto sente que tudo falha. O criado Grilo explica: o patrão sofre de fartura. Do alto de Montmartre, os dois amigos olham Paris e José Fernandes critica a miséria que sustenta o luxo. Jacinto lê os pessimistas e aborrece-se de viver.",
      points: [
        "A cena do peixe mostra uma técnica que não serve para nada.",
        "A cidade é vista como uma ilusão.",
        "Jacinto acha que tudo é vaidade.",
      ],
    },
    {
      title: "A chegada a Tormes",
      from: 8,
      to: 9,
      summary:
        "Jacinto decide ir a Portugal para a trasladação dos ossos dos avós. As malas perdem-se na viagem e ninguém os espera na estação. Sobem a serra a cavalo e em burro. A beleza da paisagem e um jantar simples, com arroz de favas, mudam tudo. Jacinto fica em Tormes e descobre a vida do campo.",
      points: [
        "Sem bagagens, Jacinto perde a civilização e ganha o apetite.",
        "A comida simples substitui os jantares de luxo.",
        "Ele ri agora do seu antigo pessimismo.",
      ],
    },
    {
      title: "A pobreza e a ação",
      from: 10,
      to: 13,
      summary:
        "Jacinto descobre que há fome nas suas terras. Manda construir casas novas para os rendeiros e pensa numa escola, numa creche e numa farmácia. A serra não é um paraíso: é um lugar onde ele pode ser útil. José Fernandes apresenta-o depois às famílias da região.",
      points: [
        "Um menino com fome muda a vida de Jacinto.",
        "O campo também tem injustiça social.",
        "Jacinto passa de sonhador a homem de ação.",
      ],
    },
    {
      title: "O equilíbrio",
      from: 14,
      to: 16,
      summary:
        "Na casa da Flor da Malva, Jacinto conhece Joaninha, prima do narrador, e casa com ela. Têm dois filhos. Ele traz para a serra só algumas comodidades úteis, como o telefone. José Fernandes volta a Paris e acha a cidade vazia. Regressa e sobe com a família para o castelo da Grã-Ventura.",
      points: [
        "O povo chama a Jacinto o pai dos pobres.",
        "O fim propõe um equilíbrio, não uma recusa total do progresso.",
        "A última imagem é uma subida.",
      ],
    },
  ],
  quiz: [
    { question: "Onde nasceu Jacinto?", options: ["Num palácio", "Numa quinta da serra", "Num navio"], answer: 0, proof: "O meu amigo Jacintho *nasceu n'um palacio*, com cento e nove contos de renda", page: 3 },
    { question: "Que nome dão os amigos a Jacinto?", options: ["O Rei de Paris", "O Príncipe da Grã-Ventura", "O Filósofo"], answer: 1, proof: "Por isso nós lhe chamavamos *«o Principe da Gran-Ventura»*!", page: 5 },
    { question: "Qual é a ideia de Jacinto?", options: ["O homem só é feliz no campo", "O homem só é feliz se for pobre", "O homem só é feliz se for civilizado"], answer: 2, proof: "o homem só é superiormente feliz *quando é superiormente civilisado*", page: 6 },
    { question: "Quantos garfos há para cada pessoa à mesa do 202?", options: ["Seis", "Dois", "Doze"], answer: 0, proof: "a cada talher correspondiam *seis garfos*, e todos de feitios astuciosos", page: 15 },
    { question: "Que acontece no lavatório do 202?", options: ["Falta a água", "Rebenta um jato de água a ferver", "Apaga-se o gás"], answer: 1, proof: "*o jacto d'agua a ferver rebentou* furiosamente, fumegando e silvando", page: 20 },
    { question: "Que diz Jacinto depois da festa?", options: ["Que foi um sucesso", "Que quer repetir", "Que tudo falha"], answer: 2, proof: "Uma massada! *E tudo falha!*", page: 35 },
    { question: "De que sofre Jacinto, segundo o criado?", options: ["De fartura", "De febre", "De saudade"], answer: 0, proof: "S. Exc.^a *soffre de fartura*.", page: 41 },
    { question: "O que é a cidade, ao ouvir José Fernandes?", options: ["A maior certeza", "A maior ilusão", "A maior alegria"], answer: 1, proof: "é talvez tudo uma illusão... *E a Cidade a maior illusão!*", page: 43 },
    { question: "Que leituras faz Jacinto quando está triste?", options: ["Romances de aventuras", "Jornais de moda", "Os autores pessimistas"], answer: 2, proof: "todos os lyricos e *todos os theoricos do Pessimismo*", page: 53 },
    { question: "Que anuncia Jacinto a José Fernandes?", options: ["Que vai partir para Tormes", "Que vai casar", "Que vai vender o 202"], answer: 0, proof: "Zé Fernandes, *vou partir para Tormes*.", page: 57 },
    { question: "Com que chegam os dois amigos à estação?", options: ["Com vinte e três malas", "Com um casaco, um jornal e uma bengala", "Com um criado e dois cães"], answer: 1, proof: "Jacintho, uma bengala. *Eram todos os nossos bens!*", page: 69 },
    { question: "Que prato entusiasma Jacinto em Tormes?", options: ["O peixe da Dalmácia", "As ostras", "O arroz com favas"], answer: 2, proof: "*D'este arroz com fava* nem em Paris, Melchior amigo!", page: 75 },
    { question: "Que pensa agora Jacinto de Schopenhauer?", options: ["Que é uma engenhosa besta", "Que é o seu mestre", "Que devia viver na serra"], answer: 0, proof: "Oh! *que engenhosa besta*, esse Schopenhauer!", page: 86 },
    { question: "Que descobre Jacinto ao falar com um menino?", options: ["Que há uma escola", "Que há gente com fome", "Que há um tesouro"], answer: 1, proof: "Então elle tem fome? *Ha aqui gente com fome?*", page: 99 },
    { question: "Que responde José Fernandes sobre a pobreza?", options: ["Que só existe em Paris", "Que a culpa é dos rendeiros", "Que há pobres em toda a parte"], answer: 2, proof: "*Em toda a parte ha pobres*, até na Australia, nas minas d'ouro.", page: 100 },
    { question: "Que quer Jacinto para os rendeiros?", options: ["Casas novas", "Bilhetes para Paris", "Um elevador"], answer: 0, proof: "*Construir casas novas* a todos os rendeiros da quinta...", page: 102 },
    { question: "Como saúda o velho João Torrado Jacinto?", options: ["Como um estrangeiro", "Como pai dos pobres", "Como rei de França"], answer: 1, proof: "Bemdito seja *o pae dos Pobres!*", page: 117 },
    { question: "Onde vê Jacinto a sua futura mulher?", options: ["Em Paris", "Na estação", "Na Flor da Malva"], answer: 2, proof: "*na Flôr da Malva*, vio aquella com quem casou em Maio", page: 120 },
    { question: "Que aparelho entra por fim em Tormes?", options: ["Um telefone", "Um elevador", "Um teatrofone"], answer: 0, proof: "*Um telephone, em Tormes*, Jacintho?", page: 121 },
    { question: "Como resume o Grilo a mudança do patrão?", options: ["Diz que ele envelheceu", "Diz que ele brotou", "Diz que ele se perdeu"], answer: 1, proof: "S. ex.^a *brotou*!", page: 122 },
  ],
  quotes: [
    { start: "o homem só é superiormente feliz", end: "quando é superiormente civilisado", theme: "Progresso", use: "Para a tese que toda a história vai pôr à prova.", page: 6 },
    { start: "S. Exc.^a", end: "soffre de fartura.", theme: "Tédio", use: "Para mostrar que um criado vê melhor do que os sábios.", page: 41 },
    { start: "é talvez tudo uma illusão...", end: "E a Cidade a maior illusão!", theme: "Cidade", use: "Para a primeira dúvida de Jacinto.", page: 43 },
    { start: "esfalfada miseria é a condição", end: "do esplendor sereno da Cidade", theme: "Crítica social", use: "Para a pobreza escondida atrás do luxo.", page: 45 },
    { start: "Quanto mais se sabe", end: "mais se pena.", theme: "Pessimismo", use: "Para a crise de Jacinto e o fracasso da sua equação.", page: 53 },
    { start: "Então vem admirar", end: "a belleza na simplicidade, barbaro!", theme: "Simplicidade", use: "Para a mudança de gosto de Jacinto.", page: 82 },
    { start: "Em toda a parte ha pobres,", end: "até na Australia, nas minas d'ouro.", theme: "Injustiça", use: "Para mostrar que a serra não é idealizada até ao fim.", page: 100 },
    { start: "Na serra ou na cidade", end: "cada um espera o seu D. Sebastião.", theme: "Portugal", use: "Para o mito do salvador, visto com humor.", page: 118 },
    { start: "um perfeito e ditoso equilibrio", end: "se estabelecera na alma do meu Principe", theme: "Equilíbrio", use: "Para a conclusão: unir natureza e conforto útil.", page: 121 },
    { start: "tão longe de amarguradas illusões", end: "e de falsas delicias", theme: "Felicidade", use: "Para a última imagem do romance.", page: 130 },
  ],
  oral: [
    {
      question: "O romance condena o progresso?",
      hints: [
        { label: "A caricatura", text: "As máquinas do 202 rebentam ou encravam.", page: 20 },
        { label: "O campo", text: "A serra dá a Jacinto apetite e alegria.", page: 75 },
        { label: "O equilíbrio", text: "O telefone chega a Tormes porque é útil.", page: 121 },
      ],
    },
    {
      question: "Como muda Jacinto?",
      hints: [
        { label: "O teórico", text: "Acredita numa equação da felicidade.", page: 6 },
        { label: "O aborrecido", text: "Sofre de fartura.", page: 41 },
        { label: "O homem útil", text: "Quer casas novas para os rendeiros.", page: 102 },
      ],
    },
    {
      question: "A serra é um paraíso?",
      hints: [
        { label: "A beleza", text: "A subida para Tormes encanta os dois amigos.", page: 70 },
        { label: "A fome", text: "Jacinto encontra famílias sem pão.", page: 99 },
        { label: "A resposta", text: "A escola, a biblioteca e outros projetos.", page: 106 },
      ],
    },
    {
      question: "Que papel tem José Fernandes?",
      hints: [
        { label: "Testemunha", text: "É ele quem conta a vida do amigo.", page: 3 },
        { label: "Crítico", text: "Diante de Paris, fala da miséria.", page: 45 },
        { label: "Prova final", text: "Volta a Paris e despede-se para sempre.", page: 129 },
      ],
    },
  ],
  sheet: {
    story:
      "Jacinto, rico e culto, vive em Paris rodeado de máquinas e aborrece-se. Vai a Tormes, no norte de Portugal, para a trasladação dos antepassados. Sem malas nem criados, descobre a beleza da serra, a comida simples e também a pobreza. Fica, ajuda os camponeses, casa com Joaninha e encontra o equilíbrio.",
    people: [
      { name: "Jacinto", text: "o príncipe da Grã-Ventura, de Paris a Tormes" },
      { name: "José Fernandes", text: "narrador e amigo, homem da serra" },
      { name: "Grilo", text: "velho criado, simples e lúcido" },
      { name: "Joaninha", text: "prima do narrador, mulher de Jacinto" },
      { name: "Silvério e Melchior", text: "o procurador e o caseiro de Tormes" },
      { name: "João Torrado", text: "velho profeta da serra" },
    ],
    themes: [
      { name: "Cidade e campo", text: "duas maneiras de viver" },
      { name: "O progresso", text: "útil ou ridículo, conforme o uso" },
      { name: "A questão social", text: "a fome em Paris e em Tormes" },
      { name: "A felicidade", text: "um equilíbrio e não uma equação" },
    ],
    quotes: [0, 1, 3, 6, 8],
    passages: [
      { name: "A equação de Jacinto", page: 6 },
      { name: "O peixe no elevador", page: 33 },
      { name: "O jantar em Tormes", page: 74 },
      { name: "A descoberta da fome", page: 99 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "O romance sai em 1901, depois da morte de Eça. Uma nota no fim do livro avisa que o autor não pôde rever as últimas páginas.",
          "É a época das grandes invenções: eletricidade, telefone, elevadores. O livro pergunta se estas máquinas tornam o homem mais feliz.",
        ],
      },
      {
        title: "Construção",
        paragraphs: [
          "A obra divide-se em duas metades: primeiro a cidade, depois a serra. A viagem de comboio faz a passagem entre os dois mundos.",
          "Muitas cenas respondem umas às outras. Ao jantar do grão-duque, caro e falhado, responde o jantar de Tormes, pobre e delicioso.",
        ],
      },
      {
        title: "O narrador e o humor",
        paragraphs: [
          "José Fernandes conta na primeira pessoa. Gosta do amigo, mas ri dele: chama-lhe sempre o seu príncipe.",
          "O humor nasce do exagero, das listas de objetos e dos contrastes. As descrições da serra têm pelo contrário um tom lírico.",
        ],
      },
    ],
    passages: [
      { title: "A agenda", quote: "arremessava para o tapete, n'uma rebellião de homem livre, aquella Agenda que o escravisava", comment: "Homem livre e escravo na mesma frase: o contraste mostra a contradição de Jacinto.", page: 16 },
      { title: "O peixe encalhado", quote: "E porque o não trouxeram á mão, simplesmente?", comment: "A pergunta do grão-duque é de puro bom senso. Basta ela para condenar o elevador.", page: 33 },
      { title: "O vinho de Tormes", quote: "tendo mais alma, entrando mais na alma, que muito poema ou livro santo", comment: "A repetição da palavra alma dá ao vinho simples o valor de uma obra de arte.", page: 75 },
      { title: "Jacinto árvore", quote: "Aquelle resequido galho de Cidade, plantado na serra", comment: "Jacinto é comparado a um ramo seco que volta a dar folhas. A metáfora resume toda a história.", page: 122 },
    ],
    questions: [
      { question: "Mostre que o romance procura um equilíbrio entre a cidade e a serra.", plan: ["A crítica da civilização em excesso.", "As alegrias e as misérias do campo.", "O conforto útil instalado em Tormes."] },
      { question: "Compare o jantar do 202 e o jantar de Tormes.", plan: ["O luxo, as máquinas e o fracasso.", "A simplicidade, o apetite e a alegria.", "O sentido da oposição."] },
      { question: "Como é tratada a questão social na obra?", plan: ["A miséria de Paris vista do alto.", "A fome nas terras de Jacinto.", "As reformas e os seus limites."] },
    ],
  },
  checked: "2027-01-01",
};
