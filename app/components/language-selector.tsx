"use client";

import { ChangeEvent } from "react";

export function LanguageSelector() {
  function translate(event: ChangeEvent<HTMLSelectElement>) {
    const language = event.target.value;
    if (language === "pt") { window.location.href = window.location.origin + window.location.pathname; return; }
    const page = encodeURIComponent(window.location.href);
    window.location.href = `https://translate.google.com/translate?sl=pt&tl=${language}&u=${page}`;
  }
  return <label className="language-selector"><span aria-hidden="true">◎</span><span className="sr-only">Selecionar idioma</span><select defaultValue="pt" onChange={translate} aria-label="Selecionar idioma"><option value="pt">PT-BR</option><option value="en">English</option><option value="es">Español</option></select></label>;
}
