type Source = { label: string; href: string };

export type HighlightVisual =
  | { kind: "photo"; src: string; alt: string; caption: string; credit?: Source }
  | { kind: "workflow" | "promobot" | "prontuario"; caption: string };

export type Highlight = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  visual: HighlightVisual;
  intro: string;
  story: { heading: string; text: string }[];
  sources: Source[];
  gallery?: Extract<HighlightVisual, { kind: "photo" }>[];
};

export const linkedinProfile = "https://www.linkedin.com/in/enzosa/";
export const emailAddress = "profissionalenzosa@outlook.com";

const infantPolicy = "https://assistenciasocial.prefeitura.rio/noticias/prefeitura-do-rio-apresenta-politica-municipal-integrada-da-primeira-infancia-carioca/";
export const worldBankReport = "https://documents1.worldbank.org/curated/en/099029202032633685/pdf/IDU-de453edc-c5f2-4d0d-8274-6d5730b46bf5.pdf";

export const homeProjects: [Highlight, ...Highlight[]] = [
  {
    slug: "pequenos-cariocas",
    title: "Pequenos Cariocas",
    context: "SMAS · Primeira infância",
    summary: "Contribuí com os dados da assistência social que a Prefeitura cruzou com outras bases para localizar famílias e identificar crianças sem acesso a serviços como a creche.",
    visual: {
      kind: "photo",
      src: "/destaques/pequenos-cariocas.webp",
      alt: "Representantes da Prefeitura na apresentação da Política Municipal Integrada da Primeira Infância Carioca",
      caption: "Apresentação da Política Municipal Integrada da Primeira Infância Carioca.",
      credit: { label: "Foto institucional da SMAS", href: infantPolicy },
    },
    intro: "No Pequenos Cariocas, a Prefeitura do Rio reúne dados de saúde, educação e assistência social para localizar famílias e identificar crianças que precisam de atendimento.",
    story: [
      {
        heading: "Minha parte na SMAS",
        text: "Pela equipe de dados da SMAS, contribuí com os dados da assistência social usados no cruzamento. A IplanRio integrou as bases municipais e desenvolveu o painel de acompanhamento.",
      },
      {
        heading: "Busca ativa e acesso à creche",
        text: "Com as bases reunidas, as equipes conseguem localizar famílias e identificar crianças sem matrícula. Isso ajuda a decidir quais casos precisam de busca ativa e a orientar o acesso à creche e a outros serviços da primeira infância.",
      },
    ],
    sources: [
      { label: "Como a IplanRio integrou as bases", href: "https://iplanrio.prefeitura.rio/noticias/tecnologia-integra-dados-para-apoiar-a-primeira-infancia-carioca/" },
      { label: "Apresentação do programa pela SMAS", href: infantPolicy },
      { label: "Minha publicação no LinkedIn", href: "https://pt.linkedin.com/posts/enzosa_pequenos-cariocas-activity-7532088539841261568-YnLH" },
    ],
  },
  {
    slug: "prontuario-eletronico",
    title: "Prontuário Eletrônico",
    context: "SMAS · Modelagem de dados",
    summary: "Modelei uma tabela com uma linha por usuário e unidade para reunir históricos de vários serviços da assistência social, com atualização independente por tema.",
    visual: { kind: "prontuario", caption: "O modelo reúne cadastro e históricos em uma linha por usuário e unidade." },
    intro: "Os painéis da assistência social precisam consultar dados de vários serviços. Cada serviço atualiza suas informações em um ritmo diferente.",
    story: [
      {
        heading: "Uma linha por usuário e unidade",
        text: "Modelei a tabela com dbt no BigQuery. Cada linha representa um usuário em uma unidade. Agrupei os históricos por assunto, como atendimentos, e separei as atualizações por domínio para que cada parte rode no seu próprio ritmo.",
      },
      {
        heading: "Validação em homologação",
        text: "No PR #163, documentei a proposta e a validação em homologação. Comparei os registros antes e depois da mudança para conferir que a nova estrutura preservava as participações dos profissionais nos atendimentos.",
      },
    ],
    sources: [
      { label: "Proposta e validação no PR #163", href: "https://github.com/prefeitura-rio-smas/pipelines/pull/163" },
    ],
  },
  {
    slug: "promobot",
    title: "PromoBot",
    context: "Projeto pessoal · Automação",
    summary: "Criei um fluxo em Python para filtrar ofertas repetidas e publicar no Telegram e no WhatsApp sem copiar a mesma mensagem à mão.",
    visual: { kind: "promobot", caption: "O mesmo fluxo trata ofertas de várias fontes e publica nos dois canais." },
    intro: "A mesma oferta aparece em mais de uma fonte. Eu precisava conferir preço e desconto, eliminar repetições e publicar a mensagem à mão em cada canal.",
    story: [
      {
        heading: "Da coleta à publicação",
        text: "Escrevi em Python um fluxo que coleta ofertas de canais do Telegram e de marketplaces. Ele padroniza os preços, aplica filtros de preço e desconto, identifica duplicatas pelo produto ou pelo link e publica no Telegram e no WhatsApp.",
      },
      {
        heading: "Regras num só lugar",
        text: "Separei as regras de processamento dos adaptadores de envio. Assim, os dois canais usam os mesmos filtros e a mesma deduplicação. Também fiz um painel para ajustar filtros e destinos sem mexer no código.",
      },
    ],
    sources: [
      { label: "Código e documentação do PromoBot", href: "https://github.com/enzostana/Promobot" },
    ],
  },
];

