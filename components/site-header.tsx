"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const viewingProjects = pathname.startsWith("/destaques");
  const closeMenu = () => setOpen(false);

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          closeMenu();
          toggle.current?.focus();
        }
      }}>
        <div className="wrap site-header-inner">
          <Link className="brand" href="/" aria-label="Início" onClick={closeMenu}>
            <Image src="/marca/urso.svg" width={52} height={52} alt="" />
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
            <Link href={pathname === "/" ? "/#projetos" : "/destaques/"} aria-current={viewingProjects ? "location" : undefined} onClick={closeMenu}>Projetos</Link>
            <Link href="/#sobre" onClick={closeMenu}>Sobre</Link>
            <Link href="/#tecnologias" onClick={closeMenu}>Tecnologias</Link>
            <Link href="/#linkedin" onClick={closeMenu}>Publicações</Link>
            <Link href="/#contato" onClick={closeMenu}>Contato</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
