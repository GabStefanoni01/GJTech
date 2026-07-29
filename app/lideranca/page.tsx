import Link from "next/link";
import { Menu } from "../components/menu";
import { ThemeToggle } from "../components/theme-toggle";

export const metadata = { title: "Liderança | GJTech" };

export default function Lideranca() {
  return (
    <main>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="inner-header"><div className="container nav"><Link className="brand dark-brand" href="/">GJ<span>Tech</span></Link><div className="header-actions"><ThemeToggle /><Menu /></div></div></header>
      <section id="conteudo" className="leadership"><div className="container"><p className="eyebrow teal">Liderança do projeto</p><h1>A tecnologia ganha sentido quando parte de uma visão humana.</h1><p className="lead neutral">A liderança da GJTech conduz a Nórte com uma missão clara: ampliar o acesso dos jovens a autoconhecimento, orientação e oportunidades por meio da tecnologia e da inteligência artificial.</p><div className="leader-card"><div className="avatar" aria-hidden="true">GS</div><div><p className="eyebrow teal">Fundador(a) e liderança</p><h2>Gabriel Stefanoni</h2><p>Responsável pela visão estratégica da GJTech e pela criação da Nórte. Acredita em produtos digitais que ajudam pessoas a tomarem decisões mais conscientes sobre o futuro.</p><p></p></div></div><div className="leadership-values"><article><h3>Propósito</h3><p>Construir tecnologia que aproxima cada jovem do seu potencial.</p></article><article><h3>Escuta</h3><p>Desenvolver a partir das necessidades de quem vive os desafios.</p></article><article><h3>Evolução</h3><p>Aprender continuamente e transformar dados em caminhos possíveis.</p></article></div></div></section>
    </main>
  );
}
