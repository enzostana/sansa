"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const active = usePathname().startsWith("/destaques");

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
        <div className="wrap site-header-inner">
          <Link className="brand" href="/" onClick={() => setOpen(false)}>
            Enzo Sá<span aria-hidden="true">.</span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            ref={toggle}
            aria-expanded={open}
            aria-controls="navegacao"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            {open ? "Fechar" : "Menu"}
          </button>
          <nav className="site-nav" id="navegacao" aria-label="Principal" data-open={open}>
            <Link href="/" onClick={() => setOpen(false)}>Início</Link>
            <Link
              href="/destaques/"
              aria-current={active ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              Destaques
            </Link>
            <Link href="/#trajetoria" onClick={() => setOpen(false)}>Trajetória</Link>
            <Link href="/#linkedin" onClick={() => setOpen(false)}>Publicações</Link>
            <Link href="/#contato" onClick={() => setOpen(false)}>Contato</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
