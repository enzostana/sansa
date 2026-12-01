import type { Metadata } from "next";
import { HighlightCard } from "@/components/highlight-card";
import { highlights } from "@/lib/highlights";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos de engenharia de dados, georreferenciamento, infraestrutura e automação de Enzo Sá de Santana.",
};

export default function HighlightsPage() {
  const [featured, ...otherProjects] = highlights;

  return (
    <main className="wrap highlights-page" id="conteudo">
      <header className="page-heading patterned-heading">
        <div>
          <h1>Projetos</h1>
          <p>O que fiz em engenharia de dados, automação e infraestrutura.</p>
        </div>
      </header>
      <section aria-label="Lista de projetos" className="highlights-grid">
        <HighlightCard project={featured} featured />
        {otherProjects.map((project) => <HighlightCard key={project.slug} project={project} />)}
      </section>
    </main>
  );
}
