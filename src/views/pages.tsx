import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getInstitucional, getProjects, getProject, getPosts, getPost, getResearch, getTeam, getCategories,
  pick, formatDate, fileUrl, blocksText, hasText, type Lang, type Block,
} from "@/lib/data";
import { t, href, ROTAS, ASSUNTOS } from "@/content/ui";
import type { Institucional } from "@/content/institucional";
import { Topo, Rodape, Faixa, Foto, Texto, CardProjeto, CardNoticia, CardPesquisa, Vazio, Modulo, LinhaViva, type Cor } from "@/components/ui";
import { FiltroProjetos, FormContato } from "@/components/client";
import { ContaAte } from "@/components/movimento";
import { Realce, FraseViva, FaixaParceiras, DepoimentosHome, DiagramaArticulacao, DiagramaObjetivos, Regua, NovaFase, Numeros, Depoimentos, EquipeLarga, LinhaDoTempo, Parcerias, NaMidia, AgendaLista } from "@/components/marca";

/* ---------- moldura ---------- */

async function Shell({ lang, path, children }: { lang: Lang; path: string; children: React.ReactNode }) {
  const inst = await getInstitucional();
  return (
    <>
      <Topo lang={lang} path={path} />
      <main id="conteudo">{children}</main>
      <Rodape lang={lang} inst={inst} />
    </>
  );
}

