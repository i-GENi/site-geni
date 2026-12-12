// Esquemas do Sanity Studio do GENi.
// Os nomes dos campos são os mesmos que o site anterior já usava, para que
// todo o conteúdo existente (notícias, projetos, pesquisas, equipe, KPIs e
// categorias) continue editável sem migração. O tipo "institucional" é novo:
// guarda os textos fixos do site (missão, visão, home, etc.).

import { defineArrayMember, defineField, defineType } from "sanity";

const corpo = (name: string, title: string, extra: object = {}) =>
  defineField({
    name,
    title,
    type: "array",
    of: [defineArrayMember({ type: "block" }), defineArrayMember({ type: "image" })],
    ...extra,
  });

const imagem = (name: string, title: string, description?: string, required = false) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    description,
    validation: required ? (r) => r.required() : undefined,
  });

const bilingue = defineType({
  name: "textoBilingue",
  title: "Texto bilíngue",
  type: "object",
  fields: [
    defineField({ name: "pt", title: "Português", type: "text", rows: 3 }),
    defineField({ name: "en", title: "Inglês (opcional)", type: "text", rows: 3 }),
  ],
  options: { collapsible: false },
});

const category = defineType({
  name: "category",
  title: "Categoria",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      description:
        "Não altere os slugs existentes: os filtros de Projetos dependem de 'inovacao-em-governos-para-justica-de-genero-e-raca' e 'justica-climatica-e-de-genero'; a página Quem somos depende de 'equipe' e 'conselho'.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", title: "Descrição (uso interno)", type: "text", rows: 2 }),
    defineField({ name: "color", title: "Cor (não aparece no site)", type: "string" }),
  ],
});

const kpi = defineType({
  name: "kpi",
  title: "KPI",
  type: "document",
  description: "Números de impacto exibidos na página inicial.",
  fields: [
    defineField({ name: "title", title: "Título (nome interno)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "value", title: "Valor", type: "string", description: "Ex.: +1500, 260, 95%", validation: (r) => r.required() }),
    defineField({ name: "label", title: "Legenda em PT", type: "text", rows: 2 }),
    defineField({ name: "labelEng", title: "Legenda em EN", type: "text", rows: 2 }),
  ],
  preview: { select: { title: "value", subtitle: "label" } },
});

const post = defineType({
  name: "post",
  title: "Notícias",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título em PT", type: "string", validation: (r) => r.required() }),
    defineField({ name: "titleEng", title: "Título em EN", type: "string" }),
    defineField({ name: "subtitle", title: "Subtítulo em PT", type: "string" }),
    defineField({ name: "subtitleEng", title: "Subtítulo em EN", type: "string" }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      description: "Endereço da notícia. Depois de publicada, evite alterar.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "categories", title: "Categorias", type: "array", of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })] }),
    defineField({ name: "publishedAt", title: "Publicado em", type: "datetime", validation: (r) => r.required() }),
    imagem("image", "Imagem de capa", "Prefira foto horizontal, com 1200 px ou mais de largura."),
    imagem("avatar", "Avatar da autora"),
    defineField({ name: "author", title: "Autora / fonte", type: "string" }),
    corpo("body", "Corpo do post em PT"),
    corpo("bodyEng", "Corpo do post em EN"),
  ],
  orderings: [{ title: "Mais recentes", name: "recentes", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "publishedAt", media: "image" } },
});

const project = defineType({
  name: "project",
  title: "Projetos",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título em PT", type: "string", validation: (r) => r.required() }),
    defineField({ name: "titleEng", title: "Título em EN", type: "string" }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      description: "Endereço do projeto. Depois de divulgado, evite alterar.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "publishedAt", title: "Publicado em", type: "datetime", validation: (r) => r.required() }),
    imagem("image", "Imagem principal", "Capa do card e topo da página. Prefira 1640×820 px ou maior, horizontal.", true),
    imagem("imageExtra1", "Imagem extra 1"),
    imagem("imageExtra2", "Imagem extra 2"),
    defineField({
      name: "category",
      title: "Categoria",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
      validation: (r) => r.required().min(1),
      description: "Escolha uma: 'Inovação em governos para justiça de gênero e raça' ou 'Justiça climática e de gênero'.",
    }),
    corpo("contextPt", "Contexto do projeto em PT", { validation: (r: any) => r.required() }),
    corpo("contextEng", "Contexto do projeto em EN"),
    corpo("procedurePt", "Nossas ações em PT"),
    corpo("procedureEng", "Nossas ações em EN"),
    corpo("actionsPt", "Ações do projeto em PT", { description: "Cada subtítulo H4 abre um novo card; escreva os parágrafos abaixo dele." }),
    corpo("actionsEng", "Ações do projeto em EN"),
    defineField({
      name: "impactPt",
      title: "Impactos em PT",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Um item por número. O texto é dividido no primeiro espaço: '3500 pessoas alcançadas' vira valor 3500 e legenda 'pessoas alcançadas'.",
    }),
    defineField({ name: "impactEng", title: "Impactos em EN", type: "array", of: [defineArrayMember({ type: "string" })] }),
  ],
  orderings: [{ title: "Mais recentes", name: "recentes", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", media: "image" } },
});

const research = defineType({
  name: "research",
  title: "Pesquisa e Conhecimento",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título em PT", type: "string", validation: (r) => r.required() }),
    defineField({ name: "titleEng", title: "Título em EN", type: "string", validation: (r) => r.required() }),
    defineField({ name: "href", title: "Link para a publicação", type: "url", description: "Endereço aberto pelo botão 'Acessar'." }),
    defineField({ name: "publishedAt", title: "Publicado em", type: "datetime", validation: (r) => r.required() }),
    imagem("image", "Capa", "Miniatura vertical, de preferência 3:4."),
    corpo("body", "Descrição em PT"),
    corpo("bodyEng", "Descrição em EN"),
  ],
  orderings: [{ title: "Mais recentes", name: "recentes", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", media: "image" } },
});

const team = defineType({
  name: "team",
  title: "Equipe",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nome", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Função", type: "string", validation: (r) => r.required() }),
    defineField({ name: "roleEng", title: "Função em EN", type: "string" }),
    defineField({ name: "function", title: "Função (campo antigo)", type: "string", hidden: ({ value }) => !value }),
    defineField({ name: "bio", title: "Bio", type: "text", rows: 5 }),
    defineField({ name: "bioEng", title: "Bio em EN", type: "text", rows: 5 }),
    imagem("image", "Foto", "Foto vertical ou quadrada, com o rosto bem visível."),
    defineField({
      name: "category",
      title: "Categoria",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
      description: "Escolha 'Equipe' ou 'Conselho'. Sem categoria, a pessoa não aparece no site.",
      validation: (r) => r.required().min(1),
    }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "image" } },
});

const T = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: "textoBilingue", description });

