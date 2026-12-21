// Camada de dados do site.
// Busca todo o conteúdo publicado do Sanity numa só consulta e resolve
// categorias e imagens aqui. O dataset do GENi é pequeno (dezenas de
// documentos), então isso é mais simples e rápido do que várias consultas.
//
// Para gerar a prévia sem internet, defina SNAPSHOT=1: o site lê
// data/snapshot.json no lugar do Sanity.

import fs from "node:fs";
import path from "node:path";
import { NOMES_CATEGORIAS } from "@/content/extras";
import { INSTITUCIONAL_PADRAO, type Institucional } from "@/content/institucional";

export const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "hjh36ahh";
export const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const API_VERSION = "2024-01-01";

/* ---------- tipos ---------- */

export type Lang = "pt" | "en";
export type Ref = { _ref: string; _key?: string };
export type SanityImage = { _type?: "image"; asset?: { _ref: string } } | undefined;
export type Block = { _type: string; _key?: string; style?: string; children?: any[]; [k: string]: any };

export type Category = { _id: string; title: string; titleEn?: string; slug?: { current: string }; description?: string; color?: string };
export type Kpi = { _id: string; title: string; value: string; label?: string; labelEng?: string };
export type Post = {
  _id: string; title: string; titleEng?: string; subtitle?: string; subtitleEng?: string;
  slug: { current: string }; publishedAt: string; author?: string; image?: SanityImage; avatar?: SanityImage;
  categories?: Ref[]; body?: Block[]; bodyEng?: Block[];
};
export type Project = {
  _id: string; title: string; titleEng?: string; slug: { current: string }; publishedAt: string;
  image?: SanityImage; imageExtra1?: SanityImage; imageExtra2?: SanityImage; category?: Ref[];
  contextPt?: Block[]; contextEng?: Block[]; procedurePt?: Block[]; procedureEng?: Block[];
  actionsPt?: Block[]; actionsEng?: Block[]; impactPt?: string[]; impactEng?: string[];
};
export type Research = {
  _id: string; title: string; titleEng?: string; href?: string; publishedAt: string;
  image?: SanityImage; body?: Block[]; bodyEng?: Block[];
};
export type TeamMember = {
  _id: string; name: string; role?: string; roleEng?: string; function?: string; bio?: string; bioEng?: string;
  image?: SanityImage; category?: Ref[];
};

type Doc = { _id: string; _type: string; [k: string]: any };

/* ---------- busca ---------- */

const TIPOS = ["post", "project", "research", "team", "kpi", "category", "institucional"];

async function fetchAll(): Promise<Doc[]> {
  if (process.env.SNAPSHOT) {
    const file = path.join(process.cwd(), "data", "snapshot.json");
    return JSON.parse(fs.readFileSync(file, "utf8"));
  }
  const query = `*[_type in ${JSON.stringify(TIPOS)} && !(_id in path("drafts.**"))]`;
  const url = `https://${PROJECT_ID}.apicdn.sanity.io/v${API_VERSION}/data/query/${DATASET}?query=${encodeURIComponent(query)}`;
  try {
    const res = await fetch(url, { next: { revalidate: 60, tags: ["sanity"] } });
    if (!res.ok) throw new Error(`Sanity respondeu ${res.status}`);
    const json = await res.json();
    return json.result as Doc[];
  } catch (e) {
    // Se o Sanity não responder, usa a cópia local (data/snapshot.json) para o site não sair do ar.
    const file = path.join(process.cwd(), "data", "snapshot.json");
    if (!fs.existsSync(file)) throw e;
    console.warn("Sanity indisponível; usando data/snapshot.json", e);
    return JSON.parse(fs.readFileSync(file, "utf8"));
  }
}

// Uma busca por renderização: o React deduplica chamadas iguais.
let cache: Promise<Doc[]> | null = null;
function all(): Promise<Doc[]> {
  if (process.env.SNAPSHOT) return (cache ??= fetchAll());
  return fetchAll();
}

const byDateDesc = (a: { publishedAt?: string }, b: { publishedAt?: string }) =>
  (b.publishedAt || "").localeCompare(a.publishedAt || "");

const ofType = async <T,>(t: string) => (await all()).filter((d) => d._type === t) as unknown as T[];