export const highlights: Highlight[] = [
  ...homeProjects,
  {
    slug: "placas-de-transito-no-mapa",
    title: "Placas de trânsito no mapa",
    context: "CET-Rio · Georreferenciamento",
    summary: "No meu estágio na CET-Rio, automatizei em Python o envio ao Mapillary das imagens usadas para mapear a sinalização das vias.",
    visual: {
      kind: "photo",
      src: "/destaques/mapa-cet-rio.webp",
      alt: "Mapa do Rio de Janeiro com as vias filmadas traçadas em azul no Mapillary",
      caption: "Em azul, as vias filmadas pela CET-Rio e processadas no Mapillary.",
    },
    intro: "A CET-Rio precisava registrar onde estavam as placas de trânsito da cidade. A equipe filmou as vias para montar um inventário georreferenciado da sinalização.",
    story: [
      {
        heading: "Do registro nas ruas ao mapa",
        text: "Durante meu estágio de TI, automatizei em Python o envio das imagens da equipe ao Mapillary. A CET-Rio usou essas imagens para montar o inventário no QGIS, com uma ferramenta que o Banco Mundial desenvolveu para o projeto.",
      },
      {
        heading: "Mapa de limites de velocidade",
        text: "O inventário ajudou a Prefeitura a publicar um mapa de limites de velocidade das vias. O mapa passou a servir como referência para o trabalho de segurança viária.",
      },
    ],
    sources: [
      { label: "Minha publicação sobre o mapeamento", href: "https://pt.linkedin.com/posts/enzosa_georreferenciamento-de-placas-no-rio-activity-7262834245549608960-vQ9K" },
      { label: "Relatório da CET-Rio", href: "https://cetrio.prefeitura.rio/wp-content/uploads/sites/36/2025/04/3-Art.-2-III-RELATORIO-ANUAL-DA-GESTAO-1.pdf" },
      { label: "Relatório do Banco Mundial", href: worldBankReport },
    ],
  },
  {
    slug: "ci-cd-na-smas",
    title: "Como a SMAS entrega mudanças nos pipelines",
    context: "SMAS · CI/CD",
    summary: "Separei lint, testes, validação dbt, segurança e implantação no GitHub Actions para a equipe identificar em qual etapa uma mudança falhou.",
    visual: { kind: "workflow", caption: "Os cinco fluxos que separei no GitHub Actions." },
    intro: "A validação do código e a implantação dos pipelines de dados da SMAS rodavam no mesmo workflow. Quando algo falhava, a equipe precisava identificar em qual etapa estava o problema.",
    story: [
      {
        heading: "Validação por etapa",
        text: "Separei lint, testes, validação dos modelos dbt, verificações de segurança e implantação no GitHub Actions. Também configurei o lint para rodar sobre os arquivos alterados no pull request.",
      },
      {
        heading: "Implantação pelo Prefect",
        text: "A equipe incorporou a mudança ao repositório de pipelines da SMAS. O Prefect ficou com um fluxo de implantação próprio, separado das verificações que a equipe consulta ao revisar o código.",
      },
    ],
    sources: [
      { label: "Pull request #90 no repositório da SMAS", href: "https://github.com/prefeitura-rio-smas/pipelines/pull/90" },
    ],
  },
  {
    slug: "operacao-de-datahall-no-cor",
    title: "Operação de datahall no COR",
    context: "Centro de Operações Rio · Infraestrutura",
    summary: "Passei do suporte de TI à operação e à liderança técnica do datahall do COR, onde monitorei a infraestrutura e atendi incidentes.",
    visual: {
      kind: "photo",
      src: "/destaques/enzo-no-cor.webp",
      alt: "Enzo Sá de Santana no mezanino do Centro de Operações Rio, com a sala de operações ao fundo",
      caption: "No mezanino do Centro de Operações Rio.",
    },
    intro: "O Centro de Operações Rio precisa manter sua infraestrutura de TI disponível para as equipes que operam a cidade. O datahall também dá suporte à CIVITAS, a central de inteligência da Prefeitura instalada no COR.",
    story: [
      {
        heading: "Do suporte à operação",
        text: "Comecei no suporte de TI e passei à operação do datahall, onde monitorei a infraestrutura e atendi incidentes. Depois assumi responsabilidades de liderança técnica na operação.",
      },
    ],
    sources: [
      { label: "A CIVITAS no Centro de Operações Rio", href: "https://cor.rio/prefeitura-do-rio-lanca-a-central-de-inteligencia-vigilancia-e-tecnologia-de-apoio-a-seguranca-publica-civitas-e-anuncia-parceria-com-disque-denuncia/" },
    ],
    gallery: [
      {
        kind: "photo",
        src: "/destaques/apresentacao-cor.webp",
        alt: "Enzo apresentando em frente a um painel com informações sobre a estrutura do COR",
        caption: "Apresentação no Centro de Operações Rio.",
      },
    ],
  },
];
