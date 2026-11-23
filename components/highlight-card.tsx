import { ChevronRight, GitBranch, ListFilter, Send, Tags } from "lucide-react";
import Image from "next/image";
import { highlights, type HighlightVisual } from "@/lib/highlights";

const workflows = ["Lint", "Testes", "Modelos dbt", "Segurança", "Deploy"];

export function ProjectVisual({ visual, sizes, projectSlug, eager = false }: {
  visual: HighlightVisual;
  sizes: string;
  projectSlug?: string;
  eager?: boolean;
}) {
  const style = projectSlug ? { viewTransitionName: `capa-${projectSlug}` } : undefined;

  if (visual.kind === "photo") {
    return (
      <div className="project-visual project-photo" style={style}>
        <Image src={visual.src} alt={visual.alt} sizes={sizes} loading={eager ? "eager" : undefined} fill />
      </div>
    );
  }

  if (visual.kind === "workflow") {
    return (
      <div className="project-visual visual-workflow" style={style}>
        <div className="workflow-window">
          <p><GitBranch size={16} aria-hidden="true" /> GitHub Actions</p>
          <ul>{workflows.map((name) => <li key={name}>{name}</li>)}</ul>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual visual-diagram" style={style}>
      <ol className="diagram-flow">
        <li><ListFilter size={19} aria-hidden="true" /> Coleta</li>
        <li><Tags size={19} aria-hidden="true" /> Filtros</li>
        <li><Send size={19} aria-hidden="true" /> Publicação</li>
      </ol>
      <p>Telegram e WhatsApp</p>
    </div>
  );
}

export function ProjectFigure({ visual, projectSlug }: { visual: HighlightVisual; projectSlug?: string }) {
  return (
    <figure className="case-figure">
      <ProjectVisual visual={visual} projectSlug={projectSlug} eager={Boolean(projectSlug)} sizes="(min-width: 64rem) 35rem, 91vw" />
      <figcaption>
        {visual.caption}
        {visual.kind === "photo" && visual.credit && (
          <> <a className="text-link" href={visual.credit.href}>{visual.credit.label}</a></>
        )}
      </figcaption>
    </figure>
  );
}

export function HighlightCard({ project, featured = false, headingLevel = 2 }: {
  project: (typeof highlights)[number];
  featured?: boolean;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <article className={featured ? "highlight-card featured" : "highlight-card"} data-accent={project.accent}>
      <div className="highlight-copy">
        <Heading>{project.title}</Heading>
        <p className="highlight-context">{project.context}</p>
        <p className="highlight-summary">{project.summary}</p>
        <a className="project-link" href={`/destaques/${project.slug}/`}>
          Ver projeto <span className="sr-only">{project.title}</span>
          <ChevronRight size={17} aria-hidden="true" />
        </a>
      </div>
      <ProjectVisual visual={project.visual} projectSlug={project.slug} sizes="(min-width: 72rem) 35rem, (min-width: 48rem) 45vw, 91vw" />
    </article>
  );
}