export async function getCategories() {
  // Nomes novos das frentes (definidos no código até serem gravados no Sanity).
  return (await ofType<Category>("category")).map((c) => {
    const n = NOMES_CATEGORIAS[c.slug?.current || ""];
    return n ? { ...c, title: n.pt, titleEn: n.en } : c;
  });
}
export async function getKpis() {
  const k = await ofType<Kpi>("kpi");
  // ordem estável: a mesma do site anterior
  const ordem = ["Women impacted", "Atuação no Brasil", "Pessoas capacitadas", "Project impact"];
  const pos = (t: string) => { const i = ordem.indexOf(t.trim()); return i < 0 ? 99 : i; };
  return k.sort((a, b) => pos(a.title) - pos(b.title));
}
export async function getPosts() { return (await ofType<Post>("post")).filter((p) => p.slug?.current).sort(byDateDesc); }
export async function getPost(slug: string) { return (await getPosts()).find((p) => p.slug.current === slug); }
export async function getProjects() { return (await ofType<Project>("project")).filter((p) => p.slug?.current).sort(byDateDesc); }
export async function getProject(slug: string) { return (await getProjects()).find((p) => p.slug.current === slug); }
export async function getResearch() { return (await ofType<Research>("research")).sort(byDateDesc); }

export async function getTeam() {
  const [team, cats] = await Promise.all([ofType<TeamMember>("team"), getCategories()]);
  const slugOf = (m: TeamMember) => {
    const ids = (m.category || []).map((r) => r._ref);
    return cats.filter((c) => ids.includes(c._id)).map((c) => c.slug?.current);
  };
  return {
    equipe: team.filter((m) => slugOf(m).includes("equipe")),
    conselho: team.filter((m) => slugOf(m).includes("conselho")),
  };
}

// Textos institucionais: o que estiver preenchido no Sanity vence;
// o que estiver vazio usa o texto padrão do código.
export async function getInstitucional(): Promise<Institucional> {
  const doc = (await all()).find((d) => d._type === "institucional") || {};
  const out: any = structuredClone(INSTITUCIONAL_PADRAO);
  for (const [k, v] of Object.entries(doc)) {
    if (k.startsWith("_") || v == null) continue;
    if (Array.isArray(v) && v.length === 0) continue;
    if (typeof v === "object" && !Array.isArray(v) && "pt" in (v as object)) {
      const b = v as { pt?: string; en?: string };
      out[k] = { pt: b.pt || out[k]?.pt || "", en: b.en || out[k]?.en || b.pt || "" };
    } else {
      out[k] = v;
    }
  }
  return out as Institucional;
}

/* ---------- utilidades ---------- */

export function categoriesOf(refs: Ref[] | undefined, cats: Category[]) {
  const ids = (refs || []).map((r) => r._ref);
  return cats.filter((c) => ids.includes(c._id));
}

// Converte uma referência de imagem do Sanity em URL do CDN.
// Ex.: image-abc123-1200x800-jpg  ->  https://cdn.sanity.io/images/<proj>/<ds>/abc123-1200x800.jpg
export function imageUrl(img: SanityImage, w = 1200): string | null {
  const ref = img?.asset?._ref;
  if (!ref) return null;
  const m = ref.match(/^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/);
  if (!m) return null;
  const file = `${m[1]}-${m[2]}.${m[3]}`;
  if (process.env.SNAPSHOT) {
    const local = path.join(process.cwd(), "public", "snap", file);
    return fs.existsSync(local) ? `/snap/${file}` : null;
  }
  return `https://cdn.sanity.io/images/${PROJECT_ID}/${DATASET}/${file}?w=${w}&auto=format&fit=max`;
}

// Converte a referência de um arquivo enviado ao Sanity (PDF etc.) em URL do CDN.
// Ex.: file-abc123-pdf  ->  https://cdn.sanity.io/files/<proj>/<ds>/abc123.pdf
export function fileUrl(f: { asset?: { _ref?: string } } | undefined): string | null {
  const ref = f?.asset?._ref;
  const m = ref?.match(/^file-([a-zA-Z0-9]+)-(\w+)$/);
  return m ? `https://cdn.sanity.io/files/${PROJECT_ID}/${DATASET}/${m[1]}.${m[2]}` : null;
}

export function blocksText(blocks: Block[] | undefined, max = 220) {
  const t = (blocks || [])
    .filter((b) => b._type === "block")
    .map((b) => (b.children || []).map((c: any) => c.text || "").join(""))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  return t.length > max ? t.slice(0, max).replace(/\s+\S*$/, "") + "…" : t;
}

export function hasText(blocks: Block[] | undefined) { return blocksText(blocks, 10).length > 0; }

// Escolhe a versão no idioma pedido, com o português como reserva.
export function pick<T>(lang: Lang, pt: T, en: T | undefined): T {
  if (lang === "en" && en && (!Array.isArray(en) || en.length)) return en;
  return pt;
}

export function formatDate(iso: string, lang: Lang) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(lang === "en" ? "en-GB" : "pt-BR", {
    day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo",
  });
}
