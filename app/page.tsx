import Image from "next/image";
import Link from "next/link";
import { HighlightCard } from "@/components/highlight-card";
import { LinkedInPosts } from "@/components/linkedin-posts";
import { homeProjects, linkedinProfile } from "@/lib/highlights";

const stack = [
  { group: "Modelagem e análise", tools: ["SQL", "dbt", "BigQuery", "Looker Studio"] },
  { group: "Pipelines e nuvem", tools: ["Python", "Prefect", "Google Cloud", "Docker"] },
  { group: "Qualidade e entrega", tools: ["GitHub Actions", "Recce", "SQLFluff", "pytest"] },
];

export default function Home() {
  const [featured, ...otherProjects] = homeProjects;

  return (
    <main id="conteudo">
      <section className="hero wrap" id="inicio" aria-labelledby="nome">
        <div className="hero-copy">
          <h1 id="nome">
            <Image src="/marca/assinatura.svg" alt="Enzo Sá de Santana" width={834} height={248} preload />
          </h1>
          <p className="hero-role">Engenheiro de dados</p>
          <p className="hero-intro">Na assistência social do Rio, eu junto dados de sistemas diferentes pra ajudar as equipes a acompanhar atendimentos e serviços.</p>
          <div className="actions">
            <Link className="button button-primary" href="#projetos">Ver projetos</Link>
            <a className="button" href={linkedinProfile}>LinkedIn</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true" />
      </section>

      <section className="wrap content-section" id="projetos" aria-labelledby="projetos-titulo">
        <h2 className="section-title" id="projetos-titulo"><span id="produtos">Projetos</span></h2>
        <div className="highlights-grid">
          <HighlightCard project={featured} headingLevel={3} featured />
          {otherProjects.map((project) => <HighlightCard key={project.slug} project={project} headingLevel={3} />)}
        </div>
        <Link className="text-link gallery-index" href="/destaques/">Ver todos os projetos</Link>
      </section>

      <section className="wrap content-section" id="sobre" aria-labelledby="sobre-titulo">
        <h2 className="section-title" id="sobre-titulo"><span id="trajetoria">Minha trajetória</span></h2>
        <div className="trajectory">
          <div className="trajectory-copy">
            <p>Comecei no suporte de TI da CET-Rio. No estágio, automatizei o envio das imagens das vias ao Mapillary e, em novembro de 2024, compartilhei a conclusão das filmagens feitas pela equipe.</p>
            <p>No Centro de Operações Rio, passei do suporte à operação e à liderança técnica do datahall. Monitorei a infraestrutura e atendi incidentes que afetavam a operação. Também voltei à CET-Rio para um projeto de MLOps, em que implantei modelos de IA localmente.</p>
            <p>Hoje trabalho na equipe de dados da Secretaria Municipal de Assistência Social. Modelo tabelas no BigQuery com dbt e orquestro pipelines com Prefect. Também estudo Engenharia de Software na Universidade Veiga de Almeida.</p>
          </div>
          <div className="trajectory-photos">
            <figure className="trajectory-scene">
              <div className="trajectory-scene-photo">
                <Image
                  src="/destaques/compstat.webp"
                  alt="Ao microfone no CompStat, com as bandeiras e o painel da Prefeitura do Rio ao fundo"
                  sizes="(min-width: 48rem) 22vw, 91vw"
                  fill
                />
              </div>
              <figcaption>Ao microfone no CompStat</figcaption>
            </figure>
            <figure className="trajectory-scene">
              <div className="trajectory-scene-photo">
                <Image
                  src="/destaques/apresentacao-cor.webp"
                  alt="Ao lado de um painel sobre a estrutura do Centro de Operações Rio"
                  sizes="(min-width: 48rem) 22vw, 91vw"
                  fill
                />
              </div>
              <figcaption>Apresentação no Centro de Operações Rio</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="wrap content-section" id="tecnologias" aria-labelledby="tecnologias-titulo">
        <h2 className="section-title" id="tecnologias-titulo">Tecnologias</h2>
        <div className="tech-stack">
          {stack.map(({ group, tools }) => (
            <div key={group}>
              <h3>{group}</h3>
              <ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <LinkedInPosts />

      <section className="wrap content-section" id="contato" aria-labelledby="contato-titulo">
        <div className="contact-panel">
          <div>
            <h2 className="section-title" id="contato-titulo">Contato</h2>
            <p>Quer conversar sobre dados ou algum projeto?</p>
          </div>
          <div className="actions">
            <a className="button button-primary" href={linkedinProfile}>
              <Image src="/linkedin-mark.svg" alt="" width={16} height={16} />
              LinkedIn
            </a>
            <a className="button" href="https://wa.me/5521986138395">
              <Image src="/whatsapp-mark.svg" alt="" width={16} height={16} />
              WhatsApp
            </a>
            <a className="button" href="https://github.com/enzostana">
              <Image src="/github-mark.svg" alt="" width={16} height={16} />
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