const institucional = defineType({
  name: "institucional",
  title: "Textos institucionais",
  type: "document",
  description: "Textos fixos do site. Campo vazio = o site usa o texto padrão.",
  groups: [
    { name: "home", title: "Página inicial", default: true },
    { name: "quem", title: "Quem somos" },
    { name: "como", title: "Como atuamos" },
    { name: "contato", title: "Contato e apoio" },
  ],
  fields: [
    { ...T("heroTitulo", "Título principal (parte em branco)"), group: "home" },
    { ...T("heroDestaque", "Título principal (parte em ouro)"), group: "home" },
    { ...T("heroTexto", "Texto de abertura"), group: "home" },
    { ...T("racaTitulo", "Título da seção sobre raça"), group: "home" },
    { ...T("racaTexto", "Texto da seção sobre raça"), group: "home" },
    { ...defineField({ name: "racaDadoValor", title: "Dado em destaque (número)", type: "string" }), group: "home" },
    { ...T("racaDadoLegenda", "Legenda do dado"), group: "home" },
    { ...T("racaDadoFonte", "Fonte do dado"), group: "home" },
    { ...T("quemSomosIntro", "Apresentação"), group: "quem" },
    { ...T("missao", "Missão"), group: "quem" },
    { ...T("visao", "Visão"), group: "quem" },
    { ...defineField({ name: "objetivos", title: "Objetivos", type: "array", of: [defineArrayMember({ type: "textoBilingue" })] }), group: "quem" },
    {
      ...defineField({
        name: "marcos",
        title: "Nossos marcos",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            name: "marco",
            fields: [
              defineField({ name: "ano", title: "Ano", type: "string" }),
              defineField({ name: "texto", title: "Texto", type: "textoBilingue" }),
            ],
            preview: { select: { title: "ano", subtitle: "texto.pt" } },
          }),
        ],
      }),
      group: "quem",
    },
    { ...defineField({ name: "parceiros", title: "Parcerias", type: "array", of: [defineArrayMember({ type: "string" })] }), group: "quem" },
    { ...T("comoAtuamosIntro", "Introdução"), group: "como" },
    {
      ...defineField({
        name: "eixos",
        title: "Eixos de atuação",
        type: "array",
        of: [
          defineArrayMember({
            type: "object",
            name: "eixo",
            fields: [
              defineField({ name: "titulo", title: "Título", type: "textoBilingue" }),
              defineField({ name: "texto", title: "Texto", type: "textoBilingue" }),
            ],
            preview: { select: { title: "titulo.pt", subtitle: "texto.pt" } },
          }),
        ],
      }),
      group: "como",
    },
    { ...T("metodoTitulo", "Título do método"), group: "como" },
    { ...T("metodoTexto", "Texto do método"), group: "como" },
    { ...T("reguaTexto", "Régua de Maturidade"), group: "como" },
    { ...T("apoieTexto", "Texto da página Apoie"), group: "contato" },
    { ...defineField({ name: "email", title: "E-mail de contato", type: "string" }), group: "contato" },
    { ...defineField({ name: "whatsapp", title: "WhatsApp (só números, com DDI)", type: "string", description: "Ex.: 5531999999999. Deixe vazio para não exibir." }), group: "contato" },
    { ...defineField({ name: "instagram", title: "Instagram (link)", type: "url" }), group: "contato" },
    { ...defineField({ name: "linkedin", title: "LinkedIn (link)", type: "url" }), group: "contato" },
  ],
  preview: { prepare: () => ({ title: "Textos institucionais" }) },
});

export const schemaTypes = [bilingue, institucional, post, project, research, team, kpi, category];
