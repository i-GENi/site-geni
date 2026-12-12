import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import {
  imageUrl, blocksText, formatDate, pick, categoriesOf,
  type Lang, type SanityImage, type Block, type Project, type Post, type Research, type Category,
} from "@/lib/data";
import { t, href, ROTAS, type UIKey } from "@/content/ui";
import type { Institucional } from "@/content/institucional";

/* ---------- marca ---------- */

export function Faixa({ tipo = "topo" }: { tipo?: "topo" | "base" | "fina" }) {
  return (
    <div className="faixa-borda" aria-hidden="true">
      <img className="faixa" src={`/marca/faixa-${tipo}.svg`} alt="" />
    </div>
  );
}

/* ---------- foto em duotom ---------- */

export function Foto({
  img, alt = "", tom = "vermelho", natural = false, className = "", w = 1400, prioridade = false,
}: { img?: SanityImage; alt?: string; tom?: "vermelho" | "ouro"; natural?: boolean; className?: string; w?: number; prioridade?: boolean }) {
  const src = imageUrl(img, w);
  const cls = ["duo", tom === "ouro" ? "ouro" : "", natural ? "natural" : "", className].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      {src ? (
        <img src={src} alt={alt} loading={prioridade ? "eager" : "lazy"} decoding="async" />
      ) : (
        <div className="vazio" aria-hidden="true">
          <img src="/marca/simbolo-contorno-vermelho.svg" alt="" style={{ width: "34%", height: "auto", mixBlendMode: "normal", filter: "none", opacity: 0.5 }} />
        </div>
      )}
    </div>
  );
}

/* ---------- texto rico (Sanity) ---------- */

const pt: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      const src = imageUrl(value, 1400);
      return src ? <img src={src} alt={value?.alt || ""} loading="lazy" /> : null;
    },
  },
  marks: {
    link: ({ value, children }) => {
      const url = String(value?.href || "").replace(/\s+/g, "");
      const externo = /^https?:/.test(url);
      return (
        <a href={url} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    },
  },
};

export function Texto({ blocks, className = "prose" }: { blocks?: Block[]; className?: string }) {
  if (!blocks?.length) return null;
  return (
    <div className={className}>
      <PortableText value={blocks as any} components={pt} />
    </div>
  );
}

/* ---------- cabeçalho ---------- */

const NAV: [UIKey, string][] = [
  ["quemSomos", ROTAS.quemSomos],
  ["comoAtuamos", ROTAS.comoAtuamos],
  ["projetos", ROTAS.projetos],
  ["noticias", ROTAS.noticias],
  ["pesquisa", ROTAS.pesquisa],
  ["contato", ROTAS.contato],
];

export function Topo({ lang, path }: { lang: Lang; path: string }) {
  const ativo = (p: string) => (path === p || path.startsWith(p + "/") ? "page" : undefined);
  const links = NAV.map(([k, p]) => (
    <Link key={p} href={href(lang, p)} aria-current={ativo(p)}>
      {t(k, lang)}
    </Link>
  ));
  const idiomas = (
    <span className="lang">
      <Link href={href("pt", path)} aria-current={lang === "pt" ? "true" : undefined} hrefLang="pt-BR" lang="pt-BR">PT</Link>
      <Link href={href("en", path)} aria-current={lang === "en" ? "true" : undefined} hrefLang="en" lang="en">EN</Link>
    </span>
  );
  return (
    <header className="topo">
      <a className="skip" href="#conteudo">{t("pular", lang)}</a>
      <div className="wrap">
        <Link href={href(lang, "/")} className="marca" aria-label="Instituto GENi — início">
          <img src="/marca/logo-branca.svg" alt="Instituto GENi — Gênero e Interseccionalidades" width={110} height={60} style={{ height: 52, width: "auto" }} />
        </Link>
        <nav className="nav" aria-label={lang === "en" ? "Main" : "Principal"}>
          {links}
          <Link className="btn ouro" href={href(lang, ROTAS.apoie)}>{t("apoie", lang)}</Link>
          {idiomas}
        </nav>
        <details className="menu">
          <summary>{t("menu", lang)}</summary>
          <div className="painel">
            <Link href={href(lang, "/")}>{t("inicio", lang)}</Link>
            {links}
            <Link className="btn ouro" href={href(lang, ROTAS.apoie)}>{t("apoie", lang)}</Link>
            {idiomas}
          </div>
        </details>
      </div>
    </header>
  );
}

