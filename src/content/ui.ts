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
