type Source = { label: string; href: string };

export type HighlightVisual =
  | { kind: "photo"; src: string; alt: string; caption: string; credit?: Source }
  | { kind: "workflow" | "diagram"; caption: string };

type Highlight = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  accent: "violet" | "blue";
  visual: HighlightVisual;
  sections: {
    problem: string;
    contribution: string;
    delivery?: string;
    impact: string;
  };
  sources: Source[];
  gallery?: Extract<HighlightVisual, { kind: "photo" }>[];
};

export const linkedinProfile = "https://www.linkedin.com/in/enzosa/";
export const emailAddress = "profissionalenzosa@outlook.com";

export const highlights: [Highlight, ...Highlight[]] = [
  {
    slug: "pequenos-cariocas",
    title: "Pequenos Cariocas",
    context: "Assistência Social · Dados para a primeira infância",
    summary: "Participei, pela equipe de dados da SMAS, de uma iniciativa que integra informações para apoiar crianças e famílias no Rio.",
    accent: "blue",
    visual: {
      kind: "photo",
      src: "/destaques/pequenos-cariocas.webp",
      alt: "Representantes da Prefeitura na apresentação da Política Municipal Integrada da Primeira Infância Carioca",
      caption: "Apresentação da Política Municipal Integrada da Primeira Infância Carioca.",
      credit: { label: "Foto institucional da SMAS", href: "https://assistenciasocial.prefeitura.rio/noticias/prefeitura-do-rio-apresenta-politica-municipal-integrada-da-primeira-infancia-carioca/" },
    },
    sections: {
      problem: "Informações sobre a primeira infância ficam distribuídas entre áreas como saúde, educação e assistência social. Reuni-las ajuda a Prefeitura a enxergar as necessidades das famílias.",
      contribution: "Participei do Pequenos Cariocas pela equipe de dados da Secretaria Municipal de Assistência Social.",
      delivery: "A IplanRio integrou as bases municipais e desenvolveu o painel de acompanhamento usado no programa. A iniciativa reúne equipes de diferentes órgãos da Prefeitura.",
      impact: "A integração ajuda a identificar crianças e famílias em situação de vulnerabilidade e a orientar seu acesso a serviços públicos.",
    },
    sources: [
      { label: "Pequenos Cariocas na IplanRio", href: "https://iplanrio.prefeitura.rio/noticias/tecnologia-integra-dados-para-apoiar-a-primeira-infancia-carioca/" },
      { label: "Apresentação do programa pela SMAS", href: "https://assistenciasocial.prefeitura.rio/noticias/prefeitura-do-rio-apresenta-politica-municipal-integrada-da-primeira-infancia-carioca/" },
    ],
  },
  {
    slug: "placas-de-transito-no-mapa",
    title: "Placas de trânsito no mapa",
    context: "CET-Rio · Georreferenciamento",
    summary: "Durante meu estágio na CET-Rio, automatizei em Python o envio das imagens das vias do Rio ao Mapillary.",
    accent: "violet",
    visual: {
      kind: "photo",
      src: "/destaques/mapa-cet-rio.webp",
      alt: "Mapa do Rio de Janeiro com as vias filmadas traçadas em azul no Mapillary",
      caption: "Em azul, as vias filmadas pela CET-Rio e processadas no Mapillary.",
    },
    sections: {
      problem: "A CET-Rio precisava catalogar as placas de trânsito da cidade para ter um inventário georreferenciado da sinalização.",
      contribution: "Durante meu estágio de TI, automatizei em Python o envio ao Mapillary das imagens que a equipe da CET-Rio registrou nas vias.",
      delivery: "A equipe filmou as vias e usou as imagens do Mapillary para organizar o inventário no QGIS. A CET-Rio conduziu o trabalho em parceria com o Banco Mundial, que desenvolveu a ferramenta de QGIS usada no inventário.",
      impact: "O trabalho ajudou a Prefeitura a construir e publicar um mapa de limites de velocidade, que serve de base para decisões de segurança viária.",
    },
    sources: [
      { label: "Publicação original no LinkedIn", href: "https://pt.linkedin.com/posts/enzosa_georreferenciamento-de-placas-no-rio-activity-7262834245549608960-vQ9K" },
      { label: "Relatório da CET-Rio", href: "https://cetrio.prefeitura.rio/wp-content/uploads/sites/36/2025/04/3-Art.-2-III-RELATORIO-ANUAL-DA-GESTAO-1.pdf" },
      { label: "Relatório do Banco Mundial", href: "https://documents1.worldbank.org/curated/en/099029202032633685/pdf/IDU-de453edc-c5f2-4d0d-8274-6d5730b46bf5.pdf" },
    ],
  },
  {
    slug: "ci-cd-na-smas",
    title: "Como a SMAS entrega mudanças nos pipelines",
    context: "Assistência Social · CI/CD",
    summary: "Reestruturei a esteira de dados da SMAS em fluxos separados para validação, testes e implantação.",
    accent: "violet",
    visual: { kind: "workflow", caption: "Diagrama dos cinco fluxos documentados no PR público da SMAS." },
    sections: {
      problem: "Um único workflow reunia as verificações de código e a implantação dos pipelines de dados da secretaria.",
      contribution: "Reestruturei a esteira no GitHub Actions. Separei lint, testes, validação de modelos dbt, verificações de segurança e implantação. Também configurei as verificações para os arquivos alterados no pull request.",
      delivery: "A equipe incorporou a mudança ao repositório de pipelines da SMAS, com implantação automatizada no Prefect.",
      impact: "A equipe consegue localizar em qual etapa uma mudança falhou e separar o que precisa ser validado do que está pronto para implantação.",
    },
    sources: [
      { label: "Pull request no repositório da SMAS", href: "https://github.com/prefeitura-rio-smas/pipelines/pull/90" },
    ],
  },
  {
    slug: "operacao-de-datahall-no-cor",
    title: "Da operação de TI à liderança de datahall",
    context: "Centro de Operações Rio · Infraestrutura",
    summary: "Passei da operação de infraestrutura crítica à liderança técnica de datahall no Centro de Operações Rio.",
    accent: "blue",
    visual: {
      kind: "photo",
      src: "/destaques/enzo-no-cor.webp",
      alt: "Enzo Sá de Santana no mezanino do Centro de Operações Rio, com a sala de operações ao fundo",
      caption: "No mezanino do Centro de Operações Rio.",
    },
    sections: {
      problem: "O Centro de Operações Rio depende de infraestrutura de TI disponível para dar suporte a operações contínuas da cidade.",
      contribution: "Trabalhei na operação de infraestrutura crítica como técnico em informação e comunicação. Depois, passei a técnico em operações de datahall e assumi responsabilidades de liderança técnica.",
      delivery: "O datahall fazia parte da estrutura de suporte à CIVITAS, a central de inteligência da Prefeitura instalada no COR.",
      impact: "Essa experiência me colocou perto de operações que dependem de estabilidade e resposta rápida. Levei essa perspectiva de operação para meu trabalho seguinte em engenharia de dados.",
    },
    sources: [
      { label: "A CIVITAS no Centro de Operações Rio", href: "https://cor.rio/prefeitura-do-rio-lanca-a-central-de-inteligencia-vigilancia-e-tecnologia-de-apoio-a-seguranca-publica-civitas-e-anuncia-parceria-com-disque-denuncia/" },
    ],
    gallery: [
      {
        kind: "photo",
        src: "/destaques/apresentacao-cor.webp",
        alt: "Enzo apresentando em frente a um painel com informações sobre a estrutura do COR",
        caption: "Uma apresentação no Centro de Operações Rio.",
      },
    ],
  },
  {
    slug: "promobot",
    title: "PromoBot",
    context: "Projeto pessoal · Automação",
    summary: "Criei um bot que reúne, filtra e distribui ofertas automaticamente pelo Telegram e pelo WhatsApp.",
    accent: "violet",
    visual: { kind: "diagram", caption: "Diagrama do fluxo de processamento documentado no repositório do PromoBot." },
    sections: {
      problem: "As promoções chegam por fontes diferentes. Conferir preços, remover repetições e publicar em mais de um canal vira trabalho manual.",
      contribution: "Criei um bot em Python que reúne ofertas, aplica filtros, elimina duplicatas, gera links de afiliados e publica no Telegram e no WhatsApp. Também construí um painel para configurar a operação e acompanhar as publicações.",
      delivery: "Entreguei o bot de publicação e um painel para operar o fluxo sem alterar o código.",
      impact: "O projeto automatiza o fluxo da descoberta até a publicação. Um mesmo processamento de ofertas atende a canais diferentes.",
    },
    sources: [
      { label: "Código e documentação do PromoBot", href: "https://github.com/enzostana/Promobot" },
    ],
  },
];
