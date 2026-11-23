import type { Metadata } from "next";
import { HighlightCard } from "@/components/highlight-card";
import { highlights } from "@/lib/highlights";

export const metadata: Metadata = {
  title: "Destaques",
  description: "Projetos de georreferenciamento, engenharia de dados, infraestrutura e automação de Enzo Sá de Santana.",
};

export default function HighlightsPage() {
  const [featured, ...otherProjects] = highlights;

  return (
    <main className="wrap highlights-page" id="conteudo">
      <header className="page-heading">
        <h1>Destaques</h1>
        <p>Da sinalização da CET-Rio aos pipelines da assistência social. Aqui conto o que fiz em cada projeto.</p>
      </header>
      <section aria-label="Projetos selecionados" className="highlights-grid">
        <HighlightCard project={featured} featured />
        {otherProjects.map((project) => <HighlightCard key={project.slug} project={project} />)}
      </section>
    </main>
  );
}
