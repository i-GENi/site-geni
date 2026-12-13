// Ajustes que vivem no código enquanto os campos correspondentes não forem preenchidos no Sanity.

import type { T } from "./institucional";

// Nomes das frentes de projetos (as categorias continuam com o mesmo endereço).
export const NOMES_CATEGORIAS: Record<string, T> = {
  "justica-climatica-e-de-genero": { pt: "Movimentos que incidem", en: "Movements that shape policy" },
  "inovacao-em-governos-para-justica-de-genero-e-raca": { pt: "Governos que respondem", en: "Governments that respond" },
};

// Linha curta e destaques das diretoras (posts da nova fase).
export const EQUIPE_EXTRA: Record<string, { resumo: T; destaques: T[] }> = {
  "Carla Rosário": {
    resumo: { pt: "Conduz os programas e as metodologias do GENi.", en: "Leads GENi's programmes and methodologies." },
    destaques: [
      { pt: "Doutora em Ciência Política (UFMG)", en: "PhD in Political Science (UFMG)" },
      { pt: "Pesquisadora visitante Fulbright em Harvard (ALARI)", en: "Fulbright visiting researcher at Harvard (ALARI)" },
      { pt: "Coordenou o monitoramento e a avaliação do programa com governos de cinco estados do Nordeste", en: "Led monitoring and evaluation of the programme with five Northeastern state governments" },
    ],
  },
  "Ana Luísa Machado": {
    resumo: { pt: "Conduz as parcerias e a governança do GENi.", en: "Leads GENi's partnerships and governance." },
    destaques: [
      { pt: "Doutora em Ciência Política (UFMG)", en: "PhD in Political Science (UFMG)" },
      { pt: "Pesquisadora visitante na Universidade da Califórnia, Berkeley", en: "Visiting researcher at the University of California, Berkeley" },
      { pt: "Coordenou o Fortalece Elas, formação de gestoras em cinco estados do Nordeste", en: "Led Fortalece Elas, training women managers in five Northeastern states" },
    ],
  },
};

// Frases que ganham destaque quando o texto do Sanity não marca nada com *asteriscos*.
export const FRASES_EM_DESTAQUE: string[] = [
  "não existe democracia plena", "dirigida por mulheres negras",
  "alcance, de fato, as mulheres negras", "criamos espaços de decisão conjunta",
  "o Estado responda às mulheres negras e a todas as mulheres",
  "tem cor", "o ponto de partida",
  "onde o Estado, a sociedade civil e os territórios se encontram",
  "there is no full democracy", "led by Black women", "actually reach Black women", "we create spaces for shared decision-making",
  "the State responds to Black women and to all women", "has a colour", "where every assessment",
  "where the State, civil society and communities meet",
];

// Logos das parcerias (apresentação institucional, dez/2026). Uma logo enviada no Studio tem prioridade sobre estas.
export const LOGOS_PARCEIROS: Record<string, string> = {
  "Secretaria de Estado da Mulher e dos Direitos Humanos de Alagoas": "semudh-al",
  "Secretaria das Mulheres, da Juventude, da Igualdade Racial e dos Direitos Humanos do Rio Grande do Norte": "semjidh-rn",
  "Secretaria de Estado de Políticas para as Mulheres de Sergipe": "spm-se",
  "Secretaria de Estado das Mulheres do Piauí": "sempi-pi",
  "Secretaria da Mulher e da Diversidade Humana da Paraíba": "semdh-pb",
  "Mapa do Acolhimento": "mapa-do-acolhimento", "Instituto Natura": "natura", "OAK Foundation": "oak",
  "Rede de Mulheres Pescadoras da Costa dos Corais": "rede-pescadoras",
  "Rede de Jovens Protagonistas da Pesca Artesanal da Costa dos Corais": "jovens-pescadores",
  "Associação Internacional Maylê Sara Kalí": "amsk", "Instituto Avançado de Tecnologia e Inovação": "iati",
  "Instituto Diversus": "diversus", "Catálise Social": "catalise", "ICARE": "icare", "J-PAL": "j-pal",
  "Instituto de Estudos Socioeconômicos": "inesc", "Núcleo de Estudos e Pesquisa sobre a Mulher (UFMG)": "nepem",
  "Universidade Federal de Alagoas": "ufal", "Faculdade Cesmac do Sertão": "cesmac",
  "Núcleo de Estudos sobre Diversidade e Educação no Sertão Alagoano": "nudes", "Grupo de Pesquisa Frida Kahlo": "frida-kahlo",
};
