// Peças visuais da nova fase: diagramas, destaques de texto, números, equipe, parcerias.
import Link from "next/link";
import type { Lang, TeamMember } from "@/lib/data";
import { pick, formatDate, imageUrl } from "@/lib/data";
import type { Institucional, T } from "@/content/institucional";
import { FRASES_EM_DESTAQUE, EQUIPE_EXTRA, LOGOS_PARCEIROS } from "@/content/extras";
import { t, href, ROTAS } from "@/content/ui";
import { Modulo, LinhaViva, Foto, type Cor } from "@/components/ui";
import { ContaAte, DepoimentosGira } from "@/components/movimento";

const L = (v: T, lang: Lang) => (lang === "en" ? v.en || v.pt : v.pt);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* ---------- destaque de trechos ----------
   *assim* no Sanity marca o trecho; sem asteriscos, usamos a lista de frases-chave. */
export function Realce({ texto }: { texto: string }) {
  let partes: { t: string; m: boolean }[] = [];
  if (texto.includes("*")) {
    partes = texto.split(/\*([^*]+)\*/g).map((p, i) => ({ t: p, m: i % 2 === 1 }));
  } else {
    const achadas = FRASES_EM_DESTAQUE.filter((f) => texto.includes(f));
    if (!achadas.length) return <>{texto}</>;
    const re = new RegExp(`(${achadas.map(esc).join("|")})`, "g");
    partes = texto.split(re).map((p) => ({ t: p, m: achadas.includes(p) }));
  }
  return <>{partes.map((p, i) => (p.m ? <mark className="realce" key={i}>{p.t}</mark> : p.t))}</>;
}

/* Frase em que cada palavra "acende" conforme a página sobe (onde o navegador permite). */
export function FraseViva({ texto }: { texto: string }) {
  let partes: { t: string; m: boolean }[];
  if (texto.includes("*")) {
    partes = texto.split(/\*([^*]+)\*/g).map((p, i) => ({ t: p, m: i % 2 === 1 }));
  } else {
    const achadas = FRASES_EM_DESTAQUE.filter((f) => texto.includes(f));
    partes = achadas.length ? texto.split(new RegExp(`(${achadas.map(esc).join("|")})`, "g")).map((p) => ({ t: p, m: achadas.includes(p) })) : [{ t: texto, m: false }];
  }
  let n = 0;
  const palavras = (s: string) => s.split(/(\s+)/).map((w, k) => (/^\s+$/.test(w) || !w ? w : <span className="pal" style={{ ["--i" as string]: n++ }} key={k}>{w}</span>));
  return <>{partes.map((p, i) => (p.m ? <mark className="realce" key={i}>{palavras(p.t)}</mark> : <span key={i}>{palavras(p.t)}</span>))}</>;
}

/* ---------- diagrama: Estado ⟷ GENi ⟷ movimentos ---------- */

const ROT = {
  estado: { pt: "Estado", en: "State" },
  estadoSub: { pt: ["governos estaduais", "e municipais"], en: ["state and municipal", "governments"] },
  mov: { pt: ["Sociedade", "civil"], en: ["Civil", "society"] },
  movSub: { pt: ["movimentos e redes", "de mulheres"], en: ["women's movements", "and networks"] },
  a: { pt: ["assessoria técnica,", "dados e formação"], en: ["technical advice,", "data and training"] },
  b: { pt: ["fortalecimento", "e incidência"], en: ["strengthening", "and advocacy"] },
  c: { pt: "escuta, evidências e espaços de decisão conjunta", en: "listening, evidence and shared decision-making" },
  fim: { pt: "Políticas públicas efetivas para todas as mulheres", en: "Effective public policy for all women" },
  fim2: { pt: ["Políticas públicas efetivas", "para todas as mulheres"], en: ["Effective public policy", "for all women"] },
};

function Linhas({ x, y, linhas, dy, className, anchor = "middle" }: { x: number; y: number; linhas: string[]; dy: number; className: string; anchor?: "middle" | "start" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={className}>
      {linhas.map((l, i) => <tspan key={i} x={x} dy={i ? dy : 0}>{l}</tspan>)}
    </text>
  );
}

