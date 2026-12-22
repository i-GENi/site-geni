// Textos institucionais padrão do site.
// Tudo aqui pode ser substituído pelo documento "Institucional" no Sanity Studio:
// quando um campo estiver preenchido lá, o site usa o texto do Studio.

export type T = { pt: string; en: string };
export type Marco = { ano: string; texto: T };
export type Eixo = { titulo: T; texto: T };
export type Passo = { ano: string; titulo: T; texto: T };
export type Numero = { valor: string; rotulo: T };
export type Depoimento = { texto: T; nome: string; cargo: T };
export type Agenda = { quando: string; titulo: string; local: string; texto: T };
export type Midia = { data: string; titulo: string; veiculo: string; url: string };
export type Parceiro = { nome: string; sigla?: string; url?: string; logo?: { asset?: { _ref: string } } };
export type GrupoParceiros = { grupo: T; itens: Parceiro[] };
export type ParceriaPublica = { orgao: string; instrumento: T; assinatura?: string; objeto: T; vigencia?: T; recursos?: T; situacao?: T; url?: string };
export type Documento = { titulo: T; descricao?: T; detalhe?: T; url?: string; arquivo?: { asset?: { _ref: string } }; capaUrl?: string };
export type Dirigente = { nome: string; cargo: T };

export type Institucional = {
  heroTitulo: T;
  heroDestaque: T;
  heroTexto: T;
  bioFrase: T;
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
  novaFaseTitulo: T;
  novaFaseTexto: T;
  linhaDoTempo: Passo[];
  numerosPrincipais: Numero[];
  numeros: Numero[];
  porQue: Eixo[];
  reguaEixos: T[];
  apostaTitulo: T;
  apostaTexto: T;
  compromissos: Eixo[];
  instrumentosTitulo: T;
  instrumentosTexto: T;
  instrumentos: Passo[];
  depoimentos: Depoimento[];
  agenda: Agenda[];
  naMidia: Midia[];
  parcerias: GrupoParceiros[];
  transpIntro: T;
  transpEmendas: T;
  transpParceriasIntro: T;
  transpParcerias: ParceriaPublica[];
  transpDocumentos: Documento[];
  transpDiretoria: Dirigente[];
  transpContato: string;
  transpAtualizadoEm: string;
  email: string;
  whatsapp: string;
  instagram: string;
  linkedin: string;
};

