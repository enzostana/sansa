import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { emailAddress, linkedinProfile } from "@/lib/highlights";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Enzo Sá de Santana · Engenheiro de dados",
    template: "%s | Enzo Sá de Santana",
  },
  description: "Projetos, trajetória e contato de Enzo Sá de Santana, engenheiro de dados na Prefeitura do Rio de Janeiro.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        <SiteHeader />
        {children}
        <footer className="site-footer" id="rodape">
          <section className="wrap footer-institutions" aria-labelledby="instituicoes-titulo">
            <h2 id="instituicoes-titulo">Instituições ligadas aos projetos</h2>
            <ul className="institution-list">
              <li>
                <a href="https://prefeitura.rio/">
                  <span className="institution-mark">
                    <Image src="/instituicoes/prefeitura-do-rio.webp" alt="Prefeitura do Rio" width={520} height={211} />
                  </span>
                  <span>Minha atuação na assistência social, no COR e na CET-Rio</span>
                </a>
              </li>
              <li>
                <a href="https://bloombergcities.jhu.edu/program/mayors-challenge/2025-winning-cities">
                  <span className="institution-mark">
                    <Image className="institution-mark-on-light" src="/instituicoes/bloomberg-philanthropies.webp" alt="Bloomberg Philanthropies" width={520} height={163} />
                  </span>
                  <span>Reconhecimento ao projeto do Rio no Mayors Challenge</span>
                </a>
              </li>
              <li>
                <a href="https://documents1.worldbank.org/curated/en/099029202032633685/pdf/IDU-de453edc-c5f2-4d0d-8274-6d5730b46bf5.pdf">
                  <span className="institution-mark">
                    <Image className="institution-mark-on-light" src="/instituicoes/banco-mundial.webp" alt="Banco Mundial" width={600} height={121} />
                  </span>
                  <span>Apoio técnico ao projeto de sinalização da CET-Rio</span>
                </a>
              </li>
            </ul>
          </section>
          <div className="wrap footer-inner">
            <Link className="brand" href="/">Enzo Sá<span aria-hidden="true">.</span></Link>
            <div className="footer-links">
              <a className="text-link" href={linkedinProfile}>LinkedIn</a>
              <a className="text-link" href={`mailto:${emailAddress}`}>E-mail</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