export function DiagramaArticulacao({ lang }: { lang: Lang }) {
  const r = <K extends keyof typeof ROT>(k: K) => ROT[k][lang] as any;
  return (
    <figure className="diagrama" aria-label={`${r("estado")} — GENi — ${r("mov").join(" ")}: ${ROT.fim[lang]}`}>
      {/* horizontal */}
      <svg className="diag-h" viewBox="0 0 1200 650" role="img" aria-hidden="true">
        <path className="fio-anim" pathLength={1} d="M160 190 C 300 40, 900 40, 1040 190" fill="none" stroke="#E64419" strokeWidth="3" />
        <text x="600" y="58" textAnchor="middle" className="d-rot">{r("c")}</text>
        <path className="fio-anim" pathLength={1} d="M290 315 C 370 315, 430 290, 504 296" fill="none" stroke="#DD0E0E" strokeWidth="3.5" />
        <path className="fio-anim" pathLength={1} d="M696 296 C 770 290, 830 315, 910 315" fill="none" stroke="#F0A900" strokeWidth="3.5" />
        <Linhas x={397} y={250} linhas={r("a")} dy={22} className="d-rot" />
        <Linhas x={803} y={250} linhas={r("b")} dy={22} className="d-rot" />
        <path className="fio-anim" pathLength={1} d="M160 455 C 160 545, 450 540, 560 576" fill="none" stroke="#DD0E0E" strokeWidth="3" />
        <path className="fio-anim" pathLength={1} d="M1040 455 C 1040 545, 750 540, 640 576" fill="none" stroke="#F0A900" strokeWidth="3" />
        <path className="fio-anim" pathLength={1} d="M600 396 L 600 570" fill="none" stroke="#3D8280" strokeWidth="3" />
        {/* Estado (∩) */}
        <g transform="translate(30 190)">
          <path d="M0 265V130A130 130 0 0 1 260 130V265Z" fill="#DD0E0E" />
          <path d="M36 265V130A94 94 0 0 1 224 130V265" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="14" />
          <text x="130" y="170" textAnchor="middle" className="d-no">{r("estado")}</text>
          <Linhas x={130} y={204} linhas={r("estadoSub")} dy={21} className="d-sub" />
        </g>
        {/* Sociedade civil (∪) */}
        <g transform="translate(910 190)">
          <path d="M0 0V135A130 130 0 0 0 260 135V0Z" fill="#F0A900" />
          <path d="M36 0V135A94 94 0 0 0 224 135V0" fill="none" stroke="#151213" strokeOpacity=".12" strokeWidth="14" />
          <Linhas x={130} y={58} linhas={r("mov")} dy={34} className="d-no escuro" />
          <Linhas x={130} y={128} linhas={r("movSub")} dy={21} className="d-sub escuro" />
        </g>
        {/* GENi */}
        <circle cx="600" cy="300" r="96" fill="#151213" />
        <image href="/marca/simbolo-branco.svg" x="548" y="251" width="104" height="98" />
        {/* resultado */}
        <rect x="300" y="570" width="600" height="70" rx="35" fill="#151213" />
        <text x="600" y="614" textAnchor="middle" className="d-fim">{ROT.fim[lang]}</text>
      </svg>
      {/* vertical (celular) */}
      <svg className="diag-v" viewBox="0 0 400 1000" role="img" aria-hidden="true">
        <path className="fio-anim" pathLength={1} d="M95 150 C 15 300, 15 580, 95 720" fill="none" stroke="#E64419" strokeWidth="3" />
        <text x="30" y="435" className="d-rot pequeno" transform="rotate(-90 30 435)" textAnchor="middle">{r("c")}</text>
        <g transform="translate(95 20)">
          <path d="M0 220V110A110 110 0 0 1 220 110V220Z" fill="#DD0E0E" />
          <text x="110" y="135" textAnchor="middle" className="d-no">{r("estado")}</text>
          <Linhas x={110} y={168} linhas={r("estadoSub")} dy={21} className="d-sub" />
        </g>
        <path className="fio-anim" pathLength={1} d="M205 242 L 205 300" fill="none" stroke="#DD0E0E" strokeWidth="3.5" />
        <Linhas x={262} y={262} linhas={r("a")} dy={19} className="d-rot pequeno" anchor="start" />
        <circle cx="205" cy="370" r="68" fill="#151213" />
        <image href="/marca/simbolo-branco.svg" x="168" y="335" width="74" height="70" />
        <path className="fio-anim" pathLength={1} d="M205 440 L 205 498" fill="none" stroke="#F0A900" strokeWidth="3.5" />
        <Linhas x={262} y={462} linhas={r("b")} dy={19} className="d-rot pequeno" anchor="start" />
        <g transform="translate(95 500)">
          <path d="M0 0V110A110 110 0 0 0 220 110V0Z" fill="#F0A900" />
          <Linhas x={110} y={44} linhas={r("mov")} dy={30} className="d-no escuro" />
          <Linhas x={110} y={106} linhas={r("movSub")} dy={20} className="d-sub escuro" />
        </g>
        <path className="fio-anim" pathLength={1} d="M205 732 L 205 850" fill="none" stroke="#3D8280" strokeWidth="3" />
        <rect x="20" y="850" width="370" height="110" rx="40" fill="#151213" />
        <Linhas x={205} y={897} linhas={r("fim2")} dy={32} className="d-fim pequeno" />
      </svg>
    </figure>
  );
}

