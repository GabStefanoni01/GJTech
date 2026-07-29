import Link from "next/link";
import { Menu } from "./components/menu";
import { ThemeToggle } from "./components/theme-toggle";

export default function Home() {
  return <main>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <section className="hero" id="inicio">
      <header className="container nav"><Link className="brand" href="/">GJ<span>Tech</span></Link><div className="header-actions"><ThemeToggle /><Menu /></div></header>
      <div id="conteudo" className="container hero-content"><p className="eyebrow">Tecnologia com propósito</p><h1>Ideias ambiciosas.<br />Resultados digitais.</h1><p className="lead">A GJTech desenvolve tecnologia que ajuda jovens a encontrarem direção, oportunidades e confiança para construir seus próximos passos.</p><div className="actions"><Link className="button primary" href="/contato">Vamos conversar</Link><Link className="button outline" href="/servicos">Conheça a Nórte</Link></div><div className="trust"><p><strong>Foco em pessoas</strong>e em possibilidades</p><p><strong>IA com propósito</strong>para evoluir</p><p><strong>Feito para jovens</strong>e suas jornadas</p></div></div>
    </section>
    <section className="home-links"><div className="container"><Link href="/servicos"><span>01</span><h2>Nórte</h2><p>Uma plataforma de descoberta e evolução para jovens.</p></Link><Link href="/atuacao"><span>02</span><h2>Atuação</h2><p>Propósito, educação, carreira e inteligência artificial.</p></Link><Link href="/lideranca"><span>03</span><h2>Liderança</h2><p>A visão que conduz o projeto.</p></Link></div></section>
  </main>;
}
