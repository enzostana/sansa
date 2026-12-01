import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectFigure } from "@/components/highlight-card";
import { ProjectGallery } from "@/components/project-gallery";
import { highlights } from "@/lib/highlights";

type Props = { params: Promise<{ projeto: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return highlights.map(({ slug }) => ({ projeto: slug }));
}

async function findProject(params: Props["params"]) {
  const { projeto } = await params;
  const project = highlights.find(({ slug }) => slug === projeto);

  if (!project) notFound();

  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);

  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { title, context, intro, visual, gallery, story, sources } = await findProject(params);

  return (
    <main className="wrap case-page" id="conteudo">
      <Link href="/destaques/" className="back-link text-link">Todos os projetos</Link>
      <article>
        <header className="page-heading case-heading">
          <h1>{title}</h1>
          <p className="highlight-context">{context}</p>
          <p className="case-intro">{intro}</p>
        </header>
        <div className="case-grid">
          <div className="case-media">
            {gallery?.length ? (
              <ProjectGallery>
                <ProjectFigure visual={visual} eager />
                {gallery.map((photo) => <ProjectFigure visual={photo} key={photo.src} />)}
              </ProjectGallery>
            ) : <ProjectFigure visual={visual} eager />}
          </div>
          <div className="case-story">
            {story.map(({ heading, text }) => (
              <section key={heading}><h2>{heading}</h2><p>{text}</p></section>
            ))}
            <section className="case-sources" aria-labelledby="fontes">
              <h2 id="fontes">Fontes</h2>
              <ul>
                {sources.map(({ label, href }) => (
                  <li key={href}><a className="text-link" href={href}>{label}</a></li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
