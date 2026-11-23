import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap case-page" id="conteudo">
      <header className="page-heading">
        <h1>Página não encontrada</h1>
        <p>Confira a seleção de projetos e experiências.</p>
      </header>
      <Link className="button button-primary" href="/destaques/">Ver destaques</Link>
    </main>
  );
}
