"use client";

import { useState, type ReactNode } from "react";

export function FiltroProjetos({
  todos, filtros, itens,
}: { todos: string; filtros: { id: string; nome: string }[]; itens: { id: string; cats: string[]; node: ReactNode }[] }) {
  const [ativo, setAtivo] = useState<string | null>(null);
  const visiveis = ativo ? itens.filter((i) => i.cats.includes(ativo)) : itens;
  return (
    <>
      {filtros.length > 0 && (
        <div className="filtros" role="group">
          <button type="button" aria-pressed={ativo === null} onClick={() => setAtivo(null)}>{todos}</button>
          {filtros.map((f) => (
            <button key={f.id} type="button" aria-pressed={ativo === f.id} onClick={() => setAtivo(f.id)}>{f.nome}</button>
          ))}
        </div>
      )}
      <div className="grade">{visiveis.map((i) => <div key={i.id} style={{ display: "contents" }}>{i.node}</div>)}</div>
    </>
  );
}

// Formulário sem servidor: monta a mensagem e abre o programa de e-mail de quem escreve.
export function FormContato({
  email, assuntos, rotulos,
}: { email: string; assuntos: string[]; rotulos: { nome: string; assunto: string; mensagem: string; enviar: string } }) {
  const [nome, setNome] = useState("");
  const [assunto, setAssunto] = useState(assuntos[0]);
  const [msg, setMsg] = useState("");
  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const corpo = `${msg}\n\n— ${nome}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`[Site] ${assunto}`)}&body=${encodeURIComponent(corpo)}`;
  };
  return (
    <form className="form" onSubmit={enviar}>
      <label>{rotulos.nome}<input id="f-nome" required value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" /></label>
      <label>{rotulos.assunto}
        <select id="f-assunto" value={assunto} onChange={(e) => setAssunto(e.target.value)}>
          {assuntos.map((a) => <option key={a}>{a}</option>)}
        </select>
      </label>
      <label>{rotulos.mensagem}<textarea id="f-msg" required value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
      <button className="btn ouro" type="submit" style={{ justifySelf: "start", border: 0, cursor: "pointer", font: "inherit", fontWeight: 700 }}>{rotulos.enviar}</button>
    </form>
  );
}
