import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { emailAddress, worldBankReport } from "@/lib/highlights";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Enzo Sá de Santana · Engenheiro de dados",
    template: "%s | Enzo Sá de Santana",
  },
  description: "Projetos, trajetória e contato de Enzo Sá de Santana, engenheiro de dados na Prefeitura do Rio de Janeiro.",
  icons: { icon: "/favicon.svg", apple: "/marca/favicon-180.png" },
};

export const viewport: Viewport = { themeColor: "#121416" };

const institutions = [
  {
    name: "Prefeitura do Rio",
    image: "/instituicoes/prefeitura-do-rio.webp",
    width: 520,
    height: 211,
    url: "https://prefeitura.rio/",
    context: "Atuação na assistência social, no COR e na CET-Rio",
  },
  {
    name: "Bloomberg Philanthropies",
    image: "/instituicoes/bloomberg-philanthropies.webp",
    width: 520,
    height: 163,
    light: true,
    url: "https://bloombergcities.jhu.edu/program/mayors-challenge/2025-winning-cities",
    context: "Reconhecimento ao projeto do Rio no Mayors Challenge",
  },
  {
    name: "Banco Mundial",
    image: "/instituicoes/banco-mundial.webp",
    width: 600,
    height: 121,
    light: true,
    url: worldBankReport,
    context: "Apoio técnico ao projeto de sinalização da CET-Rio",
  },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        <SiteHeader />
        {children}
        <footer className="site-footer" id="rodape">
          <div className="wrap">
            <section aria-labelledby="instituicoes-titulo">
              <h2 id="instituicoes-titulo">Instituições ligadas aos projetos</h2>
              <ul className="institution-list">
                {institutions.map(({ name, image, width, height, light, url, context }) => (
                  <li key={name}>
                    <a href={url}>
                      <span className={light ? "institution-mark institution-mark-light" : "institution-mark"}>
                        <Image src={image} alt={name} width={width} height={height} />
                      </span>
                      <span>{context}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
            <div className="footer-inner">
              <Image src="/marca/urso.svg" width={44} height={44} alt="" />
              <div className="footer-links">
                <a className="text-link" href={`mailto:${emailAddress}`}>E-mail</a>
                <Link className="text-link" href="/#inicio">Voltar ao início</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
