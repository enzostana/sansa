import { Database, GitBranch, ListFilter, Send, Tags, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Highlight, HighlightVisual } from "@/lib/highlights";

const workflows = ["Lint", "Testes", "Modelos dbt", "Segurança", "Implantação"];

function ProjectVisual({ visual, sizes, eager = false }: {
  visual: HighlightVisual;
  sizes: string;
  eager?: boolean;
}) {
  if (visual.kind === "photo") {
    return (
      <div className="project-visual project-photo">
        <Image src={visual.src} alt={visual.alt} sizes={sizes} loading={eager ? "eager" : undefined} fill />
      </div>
    );
  }

  if (visual.kind === "workflow") {
    return (
      <div className="project-visual visual-diagram">
        <div className="workflow-window">
          <p><GitBranch size={18} aria-hidden="true" /> GitHub Actions</p>
          <ul>{workflows.map((name) => <li key={name}>{name}</li>)}</ul>
        </div>
      </div>
    );
  }

  if (visual.kind === "prontuario") {
    return (
      <div className="project-visual visual-diagram">
        <div className="workflow-window">
          <p><Database size={18} aria-hidden="true" /> BigQuery e dbt</p>
          <ul aria-label="Dados por usuário e unidade">
            <li><UserRound size={16} aria-hidden="true" /> Usuário e unidade</li>
            <li>Cadastro</li>
            <li>Históricos por domínio</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual visual-diagram">
      <div className="diagram">
        <ol className="diagram-flow">
          <li><ListFilter size={22} aria-hidden="true" /> Coleta</li>
          <li><Tags size={22} aria-hidden="true" /> Filtros e deduplicação</li>
          <li><Send size={22} aria-hidden="true" /> Publicação</li>
        </ol>
        <p>Telegram e WhatsApp</p>
      </div>
    </div>
  );
}

export function ProjectFigure({ visual, eager }: { visual: HighlightVisual; eager?: boolean }) {
  return (
    <figure className="case-figure">
      <ProjectVisual visual={visual} eager={eager} sizes="(min-width: 60rem) 45vw, 91vw" />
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
  project: Highlight;
  featured?: boolean;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <article className={featured ? "highlight-card featured" : "highlight-card"}>
      <div className="highlight-copy">
        <Heading>{project.title}</Heading>
        <p className="highlight-context">{project.context}</p>
        <p className="highlight-summary">{project.summary}</p>
        <Link className="project-link text-link" href={`/destaques/${project.slug}/`}>
          Ver projeto<span className="sr-only"> {project.title}</span>
        </Link>
      </div>
      <ProjectVisual visual={project.visual} sizes="(min-width: 48rem) 45vw, 91vw" />
    </article>
  );
}
