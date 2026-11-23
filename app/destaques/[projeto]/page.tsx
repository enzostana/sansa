import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { ProjectFigure } from "@/components/highlight-card";
import { ProjectGallery } from "@/components/project-gallery";
import { highlights } from "@/lib/highlights";

type Props = { params: Promise<{ projeto: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return highlights.map(({ slug }) => ({ projeto: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { projeto } = await params;
  const project = highlights.find(({ slug }) => slug === projeto);

  if (!project) notFound();

  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { projeto } = await params;
  const project = highlights.find(({ slug }) => slug === projeto);

  if (!project) notFound();

  const { problem, contribution, delivery, impact } = project.sections;
  const { visual } = project;

  return (
    <main className="wrap case-page" id="conteudo">
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Shared covers use cross-document transitions. */}
      <a href="/destaques/" className="back-link">
        <ChevronLeft size={18} aria-hidden="true" /> Todos os destaques
      </a>
      <article data-accent={project.accent}>
        <header className="page-heading case-heading">
          <h1>{project.title}</h1>
          <p className="highlight-context">{project.context}</p>
        </header>
        <div className="case-grid">
          <div className="case-media">
            {project.gallery?.length ? (
              <ProjectGallery>
                <ProjectFigure visual={visual} projectSlug={project.slug} />
                {project.gallery.map((photo) => <ProjectFigure visual={photo} key={photo.src} />)}
              </ProjectGallery>
            ) : <ProjectFigure visual={visual} projectSlug={project.slug} />}
          </div>
          <div className="case-story">
            <section><h2>O problema</h2><p>{problem}</p></section>
            <section><h2>O que eu fiz</h2><p>{contribution}</p></section>
            {delivery && <section><h2>O que foi entregue</h2><p>{delivery}</p></section>}
            <section><h2>Por que isso importa</h2><p>{impact}</p></section>
          </div>
        </div>
        <section className="case-sources" aria-labelledby="fontes">
          <h2 id="fontes">Fontes</h2>
          <ul>
            {project.sources.map(({ label, href }) => (
              <li key={href}><a className="text-link" href={href}>{label}</a></li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
