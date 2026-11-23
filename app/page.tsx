import Image from "next/image";
import Link from "next/link";
import { HighlightCard } from "@/components/highlight-card";
import { LinkedInPosts } from "@/components/linkedin-posts";
import { highlights, linkedinProfile } from "@/lib/highlights";

const timeline = [
  {
    role: "Estagiário de TI",
    organization: "CET-Rio",
    skills: ["Automação com Python", "Georreferenciamento", "Suporte de TI"],
  },
  {
    role: "Técnico de TI",
    organization: "Centro de Operações Rio (COR)",
    skills: ["Suporte técnico", "Diagnóstico de incidentes", "Infraestrutura de TI"],
  },
  {
    role: "Técnico de Operações em Datahall",
    organization: "Centro de Operações Rio (COR)",
    skills: ["Monitoramento de infraestrutura", "Operação de datahall", "Atendimento a incidentes"],
  },
  {
    role: "Líder Técnico em Operações de Datahall",
    organization: "Centro de Operações Rio (COR)",
    skills: ["Liderança técnica", "Coordenação de plantão", "Priorização de incidentes"],
  },
  {
    role: "Engenheiro de Dados",
    organization: "Secretaria Municipal de Assistência Social (SMAS)",
    skills: ["SQL e BigQuery", "Pipelines de dados", "dbt", "Orquestração com Prefect"],
    current: true,
  },
  {
    role: "Engenheiro de MLOps",
    organization: "CET-Rio",
    skills: ["Implantação local de modelos de IA", "Modelos quantizados"],
    current: true,
  },
];

export default function Home() {
  return (
    <main id="conteudo">
      <section className="hero wrap" aria-labelledby="nome">
        <div className="hero-copy">
          <h1 id="nome">Enzo Sá <span>de Santana</span></h1>
          <p className="hero-intro">Comecei na TI da CET-Rio, passei pela operação do COR e hoje trabalho com engenharia de dados na assistência social do Rio.</p>
          <div className="actions" id="contato">
            <Link className="button button-primary" href="/destaques/">Ver destaques</Link>
            <a className="button" href={linkedinProfile}>
              <Image src="/linkedin-mark.svg" alt="" width={16} height={16} />
              Falar comigo no LinkedIn
            </a>
            <a className="button" href="https://wa.me/5521986138395">
              <Image src="/whatsapp-mark.svg" alt="" width={16} height={16} />
              WhatsApp
            </a>
            <a className="button github-member" href="https://github.com/enzostana">
              <Image src="/github-mark.svg" alt="" width={16} height={16} />
              GitHub Member
            </a>
          </div>
        </div>
        <figure className="portrait">
          <div className="portrait-frame">
            <Image
              src="/destaques/compstat.webp"
              alt="Enzo Sá de Santana ao microfone no CompStat, com as bandeiras e o painel da Prefeitura do Rio"
              sizes="(min-width: 80rem) 32rem, (min-width: 48rem) 42vw, 91vw"
              fill
              preload
            />
          </div>
          <figcaption>Ao microfone no CompStat</figcaption>
        </figure>
      </section>

      <section className="wrap content-section" id="produtos" aria-labelledby="destaques-titulo">
        <div className="section-heading">
          <h2 id="destaques-titulo">Destaques</h2>
          <Link className="text-link" href="/destaques/">Ver todos os destaques</Link>
        </div>
        <HighlightCard project={highlights[0]} featured headingLevel={3} />
      </section>

      <section className="wrap content-section trajectory" id="trajetoria" aria-labelledby="trajetoria-titulo">
        <h2 id="trajetoria-titulo">Minha trajetória</h2>
        <ol className="timeline" role="list">
          {timeline.map(({ organization, role, skills, current }) => (
            <li className="timeline-entry" data-current={current} key={role}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-heading">
                <h3>{role}</h3>
                {current && <span className="timeline-status">Atuação atual</span>}
              </div>
              <p className="timeline-organization">{organization}</p>
              <ul className="timeline-skills" role="list" aria-label="Competências">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <figure className="trajectory-scene">
          <div className="trajectory-scene-photo">
            <Image
              src="/destaques/apresentacao-cor.webp"
              alt="Enzo ao lado de um painel sobre a estrutura do Centro de Operações Rio"
              sizes="(min-width: 80rem) 72rem, 91vw"
              fill
            />
          </div>
          <figcaption>Apresentação no Centro de Operações Rio</figcaption>
        </figure>
      </section>

      <LinkedInPosts />
    </main>
  );
}