export const INSTITUCIONAL_PADRAO: Institucional = {
  heroTitulo: { pt: "Gênero e raça no centro", en: "Gender and race at the centre" },
  heroDestaque: { pt: "das políticas públicas", en: "of public policy" },
  heroTexto: {
    pt: "Somos uma organização dirigida por mulheres negras. Trabalhamos com governos para que as políticas públicas cheguem às mulheres e para que o Estado assuma seu papel no enfrentamento ao racismo e ao sexismo.",
    en: "We are an organisation led by Black women. We work with governments so that public policies reach women, and so that the State takes up its role in confronting racism and sexism.",
  },
  bioFrase: {
    pt: "Conectamos *governos e movimentos de mulheres* para transformar políticas públicas com *justiça racial*, participação social e protagonismo territorial.",
    en: "We connect *governments and women's movements* to transform public policy with *racial justice*, social participation and territorial leadership.",
  },
  racaTitulo: {
    pt: "Por que raça vem primeiro",
    en: "Why race comes first",
  },
  racaTexto: {
    pt: "A desigualdade de gênero no Brasil tem cor. Uma política para mulheres que não olha para raça tende a chegar primeiro a quem já estava mais perto do Estado. Por isso, no GENi, raça não é um recorte acrescentado no fim, e sim o ponto de partida de cada diagnóstico, de cada formação e de cada plano que construímos com governos e territórios.",
    en: "Gender inequality in Brazil has a colour. A policy for women that ignores race tends to reach first those who were already closest to the State. That is why, at GENi, race is not a lens added at the end, it is where every assessment, every training and every plan we build with governments and communities begins.",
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
    pt: "GENi vem de Gênero e Interseccionalidades. Nascemos em 2023 da convicção de que não existe democracia plena enquanto o Estado distribui direitos de acordo com a cor e o gênero de quem os reivindica. Somos uma organização dirigida por mulheres negras, politólogas, que une pesquisa e prática para fortalecer as instituições que fazem a política para mulheres acontecer.",
    en: "GENi stands for Gender and Intersectionalities. We were founded in 2023 on a conviction there is no full democracy while the State grants rights according to the race and gender of those who claim them. We are an organisation led by Black women political scientists, joining research and practice to strengthen the institutions that make policies for women happen.",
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
  novaFaseTitulo: { pt: "Duas mulheres negras à frente do GENi", en: "Two Black women leading GENi" },
  novaFaseTexto: {
    pt: "Em 2026, o GENi entra em uma nova fase, dirigido por suas cofundadoras Carla Rosário e Ana Luísa Machado. O trabalho continua: fortalecer as políticas para as mulheres junto a governos estaduais e municipais, agora com *gênero e raça no centro* de tudo o que fazemos.",
    en: "In 2026, GENi enters a new phase, led by its co-founders Carla Rosário and Ana Luísa Machado. The work goes on: strengthening policies for women alongside state and municipal governments, now with *gender and race at the centre* of everything we do.",
  },
  linhaDoTempo: [
    { ano: "2023", titulo: { pt: "O GENi nasce", en: "GENi is born" }, texto: { pt: "Com o Mapa do Acolhimento, criamos o Programa de Fortalecimento Institucional e Sustentável para a Justiça de Gênero e começamos o piloto Alagoas por Elas com a Secretaria da Mulher de Alagoas.", en: "With Mapa do Acolhimento, we create the Institutional Strengthening Programme for Gender Justice and start the Alagoas por Elas pilot with the Alagoas Women's Secretariat." } },
    { ano: "2023", titulo: { pt: "Um fórum para as gestoras", en: "A forum for women managers" }, texto: { pt: "Apoiamos a criação do Fórum Estadual de Organismos de Políticas para Mulheres de Alagoas, lançado com mais de 300 mulheres de governos e da sociedade civil e institucionalizado em 2024.", en: "We support the creation of the Alagoas State Forum of Women's Policy Bodies, launched with more than 300 women from government and civil society and made permanent in 2024." } },
    { ano: "2024", titulo: { pt: "Fortalece Elas", en: "Fortalece Elas" }, texto: { pt: "Primeira turma do curso, com J-PAL, INESC e Mapa do Acolhimento: mais de 60 gestoras de 15 organismos municipais, em territórios onde vivem mais de 800 mil mulheres.", en: "First cohort of the course, with J-PAL, INESC and Mapa do Acolhimento: more than 60 managers from 15 municipal bodies, in territories home to more than 800,000 women." } },
    { ano: "2024", titulo: { pt: "Um plano estadual construído com as mulheres", en: "A state plan built with women" }, texto: { pt: "Apoiamos tecnicamente o Plano Estadual de Políticas para as Mulheres de Alagoas, instituído por decreto, com escutas a mulheres negras, quilombolas, ciganas, de terreiro e indígenas. Recebemos Menção Honrosa do Governo de Alagoas.", en: "We provide technical support to the Alagoas State Plan for Women's Policies, established by decree, with listening sessions with Black, quilombola, Romani, terreiro and Indigenous women. GENi receives an Honourable Mention from the Alagoas government." } },
    { ano: "2024", titulo: { pt: "Sergipe e Rio Grande do Norte", en: "Sergipe and Rio Grande do Norte" }, texto: { pt: "O programa chega a dois novos estados, com diagnósticos de maturidade institucional, o Fortalece Elas e o apoio aos fóruns estaduais.", en: "The programme reaches two new states, with institutional maturity assessments, Fortalece Elas and support for the state forums." } },
    { ano: "2025", titulo: { pt: "Cinco estados do Nordeste", en: "Five Northeastern states" }, texto: { pt: "Piauí e Paraíba entram no programa. Em Alagoas, os organismos de políticas para mulheres passam de 18 para 44, o Estado institui a Política Alagoas Lilás e ganha o Plano Decenal de Enfrentamento aos Feminicídios, que ajudamos a elaborar.", en: "Piauí and Paraíba join the programme. In Alagoas, women's policy bodies grow from 18 to 44, the State establishes the Alagoas Lilás Policy and adopts the Ten-Year Plan to Confront Femicide, which we helped draft." } },
    { ano: "2025", titulo: { pt: "Mulheres das águas", en: "Women of the waters" }, texto: { pt: "Com a Rede de Mulheres Pescadoras da Costa dos Corais, levamos gênero e clima à 19ª Conferência Internacional sobre Adaptação Baseada na Comunidade e apoiamos o planejamento estratégico da Rede.", en: "With the Costa dos Corais Women Fishers Network, we take gender and climate to the 19th International Conference on Community-Based Adaptation and support the Network's strategic planning." } },
    { ano: "2025", titulo: { pt: "Marcha das Mulheres Negras", en: "Black Women's March" }, texto: { pt: "Compomos a mesa de lançamento do Comitê de Enfrentamento à Violência de Gênero e Raça da Marcha e marchamos em Brasília.", en: "We join the launch of the March's Committee against Gender and Racial Violence and march in Brasília." } },
    { ano: "2026", titulo: { pt: "Percurso Formativo do Alagoas Lilás", en: "Alagoas Lilás training pathway" }, texto: { pt: "Com a Secretaria da Mulher de Alagoas e o Instituto Natura, apoiamos a formação da rede de enfrentamento à violência contra as mulheres em quase todas as regiões do estado. O ciclo, iniciado em janeiro, foi concluído em abril.", en: "With the Alagoas Women's Secretariat and Instituto Natura, we supported training for the network addressing violence against women in almost every region of the state. The cycle began in January and ended in April." } },
    { ano: "2026", titulo: { pt: "Nova fase", en: "A new phase" }, texto: { pt: "Duas mulheres negras à frente do GENi. Gênero e raça no centro das políticas públicas.", en: "Two Black women leading GENi. Gender and race at the centre of public policy." } },
  ],
  numerosPrincipais: [
    { valor: "+8 mi", rotulo: { pt: "de mulheres e meninas impactadas pelas políticas públicas desenvolvidas pelos estados parceiros", en: "women and girls impacted by public policies developed by partner states" } },
    { valor: "5", rotulo: { pt: "estados brasileiros com presença consolidada", en: "Brazilian states with a consolidated presence" } },
    { valor: "238", rotulo: { pt: "municípios diretamente impactados pelo trabalho do GENi", en: "municipalities directly impacted by GENi's work" } },
    { valor: "+1.500", rotulo: { pt: "pessoas capacitadas", en: "people trained" } },
  ],
  numeros: [
    { valor: "151", rotulo: { pt: "mulheres de organizações da sociedade civil capacitadas", en: "women from civil society organisations trained" } },
    { valor: "24", rotulo: { pt: "formações e oficinas realizadas", en: "trainings and workshops held" } },
    { valor: "252", rotulo: { pt: "horas de formação ofertadas", en: "hours of training delivered" } },
    { valor: "+30", rotulo: { pt: "produtos técnicos e materiais formativos", en: "technical products and training materials" } },
    { valor: "6", rotulo: { pt: "planos e políticas públicas desenvolvidos com apoio do GENi", en: "plans and public policies developed with GENi's support" } },
    { valor: "+350", rotulo: { pt: "mulheres construindo planos estaduais de políticas para mulheres", en: "women co-designing state plans for women's policies" } },
    { valor: "20", rotulo: { pt: "parcerias estabelecidas", en: "partnerships established" } },
    { valor: "31", rotulo: { pt: "participações em eventos nacionais e internacionais", en: "national and international events" } },
  ],
  porQue: [
    { titulo: { pt: "O Estado tem escala", en: "The State has scale" }, texto: { pt: "Só o Estado tem poder, capilaridade e recursos para garantir direitos em grande escala. Os estados onde atuamos somam mais de 8 milhões de mulheres e meninas.", en: "Only the State has the power, reach and resources to guarantee rights at scale. The states where we work are home to more than 8 million women and girls." } },
    { titulo: { pt: "Por dentro do Estado", en: "From inside the State" }, texto: { pt: "Só 31,3% dos municípios brasileiros têm algum órgão de políticas para mulheres, e só 14,4% deles como secretaria exclusiva (IBGE, Munic 2023). Por isso fortalecemos quem implementa: processos, instrumentos e equipes.", en: "Only 31.3% of Brazilian municipalities have any women's policy body, and only 14.4% of those as an exclusive secretariat (IBGE, Munic 2023). So we strengthen those who implement: processes, tools and teams." } },
    { titulo: { pt: "É no território", en: "It happens in the territory" }, texto: { pt: "É no território que os direitos se concretizam, ou se negam. Enquanto boa parte do terceiro setor olha para o nível federal, nós investimos em estados e municípios.", en: "Rights are made real, or denied, in the territory. While much of the third sector looks to the federal level, we invest in states and municipalities." } },
    { titulo: { pt: "Não é qualquer política", en: "Not just any policy" }, texto: { pt: "Políticas que ignoram raça, gênero, classe, deficiência, território e sexualidade não alcançam quem mais precisa. As respostas mais potentes surgem quando o Estado constrói com quem está na linha de frente.", en: "Policies that ignore race, gender, class, disability, territory and sexuality miss those who need them most. The strongest responses emerge when the State builds with those on the front line." } },
  ],
  apostaTitulo: { pt: "A aposta do GENi", en: "GENi's bet" },
  apostaTexto: {
    pt: "Políticas públicas justas e efetivas para todas as mulheres nascem do encontro entre *Estado, sociedade civil e território*. Trabalhar com apenas um deles reproduz parte do problema que queremos enfrentar.",
    en: "Fair and effective public policies for all women are born from the meeting of *the State, civil society and the territories*. Working with only one of them reproduces part of the problem we set out to confront.",
  },
  compromissos: [
    {
      titulo: { pt: "Não escolher entre governos e movimentos", en: "Not choosing between governments and movements" },
      texto: {
        pt: "Trabalhamos ao mesmo tempo com gestoras públicas e lideranças da sociedade civil, e criamos os espaços onde essas duas agendas se encontram.",
        en: "We work at the same time with public managers and civil society leaders, and create the spaces where the two agendas meet.",
      },
    },
    {
      titulo: { pt: "O território é protagonista, não destinatário", en: "The territory is a protagonist, not a recipient" },
      texto: {
        pt: "As mulheres dos territórios dão às políticas a inteligência situada de que elas precisam para funcionar. Escutar não é uma etapa do método: é fonte de saber.",
        en: "Women in the territories give policies the situated intelligence they need to work. Listening is not a step in the method: it is a source of knowledge.",
      },
    },
    {
      titulo: { pt: "Conhecimento em movimento", en: "Knowledge in motion" },
      texto: {
        pt: "Diagnósticos, pesquisas e materiais só valem o esforço se circularem entre governos e movimentos.",
        en: "Assessments, research and materials are only worth the effort if they circulate between governments and movements.",
      },
    },
  ],
  instrumentosTitulo: { pt: "O que já virou política", en: "What has already become policy" },
  instrumentosTexto: {
    pt: "Planos, políticas e instrumentos desenvolvidos com apoio do GENi junto a governos estaduais.",
    en: "Plans, policies and instruments developed with GENi's support alongside state governments.",
  },
  instrumentos: [
    { ano: "2024", titulo: { pt: "Fórum Estadual de Políticas para Mulheres de Alagoas", en: "Alagoas State Forum on Women's Policies" }, texto: { pt: "Instituído por portaria no Diário Oficial, com regimento interno e posse, reúne as gestoras dos organismos de políticas para mulheres do estado.", en: "Established by ordinance in the Official Gazette, with internal rules and an inaugural ceremony, it brings together the managers of the state's women's policy bodies." } },
    { ano: "2025", titulo: { pt: "Plano Estadual de Políticas para Mulheres de Alagoas", en: "Alagoas State Plan for Women's Policies" }, texto: { pt: "Publicado por decreto, depois de escutas com mulheres ciganas, de terreiro, indígenas e quilombolas.", en: "Published by decree, after listening sessions with Romani, terreiro, Indigenous and quilombola women." } },
    { ano: "2025", titulo: { pt: "Plano de Metas de Enfrentamento aos Feminicídios em Alagoas (2025–2035)", en: "Alagoas Femicide Reduction Goals Plan (2025–2035)" }, texto: { pt: "Plano decenal publicado por portaria no Diário Oficial.", en: "Ten-year plan published by ordinance in the Official Gazette." } },
    { ano: "2025", titulo: { pt: "Política Estadual Alagoas Lilás", en: "Alagoas Lilás State Policy" }, texto: { pt: "Política estadual de enfrentamento à violência doméstica e familiar contra as mulheres, instituída por decreto.", en: "State policy against domestic and family violence against women, established by decree." } },
    { ano: "2026", titulo: { pt: "Plano Estadual de Políticas para Mulheres de Sergipe (2026–2036)", en: "Sergipe State Plan for Women's Policies (2026–2036)" }, texto: { pt: "Plano decenal construído com escuta de mulheres indígenas, ciganas, quilombolas, pescadoras, marisqueiras, mangabeiras e mulheres com deficiência.", en: "Ten-year plan built by listening to Indigenous, Romani and quilombola women, fisherwomen, shellfish and mangaba gatherers, and women with disabilities." } },
    { ano: "2026", titulo: { pt: "Nota Técnica nº 001/2026 do Tribunal de Contas do Rio Grande do Norte", en: "Technical Note 001/2026, Rio Grande do Norte Court of Auditors" }, texto: { pt: "Orienta os municípios potiguares sobre a importância e as etapas para criar organismos de políticas para mulheres.", en: "Guides municipalities in Rio Grande do Norte on why and how to create women's policy bodies." } },
  ],
  reguaEixos: [
    { pt: "Resiliência institucional", en: "Institutional resilience" },
    { pt: "Estrutura", en: "Structure" },
    { pt: "Atuação intersetorial", en: "Cross-sector work" },
    { pt: "Orçamento", en: "Budget" },
    { pt: "Monitoramento", en: "Monitoring" },
    { pt: "Formação técnica", en: "Technical training" },
    { pt: "Participação política", en: "Political participation" },
  ],
  depoimentos: [
    { nome: "Lidia Moura", cargo: { pt: "Secretária das Mulheres e da Diversidade Humana da Paraíba", en: "Secretary for Women and Human Diversity, Paraíba" }, texto: { pt: "O GENi chega trazendo conhecimento, acúmulo, inteligência estratégica e uma equipe de mulheres valorosas que dão vida ao Instituto.", en: "GENi arrives bringing knowledge, experience, strategic intelligence and a team of remarkable women who bring the Institute to life." } },
    { nome: "Vera Raposo", cargo: { pt: "Coordenadora da Subsecretaria de Políticas para Mulheres do Rio Grande do Norte", en: "Coordinator, Women's Policy Undersecretariat, Rio Grande do Norte" }, texto: { pt: "Hoje as gestoras se articulam e conversam entre elas. Os organismos de políticas para mulheres do Estado, que quando começamos a parceria eram 14, agora são aproximadamente 25.", en: "Today the managers organise and talk to one another. The state's women's policy bodies, which numbered 14 when the partnership began, are now around 25." } },
    { nome: "Ana El Kadri", cargo: { pt: "Diretora de Programas do Mapa do Acolhimento", en: "Programme Director, Mapa do Acolhimento" }, texto: { pt: "É um trabalho feito de forma interseccional do início ao fim, com um cuidado muito grande para que o processo seja participativo e traga as comunidades junto.", en: "It is intersectional work from start to finish, with great care for the process to be participatory and to bring communities along." } },
    { nome: "Anne Kellen", cargo: { pt: "Associação Internacional Maylê Sara Kalí (AMSK) / Projeto DOSTA", en: "Maylê Sara Kalí International Association (AMSK) / DOSTA Project" }, texto: { pt: "Ao atuar com governos e sociedade civil, o GENi abre caminhos para que vozes, por tanto tempo silenciadas, sejam ouvidas na construção de políticas públicas justas.", en: "By working with governments and civil society, GENi opens paths for voices silenced for so long to be heard in building fair public policies." } },
  ],
  agenda: [
    { quando: "2024", titulo: "Festival ABCR", local: "São Paulo", texto: { pt: "Pré-evento da maior conferência de captação de recursos da América Latina.", en: "Pre-event of Latin America's largest fundraising conference." } },
    { quando: "jul. 2024", titulo: "Incubação de Programas Sociais do J-PAL", local: "Recife", texto: { pt: "Curso para fortalecer a assessoria técnica a governos com políticas baseadas em evidências.", en: "Course to strengthen technical advice to governments on evidence-based policy." } },
    { quando: "set. 2024", titulo: "Black Women Shaping AfroFutures", local: "Nova York", texto: { pt: "Com centenas de mulheres negras de todo o mundo, em debates sobre justiça econômica, climática e educação antirracista.", en: "With hundreds of Black women from around the world, on economic and climate justice and anti-racist education." } },
    { quando: "out. 2024", titulo: "Semana de Inovação da ENAP", local: "Brasília", texto: { pt: "Mediamos a mesa sobre design de serviços para mulheres em situação de violência e facilitamos oficina com a Catálise Social.", en: "We chaired a panel on service design for women facing violence and ran a workshop with Catálise Social." } },
    { quando: "mar. 2025", titulo: "CSW69, Nações Unidas", local: "Nova York", texto: { pt: "Na Comissão sobre a Situação das Mulheres, ligando o trabalho no Brasil às agendas globais.", en: "At the Commission on the Status of Women, linking our work in Brazil to global agendas." } },
    { quando: "mar. 2025", titulo: "Comunidade de Prática J-PAL LAC", local: "Brasil e México", texto: { pt: "Referência convidada sobre uso de evidências em políticas de gênero.", en: "Invited reference on evidence use in gender policy." } },
    { quando: "mai. 2025", titulo: "Conecta Latinas", local: "Recife", texto: { pt: "Três dias com mais de 120 iniciativas de fortalecimento democrático a partir das margens.", en: "Three days with more than 120 initiatives strengthening democracy from the margins." } },
    { quando: "mai. 2025", titulo: "13º Congresso GIFE", local: "Fortaleza", texto: { pt: "Por uma filantropia feminista, antirracista e enraizada em justiça social.", en: "For feminist, anti-racist philanthropy rooted in social justice." } },
    { quando: "jul. 2025", titulo: "Semana de Políticas Públicas do Insper", local: "São Paulo", texto: { pt: "Painel sobre formação de agentes públicos e evidências com perspectiva interseccional.", en: "Panel on training public servants and intersectional evidence." } },
    { quando: "ago. 2025", titulo: "Summit Mulher", local: "Maceió", texto: { pt: "Mediamos painel sobre enfrentamento à violência e à desigualdade de gênero.", en: "We chaired a panel on confronting violence and gender inequality." } },
    { quando: "out. 2025", titulo: "Comitê da Marcha das Mulheres Negras", local: "São Paulo", texto: { pt: "Compomos a mesa de lançamento do Comitê de Enfrentamento à Violência de Gênero e Raça.", en: "We joined the launch of the Committee against Gender and Racial Violence." } },
    { quando: "nov. 2025", titulo: "Marcha das Mulheres Negras", local: "Brasília", texto: { pt: "Nenhuma política para mulheres se sustenta sem enfrentar o racismo estrutural.", en: "No policy for women holds without confronting structural racism." } },
  ],
  naMidia: [
    { data: "2026-04-17", veiculo: "Tribuna do Sertão", titulo: "Alagoas Lilás: Percurso Formativo Territorial conclui ciclo de capacitação para atendimento às mulheres vítimas de violência", url: "https://www.tribunadosertao.com.br/alagoas/2026/04/17/889355-alagoas-lilas-percurso-formativo-territorial-conclui-ciclo-de-capacitacao-para-atendimento-as-mulheres-vitimas-de-violencia" },
    { data: "2026-03-16", veiculo: "Tribuna do Sertão", titulo: "Percurso Formativo do Alagoas Lilás chega a União dos Palmares e São José da Laje", url: "https://www.tribunadosertao.com.br/alagoas/2026/03/16/873407-percurso-formativo-do-alagoas-lilas-chega-a-uniao-dos-palmares-e-sao-jose-da-laje" },
    { data: "2026-03-13", veiculo: "Tribuna do Sertão", titulo: "Alagoas Lilás realiza formação para rede de combate à violência contra a mulher em Batalha e região", url: "https://www.tribunadosertao.com.br/alagoas/2026/03/13/872287-alagoas-lilas-realiza-formacao-para-rede-de-combate-a-violencia-contra-a-mulher-em-batalha-e-regiao" },
    { data: "2026-03-11", veiculo: "Tribuna do Sertão", titulo: "Percurso Formativo Territorial do Alagoas Lilás chega a mais de 40 municípios no Mês das Mulheres", url: "https://www.tribunadosertao.com.br/alagoas/2026/03/11/870786-percurso-formativo-territorial-do-alagoas-lilas-chega-a-mais-de-40-municipios-no-mes-das-mulheres" },
    { data: "2025-07-11", veiculo: "Governo do Piauí", titulo: "Formação Fortalece Elas debate políticas públicas de cuidado com gestoras municipais do Piauí", url: "https://www.pi.gov.br/formacao-fortalece-elas-debate-politicas-publicas-de-cuidado-com-gestoras-municipais-do-piaui/" },
    { data: "2025-06-26", veiculo: "Governo do Piauí", titulo: "Sempi realiza curso de formação sobre políticas públicas para equidade de gênero nos municípios", url: "https://www.pi.gov.br/sempi-realiza-curso-de-formacao-sobre-politicas-publicas-para-equidade-de-genero-nos-municipios/" },
    { data: "2025-06-06", veiculo: "Governo do Piauí", titulo: "Sempi capacita gestoras municipais para promoção da equidade de gênero nas políticas públicas", url: "https://www.pi.gov.br/sempi-capacita-gestoras-municipais-para-promocao-da-equidade-de-genero-nas-politicas-publicas/" },
    { data: "2025-02-21", veiculo: "Tribuna do Sertão", titulo: "Secretária da Mulher e ministra Cida Gonçalves participam de encontro com gestoras municipais de Alagoas", url: "https://www.tribunadosertao.com.br/alagoas/2025/02/21/720485-secretaria-da-mulher-e-ministra-cida-goncalves-participam-de-encontro-com-gestoras-municipais-de-alagoas" },
    { data: "2025-03-13", veiculo: "Tribuna do Sertão", titulo: "Secretaria da Mulher realiza reuniões de mapeamento para fortalecer Rede de Enfrentamento à Violência", url: "https://www.tribunadosertao.com.br/alagoas/2025/03/13/726019-secretaria-da-mulher-realiza-reunioes-de-mapeamento-para-fortalecer-rede-de-enfrentamento-a-violencia" },
    { data: "2024-03-03", veiculo: "Eufemea", titulo: "Secretaria da Mulher inicia formação para gestoras municipais sobre políticas públicas de gênero", url: "https://www.eufemea.com/2024/03/secretaria-da-mulher-inicia-formacao-para-gestoras-municipais-sobre-politicas-publicas-de-genero/" },
  ],
  parcerias: [
    { grupo: { pt: "Governos", en: "Governments" }, itens: [
      { nome: "Secretaria de Estado da Mulher e dos Direitos Humanos de Alagoas", sigla: "SEMUDH · AL" },
      { nome: "Secretaria das Mulheres, da Juventude, da Igualdade Racial e dos Direitos Humanos do Rio Grande do Norte", sigla: "SEMJIDH · RN" },
      { nome: "Secretaria de Estado de Políticas para as Mulheres de Sergipe", sigla: "SPM · SE" },
      { nome: "Secretaria de Estado das Mulheres do Piauí", sigla: "SEMPI · PI" },
      { nome: "Secretaria da Mulher e da Diversidade Humana da Paraíba", sigla: "SEMDH · PB" },
    ] },
    { grupo: { pt: "Financiadores", en: "Funders" }, itens: [
      { nome: "Mapa do Acolhimento" }, { nome: "Instituto Natura" }, { nome: "OAK Foundation" },
    ] },
    { grupo: { pt: "Parcerias", en: "Partners" }, itens: [
      { nome: "Rede de Mulheres Pescadoras da Costa dos Corais" },
      { nome: "Rede de Jovens Protagonistas da Pesca Artesanal da Costa dos Corais" },
      { nome: "Associação Internacional Maylê Sara Kalí", sigla: "AMSK" },
      { nome: "Instituto Avançado de Tecnologia e Inovação", sigla: "IATI" },
      { nome: "Instituto Diversus" }, { nome: "Catálise Social" }, { nome: "ICARE" },
      { nome: "J-PAL" }, { nome: "Instituto de Estudos Socioeconômicos", sigla: "INESC" },
      { nome: "Núcleo de Estudos e Pesquisa sobre a Mulher (UFMG)", sigla: "NEPEM" },
      { nome: "Universidade Federal de Alagoas", sigla: "UFAL" },
      { nome: "Faculdade Cesmac do Sertão" },
      { nome: "Núcleo de Estudos sobre Diversidade e Educação no Sertão Alagoano", sigla: "NUDES" },
      { nome: "Grupo de Pesquisa Frida Kahlo" },
      { nome: "CARE" }, { nome: "Agence Française de Développement", sigla: "AFD" },
    ] },
  ],
  transpIntro: {
    pt: "O Instituto GENi – Gênero e Interseccionalidades (CNPJ 52.442.564/0001-88), organização da sociedade civil sem fins lucrativos com sede em São Paulo (SP), publica nesta página as informações sobre recursos públicos e parcerias com a administração pública. Fazemos isso em cumprimento ao art. 11 da Lei nº 13.019/2014 (Marco Regulatório das Organizações da Sociedade Civil) e à decisão do Supremo Tribunal Federal na ADPF 854, que trata da transparência das emendas parlamentares.",
    en: "Instituto GENi – Gênero e Interseccionalidades (CNPJ 52.442.564/0001-88) is a non-profit civil society organisation based in São Paulo, Brazil. On this page it publishes information on public funds and on its partnerships with public administration, in line with article 11 of Law No. 13.019/2014 (the Regulatory Framework for Civil Society Organisations) and with the Federal Supreme Court ruling in ADPF 854, on the transparency of parliamentary amendments.",
  },
  transpEmendas: {
    pt: "Desde a sua fundação, em outubro de 2023, o Instituto GENi não recebeu recursos de emendas parlamentares. Quando receber, publicará aqui, para cada instrumento: o número da emenda e o parlamentar autor; o valor da emenda; o valor global do projeto; o número e o objeto do termo de fomento; o nome do projeto; e a íntegra do termo de fomento.",
    en: "Since its founding in October 2023, Instituto GENi has not received any funds from parliamentary amendments. If it does, it will publish here, for each instrument: the amendment number and the legislator who proposed it; the amendment amount; the project's total budget; the number and purpose of the fomento agreement (termo de fomento); the project name; and the full text of the agreement.",
  },
  transpParceriasIntro: {
    pt: "Entre 2024 e 2025, o GENi celebrou acordos de cooperação técnica com cinco secretarias estaduais de políticas para as mulheres, no âmbito do seu programa de cooperação com governos. É o instrumento da Lei nº 13.019/2014 para parcerias sem transferência de recursos: em nenhum deles a administração pública repassou recursos financeiros ou materiais ao GENi, e por isso nenhuma equipe é remunerada com recursos dessas parcerias. A execução do programa nos cinco estados foi financiada pelo Mapa do Acolhimento. O GENi não celebrou termos de fomento nem termos de colaboração.",
    en: "Between 2024 and 2025, GENi signed technical cooperation agreements with five state secretariats for women's policies, under its programme of cooperation with governments. This is the instrument Law No. 13.019/2014 provides for partnerships that involve no transfer of funds: under none of them did the public administration pass financial or material resources to GENi, so no staff are paid with funds from these partnerships. The programme was funded in all five states by Mapa do Acolhimento. GENi has not signed any termos de fomento or termos de colaboração.",
  },
  transpParcerias: [
    {
      orgao: "Secretaria de Estado das Mulheres do Piauí (SEMPI)",
      instrumento: { pt: "Acordo de Cooperação Técnica nº 13/2025 · Processo SEI 00201.000410/2025-51", en: "Technical Cooperation Agreement No. 13/2025 · SEI case 00201.000410/2025-51" },
      assinatura: "2025-06-20",
      objeto: {
        pt: "Implementação da formação Fortalece Elas: Políticas Públicas para Equidade de Gênero nos Municípios, que fortalece os organismos municipais de políticas para as mulheres por meio da formação técnica e política de suas lideranças.",
        en: "Delivery of the Fortalece Elas training, Public Policies for Gender Equity in Municipalities, which strengthens municipal women's policy bodies through technical and political training of their leaders.",
      },
      vigencia: { pt: "5 meses, a contar da assinatura do extrato.", en: "5 months from signature of the extract." },
      recursos: { pt: "Sem transferência de recursos financeiros ou materiais. Valor total: R$ 0,00.", en: "No transfer of financial or material resources. Total amount: R$ 0.00." },
      situacao: { pt: "Encerrado.", en: "Ended." },
    },
    {
      orgao: "Secretaria de Estado das Mulheres, da Juventude, da Igualdade Racial e dos Direitos Humanos do Rio Grande do Norte (SEMJIDH)",
      instrumento: { pt: "Acordo de Cooperação", en: "Cooperation Agreement" },
      assinatura: "2024-11-27",
      objeto: {
        pt: "Implementação do projeto Rio Grande do Norte por Elas, para fortalecer técnica e politicamente a atuação integrada e intersetorial da Secretaria na articulação, no desenho e na implementação de políticas públicas para as mulheres do estado.",
        en: "Delivery of the Rio Grande do Norte por Elas project, to strengthen the Secretariat's integrated, cross-sector work, technically and politically, in articulating, designing and implementing public policies for women in the state.",
      },
      vigencia: { pt: "1 ano, a contar da assinatura do extrato.", en: "1 year from signature of the extract." },
      recursos: { pt: "Sem transferência de recursos financeiros ou materiais. Valor total: R$ 0,00.", en: "No transfer of financial or material resources. Total amount: R$ 0.00." },
      situacao: { pt: "Encerrado. Renovação em andamento.", en: "Ended. Renewal under way." },
    },
    {
      orgao: "Secretaria de Estado de Políticas para as Mulheres de Sergipe (SPM-SE)",
      instrumento: { pt: "Acordo de Cooperação · firmado sob a denominação anterior do Instituto (Instituto de Mulheres pela Equidade de Gênero, mesmo CNPJ)", en: "Cooperation Agreement · signed under the Institute's former name (Instituto de Mulheres pela Equidade de Gênero, same CNPJ)" },
      assinatura: "2024-09-17",
      objeto: {
        pt: "Implementação do projeto Sergipe por Elas, para fortalecer técnica e politicamente a atuação integrada e intersetorial da Secretaria na articulação, no desenho e na implementação de políticas públicas para as mulheres do estado.",
        en: "Delivery of the Sergipe por Elas project, to strengthen the Secretariat's integrated, cross-sector work, technically and politically, in articulating, designing and implementing public policies for women in the state.",
      },
      vigencia: { pt: "1 ano, a contar da assinatura do extrato.", en: "1 year from signature of the extract." },
      recursos: { pt: "Sem transferência de recursos financeiros ou materiais. Valor total: R$ 0,00.", en: "No transfer of financial or material resources. Total amount: R$ 0.00." },
      situacao: { pt: "Encerrado.", en: "Ended." },
    },
    {
      orgao: "Secretaria de Estado da Mulher e dos Direitos Humanos de Alagoas (SEMUDH)",
      instrumento: { pt: "Acordo de Cooperação nº 03/2024 · firmado sob a denominação anterior do Instituto (Instituto de Mulheres pela Equidade de Gênero, mesmo CNPJ)", en: "Cooperation Agreement No. 03/2024 · signed under the Institute's former name (Instituto de Mulheres pela Equidade de Gênero, same CNPJ)" },
      objeto: {
        pt: "Implementação do projeto Alagoas por Elas, para fortalecer técnica e politicamente a atuação integrada e intersetorial da Secretaria na articulação, no desenho e na implementação de políticas públicas para as mulheres do estado.",
        en: "Delivery of the Alagoas por Elas project, to strengthen the Secretariat's integrated, cross-sector work, technically and politically, in articulating, designing and implementing public policies for women in the state.",
      },
      vigencia: { pt: "12 meses, a contar da publicação do extrato no Diário Oficial do Estado.", en: "12 months from publication of the extract in the State Official Gazette." },
      recursos: { pt: "Sem transferência de recursos financeiros ou materiais. Valor total: R$ 0,00.", en: "No transfer of financial or material resources. Total amount: R$ 0.00." },
      situacao: { pt: "Encerrado.", en: "Ended." },
    },
    {
      orgao: "Secretaria de Estado da Mulher e da Diversidade Humana da Paraíba (SEMDH)",
      instrumento: { pt: "Acordo de Cooperação Técnica", en: "Technical Cooperation Agreement" },
      objeto: {
        pt: "Ações: Paraíba por Elas e Fortalece Elas PB (2025).",
        en: "Work delivered: Paraíba por Elas and Fortalece Elas PB (2025).",
      },
      recursos: { pt: "Sem transferência de recursos financeiros ou materiais.", en: "No transfer of financial or material resources." },
    },
  ],
  transpDocumentos: [
    {
      titulo: { pt: "Relatório de Atividades 2024–2025: 2 anos de GENi", en: "Activity Report 2024–2025: 2 years of GENi" },
      descricao: { pt: "Territórios, impacto em números, projetos e parcerias dos dois primeiros anos do GENi.", en: "Territories, impact in numbers, projects and partnerships from GENi's first two years." },
      detalhe: { pt: "PDF · 45 páginas · 14,6 MB", en: "PDF · 45 pages · 14.6 MB" },
      url: "/docs/Relatorio-de-Atividades-GENi-2024-2025.pdf",
      capaUrl: "/docs/relatorio-2024-2025-capa.jpg",
    },
    {
      titulo: { pt: "Estatuto social", en: "Articles of association" },
      descricao: { pt: "2ª alteração, aprovada na Assembleia Geral Extraordinária de 15 de julho de 2026 e registrada em 16 de outubro de 2026 no 8º Oficial de Registro Civil de Pessoas Jurídicas de São Paulo (nº 64.396).", en: "Second amendment, approved at the Extraordinary General Assembly of 15 July 2026 and registered on 16 October 2026 at the 8th Civil Registry of Legal Entities of São Paulo (No. 64.396)." },
      detalhe: { pt: "PDF · 20 páginas · 0,7 MB", en: "PDF · 20 pages · 0.7 MB" },
      url: "/docs/Estatuto-Social-GENi-2026.pdf",
    },
    {
      titulo: { pt: "Ata de assembleia e termo de posse da diretoria vigente", en: "Assembly minutes and inauguration of the current board" },
      descricao: { pt: "Extrato do documento registrado: ata da Assembleia Geral Extraordinária de 15 de julho de 2026, com lista de presença, quadro-resumo da diretoria (mandato até 13 de setembro de 2029) e termo de posse. Registrada em 16 de outubro de 2026 (nº 64.396). RG, CPF e endereços residenciais foram ocultados.", en: "Extract of the registered document: minutes of the Extraordinary General Assembly of 15 July 2026, with attendance list, summary of the board (term until 13 September 2029) and inauguration record. Registered on 16 October 2026 (No. 64.396). ID numbers, taxpayer numbers and home addresses have been redacted." },
      detalhe: { pt: "PDF · 9 páginas · 2,1 MB", en: "PDF · 9 pages · 2.1 MB" },
      url: "/docs/Ata-AGE-2026-07-15-GENi-extrato.pdf",
    },
    {
      titulo: { pt: "Certidão negativa de débitos federais (RFB e PGFN)", en: "Federal tax clearance certificate (RFB and PGFN)" },
      descricao: { pt: "Emitida em 21 de dezembro de 2026, válida até 19 de junho de 2027. A autenticidade pode ser conferida em rfb.gov.br ou pgfn.gov.br, pelo código D46A.3A68.64D4.8AE5.", en: "Issued on 21 December 2026, valid until 19 June 2027. Authenticity can be checked at rfb.gov.br or pgfn.gov.br using code D46A.3A68.64D4.8AE5." },
      detalhe: { pt: "PDF · 1 página", en: "PDF · 1 page" },
      url: "/docs/Certidao-Negativa-Debitos-Federais-GENi-2026-12-21.pdf",
    },
  ],
  transpDiretoria: [
    { nome: "Ana Luísa Machado de Castro", cargo: { pt: "Diretora Executiva · mandato até 13 de setembro de 2029", en: "Executive Director · term until 13 September 2029" } },
    { nome: "Carla Beatriz Rosário dos Santos", cargo: { pt: "Tesoureira · mandato até 13 de setembro de 2029", en: "Treasurer · term until 13 September 2029" } },
  ],
  transpContato: "equipe@igeni.org.br",
  transpAtualizadoEm: "2026-12-22",
  email: "equipe@igeni.org.br",
  whatsapp: "",
  instagram: "https://www.instagram.com/institutogeni",
  linkedin: "https://www.linkedin.com/company/institutogeni/",
};