/* ---------- objetivos no arco: do Estado aos movimentos ---------- */

const NOS: { forma: "arco" | "u" | "canto"; cor: Cor }[] = [
  { forma: "arco", cor: "vermelho" }, { forma: "canto", cor: "laranja" }, { forma: "arco", cor: "preto" },
  { forma: "canto", cor: "petroleo" }, { forma: "u", cor: "ouro" },
];

export function DiagramaObjetivos({ inst, lang }: { inst: Institucional; lang: Lang }) {
  const n = inst.objetivos.length;
  const pts = inst.objetivos.map((_, i) => {
    const th = Math.PI - (Math.PI * (i + 0.5)) / n; // da esquerda para a direita
    return { x: 600 + 500 * Math.cos(th), y: 520 - 500 * Math.sin(th) };
  });
  return (
    <div className="objetivos-arco">
      <svg viewBox="0 0 1200 560" aria-hidden="true" className="arco-fundo">
        <defs>
          <linearGradient id="fioObj" x1="0" x2="1">
            <stop offset="0" stopColor="#DD0E0E" /><stop offset=".5" stopColor="#E64419" /><stop offset="1" stopColor="#F0A900" />
          </linearGradient>
        </defs>
        <path className="fio-anim" pathLength={1} d="M100 520 A500 500 0 0 1 1100 520" fill="none" stroke="url(#fioObj)" strokeWidth="4" />
        <path d="M200 520 A400 400 0 0 1 1000 520" fill="none" stroke="#151213" strokeOpacity=".08" strokeWidth="2" />
      </svg>
      <span className="ponta esq">{lang === "en" ? "State" : "Estado"}</span>
      <span className="ponta dir">{lang === "en" ? "Movements and territories" : "Movimentos e territórios"}</span>
      <div className="centro">
        <img src="/marca/simbolo-vermelho.svg" alt="" />
        <p>{ROT.fim[lang]}</p>
      </div>
      <ol>
        {inst.objetivos.map((o, i) => (
          <li key={i} style={{ left: `${(pts[i].x / 1200) * 100}%`, top: `${(pts[i].y / 560) * 100}%` }}>
            <Modulo {...NOS[i % NOS.length]} />
            <span>{L(o, lang)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- régua ---------- */

export function Regua({ inst, lang }: { inst: Institucional; lang: Lang }) {
  const cores: Cor[] = ["vermelho", "laranja", "ouro", "petroleo", "vermelho", "laranja", "ouro"];
  const formas = ["arco", "u", "canto"] as const;
  return (
    <div className="regua">
      <h3 className="h3">{t("reguaDimensoes", lang)}</h3>
      <ol>
        {inst.reguaEixos.map((e, i) => (
          <li key={i}>
            <Modulo forma={formas[i % 3]} cor={cores[i % cores.length]} />
            <span>{L(e, lang)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- nova fase ---------- */

export function NovaFase({ inst, lang, equipe, comLink = true }: { inst: Institucional; lang: Lang; equipe: TeamMember[]; comLink?: boolean }) {
  const diretoras = equipe.filter((m) => EQUIPE_EXTRA[m.name]);
  return (
    <section className="nova-fase" aria-labelledby="nova-fase-t">
      <LinhaViva estatica className="nf-fio" />
      <div className="wrap nf-grid">
        <div className="nf-foto">
          <img src="/fotos/nova-fase.jpg" alt={lang === "en" ? "Carla Rosário and Ana Luísa Machado" : "Carla Rosário e Ana Luísa Machado"} loading="lazy" />
        </div>
        <div className="nf-txt">
          <p className="nf-rot">{t("novaFase", lang)}</p>
          <h2 className="h2" id="nova-fase-t">{L(inst.novaFaseTitulo, lang)}</h2>
          <p className="lead"><Realce texto={L(inst.novaFaseTexto, lang)} /></p>
          <div className="nf-pessoas">
            {diretoras.map((m) => (
              <div key={m._id}>
                <b>{m.name}</b>
                <span className="cargo">{pick(lang, m.role, m.roleEng)}</span>
                <span>{L(EQUIPE_EXTRA[m.name].resumo, lang)}</span>
              </div>
            ))}
          </div>
          {comLink && <Link className="btn ouro" href={`${href(lang, ROTAS.quemSomos)}#equipe`}>{t("conhecaEquipe", lang)}</Link>}
        </div>
      </div>
    </section>
  );
}

/* ---------- números ---------- */

export function Numeros({ inst, lang, Pecas }: { inst: Institucional; lang: Lang; Pecas: (p: { itens: { valor: string; rotulo: string }[] }) => React.ReactNode }) {
  return (
    <section className="band numeros" aria-labelledby="impacto">
      <LinhaViva estatica className="num-fio" />
      <div className="wrap">
        <h2 className="h2" id="impacto">{t("impactoNumeros", lang)}</h2>
        {Pecas({ itens: inst.numerosPrincipais.map((n) => ({ valor: n.valor, rotulo: L(n.rotulo, lang) })) })}
        <ul className="numeros-mais">
          {inst.numeros.map((n, i) => (
            <li key={i}><b><ContaAte valor={n.valor} /></b><span>{L(n.rotulo, lang)}</span></li>
          ))}
        </ul>
        <p className="fonte-nota">{t("fonteRelatorio", lang)}</p>
      </div>
    </section>
  );
}

/* ---------- depoimentos ---------- */

export function Depoimentos({ inst, lang, max = 4 }: { inst: Institucional; lang: Lang; max?: number }) {
  if (!inst.depoimentos.length) return null;
  return (
    <section className="band depoimentos" aria-labelledby="depo-t">
      <div className="wrap">
        <h2 className="h2" id="depo-t">{t("depoimentos", lang)}</h2>
        <div className="depo-grade">
          {inst.depoimentos.slice(0, max).map((d, i) => (
            <figure key={i} className="depo">
              <Modulo forma={(["arco", "canto", "u", "arco"] as const)[i % 4]} cor={(["vermelho", "ouro", "laranja", "petroleo"] as const)[i % 4]} className="depo-ico" />
              <blockquote>{L(d.texto, lang)}</blockquote>
              <figcaption><b>{d.nome}</b><span>{L(d.cargo, lang)}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- equipe em linhas largas ---------- */

export function EquipeLarga({ equipe, lang }: { equipe: TeamMember[]; lang: Lang }) {
  return (
    <div className="equipe-larga">
      {equipe.map((m, i) => {
        const extra = EQUIPE_EXTRA[m.name];
        const bio = (pick(lang, m.bio, m.bioEng) || "").split(/\n+/).filter(Boolean);
        return (
          <article className={`pessoa-larga ${i % 2 ? "inv" : ""}`} key={m._id}>
            <div className="pl-foto"><Foto img={m.image} alt={m.name} w={900} natural /></div>
            <div className="pl-txt">
              <h3>{m.name}</h3>
              <p className="cargo">{pick(lang, m.role, m.roleEng)}</p>
              {extra && <p className="pl-resumo">{L(extra.resumo, lang)}</p>}
              {extra && (
                <ul className="pl-destaques">
                  {extra.destaques.map((d, j) => <li key={j}><Modulo forma={(["arco", "canto", "u"] as const)[j % 3]} cor={(["vermelho", "ouro", "laranja"] as const)[j % 3]} />{L(d, lang)}</li>)}
                </ul>
              )}
              <div className="pl-bio">{bio.map((p, j) => <p key={j}>{p}</p>)}</div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* ---------- linha do tempo por ano ---------- */

export function LinhaDoTempo({ inst, lang }: { inst: Institucional; lang: Lang }) {
  const anos: { ano: string; itens: typeof inst.linhaDoTempo }[] = [];
  for (const p of inst.linhaDoTempo) {
    const g = anos.find((a) => a.ano === p.ano);
    g ? g.itens.push(p) : anos.push({ ano: p.ano, itens: [p] });
  }
  const ultimo = anos.at(-1)?.ano;
  return (
    <div className="tempo">
      {anos.map((a) => (
        <div className={`tempo-ano ${a.ano === ultimo ? "agora" : ""}`} key={a.ano}>
          <div className="tempo-num"><span>{a.ano}</span></div>
          <ol>
            {a.itens.map((p, i) => (
              <li key={i}>
                <h3>{L(p.titulo, lang)}</h3>
                <p>{L(p.texto, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

/* ---------- parcerias ---------- */

export function Parcerias({ inst, lang }: { inst: Institucional; lang: Lang }) {
  return (
    <div className="parcerias">
      {inst.parcerias.map((g, gi) => (
        <div className="parc-grupo" key={gi}>
          <h3 className="h3">{L(g.grupo, lang)}</h3>
          <ul>
            {g.itens.map((p, i) => {
              const arq = LOGOS_PARCEIROS[p.nome];
              const logo = imageUrl(p.logo as any, 400) || (arq ? `/parceiros/${arq}.png` : null);
              const conteudo = logo ? <img src={logo} alt={p.nome} loading="lazy" /> : (
                <>
                  {p.sigla ? <b>{p.sigla}</b> : <b className="so-nome">{p.nome}</b>}
                  {p.sigla && <span>{p.nome}</span>}
                </>
              );
              return (
                <li key={i} className={`parc g${gi} ${logo ? "com-logo" : ""}`} title={p.nome}>
                  {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{conteudo}</a> : conteudo}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ---------- mídia e agenda ---------- */

export function NaMidia({ inst, lang }: { inst: Institucional; lang: Lang }) {
  if (!inst.naMidia.length) return null;
  return (
    <ul className="midia">
      {[...inst.naMidia].sort((a, b) => b.data.localeCompare(a.data)).map((m, i) => (
        <li key={i}>
          <span className="midia-meta">{formatDate(`${m.data}T12:00:00`, lang)} · {m.veiculo}</span>
          <a href={m.url} target="_blank" rel="noopener noreferrer">{m.titulo}</a>
          <span className="midia-ler">{t("lerMateria", lang)}</span>
        </li>
      ))}
    </ul>
  );
}

export function AgendaLista({ inst, lang }: { inst: Institucional; lang: Lang }) {
  return (
    <ol className="agenda">
      {[...inst.agenda].reverse().map((a, i) => (
        <li key={i}>
          <span className="ag-quando">{a.quando} · {a.local}</span>
          <h3>{a.titulo}</h3>
          <p>{L(a.texto, lang)}</p>
        </li>
      ))}
    </ol>
  );
}


/* ---------- faixa de parceiras que corre devagar ---------- */

export function FaixaParceiras({ inst, lang }: { inst: Institucional; lang: Lang }) {
  const itens = inst.parcerias
    .flatMap((g) => g.itens)
    .map((p) => ({ nome: p.nome, src: imageUrl(p.logo as any, 300) || (LOGOS_PARCEIROS[p.nome] ? `/parceiros/${LOGOS_PARCEIROS[p.nome]}.png` : null) }))
    .filter((x) => x.src);
  if (itens.length < 4) return null;
  const fila = (copia: boolean) => (
    <ul aria-hidden={copia || undefined}>
      {itens.map((x, i) => <li key={i}><img src={x.src as string} alt={copia ? "" : x.nome} loading="lazy" decoding="async" /></li>)}
    </ul>
  );
  return (
    <section className="band tight papel parc-faixa" aria-label={t("caminhamosCom", lang)}>
      <div className="wrap"><h2 className="h3 parc-rot">{t("caminhamosCom", lang)}</h2></div>
      <div className="parc-carrossel">
        <div className="parc-trilha">{fila(false)}{fila(true)}</div>
      </div>
    </section>
  );
}

/* ---------- depoimentos em destaque (um por vez) ---------- */

export function DepoimentosHome({ inst, lang }: { inst: Institucional; lang: Lang }) {
  if (!inst.depoimentos.length) return null;
  const itens = inst.depoimentos.map((d) => ({ texto: L(d.texto, lang), nome: d.nome, cargo: L(d.cargo, lang) }));
  return (
    <section className="band depoimentos depo-home" aria-labelledby="depo-t">
      <div className="wrap depo-home-grid">
        <div className="depo-home-rot">
          <Modulo forma="arco" cor="vermelho" className="depo-home-mod" />
          <h2 className="h2" id="depo-t">{t("depoimentos", lang)}</h2>
        </div>
        <DepoimentosGira itens={itens} />
      </div>
    </section>
  );
}
