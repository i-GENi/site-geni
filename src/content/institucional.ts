// Textos institucionais padrão do site.
// Tudo aqui pode ser substituído pelo documento "Institucional" no Sanity Studio:
// quando um campo estiver preenchido lá, o site usa o texto do Studio.

export type T = { pt: string; en: string };
export type Marco = { ano: string; texto: T };
export type Eixo = { titulo: T; texto: T };

export type Institucional = {
  heroTitulo: T;
  heroDestaque: T;
  heroTexto: T;
  racaTitulo: T;
  racaTexto: T;
  racaDadoValor: string;
  racaDadoLegenda: T;
  racaDadoFonte: T;
  quemSomosIntro: T;
  missao: T;
  visao: T;
  objetivos: T[];
  marcos: Marco[];
  parceiros: string[];
  comoAtuamosIntro: T;
  eixos: Eixo[];
  metodoTitulo: T;
  metodoTexto: T;
  reguaTexto: T;
  apoieTexto: T;
  email: string;
  whatsapp: string;
  instagram: string;
  linkedin: string;
};

export const INSTITUCIONAL_PADRAO: Institucional = {
  heroTitulo: { pt: "Gênero e raça no centro", en: "Gender and race at the centre" },
  heroDestaque: { pt: "das políticas públicas", en: "of public policy" },
  heroTexto: {
    pt: "Somos uma organização dirigida por mulheres negras. Trabalhamos por dentro do Estado para que a política para mulheres chegue, de fato, às mulheres negras, e para que governos deixem de reproduzir o racismo e o sexismo que deveriam enfrentar.",
    en: "We are an organisation led by Black women. We work inside government so that policies for women actually reach Black women, and so that the State stops reproducing the racism and sexism it is meant to confront.",
  },
  racaTitulo: {
    pt: "Por que raça vem primeiro",
    en: "Why race comes first",
  },
  racaTexto: {
    pt: "A desigualdade de gênero no Brasil tem cor. Uma política para mulheres que não olha para raça tende a chegar primeiro a quem já estava mais perto do Estado. Por isso, no GENi, raça não é um recorte acrescentado no fim: é o ponto de partida de cada diagnóstico, de cada formação e de cada plano que construímos com governos e territórios.",
    en: "Gender inequality in Brazil has a colour. A policy for women that ignores race tends to reach first those who were already closest to the State. That is why, at GENi, race is not a lens added at the end: it is where every assessment, every training and every plan we build with governments and communities begins.",
  },
  racaDadoValor: "65,1%",
  racaDadoLegenda: {
    pt: "das vítimas de feminicídio no Brasil em 2025 eram mulheres negras.",
    en: "of femicide victims in Brazil in 2025 were Black women.",
  },
  racaDadoFonte: {
    pt: "Fonte: 20º Anuário Brasileiro de Segurança Pública, Fórum Brasileiro de Segurança Pública, 2026.",
    en: "Source: 20th Brazilian Public Security Yearbook, Brazilian Public Security Forum, 2026.",
  },
  quemSomosIntro: {
    pt: "GENi vem de Gênero e Interseccionalidades. Nascemos em 2023 de uma convicção: não existe democracia plena enquanto o Estado distribui direitos de acordo com a cor e o gênero de quem os reivindica. Somos uma organização dirigida por mulheres negras, cientistas políticas, que une pesquisa e prática para fortalecer as instituições que fazem a política para mulheres acontecer.",
    en: "GENi stands for Gender and Intersectionalities. We were founded in 2023 on a conviction: there is no full democracy while the State grants rights according to the race and gender of those who claim them. We are an organisation led by Black women political scientists, joining research and practice to strengthen the institutions that make policies for women happen.",
  },
  missao: {
    pt: "Fazer com que o Estado deixe de reproduzir as desigualdades que deveria enfrentar e que a política para mulheres alcance, de fato, as mulheres negras. Atuamos nos dois lados dessa ponte: dentro do Estado, fortalecendo os organismos de políticas para mulheres de governos estaduais e municipais; nos territórios, apoiando lideranças de movimentos sociais e de base, sobretudo de mulheres negras. Entre os dois, criamos espaços de decisão conjunta e levamos a realidade dos territórios aos planos e ao orçamento públicos.",
    en: "To ensure the State stops reproducing the inequalities it should confront, and that policies for women actually reach Black women. We work on both sides of that bridge: inside the State, strengthening the women's policy bodies of state and municipal governments; in communities, supporting leaders of social and grassroots movements, especially Black women. Between the two, we create spaces for shared decision-making and bring the reality of the territories into public plans and budgets.",
  },
  visao: {
    pt: "Um Brasil em que o Estado responda às mulheres negras e a todas as mulheres em seus territórios, com instituições que enfrentam o racismo e o sexismo em suas próprias práticas, dados e orçamento.",
    en: "A Brazil where the State responds to Black women and to all women in their territories, with institutions that confront racism and sexism in their own practices, data and budgets.",
  },
  objetivos: [
    { pt: "Fortalecer a capacidade do Estado de formular e executar políticas de justiça de gênero e raça.", en: "Strengthen the State's capacity to design and deliver gender and racial justice policies." },
    { pt: "Levar dados desagregados por raça e gênero para o centro da gestão pública.", en: "Bring data disaggregated by race and gender to the centre of public management." },
    { pt: "Ampliar espaços de escuta e decisão entre Estado, movimentos e sociedade civil.", en: "Expand spaces for listening and decision-making between the State, movements and civil society." },
    { pt: "Fortalecer a incidência de movimentos de mulheres, sobretudo de mulheres negras, nas políticas públicas.", en: "Strengthen the advocacy of women's movements, especially Black women's, in public policy." },
    { pt: "Conectar os territórios às práticas institucionais do Estado.", en: "Connect territories to the institutional practices of the State." },
  ],
  marcos: [
    { ano: "2023", texto: { pt: "Nasce o GENi, que começa a atuar com governos do Nordeste em parceria com o Mapa do Acolhimento.", en: "GENi is founded and begins working with Northeast governments in partnership with Mapa do Acolhimento." } },
    { ano: "2023", texto: { pt: "Lançamento do projeto piloto Alagoas por Elas, base do nosso método de fortalecimento institucional.", en: "Launch of the Alagoas por Elas pilot, the basis of our institutional strengthening method." } },
    { ano: "2024", texto: { pt: "Primeira turma do Fortalece Elas forma gestoras municipais em Alagoas.", en: "First Fortalece Elas cohort trains municipal managers in Alagoas." } },
    { ano: "2024", texto: { pt: "Estruturação do Observatório de Políticas Públicas de Gênero de Alagoas, com o J-PAL.", en: "Set-up of the Alagoas Gender Public Policy Observatory, with J-PAL." } },
    { ano: "2025", texto: { pt: "O método chega ao Rio Grande do Norte, ao Piauí, à Paraíba e a Sergipe.", en: "The method reaches Rio Grande do Norte, Piauí, Paraíba and Sergipe." } },
    { ano: "2025", texto: { pt: "Com o Instituto Natura e o Governo de Alagoas, o GENi faz a adaptação pedagógica dos Percursos Formativos Territoriais para a rede de enfrentamento à violência contra as mulheres.", en: "With Instituto Natura and the Alagoas government, GENi carries out the pedagogical adaptation of the Percursos Formativos Territoriais for the network addressing violence against women." } },
    { ano: "2026", texto: { pt: "Começa uma nova fase: dirigido por Carla Rosário e Ana Luísa Machado, o GENi coloca a raça no centro de toda a sua atuação.", en: "A new phase begins: led by Carla Rosário and Ana Luísa Machado, GENi places race at the centre of all its work." } },
  ],
  parceiros: [
    "Mapa do Acolhimento",
    "Instituto Natura",
    "J-PAL",
    "Governo de Alagoas",
    "SEMUDH",
    "SEMPI",
    "SEMJIDH",
    "SPM",
  ],
  comoAtuamosIntro: {
    pt: "Atuamos onde o Estado, a sociedade civil e os territórios se encontram. Fortalecemos governos para fazer política de justiça de gênero e raça, apoiamos movimentos a incidir em todo o ciclo das políticas e construímos pontes entre os dois, com método, evidência e escuta.",
    en: "We work where the State, civil society and communities meet. We strengthen governments to deliver gender and racial justice policy, support movements to influence the whole policy cycle, and build bridges between them, with method, evidence and listening.",
  },
  eixos: [
    {
      titulo: { pt: "Dentro do Estado", en: "Inside the State" },
      texto: {
        pt: "Assessoria técnica, planejamento estratégico e formação para organismos de políticas para mulheres, secretarias e equipes técnicas de estados e municípios. Nosso diagnóstico institucional, a Régua de Maturidade, já foi aplicado em 5 estados e 17 municípios.",
        en: "Technical advice, strategic planning and training for women's policy bodies, secretariats and technical teams in states and municipalities. Our institutional assessment, the Maturity Scale, has been applied in 5 states and 17 municipalities.",
      },
    },
    {
      titulo: { pt: "Nos territórios", en: "In the territories" },
      texto: {
        pt: "Apoio a redes de mulheres, movimentos territoriais e organizações de base, sobretudo de mulheres negras, pescadoras e marisqueiras, para que incidam sobre as políticas que afetam suas vidas.",
        en: "Support for women's networks, territorial movements and grassroots organisations, especially of Black women, fisherwomen and shellfish gatherers, so they can shape the policies that affect their lives.",
      },
    },
    {
      titulo: { pt: "Conhecimento que vira política", en: "Knowledge that becomes policy" },
      texto: {
        pt: "Diagnósticos, pesquisas, guias e dados desagregados por raça e gênero, produzidos para orientar decisões, planos e orçamentos públicos.",
        en: "Assessments, research, guides and data disaggregated by race and gender, produced to inform public decisions, plans and budgets.",
      },
    },
  ],
  metodoTitulo: {
    pt: "Interseccionalidade como método",
    en: "Intersectionality as method",
  },
  metodoTexto: {
    pt: "Raça, gênero, classe, território, deficiência e sexualidade moldam a forma como cada mulher encontra o Estado. Levamos essa leitura para a produção de evidências, a gestão de dados, o desenho de estratégias e a formação de equipes, começando pelas mulheres negras, que são as mais atingidas pelas falhas das políticas públicas e as que menos participam das decisões sobre elas.",
    en: "Race, gender, class, territory, disability and sexuality shape how each woman meets the State. We bring this reading to evidence production, data management, strategy design and team training, starting with Black women, who are the most affected by public policy failures and the least present in decisions about them.",
  },
  reguaTexto: {
    pt: "A Régua de Maturidade é o instrumento com que diagnosticamos a capacidade institucional dos organismos de políticas para mulheres: estrutura, orçamento, equipe, dados, articulação e participação social. O resultado orienta um plano de fortalecimento construído com a própria gestão.",
    en: "The Maturity Scale is the tool we use to assess the institutional capacity of women's policy bodies: structure, budget, staff, data, coordination and social participation. The result guides a strengthening plan built together with the public managers themselves.",
  },
  apoieTexto: {
    pt: "O GENi é uma organização sem fins lucrativos. Buscamos parcerias com fundações, organismos de cooperação, empresas e governos que queiram colocar gênero e raça no centro das políticas públicas. Fale com a gente para construir uma parceria.",
    en: "GENi is a non-profit organisation. We seek partnerships with foundations, cooperation agencies, companies and governments that want to place gender and race at the centre of public policy. Get in touch to build a partnership.",
  },
  email: "equipe@igeni.org.br",
  whatsapp: "",
  instagram: "https://www.instagram.com/institutogeni",
  linkedin: "https://www.linkedin.com/company/institutogeni/",
};
