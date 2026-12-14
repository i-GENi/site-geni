"use client";

import { useEffect, useRef, useState } from "react";

const reduz = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Número que "conta" até o valor quando entra na tela. O servidor já entrega o valor final. */
export function ContaAte({ valor }: { valor: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [texto, setTexto] = useState(valor);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduz()) return;
    const m = valor.match(/^([^\d]*)([\d.,]+)(.*)$/);
    if (!m) return;
    const [, pre, num, pos] = m;
    const virgula = num.includes(",");
    const alvo = parseFloat(virgula ? num.replace(/\./g, "").replace(",", ".") : num.replace(/\./g, ""));
    if (!isFinite(alvo)) return;
    const casas = virgula ? (num.split(",")[1] || "").length : 0;
    const fmt = (v: number) => pre + v.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas }) + pos;
    let feito = false;
    const io = new IntersectionObserver((es) => {
      if (feito || !es[0].isIntersecting) return;
      feito = true;
      io.disconnect();
      const t0 = performance.now();
      const dur = 1500;
      const passo = (agora: number) => {
        const p = Math.min(1, (agora - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        setTexto(p < 1 ? fmt(alvo * e) : valor);
        if (p < 1) requestAnimationFrame(passo);
      };
      setTexto(fmt(0));
      requestAnimationFrame(passo);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [valor]);
  return <span ref={ref} className="conta">{texto}</span>;
}

/* Depoimentos que se alternam sozinhos; param quando a pessoa passa o mouse ou foca. */
export function DepoimentosGira({ itens }: { itens: { texto: string; nome: string; cargo: string }[] }) {
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  useEffect(() => {
    if (pausa || itens.length < 2 || reduz()) return;
    const id = setInterval(() => setI((x) => (x + 1) % itens.length), 8000);
    return () => clearInterval(id);
  }, [pausa, itens.length]);
  return (
    <div className="gira" onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)} onFocus={() => setPausa(true)} onBlur={() => setPausa(false)}>
      <div className="gira-palco" aria-live="off">
        {itens.map((d, k) => (
          <figure key={k} className="gira-item" data-ativo={k === i} aria-hidden={k !== i}>
            <blockquote>{d.texto}</blockquote>
            <figcaption><b>{d.nome}</b><span>{d.cargo}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="gira-pontos" role="group" aria-label="Depoimentos">
        {itens.map((_, k) => (
          <button key={k} type="button" aria-label={`Depoimento ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />
        ))}
      </div>
    </div>
  );
}
