import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap case-page not-found-page" id="conteudo">
      <header className="page-heading patterned-heading">
        <div>
          <h1>Página não encontrada</h1>
          <p>Veja os projetos ou volte à página inicial do portfólio.</p>
          <div className="actions">
            <Link className="button button-primary" href="/destaques/">Ver projetos</Link>
            <Link className="button" href="/">Voltar ao início</Link>
          </div>
        </div>
      </header>
    </main>
  );
}
