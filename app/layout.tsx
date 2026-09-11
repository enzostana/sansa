import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SANSA Studio — Software, AI & Digital Products.",
  description: "Criamos tecnologia que vira produto. Software, inteligência artificial e automação para transformar ideias em soluções reais.",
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
      <body className="antialiased">{children}</body>
    </html>
  );
}
