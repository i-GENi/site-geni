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

const DICA = "Para destacar um trecho, coloque-o entre *asteriscos*.";
const T = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: "textoBilingue", description });
const lista = (name: string, title: string, membro: string, campos: any[], prev: Record<string, string>) =>
  defineField({
    name, title, type: "array",
    of: [defineArrayMember({ type: "object", name: membro, fields: campos, preview: { select: prev } })],
  });

const institucional = defineType({
  name: "institucional",
  title: "Textos institucionais",
  type: "document",
  description: "Textos fixos do site. Campo vazio = o site usa o texto padrão.",
  groups: [
    { name: "home", title: "Página inicial", default: true },
    { name: "numeros", title: "Números e depoimentos" },
    { name: "quem", title: "Quem somos" },
    { name: "como", title: "Como atuamos" },
    { name: "midia", title: "Mídia e agenda" },
    { name: "transparencia", title: "Transparência" },
    { name: "contato", title: "Contato e apoio" },
  ],
  fields: [
    { ...T("heroTitulo", "Título principal (parte em branco)"), group: "home" },
    { ...T("heroDestaque", "Título principal (parte em ouro)"), group: "home" },
    { ...T("heroTexto", "Texto de abertura", DICA), group: "home" },
    { ...T("bioFrase", "Frase de apresentação (faixa vermelha e bio)", DICA), group: "home" },
    { ...T("racaTitulo", "Título da seção sobre raça"), group: "home" },
    { ...T("racaTexto", "Texto da seção sobre raça", DICA), group: "home" },
    { ...defineField({ name: "racaDadoValor", title: "Dado em destaque (número)", type: "string" }), group: "home" },
    { ...T("racaDadoLegenda", "Legenda do dado"), group: "home" },
    { ...T("racaDadoFonte", "Fonte do dado"), group: "home" },
    { ...T("novaFaseTitulo", "Nova fase: título"), group: "home" },
    { ...T("novaFaseTexto", "Nova fase: texto", DICA), group: "home" },
    { ...lista("numerosPrincipais", "Números em destaque (4)", "numeroDestaque", [
      defineField({ name: "valor", title: "Número", type: "string" }),
      defineField({ name: "rotulo", title: "O que o número mede", type: "textoBilingue" }),
    ], { title: "valor", subtitle: "rotulo.pt" }), group: "numeros" },
    { ...lista("numeros", "Outros números", "numero", [
      defineField({ name: "valor", title: "Número", type: "string" }),
      defineField({ name: "rotulo", title: "O que o número mede", type: "textoBilingue" }),
    ], { title: "valor", subtitle: "rotulo.pt" }), group: "numeros" },
    { ...lista("depoimentos", "Depoimentos", "depoimento", [
      defineField({ name: "texto", title: "Depoimento", type: "textoBilingue" }),
      defineField({ name: "nome", title: "Nome", type: "string" }),
      defineField({ name: "cargo", title: "Cargo / organização", type: "textoBilingue" }),
    ], { title: "nome", subtitle: "texto.pt" }), group: "numeros" },
    { ...T("quemSomosIntro", "Apresentação", DICA), group: "quem" },
    { ...T("missao", "Missão", DICA), group: "quem" },
    { ...T("visao", "Visão", DICA), group: "quem" },
    { ...defineField({ name: "objetivos", title: "Objetivos", type: "array", of: [defineArrayMember({ type: "textoBilingue" })] }), group: "quem" },
    {
      ...defineField({
        name: "marcos",
        title: "Nossos marcos (versão antiga)",
        hidden: true,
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
    { ...lista("linhaDoTempo", "Nossos marcos", "passo", [
      defineField({ name: "ano", title: "Ano", type: "string" }),
      defineField({ name: "titulo", title: "Título", type: "textoBilingue" }),
      defineField({ name: "texto", title: "Texto", type: "textoBilingue" }),
    ], { title: "ano", subtitle: "titulo.pt" }), group: "quem" },
    { ...defineField({ name: "parceiros", title: "Parcerias (versão antiga)", type: "array", hidden: true, of: [defineArrayMember({ type: "string" })] }), group: "quem" },
    { ...defineField({
      name: "parcerias", title: "Parcerias", type: "array",
      description: "Grupos de parceiras. Em cada parceira, envie o logo (PNG ou SVG, fundo transparente) para ele aparecer no site.",
      of: [defineArrayMember({ type: "object", name: "grupoParceiras", fields: [
        defineField({ name: "grupo", title: "Nome do grupo", type: "textoBilingue" }),
        lista("itens", "Parceiras", "parceira", [
          defineField({ name: "nome", title: "Nome", type: "string" }),
          defineField({ name: "sigla", title: "Sigla (opcional)", type: "string" }),
          defineField({ name: "url", title: "Site (opcional)", type: "url" }),
          defineField({ name: "logo", title: "Logo", type: "image" }),
        ], { title: "nome", subtitle: "sigla", media: "logo" }),
      ], preview: { select: { title: "grupo.pt" } } })],
    }), group: "quem" },
    { ...T("comoAtuamosIntro", "Introdução", DICA), group: "como" },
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
    { ...defineField({ name: "reguaEixos", title: "Dimensões da Régua", type: "array", of: [defineArrayMember({ type: "textoBilingue" })] }), group: "como" },
    { ...T("apostaTitulo", "A aposta: título"), group: "como" },
    { ...T("apostaTexto", "A aposta: frase central"), group: "como" },
    { ...lista("compromissos", "A aposta: três compromissos", "compromisso", [
      defineField({ name: "titulo", title: "Título", type: "textoBilingue" }),
      defineField({ name: "texto", title: "Texto", type: "textoBilingue" }),
    ], { title: "titulo.pt", subtitle: "texto.pt" }), group: "como" },
    { ...T("instrumentosTitulo", "Instrumentos: título"), group: "como" },
    { ...T("instrumentosTexto", "Instrumentos: texto de apoio"), group: "como" },
    { ...lista("instrumentos", "Planos e políticas desenvolvidos com apoio do GENi", "instrumento", [
      defineField({ name: "ano", title: "Ano", type: "string" }),
      defineField({ name: "titulo", title: "Nome do plano ou política", type: "textoBilingue" }),
      defineField({ name: "texto", title: "Descrição curta", type: "textoBilingue" }),
    ], { title: "titulo.pt", subtitle: "ano" }), group: "como" },
    { ...lista("porQue", "Por que política pública", "porqueItem", [
      defineField({ name: "titulo", title: "Título", type: "textoBilingue" }),
      defineField({ name: "texto", title: "Texto", type: "textoBilingue" }),
    ], { title: "titulo.pt", subtitle: "texto.pt" }), group: "como" },
    { ...lista("naMidia", "GENi na mídia", "materia", [
      defineField({ name: "data", title: "Data", type: "date" }),
      defineField({ name: "veiculo", title: "Veículo", type: "string" }),
      defineField({ name: "titulo", title: "Título da matéria", type: "string" }),
      defineField({ name: "url", title: "Link", type: "url" }),
    ], { title: "titulo", subtitle: "veiculo" }), group: "midia" },
    { ...lista("agenda", "GENi no Brasil e no mundo", "evento", [
      defineField({ name: "quando", title: "Quando (ex.: mai. 2025)", type: "string" }),
      defineField({ name: "titulo", title: "Evento", type: "string" }),
      defineField({ name: "local", title: "Local", type: "string" }),
      defineField({ name: "texto", title: "O que fizemos", type: "textoBilingue" }),
    ], { title: "titulo", subtitle: "quando" }), group: "midia" },
    { ...T("transpIntro", "Transparência: texto de abertura"), group: "transparencia" },
    { ...T("transpEmendas", "Transparência: emendas parlamentares"), group: "transparencia" },
    { ...T("transpParceriasIntro", "Transparência: texto sobre as parcerias"), group: "transparencia" },
    { ...lista("transpParcerias", "Transparência: parcerias com a administração pública (uma por instrumento)", "parceriaPublica", [
      defineField({ name: "orgao", title: "Órgão parceiro", type: "string" }),
      defineField({ name: "instrumento", title: "Tipo e número do instrumento", type: "textoBilingue" }),
      defineField({ name: "assinatura", title: "Data de assinatura", type: "date" }),
      defineField({ name: "objeto", title: "Objeto", type: "textoBilingue" }),
      defineField({ name: "vigencia", title: "Vigência", type: "textoBilingue" }),
      defineField({ name: "recursos", title: "Valor total e valores liberados", type: "textoBilingue" }),
      defineField({ name: "situacao", title: "Situação (ex.: em vigor, encerrado, em renovação)", type: "textoBilingue" }),
      defineField({ name: "url", title: "Link do instrumento ou do extrato no Diário Oficial (opcional)", type: "url" }),
    ], { title: "orgao", subtitle: "instrumento.pt" }), group: "transparencia" },
    { ...lista("transpDocumentos", "Transparência: documentos institucionais", "documento", [
      defineField({ name: "titulo", title: "Nome do documento", type: "textoBilingue" }),
      defineField({ name: "descricao", title: "Descrição (opcional)", type: "textoBilingue" }),
      defineField({ name: "detalhe", title: "Detalhe (ex.: PDF · 12 páginas)", type: "textoBilingue" }),
      defineField({ name: "arquivo", title: "Arquivo (envie o PDF aqui)", type: "file" }),
      defineField({ name: "url", title: "Ou link (se o arquivo já estiver publicado em outro lugar)", type: "string" }),
      defineField({ name: "capaUrl", title: "Endereço da imagem de capa (opcional)", type: "string", hidden: true }),
    ], { title: "titulo.pt", subtitle: "detalhe.pt" }), group: "transparencia" },
    { ...lista("transpDiretoria", "Transparência: diretoria vigente", "dirigente", [
      defineField({ name: "nome", title: "Nome", type: "string" }),
      defineField({ name: "cargo", title: "Cargo", type: "textoBilingue" }),
    ], { title: "nome", subtitle: "cargo.pt" }), group: "transparencia" },
    { ...defineField({ name: "transpContato", title: "Transparência: e-mail para pedidos de informação", type: "string" }), group: "transparencia" },
    { ...defineField({ name: "transpAtualizadoEm", title: "Transparência: data da última atualização", type: "date", description: "Atualize sempre que alterar algo desta aba." }), group: "transparencia" },
    { ...T("apoieTexto", "Texto da página Apoie"), group: "contato" },
    { ...defineField({ name: "email", title: "E-mail de contato", type: "string" }), group: "contato" },
    { ...defineField({ name: "whatsapp", title: "WhatsApp (só números, com DDI)", type: "string", description: "Ex.: 5531999999999. Deixe vazio para não exibir." }), group: "contato" },
    { ...defineField({ name: "instagram", title: "Instagram (link)", type: "url" }), group: "contato" },
    { ...defineField({ name: "linkedin", title: "LinkedIn (link)", type: "url" }), group: "contato" },
  ],
  preview: { prepare: () => ({ title: "Textos institucionais" }) },
});

export const schemaTypes = [bilingue, institucional, post, project, research, team, kpi, category];
