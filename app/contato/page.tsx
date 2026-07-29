import Link from "next/link";
import { ContactForm } from "../components/contact-form";
import { Menu } from "../components/menu";
import { ThemeToggle } from "../components/theme-toggle";
export default function Contato(){return <main><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><header className="inner-header"><div className="container nav"><Link className="brand dark-brand" href="/">GJ<span>Tech</span></Link><div className="header-actions"><ThemeToggle/><Menu/></div></div></header><section id="conteudo" className="form-page"><div className="container"><p className="eyebrow teal">Fale conosco</p><h1>Vamos conversar sobre o futuro.</h1><p className="neutral">Conte o que você precisa. Usaremos seus dados apenas para responder a esta solicitação.</p><ContactForm/></div></section></main>}
