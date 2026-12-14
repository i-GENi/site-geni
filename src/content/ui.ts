import type { Lang } from "@/lib/data";

// Rótulos fixos da interface (menus, botões, títulos de seção).
const UI = {
  inicio: { pt: "Início", en: "Home" },
  quemSomos: { pt: "Quem somos", en: "About us" },
  comoAtuamos: { pt: "Como atuamos", en: "How we work" },
  projetos: { pt: "Projetos", en: "Projects" },
  noticias: { pt: "Notícias", en: "News" },
  pesquisa: { pt: "Pesquisa & Conhecimento", en: "Research & Knowledge" },
  contato: { pt: "Contato", en: "Contact" },
  apoie: { pt: "Apoie", en: "Support us" },
  menu: { pt: "Menu", en: "Menu" },
  pular: { pt: "Pular para o conteúdo", en: "Skip to content" },
  conhecaTrabalho: { pt: "Conheça nosso trabalho", en: "See our work" },
  faleConosco: { pt: "Fale com a gente", en: "Get in touch" },
  impacto: { pt: "Impacto", en: "Impact" },
  verTodos: { pt: "Ver todos", en: "See all" },
  verTodas: { pt: "Ver todas", en: "See all" },
  ultimasNoticias: { pt: "Últimas notícias", en: "Latest news" },
  novaFase: { pt: "Nova fase", en: "A new phase" },
  conhecaEquipe: { pt: "Conheça a equipe", en: "Meet the team" },
  impactoNumeros: { pt: "Impacto em números", en: "Impact in numbers" },
  fonteRelatorio: { pt: "Detalhamento de 2024–2025: Relatório de Atividades do Instituto GENi.", en: "Breakdown for 2024–2025: Instituto GENi Activity Report." },
  depoimentos: { pt: "O que dizem as parceiras", en: "What our partners say" },
  articulacao: { pt: "Onde o GENi atua", en: "Where GENi works" },
  articulacaoLead: { pt: "Políticas públicas efetivas nascem do encontro entre Estado e sociedade civil. Nosso papel é provocar esse encontro e sustentá-lo.", en: "Effective public policy is born where the State and civil society meet. Our role is to make that meeting happen and keep it going." },
  caminhamosCom: { pt: "Quem caminha com a gente", en: "Who walks with us" },
  porQue: { pt: "Por que política pública", en: "Why public policy" },
  reguaDimensoes: { pt: "As sete dimensões analisadas", en: "The seven dimensions assessed" },
  naMidia: { pt: "GENi na mídia", en: "GENi in the media" },
  agenda: { pt: "GENi no Brasil e no mundo", en: "GENi in Brazil and the world" },
  lerMateria: { pt: "Ler matéria", en: "Read article" },
  nossasNoticias: { pt: "Nossas notícias", en: "Our news" },
  publicacoes: { pt: "Publicações", en: "Publications" },
  acessar: { pt: "Acessar", en: "Open" },
  emBreve: { pt: "Em breve", en: "Coming soon" },
  missao: { pt: "Missão", en: "Mission" },
  visao: { pt: "Visão", en: "Vision" },
  objetivos: { pt: "Objetivos", en: "Goals" },
  marcos: { pt: "Nossos marcos", en: "Milestones" },
  equipe: { pt: "Equipe", en: "Team" },
  conselho: { pt: "Conselho", en: "Advisory board" },
  parcerias: { pt: "Parcerias", en: "Partners" },
  nossasAcoes: { pt: "Nossas ações", en: "Our actions" },
  acoes: { pt: "Ações", en: "Actions" },
  todos: { pt: "Todos", en: "All" },
  voltarProjetos: { pt: "← Todos os projetos", en: "← All projects" },
  voltarNoticias: { pt: "← Todas as notícias", en: "← All news" },
  por: { pt: "Por", en: "By" },
  regua: { pt: "Régua de Maturidade", en: "Maturity Scale" },
  frase: { pt: "Gênero e raça no centro das políticas públicas", en: "Gender and race at the centre of public policy" },
  direitos: { pt: "Todos os direitos reservados.", en: "All rights reserved." },
  sobre: { pt: "Navegue", en: "Explore" },
  redes: { pt: "Redes e contato", en: "Social & contact" },
  escreva: { pt: "Escreva para a gente", en: "Write to us" },
  nome: { pt: "Seu nome", en: "Your name" },
  assunto: { pt: "Assunto", en: "Subject" },
  mensagem: { pt: "Mensagem", en: "Message" },
  enviar: { pt: "Abrir no meu e-mail", en: "Open in my email" },
  email: { pt: "E-mail", en: "Email" },
  semConteudo: { pt: "Nada publicado aqui ainda.", en: "Nothing published here yet." },
  naoEncontrado: { pt: "Página não encontrada", en: "Page not found" },
} as const;

export type UIKey = keyof typeof UI;
export const t = (k: UIKey, lang: Lang) => UI[k][lang];

export const ASSUNTOS = [
  { pt: "Parcerias institucionais", en: "Institutional partnerships" },
  { pt: "Projetos e programas", en: "Projects and programmes" },
  { pt: "Pesquisa e dados", en: "Research and data" },
  { pt: "Imprensa e mídias", en: "Press and media" },
  { pt: "Outros assuntos", en: "Other" },
];

// Caminhos das páginas (iguais aos do site anterior, para não quebrar links).
export const ROTAS = {
  inicio: "/",
  quemSomos: "/quem-somos",
  comoAtuamos: "/como-atuamos",
  projetos: "/projetos",
  noticias: "/noticias",
  pesquisa: "/pesquisa-e-conhecimento",
  contato: "/contato",
  apoie: "/apoie",
} as const;

export const href = (lang: Lang, path: string) => (lang === "en" ? (path === "/" ? "/en" : `/en${path}`) : path);