function Cabecalho({ titulo, lead }: { titulo: string; lead?: React.ReactNode }) {
  return (
    <section className="cab com-arte">
      <LinhaViva estatica className="cab-arte" />
      <div className="wrap">
        <h1 className="h1">{titulo}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}

const L = (v: { pt: string; en: string }, lang: Lang) => (lang === "en" ? v.en || v.pt : v.pt);

/* Peças de número: cada dado ocupa um módulo da faixa, alternando ∩ e ∪ como no manual. */
const PECAS: { forma: "arco" | "u"; cor: Cor }[] = [
  { forma: "arco", cor: "vermelho" }, { forma: "u", cor: "ouro" }, { forma: "arco", cor: "laranja" }, { forma: "u", cor: "petroleo" },
];
function Pecas({ itens }: { itens: { valor: string; rotulo: string }[] }) {
  return (
    <div className="pecas">
      {itens.map((it, i) => {
        const p = PECAS[i % PECAS.length];
        return (
          <div className={`peca ${p.forma} ${p.cor}`} key={i}>
            <div className="peca-forma">
              <Modulo forma={p.forma} cor={p.cor} linhas={false} />
              <b><ContaAte valor={it.valor} /></b>
            </div>
            {it.rotulo && <span>{it.rotulo}</span>}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- início ---------- */

export async function Inicio({ lang }: { lang: Lang }) {
  const [inst, projetos, posts, pesquisas, cats, team] = await Promise.all([
    getInstitucional(), getProjects(), getPosts(), getResearch(), getCategories(), getTeam(),
  ]);
  return (
    <Shell lang={lang} path="/">
      <Faixa tipo="fina" />
      <div className="home">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <h1 className="display">
                {L(inst.heroTitulo, lang)} <span className="ouro-txt" style={{ display: "block" }}>{L(inst.heroDestaque, lang)}</span>
              </h1>
              <p className="lead"><Realce texto={L(inst.heroTexto, lang)} /></p>
              <div className="btns">
                <Link className="btn ouro" href={href(lang, ROTAS.comoAtuamos)}>{t("conhecaTrabalho", lang)}</Link>
                <Link className="btn contorno" href={href(lang, ROTAS.contato)}>{t("faleConosco", lang)}</Link>
              </div>
            </div>
            <div className="hero-arte" aria-hidden="true">
              <LinhaViva />
            </div>
          </div>
        </section>

        <section className="band papel bio-frase">
          <div className="wrap">
            <p className="frase-viva"><FraseViva texto={L(inst.bioFrase, lang)} /></p>
          </div>
        </section>

        <NovaFase inst={inst} lang={lang} equipe={team.equipe} />

        <section className="band papel dado-sec">
          <div className="wrap dado">
            <div>
              <h2 className="h2">{L(inst.racaTitulo, lang)}</h2>
              <p className="lead"><Realce texto={L(inst.racaTexto, lang)} /></p>
            </div>
            <div className="dado-caixa">
              <div className="num"><ContaAte valor={inst.racaDadoValor} /></div>
              <p className="leg">{L(inst.racaDadoLegenda, lang)}</p>
              <p className="fonte">{L(inst.racaDadoFonte, lang)}</p>
            </div>
          </div>
        </section>

        <Numeros inst={inst} lang={lang} Pecas={Pecas} />

        <FaixaParceiras inst={inst} lang={lang} />

        <section className="band diag-band home-como">
          <div className="wrap">
            <div className="diag-top">
              <h2 className="h2">{t("articulacao", lang)}</h2>
              <p className="lead">{t("articulacaoLead", lang)}</p>
            </div>
            <DiagramaArticulacao lang={lang} />
            <div className="sec-top" style={{ marginTop: "clamp(32px, 5vw, 64px)", marginBottom: 24 }}>
              <h3 className="h3" style={{ margin: 0 }}>{t("comoAtuamos", lang)}</h3>
              <Link className="mais" href={href(lang, ROTAS.comoAtuamos)}>{t("verTodos", lang)}</Link>
            </div>
            <Eixos inst={inst} lang={lang} />
          </div>
        </section>

        <section className="band papel">
          <div className="wrap">
            <div className="sec-top">
              <h2 className="h2">{t("projetos", lang)}</h2>
              <Link className="mais" href={href(lang, ROTAS.projetos)}>{t("verTodos", lang)}</Link>
            </div>
            <div className="grade">
              {projetos.slice(0, 3).map((p) => <CardProjeto key={p._id} p={p} lang={lang} cats={cats} />)}
            </div>
          </div>
        </section>

        <DepoimentosHome inst={inst} lang={lang} />

        {posts.length > 0 && (
          <section className="band papel">
            <div className="wrap">
              <div className="sec-top">
                <h2 className="h2">{t("ultimasNoticias", lang)}</h2>
                <Link className="mais" href={href(lang, ROTAS.noticias)}>{t("verTodas", lang)}</Link>
              </div>
              <div className="trilho">
                {posts.slice(0, 12).map((p) => <CardNoticia key={p._id} p={p} lang={lang} />)}
              </div>
            </div>
          </section>
        )}

        {pesquisas.length > 0 && (
          <section className="band">
            <div className="wrap">
              <div className="sec-top">
                <h2 className="h2">{t("publicacoes", lang)}</h2>
                <Link className="mais" href={href(lang, ROTAS.pesquisa)}>{t("verTodas", lang)}</Link>
              </div>
              <div className="pesq">
                {pesquisas.slice(0, 4).map((r) => <CardPesquisa key={r._id} r={r} lang={lang} />)}
              </div>
            </div>
          </section>
        )}

        <Chamada lang={lang} inst={inst} />
      </div>
    </Shell>
  );
}

function Eixos({ inst, lang }: { inst: Institucional; lang: Lang }) {
  const pecas: { forma: "arco" | "u" | "canto"; cor: Cor }[] = [
    { forma: "arco", cor: "vermelho" }, { forma: "canto", cor: "ouro" }, { forma: "u", cor: "laranja" },
  ];
  return (
    <div className="eixos">
      {inst.eixos.map((e, i) => (
        <article className="eixo" key={i}>
          <Modulo className="n" {...pecas[i % 3]} />
          <h3 className="h3">{L(e.titulo, lang)}</h3>
          <p>{L(e.texto, lang)}</p>
        </article>
      ))}
    </div>
  );
}

function Chamada({ lang, inst }: { lang: Lang; inst: Institucional }) {
  return (
    <section className="assinatura">
      <Faixa tipo="topo" />
      <div className="wrap assinatura-grid">
        <div className="assinatura-txt">
          <h2 className="h2">{t("apoie", lang)}</h2>
          <p className="lead">{L(inst.apoieTexto, lang)}</p>
          <div className="btns">
            <Link className="btn ouro" href={href(lang, ROTAS.contato)}>{t("faleConosco", lang)}</Link>
          </div>
        </div>
      </div>
      <img className="assinatura-arte" src="/marca/grafismo-sobreposicao.svg" alt="" aria-hidden="true" />
    </section>
  );
}

/* ---------- quem somos ---------- */

export async function QuemSomos({ lang }: { lang: Lang }) {
  const [inst, team] = await Promise.all([getInstitucional(), getTeam()]);
  return (
    <Shell lang={lang} path={ROTAS.quemSomos}>
      <Faixa tipo="fina" />
      <Cabecalho titulo={t("quemSomos", lang)} lead={<Realce texto={L(inst.quemSomosIntro, lang)} />} />

      <NovaFase inst={inst} lang={lang} equipe={team.equipe} comLink={false} />

      <section className="band">
        <div className="wrap mv">
          <div className="mv-missao">
            <p className="mv-rot">{t("missao", lang)}</p>
            <p className="mv-txt"><Realce texto={L(inst.missao, lang)} /></p>
          </div>
          <div className="mv-visao">
            <p className="mv-rot">{t("visao", lang)}</p>
            <p className="mv-txt"><Realce texto={L(inst.visao, lang)} /></p>
          </div>
        </div>
      </section>

      <section className="band papel">
        <div className="wrap">
          <h2 className="h2">{t("objetivos", lang)}</h2>
          <DiagramaObjetivos inst={inst} lang={lang} />
        </div>
      </section>

      {team.equipe.length > 0 && (
        <section className="band" id="equipe">
          <div className="wrap">
            <h2 className="h2">{t("equipe", lang)}</h2>
            <EquipeLarga equipe={team.equipe} lang={lang} />
          </div>
        </section>
      )}

      {team.conselho.length > 0 && (
        <section className="band tight">
          <div className="wrap">
            <h2 className="h2">{t("conselho", lang)}</h2>
            <div className="pessoas conselho">
              {team.conselho.map((m) => (
                <article className="pessoa" key={m._id}>
                  <Foto img={m.image} alt={m.name} w={600} natural />
                  <div>
                    <h3>{m.name}</h3>
                    <p className="cargo">{pick(lang, m.role, m.roleEng)}</p>
                    {m.bio && <p>{pick(lang, m.bio, m.bioEng)}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band papel">
        <div className="wrap">
          <h2 className="h2">{t("marcos", lang)}</h2>
          <LinhaDoTempo inst={inst} lang={lang} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="h2">{t("parcerias", lang)}</h2>
          <Parcerias inst={inst} lang={lang} />
        </div>
      </section>
    </Shell>
  );
}

/* ---------- como atuamos ---------- */

export async function ComoAtuamos({ lang }: { lang: Lang }) {
  const inst = await getInstitucional();
  const pecas: { forma: "arco" | "u" | "canto"; cor: Cor }[] = [
    { forma: "arco", cor: "vermelho" }, { forma: "canto", cor: "ouro" }, { forma: "u", cor: "laranja" }, { forma: "arco", cor: "petroleo" },
  ];
  return (
    <Shell lang={lang} path={ROTAS.comoAtuamos}>
      <Faixa tipo="fina" />
      <Cabecalho titulo={t("comoAtuamos", lang)} lead={<Realce texto={L(inst.comoAtuamosIntro, lang)} />} />
      <section className="band tight diag-band">
        <div className="wrap">
          <div className="diag-top">
            <h2 className="h2">{t("articulacao", lang)}</h2>
            <p className="lead">{t("articulacaoLead", lang)}</p>
          </div>
          <DiagramaArticulacao lang={lang} />
        </div>
      </section>
      <section className="band tight"><div className="wrap"><Eixos inst={inst} lang={lang} /></div></section>
      <section className="band papel">
        <div className="wrap">
          <h2 className="h2">{t("porQue", lang)}</h2>
          <div className="porque">
            {inst.porQue.map((e, i) => (
              <article key={i}>
                <Modulo {...pecas[i % pecas.length]} />
                <h3 className="h3">{L(e.titulo, lang)}</h3>
                <p>{L(e.texto, lang)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="h2">{L(inst.apostaTitulo, lang)}</h2>
          <p className="aposta-frase"><Realce texto={L(inst.apostaTexto, lang)} /></p>
          <div className="compromissos">
            {inst.compromissos.map((e, i) => (
              <article key={i}>
                <Modulo {...pecas[(i + 1) % pecas.length]} />
                <h3 className="h3">{L(e.titulo, lang)}</h3>
                <p>{L(e.texto, lang)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="band papel">
        <div className="wrap">
          <h2 className="h2">{L(inst.instrumentosTitulo, lang)}</h2>
          <p className="lead">{L(inst.instrumentosTexto, lang)}</p>
          <ol className="instrumentos">
            {inst.instrumentos.map((x, i) => (
              <li key={i}>
                <span className="ano">{x.ano}</span>
                <div>
                  <h3 className="h3">{L(x.titulo, lang)}</h3>
                  <p>{L(x.texto, lang)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band">
        <div className="wrap duas metodo">
          <div>
            <h2 className="h2">{L(inst.metodoTitulo, lang)}</h2>
            <p className="lead">{L(inst.metodoTexto, lang)}</p>
          </div>
          <div className="arte-modulos" aria-hidden="true"><img src="/marca/grafismo-modulos.svg" alt="" /></div>
        </div>
      </section>
      <section className="band vermelho">
        <div className="wrap regua-grid">
          <div>
            <h2 className="h2">{t("regua", lang)}</h2>
            <p className="lead">{L(inst.reguaTexto, lang)}</p>
          </div>
          <Regua inst={inst} lang={lang} />
        </div>
      </section>
      <Depoimentos inst={inst} lang={lang} />
      <Chamada lang={lang} inst={inst} />
    </Shell>
  );
}

/* ---------- projetos ---------- */

export async function Projetos({ lang }: { lang: Lang }) {
  const [projetos, cats] = await Promise.all([getProjects(), getCategories()]);
  const filtros = cats
    .filter((c) => ["inovacao-em-governos-para-justica-de-genero-e-raca", "justica-climatica-e-de-genero"].includes(c.slug?.current || ""))
    .map((c) => ({ id: c._id, nome: lang === "en" ? c.titleEn || c.title : c.title }));
  const itens = projetos.map((p) => ({ cats: (p.category || []).map((r) => r._ref), node: <CardProjeto p={p} lang={lang} cats={cats} /> , id: p._id }));
  return (
    <Shell lang={lang} path={ROTAS.projetos}>
      <Faixa tipo="fina" />
      <Cabecalho titulo={t("projetos", lang)} />
      <section className="band tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {itens.length ? <FiltroProjetos todos={t("todos", lang)} filtros={filtros} itens={itens} /> : <Vazio lang={lang} />}
        </div>
      </section>
    </Shell>
  );
}

// Divide "Ações do projeto" em cards: cada título H4 abre um card novo.
function cardsDeAcoes(blocks: Block[] = []) {
  const cards: { titulo: string; corpo: Block[] }[] = [];
  for (const b of blocks) {
    if (b._type === "block" && b.style === "h4") {
      cards.push({ titulo: (b.children || []).map((c: any) => c.text).join(""), corpo: [] });
    } else if (cards.length) {
      cards[cards.length - 1].corpo.push(b);
    } else {
      cards.push({ titulo: "", corpo: [b] });
    }
  }
  return cards.filter((c) => c.titulo || hasText(c.corpo));
}

export async function ProjetoDetalhe({ lang, slug }: { lang: Lang; slug: string }) {
  const p = await getProject(slug);
  if (!p) notFound();
  const acoes = cardsDeAcoes(pick(lang, p.actionsPt, p.actionsEng));
  const impactos = (pick(lang, p.impactPt, p.impactEng) || []).map((s) => {
    const i = s.trim().indexOf(" ");
    return i < 0 ? { v: s.trim(), l: "" } : { v: s.trim().slice(0, i), l: s.trim().slice(i + 1) };
  });
  return (
    <Shell lang={lang} path={`${ROTAS.projetos}/${slug}`}>
      <section className="cab">
        <div className="wrap">
          <Link className="voltar" href={href(lang, ROTAS.projetos)}>{t("voltarProjetos", lang)}</Link>
          <h1 className="h1">{pick(lang, p.title, p.titleEng)}</h1>
          <Foto img={p.image} className="proj-hero" w={1800} natural prioridade />
        </div>
      </section>
      <section className="band tight" style={{ paddingTop: 0 }}>
        <div className="wrap duas">
          <Texto blocks={pick(lang, p.contextPt, p.contextEng)} className="prose lead" />
          {hasText(pick(lang, p.procedurePt, p.procedureEng)) && (
            <div>
              <h2 className="h3 ouro-txt">{t("nossasAcoes", lang)}</h2>
              <Texto blocks={pick(lang, p.procedurePt, p.procedureEng)} />
            </div>
          )}
        </div>
      </section>
      {acoes.length > 0 && (
        <section className="band vermelho">
          <div className="wrap">
            <h2 className="h2">{t("acoes", lang)}</h2>
            <div className="acoes">
              {acoes.map((a, i) => (
                <div className="acao" key={i}>
                  {a.titulo && <h3>{a.titulo}</h3>}
                  <Texto blocks={a.corpo} className="" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {(p.imageExtra1 || p.imageExtra2) && (
        <section className="band tight">
          <div className="wrap galeria">
            {p.imageExtra1 && <Foto img={p.imageExtra1} natural w={1000} />}
            {p.imageExtra2 && <Foto img={p.imageExtra2} natural w={1000} />}
          </div>
        </section>
      )}
      {impactos.length > 0 && (
        <section className="band">
          <div className="wrap">
            <h2 className="h2">{t("impacto", lang)}</h2>
            <Pecas itens={impactos.map((m) => ({ valor: m.v, rotulo: m.l }))} />
          </div>
        </section>
      )}
    </Shell>
  );
}

/* ---------- notícias ---------- */

export async function Noticias({ lang }: { lang: Lang }) {
  const [posts, inst] = await Promise.all([getPosts(), getInstitucional()]);
  return (
    <Shell lang={lang} path={ROTAS.noticias}>
      <Faixa tipo="fina" />
      <Cabecalho titulo={t("noticias", lang)} />
      <section className="band tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {posts.length ? <div className="grade">{posts.map((p) => <CardNoticia key={p._id} p={p} lang={lang} />)}</div> : <Vazio lang={lang} />}
        </div>
      </section>
      <section className="band papel">
        <div className="wrap duas-midia">
          <div>
            <h2 className="h2">{t("naMidia", lang)}</h2>
            <NaMidia inst={inst} lang={lang} />
          </div>
          <div>
            <h2 className="h2">{t("agenda", lang)}</h2>
            <AgendaLista inst={inst} lang={lang} />
          </div>
        </div>
      </section>
    </Shell>
  );
}

export async function NoticiaDetalhe({ lang, slug }: { lang: Lang; slug: string }) {
  const p = await getPost(slug);
  if (!p) notFound();
  const sub = pick(lang, p.subtitle, p.subtitleEng);
  return (
    <Shell lang={lang} path={`${ROTAS.noticias}/${slug}`}>
      <article>
        <section className="cab">
          <div className="wrap" style={{ maxWidth: 980 }}>
            <Link className="voltar" href={href(lang, ROTAS.noticias)}>{t("voltarNoticias", lang)}</Link>
            <h1 className="h1" style={{ textTransform: "none", fontWeight: 800 }}>{pick(lang, p.title, p.titleEng)}</h1>
            {sub && <p className="lead">{sub}</p>}
            <div className="meta">
              <span>{formatDate(p.publishedAt, lang)}</span>
              {p.author && <span>{t("por", lang)} <b>{p.author}</b></span>}
            </div>
            {p.image && <Foto img={p.image} className="capa-noticia" natural w={1800} prioridade />}
          </div>
        </section>
        <section className="band tight" style={{ paddingTop: 0 }}>
          <div className="wrap" style={{ maxWidth: 980 }}>
            <Texto blocks={pick(lang, p.body, p.bodyEng)} />
          </div>
        </section>
      </article>
    </Shell>
  );
}

/* ---------- pesquisa ---------- */

export async function Pesquisa({ lang }: { lang: Lang }) {
  const pesquisas = await getResearch();
  const lead = lang === "en"
    ? "Assessments, guides and research that put race and gender at the centre of public management decisions."
    : "Diagnósticos, guias e pesquisas que colocam raça e gênero no centro das decisões da gestão pública.";
  return (
    <Shell lang={lang} path={ROTAS.pesquisa}>
      <Faixa tipo="fina" />
      <Cabecalho titulo={t("pesquisa", lang)} lead={lead} />
      <section className="band tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {pesquisas.length ? <div className="pesq">{pesquisas.map((r) => <CardPesquisa key={r._id} r={r} lang={lang} />)}</div> : <Vazio lang={lang} />}
        </div>
      </section>
    </Shell>
  );
}

/* ---------- contato e apoie ---------- */

function Canais({ inst, lang }: { inst: Institucional; lang: Lang }) {
  return (
    <div className="canais">
      {inst.email && <div className="canal"><div className="rot">{t("email", lang)}</div><a href={`mailto:${inst.email}`}>{inst.email}</a></div>}
      {inst.whatsapp && <div className="canal"><div className="rot">WhatsApp</div><a href={`https://wa.me/${inst.whatsapp}`}>+{inst.whatsapp}</a></div>}
      {inst.instagram && <div className="canal"><div className="rot">Instagram</div><a href={inst.instagram} target="_blank" rel="noopener noreferrer">@institutogeni</a></div>}
      {inst.linkedin && <div className="canal"><div className="rot">LinkedIn</div><a href={inst.linkedin} target="_blank" rel="noopener noreferrer">Instituto GENi</a></div>}
    </div>
  );
}

export async function Contato({ lang }: { lang: Lang }) {
  const inst = await getInstitucional();
  return (
    <Shell lang={lang} path={ROTAS.contato}>
      <Faixa tipo="fina" />
      <Cabecalho titulo={t("contato", lang)} />
      <section className="band tight" style={{ paddingTop: 0 }}>
        <div className="wrap duas">
          <Canais inst={inst} lang={lang} />
          <div>
            <h2 className="h3">{t("escreva", lang)}</h2>
            <FormContato
              email={inst.email}
              assuntos={ASSUNTOS.map((a) => a[lang])}
              rotulos={{ nome: t("nome", lang), assunto: t("assunto", lang), mensagem: t("mensagem", lang), enviar: t("enviar", lang) }}
            />
          </div>
        </div>
      </section>
    </Shell>
  );
}

export async function Apoie({ lang }: { lang: Lang }) {
  const inst = await getInstitucional();
  return (
    <Shell lang={lang} path={ROTAS.apoie}>
      <Faixa tipo="fina" />
      <Cabecalho titulo={t("apoie", lang)} lead={L(inst.apoieTexto, lang)} />
      <section className="band tight" style={{ paddingTop: 0 }}>
        <div className="wrap duas">
          <Canais inst={inst} lang={lang} />
          <div className="arte-modulos" aria-hidden="true"><img src="/marca/grafismo-modulos.svg" alt="" /></div>
        </div>
      </section>
    </Shell>
  );
}

/* ---------- transparência ---------- */

// Datas "AAAA-MM-DD" viram texto por extenso sem sofrer deslocamento de fuso.
const dataExtenso = (iso: string, lang: Lang) =>
  new Date(`${iso}T12:00:00-03:00`).toLocaleDateString(lang === "en" ? "en-GB" : "pt-BR", {
    day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo",
  });

export async function Transparencia({ lang }: { lang: Lang }) {
  const inst = await getInstitucional();
  const docs = inst.transpDocumentos.map((d) => ({ ...d, link: d.url?.trim() || fileUrl(d.arquivo) || "" }));
  const destaques = docs.filter((d) => d.capaUrl && d.link);
  const demais = docs.filter((d) => !(d.capaUrl && d.link));
  const formas: { forma: "arco" | "u" | "canto"; cor: Cor }[] = [
    { forma: "arco", cor: "vermelho" }, { forma: "canto", cor: "ouro" },
  ];
  return (
    <Shell lang={lang} path={ROTAS.transparencia}>
      <Faixa tipo="fina" />
      <Cabecalho titulo={t("transparencia", lang)} lead={<span className="lead-longo">{L(inst.transpIntro, lang)}</span>} />

      <section className="band tight transp-sec">
        <div className="wrap transp">
          <h2 className="h3">{t("tpEmendas", lang)}</h2>
          <p className="transp-texto">{L(inst.transpEmendas, lang)}</p>
        </div>
      </section>

      <section className="band tight papel transp-sec">
        <div className="wrap transp">
          <h2 className="h3">{t("tpParcerias", lang)}</h2>
          <div>
            <p className="transp-texto">{L(inst.transpParceriasIntro, lang)}</p>
            <div className="acordos">
              {inst.transpParcerias.map((a, i) => (
                <article className="acordo" key={i}>
                  <h3 className="h3">{a.orgao}</h3>
                  <p className="instr">{L(a.instrumento, lang)}</p>
                  <dl>
                    {a.assinatura && (<><dt>{t("tpAssinatura", lang)}</dt><dd>{dataExtenso(a.assinatura, lang)}</dd></>)}
                    <dt>{t("tpObjeto", lang)}</dt><dd>{L(a.objeto, lang)}</dd>
                    {a.vigencia && (<><dt>{t("tpVigencia", lang)}</dt><dd>{L(a.vigencia, lang)}</dd></>)}
                    {a.recursos && (<><dt>{t("tpRecursos", lang)}</dt><dd>{L(a.recursos, lang)}</dd></>)}
                    {a.situacao && (<><dt>{t("tpSituacao", lang)}</dt><dd>{L(a.situacao, lang)}</dd></>)}
                  </dl>
                  {a.url && <a className="btn contorno" href={a.url.replace(/\s+/g, "")} target="_blank" rel="noopener noreferrer">{t("tpIntegra", lang)}</a>}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band tight transp-sec">
        <div className="wrap transp">
          <h2 className="h3">{t("tpDocumentos", lang)}</h2>
          <div>
            {destaques.map((d, i) => (
              <article className="doc-destaque" key={i}>
                <img src={d.capaUrl} alt="" loading="lazy" width={180} />
                <div>
                  <h3 className="h3">{L(d.titulo, lang)}</h3>
                  {d.descricao && <p>{L(d.descricao, lang)}</p>}
                  {d.detalhe && <p className="muted">{L(d.detalhe, lang)}</p>}
                  <a className="btn ouro" href={d.link} target="_blank" rel="noopener noreferrer">{t("tpAbrir", lang)}</a>
                </div>
              </article>
            ))}
            <ul className="docs-lista">
              {demais.map((d, i) => (
                <li key={i}>
                  <div className="doc-info">
                    <span>{L(d.titulo, lang)}</span>
                    {d.descricao && <small>{L(d.descricao, lang)}</small>}
                    {d.detalhe && <small>{L(d.detalhe, lang)}</small>}
                  </div>
                  {d.link
                    ? <a className="btn contorno" href={d.link} target="_blank" rel="noopener noreferrer">{t("tpAbrir", lang)}</a>
                    : <span className="pilula">{t("emBreve", lang)}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band tight papel transp-sec">
        <div className="wrap transp">
          <h2 className="h3">{t("tpDiretoria", lang)}</h2>
          <ul className="diretoria">
            {inst.transpDiretoria.map((d, i) => (
              <li key={i}>
                <Modulo {...formas[i % formas.length]} />
                <b>{d.nome}</b>
                <span>{L(d.cargo, lang)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band tight transp-sec">
        <div className="wrap transp">
          <h2 className="h3">{t("tpContato", lang)}</h2>
          <div>
            <p className="transp-texto"><a href={`mailto:${inst.transpContato}`}>{inst.transpContato}</a></p>
            <p className="muted transp-data">{t("tpAtualizado", lang)}: {dataExtenso(inst.transpAtualizadoEm, lang)}</p>
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function NaoEncontrado({ lang = "pt" as Lang }) {
  return (
    <>
      <Topo lang={lang} path="/404" />
      <main id="conteudo">
        <Faixa tipo="topo" />
        <Cabecalho titulo={t("naoEncontrado", lang)} />
        <section className="band tight"><div className="wrap"><Link className="btn ouro" href={href(lang, "/")}>{t("inicio", lang)}</Link></div></section>
      </main>
    </>
  );
}

export { blocksText };