/* ---------- rodapé ---------- */

export function Rodape({ lang, inst }: { lang: Lang; inst: Institucional }) {
  const ano = new Date().getFullYear();
  return (
    <footer className="rodape">
      <Faixa tipo="base" />
      <div className="wrap">
        <div>
          <img src="/marca/logo-branca.svg" alt="Instituto GENi" style={{ height: 64, width: "auto" }} />
          <p className="frase">{t("frase", lang)}</p>
        </div>
        <div>
          <h2>{t("sobre", lang)}</h2>
          <ul>
            {NAV.map(([k, p]) => (
              <li key={p}><Link href={href(lang, p)}>{t(k, lang)}</Link></li>
            ))}
            <li><Link href={href(lang, ROTAS.apoie)}>{t("apoie", lang)}</Link></li>
          </ul>
        </div>
        <div>
          <h2>{t("redes", lang)}</h2>
          <ul>
            {inst.email && <li><a href={`mailto:${inst.email}`}>{inst.email}</a></li>}
            {inst.whatsapp && <li><a href={`https://wa.me/${inst.whatsapp}`}>WhatsApp</a></li>}
            {inst.instagram && <li><a href={inst.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>}
            {inst.linkedin && <li><a href={inst.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>}
          </ul>
        </div>
        <div className="base">
          <span>© {ano} Instituto GENi — Gênero e Interseccionalidades. {t("direitos", lang)}</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- cards ---------- */

export function CardProjeto({ p, lang, cats }: { p: Project; lang: Lang; cats: Category[] }) {
  const cat = categoriesOf(p.category, cats)[0];
  return (
    <Link className="card" href={href(lang, `${ROTAS.projetos}/${p.slug.current}`)}>
      <Foto img={p.image} w={900} />
      {cat && <span className="tag">{cat.title}</span>}
      <h3>{pick(lang, p.title, p.titleEng)}</h3>
      <p>{blocksText(pick(lang, p.contextPt, p.contextEng), 160)}</p>
    </Link>
  );
}

export function CardNoticia({ p, lang }: { p: Post; lang: Lang }) {
  const resumo = pick(lang, p.subtitle, p.subtitleEng) || blocksText(pick(lang, p.body, p.bodyEng), 150);
  return (
    <Link className="card" href={href(lang, `${ROTAS.noticias}/${p.slug.current}`)}>
      <Foto img={p.image} tom="ouro" w={900} />
      <span className="tag">{formatDate(p.publishedAt, lang)}{p.author ? ` · ${p.author}` : ""}</span>
      <h3>{pick(lang, p.title, p.titleEng)}</h3>
      {resumo && <p>{resumo}</p>}
    </Link>
  );
}

export function CardPesquisa({ r, lang }: { r: Research; lang: Lang }) {
  const src = imageUrl(r.image, 700);
  return (
    <article className="pub">
      <div className="capa">{src ? <img src={src} alt="" loading="lazy" /> : <img className="ph" src="/marca/simbolo-contorno-ouro.svg" alt="" />}</div>
      <h3>{pick(lang, r.title, r.titleEng)}</h3>
      <p>{blocksText(pick(lang, r.body, r.bodyEng), 140)}</p>
      {r.href ? (
        <a className="btn ouro" href={r.href.replace(/\s+/g, "")} target="_blank" rel="noopener noreferrer">{t("acessar", lang)}</a>
      ) : (
        <span className="btn contorno" aria-disabled="true">{t("emBreve", lang)}</span>
      )}
    </article>
  );
}

export function Vazio({ lang }: { lang: Lang }) {
  return <p className="vazio-msg">{t("semConteudo", lang)}</p>;
}
