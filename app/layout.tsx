import type { Metadata } from "next";
import "./globals.css";
import { ChatAssistant } from "./components/chat-assistant";
import { LanguageSelector } from "./components/language-selector";
import { SiteFooter } from "./components/site-footer";

export const metadata: Metadata = {
  title: "GJTech | Tecnologia que move negócios",
  description: "Soluções digitais sob medida para empresas que querem avançar.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "try { const saved = localStorage.getItem('gjtech-theme'); const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; } catch {}" }} /></head><body><LanguageSelector />{children}<SiteFooter /><ChatAssistant /></body></html>;
}
