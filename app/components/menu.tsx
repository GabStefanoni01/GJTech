"use client";

import { useState } from "react";

const links = [
  ["Produtos", "/produtos"],
  ["Sobre nós", "/sobre"],
  ["Serviços", "/servicos"],
  ["Atuação", "/atuacao"],
  ["Liderança", "/lideranca"],
  ["Fale conosco", "/contato"],
  ["Privacidade", "/privacidade"],
];

export function Menu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="menu-wrap">
      <button className="menu-button" type="button" aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      {open && (
        <div className="menu-panel">
          <p className="eyebrow teal">Navegação</p>
          {links.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}<span>↗</span></a>)}
        </div>
      )}
    </div>
  );
}
