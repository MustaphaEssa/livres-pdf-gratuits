// Almeida Garrett, « Frei Luís de Sousa » (1843). Les pages sont celles du PDF du site (41 pages).
// Les citations gardent l'orthographe de l'édition du PDF.
import type { StudyPath } from "./study-paths";

const SCENES = [12, 15, 12];
const ACTS = ["I", "II", "III"];

export const FREI_LUIS: StudyPath = {
  lang: "pt",
  bookSlug: "frei-luiz-de-sousa",
  title: "Frei Luís de Sousa",
  author: "Almeida Garrett",
  year: 1843,
  exam: "Português, 11.º ano",
  theme: "O drama romântico",
  source: { label: "Aprendizagens Essenciais, Português 11.º ano (DGE)", url: "https://www.dge.mec.pt/sites/default/files/es_11_portugues.pdf" },
  metaTitle: "Frei Luís de Sousa: resumo, quiz e análise da obra",
  metaDescription:
    "Frei Luís de Sousa de Almeida Garrett: plano de leitura, resumo por atos, quiz de 20 perguntas com a página, citações, análise e ficha para imprimir.",
  lead: "Leia o drama, confirme que percebeu o segredo de D. Madalena e treine para as perguntas sobre a obra. Cada resposta remete para a página certa.",
  unit: { one: "Cena", many: "Cenas" },
  unitNames: SCENES.flatMap((n, a) => Array.from({ length: n }, (_, i) => `${ACTS[a]}, ${i + 1}`)),
  chapterPages: [
    2, 3, 8, 9, 10, 11, 11, 13, 14, 14, 14, 15,
    15, 18, 19, 20, 21, 23, 23, 24, 24, 24, 25, 26, 26, 26, 29,
    29, 33, 34, 34, 34, 36, 37, 38, 38, 39, 39, 40,
  ],
  lastPage: 40,
  parts: [
    {
      title: "Ato I: o medo de D. Madalena",
      from: 1,
      to: 4,
      summary:
        "Em Almada, D. Madalena lê versos de Camões e vive aterrada. O velho aio Telmo lembra-lhe que o primeiro marido, D. João de Portugal, desaparecido em Alcácer-Quibir, prometeu voltar a vê-la. Maria, a filha do segundo casamento, é inteligente, doente e acredita no regresso de D. Sebastião.",
      points: [
        "Madalena procurou D. João durante sete anos antes de voltar a casar.",
        "Telmo nunca aceitou a morte do seu primeiro amo.",
        "A febre e as rosetas de Maria anunciam a doença.",
      ],
    },
    {
      title: "Ato I: o incêndio",
      from: 5,
      to: 12,
      summary:
        "Os governadores do reino querem instalar-se na casa de Manuel de Sousa Coutinho. Ele decide abandoná-la e ir para o palácio que fora de D. João, apesar das súplicas de Madalena. Antes de partir, deita fogo à própria casa. O retrato de Manuel arde.",
      points: [
        "Manuel age como patriota contra os governadores ao serviço de Castela.",
        "Para Madalena, voltar à casa de D. João é voltar ao poder dele.",
        "A perda do retrato é lida como um presságio.",
      ],
    },
    {
      title: "Ato II: o retrato",
      from: 13,
      to: 21,
      summary:
        "No palácio, Maria interroga Telmo sobre um retrato que aterrou a mãe. Manuel revela que é D. João de Portugal. Madalena, mais calma, fica angustiada ao saber que o marido vai a Lisboa numa sexta-feira, e deixa partir também a filha.",
      points: [
        "Os retratos de D. Sebastião, de Camões e de D. João ligam o passado ao presente.",
        "O dia é fatal para Madalena: aniversário de Alcácer-Quibir e do seu primeiro casamento.",
        "A história dos condes de Vimioso prepara o desfecho.",
      ],
    },
    {
      title: "Ato II: o Romeiro",
      from: 22,
      to: 27,
      summary:
        "Sozinha com Frei Jorge, Madalena confessa que amou Manuel quando o marido ainda vivia. Chega um romeiro que vem da Terra Santa e traz um recado: o homem que ela julgava morto está vivo. O Romeiro aponta o retrato de D. João. Quando Frei Jorge lhe pergunta quem é, responde: « Ninguém ».",
      points: [
        "A notícia destrói o segundo casamento e torna Maria filha ilegítima.",
        "A revelação é feita pouco a pouco: é o momento do reconhecimento.",
        "A palavra « Ninguém » resume a tragédia de quem volta.",
      ],
    },
    {
      title: "Ato III: a morte de Maria",
      from: 28,
      to: 39,
      summary:
        "Manuel e Madalena decidem entrar na vida religiosa. Telmo reconhece D. João, que quer desfazer o mal e manda dizer que o romeiro era um impostor, mas é tarde. Durante a tomada de hábito, Maria entra na igreja, acusa a cerimónia de lhe roubar os pais e morre de vergonha. Manuel passará a chamar-se Frei Luís de Sousa.",
      points: [
        "Manuel teme sobretudo pela filha.",
        "Telmo descobre que ama mais Maria do que o antigo amo.",
        "A morte de Maria é a única que o drama mostra em cena.",
      ],
    },
  ],
  quiz: [
    { question: "Que versos lê D. Madalena no início?", options: ["Versos sobre uma alegria que a fortuna não deixa durar", "Uma cantiga de amigo", "Um salmo em latim"], answer: 0, proof: "N'aquelle ingano d'alma ledo e cego *Que a fortuna não deixa durar muito*", page: 3 },
    { question: "Que idade tem Maria?", options: ["Sete anos", "Treze anos", "Dezassete anos"], answer: 1, proof: "*Tem treze annos feitos*, é quasi uma senhora", page: 3 },
    { question: "Quem foi Telmo para D. João de Portugal?", options: ["O seu irmão", "O seu confessor", "O seu aio e amigo"], answer: 2, proof: "*Vós fostes o aio e amigo de meu senhor*", page: 5 },
    { question: "Durante quanto tempo mandou Madalena procurar D. João?", options: ["Sete anos", "Um ano", "Vinte anos"], answer: 0, proof: "como *durante sette annos*, incredula a tantas provas", page: 6 },
    { question: "Que dizia a carta de D. João?", options: ["Que nunca voltaria", "Que, vivo ou morto, voltaria a vê-la", "Que ela devia casar outra vez"], answer: 1, proof: "*Vivo ou morto, Magdalena, heide ver-vos* pelo menos ainda uma vez n'este mundo.", page: 6 },
    { question: "Em que rei morto acredita Maria ainda?", options: ["D. Manuel", "D. João III", "D. Sebastião"], answer: 2, proof: "é o da ilha incoberta *onde está elrei D. Sebastião*, que não morreu", page: 8 },
    { question: "Que flores colhe Maria para dormir sem sonhar?", options: ["Papoulas", "Rosas", "Lírios"], answer: 0, proof: "Éstas *são papoulas que fazem dormir*", page: 9 },
    { question: "Porque quer Manuel sair de casa?", options: ["Por causa da peste", "Porque os governadores querem instalar-se lá", "Para ir para a guerra"], answer: 1, proof: "*elles querem vir para aqui* ámanhan de manhan", page: 12 },
    { question: "Para onde leva Manuel a família?", options: ["Para Lisboa", "Para o convento de São Domingos", "Para a casa que fora de D. João"], answer: 2, proof: "E a casa que tem? *Porque foi de teu primeiro marido!*", page: 13 },
    { question: "Que faz Manuel antes de partir?", options: ["Deita fogo à casa", "Vende os seus bens", "Esconde-se no convento"], answer: 0, proof: "*Illumino a minha casa* para receber os muito poderosos e excelentes senhores governadores", page: 15 },
    { question: "Que presságio vê Madalena no incêndio?", options: ["A queda do reino", "A perda do retrato anuncia uma perda maior", "A morte de Telmo"], answer: 1, proof: "a perda do retratto é *prognostico fatal de outra perda maior* que está perto", page: 16 },
    { question: "De quem é o retrato que Maria não conhece?", options: ["De Camões", "Do conde de Sabugal", "De D. João de Portugal"], answer: 2, proof: "*Aquelle era D. João de Portugal*, um honrado fidalgo", page: 18 },
    { question: "Que dia da semana assusta Madalena?", options: ["A sexta-feira", "O domingo", "A segunda-feira"], answer: 0, proof: "*Sexta-feira!* (_aterrada_) ai que é sexta-feira!", page: 21 },
    { question: "Que confessa Madalena a Frei Jorge?", options: ["Que nunca amou Manuel", "Que amou Manuel quando D. João ainda vivia", "Que queimou uma carta"], answer: 1, proof: "*porque eu amei-o assim que o vi*", page: 25 },
    { question: "De onde vem o Romeiro?", options: ["De Santiago", "De Marrocos a pé", "Do Santo Sepulcro"], answer: 2, proof: "*Do Sancto-Sepulchro de Jesus Christo.*", page: 26 },
    { question: "Em que batalha foi feito cativo o homem do recado?", options: ["Em Alcácer-Quibir", "Em Aljubarrota", "Em Lepanto"], answer: 0, proof: "*De Alcacer-Kebir.*", page: 28 },
    { question: "Que responde o Romeiro à pergunta « quem es tu? »", options: ["D. João de Portugal", "Ninguém", "Um pobre"], answer: 1, proof: "Romeiro, romeiro! quem es tu? *Romeiro*, _apontando com o bordão para o retratto de D. João de Portugal_. *Ninguem.*", page: 29 },
    { question: "Que mostra Manuel manchado de sangue?", options: ["A sua espada", "O seu hábito", "Um lenço da filha"], answer: 2, proof: "(_Mostra um lenço branco todo manchado de sangue_)", page: 31 },
    { question: "Que manda o Romeiro Telmo dizer a Madalena?", options: ["Que o peregrino era um impostor", "Que o espere no convento", "Que D. João a perdoa em pessoa"], answer: 0, proof: "vai dizer-lhe que *o peregrino era um impostor*", page: 35 },
    { question: "Como morre Maria?", options: ["Num incêndio", "De vergonha, nos braços dos pais", "No rio Tejo"], answer: 1, proof: "morro, *morro... de vergonha...*", page: 40 },
  ],
  quotes: [
    { start: "Vivo ou morto, Magdalena,", end: "heide ver-vos pelo menos ainda uma vez n'este mundo.", theme: "Fatalidade", use: "Para mostrar que o passado ameaça desde o início.", page: 6 },
    { start: "este medo, estes continuos terrores", end: "que ainda me não deixaram gozar um so momento", theme: "Medo", use: "Para caracterizar Madalena logo na primeira cena.", page: 3 },
    { start: "Voz do povo, voz de Deus,", end: "minha senhora mãe", theme: "Sebastianismo", use: "Para a crença de Maria no regresso do rei.", page: 8 },
    { start: "Hade saber-se no mundo", end: "que ainda ha um portuguez em Portugal.", theme: "Pátria", use: "Para o patriotismo de Manuel perante o domínio filipino.", page: 13 },
    { start: "para aquella casa não,", end: "não me leves para aquella casa.", theme: "Medo", use: "Para o pressentimento de Madalena.", page: 13 },
    { start: "Este amor--que hoje está sanctificado e bemditto no ceu,", end: "porque Manuel de Sousa é meu marido--começou com um crime", theme: "Culpa", use: "Para a culpa de Madalena.", page: 25 },
    { start: "Agora acabo; soffrei,", end: "que elle tambem soffreu muito.", theme: "Reconhecimento", use: "Para a tensão da revelação do Romeiro.", page: 28 },
    { start: "D. João de Portugal morreu no dia", end: "em que sua mulher disse que elle morrêra.", theme: "Identidade", use: "Para explicar o « Ninguém » do Romeiro.", page: 36 },
    { start: "Que Deus é esse que está n'esse altar,", end: "e quer roubar o pae e a mãe a sua filha?", theme: "Revolta", use: "Para a revolta de Maria no fim.", page: 39 },
    { start: "Meus irmãos, Deus afflige n'este mundo áquelles que ama.", end: "A coroa de glória não se dá senão no céu.", theme: "Fatalidade", use: "Para comentar a última fala da obra.", page: 40 },
  ],
  oral: [
    {
      question: "D. Madalena é culpada ou vítima?",
      hints: [
        { label: "A boa-fé", text: "Procurou D. João durante anos antes de voltar a casar.", page: 6 },
        { label: "A culpa", text: "Reconhece que amou Manuel com o marido vivo.", page: 25 },
        { label: "A fatalidade", text: "O regresso acontece no dia que ela mais temia.", page: 25 },
      ],
    },
    {
      question: "Que papel tem o sebastianismo na obra?",
      hints: [
        { label: "Maria e Telmo", text: "Os dois esperam o rei que não teria morrido.", page: 8 },
        { label: "O medo da mãe", text: "Se D. Sebastião pode voltar, D. João também pode.", page: 7 },
        { label: "O retrato", text: "O rei está ao lado de D. João no salão.", page: 17 },
      ],
    },
    {
      question: "Quem é o herói desta tragédia?",
      hints: [
        { label: "Manuel", text: "Age com coragem, mas sofre sobretudo como pai.", page: 30 },
        { label: "O Romeiro", text: "Perdeu o nome, a casa e a família.", page: 27 },
        { label: "Maria", text: "É inocente e é ela quem morre.", page: 40 },
      ],
    },
    {
      question: "Como são anunciadas as desgraças ao longo da peça?",
      hints: [
        { label: "Os livros e os versos", text: "Os versos do início falam de uma felicidade breve.", page: 3 },
        { label: "O fogo e o retrato", text: "O retrato que arde anuncia outra perda.", page: 16 },
        { label: "As datas", text: "A sexta-feira e o aniversário da batalha.", page: 22 },
      ],
    },
  ],
  sheet: {
    story:
      "D. Madalena, viúva presumida de D. João de Portugal, casou com Manuel de Sousa Coutinho e teve Maria. Vinte e um anos depois de Alcácer-Quibir, D. João volta disfarçado de romeiro. O casamento fica anulado, os pais entram no convento e Maria morre de vergonha.",
    people: [
      { name: "D. Madalena de Vilhena", text: "dividida entre o amor e a culpa" },
      { name: "Manuel de Sousa Coutinho", text: "fidalgo patriota, depois Frei Luís de Sousa" },
      { name: "Maria de Noronha", text: "filha, frágil e lúcida" },
      { name: "Telmo Pais", text: "aio fiel, sebastianista" },
      { name: "D. João de Portugal", text: "o Romeiro, o que volta" },
      { name: "Frei Jorge", text: "irmão de Manuel, voz da resignação" },
    ],
    themes: [
      { name: "A fatalidade", text: "presságios, datas, coincidências" },
      { name: "O sebastianismo", text: "a espera do que não morreu" },
      { name: "A pátria", text: "a resistência ao domínio de Castela" },
      { name: "A honra e a culpa", text: "o casamento e o nascimento de Maria" },
    ],
    quotes: [0, 3, 5, 7, 8],
    passages: [
      { name: "O monólogo de Madalena e o diálogo com Telmo", page: 3 },
      { name: "O incêndio", page: 14 },
      { name: "A chegada do Romeiro", page: 26 },
      { name: "A morte de Maria", page: 39 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Contexto",
        paragraphs: [
          "Garrett leva ao palco uma história do tempo em que Portugal estava sob o domínio dos reis de Espanha, depois do desaparecimento de D. Sebastião em 1578. A página de rosto do PDF indica uma primeira representação particular em Lisboa, em 1843.",
          "Manuel de Sousa Coutinho existiu: tornou-se frade dominicano e escritor com o nome de Frei Luís de Sousa. O drama transforma a sua vida.",
        ],
      },
      {
        title: "Drama e tragédia",
        paragraphs: [
          "A peça está escrita em prosa e em três atos, como um drama. Mas a ação é concentrada, há poucas personagens, os presságios acumulam-se e a catástrofe vem de um reconhecimento, como na tragédia antiga.",
          "O tom romântico está no patriotismo, no gosto pelo passado nacional, no amor e na força dos sentimentos.",
        ],
      },
      {
        title: "Construção",
        paragraphs: [
          "Cada ato tem um espaço mais sombrio do que o anterior: uma sala elegante com vista sobre o Tejo, um salão cheio de retratos, uma sala despida junto à capela.",
          "Cada ato acaba num golpe de teatro: o incêndio, o « Ninguém » do Romeiro, a morte de Maria.",
        ],
      },
    ],
    passages: [
      { title: "O incêndio", quote: "Illumino a minha casa para receber os muito poderosos e excelentes senhores governadores d'estes reinos.", comment: "A ironia transforma a destruição num ato de liberdade.", page: 15 },
      { title: "O presságio", quote: "a perda do retratto é prognostico fatal de outra perda maior que está perto", comment: "Maria conta o medo da mãe: o objeto anuncia o destino da família.", page: 16 },
      { title: "O dia fatal", quote: "É um dia fatal para mim", comment: "A coincidência das datas prepara a chegada do Romeiro.", page: 25 },
      { title: "O reconhecimento", quote: "Ninguem, Telmo, ninguem, se nem ja tu me conheces.", comment: "D. João só existiria se alguém o reconhecesse: perdeu o lugar entre os vivos.", page: 35 },
    ],
    questions: [
      { question: "Em que medida Frei Luís de Sousa é uma tragédia?", plan: ["Os presságios e a fatalidade.", "O reconhecimento e a catástrofe.", "A forma: prosa, três atos, sentimentos românticos."] },
      { question: "Como se liga a história da família à história de Portugal?", plan: ["Alcácer-Quibir e o domínio filipino.", "O sebastianismo em Maria e Telmo.", "O patriotismo de Manuel."] },
      { question: "Maria é a verdadeira vítima? Justifique.", plan: ["A sua inocência e a sua lucidez.", "A doença e a vergonha.", "Os sofrimentos dos pais e do Romeiro."] },
    ],
  },
  checked: "2027-01-01",
};
