import type { postTypes } from './content.config';

/** English is served at the root, Portuguese under `/pt`. */
export const langs = ['en', 'pt'] as const;
export type Lang = (typeof langs)[number];
type PostType = (typeof postTypes)[number];

export const htmlLang: Record<Lang, string> = { en: 'en', pt: 'pt-BR' };

export const contact = {
  email: 'ericr.souza@outlook.com',
  linkedin: 'https://www.linkedin.com/in/ericramosanalyticsengineer/',
  github: 'https://github.com/EricRSouza',
};

/** Prefixes a root-relative path with the language segment: `path('pt', '/about/')` → `/pt/about/`. */
export function path(lang: Lang, to = '/') {
  return lang === 'en' ? to : `/pt${to}`;
}

export function isLang(value: string): value is Lang {
  return (langs as readonly string[]).includes(value);
}

/** Formats a post date for the active language (e.g. `Nov 20, 2026` in EN, `20 de nov. de 2026` in PT). */
export function formatDate(date: Date, lang: Lang = 'en') {
  return new Intl.DateTimeFormat(htmlLang[lang], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** Interface strings. Each language must define every key. */
export const ui = {
  en: {
    siteDescription:
      'Eric Ramos Souza — Senior Analytics Engineer. Semantic modeling, Databricks, SQL, Power BI performance and investigative data analysis.',
    homeTitle: 'Senior Analytics Engineer',
    nav: { projects: 'Cases', blog: 'Lab', about: 'About' },
    contact: 'Contact',
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close menu',
    langLabel: 'Language',
    mainNav: 'Main navigation',
    homeAria: 'Eric Ramos Souza — Home',
    heroRole: 'Senior Analytics Engineer · BI, Modeling & Performance',
    heroTitle: 'Data architecture and BI built for measurable impact.',
    heroIntro:
      'I’m Eric Ramos Souza. For 6+ years I’ve designed semantic models, tuned Power BI & Databricks pipelines, and investigated operational data for BEES (AB InBev), Visa / Banco XP and Grupo Senff.',
    seeCases: 'Read case studies',
    aboutLink: 'Experience & stack',
    dossierTitle: 'Selected outcomes',
    dossierStack: 'Databricks · SQL · Power BI · DAX · Python',
    dossierCases: [
      {
        metric: '31×',
        unit: 'faster',
        title: 'Semantic model & DAX redesign at BEES (AB InBev)',
        detail: 'Cut severe dashboard latency by moving logic upstream to gold tables and rewriting heavy iterators.',
        href: '/blog/bees-semantic-model-31x/',
      },
      {
        metric: 'R$ 400k+',
        unit: 'in 3 mo · proj. R$ 2M+/yr',
        title: 'Cashback process leak uncovered via SQL reconciliation',
        detail: 'End-to-end event audit comparing benefit rules against actual payouts, turned into recurring checks.',
        href: '/blog/cashback-anomaly-investigation/',
      },
    ],
    workTitle: 'Case studies & live demos',
    workIntro: 'Real engineering and investigative work — anonymized where confidentiality applies — plus an open interactive Power BI build.',
    allProjects: 'All cases',
    viewProject: 'Read case study',
    capabilitiesTitle: 'Between data engineering and the business question.',
    capabilitiesIntro:
      'Most reporting breaks in the gap between raw tables and the decision a team makes every week. I own that boundary: modeling, performance, and investigation.',
    capabilities: [
      {
        title: 'Dimensional modeling & lakehouse layers',
        text: 'Star schemas and bronze / silver / gold pipelines in Databricks and SQL so core KPIs mean the same thing across finance, sales and marketing.',
        stack: 'Databricks · SQL · Medallion architecture',
      },
      {
        title: 'Semantic layer & DAX performance',
        text: 'Profiling Storage vs. Formula Engine bottlenecks, trimming high-cardinality bloat, and refactoring DAX so large Power BI models stay fast under heavy slicing.',
        stack: 'Power BI · DAX · VertiPaq tuning',
      },
      {
        title: 'Investigative analytics & workflow automation',
        text: 'Reconciling complex operational flows (cards, cashback, fraud, cross-sell) and automating repetitive data extraction with Python and REST APIs.',
        stack: 'Python · REST APIs · Data quality',
      },
    ],
    aboutMore: 'Full experience timeline',
    labTitle: 'From the Lab',
    labIntro: 'Interactive experiments and essays exploring how metrics behave when you inspect them closely.',
    allArticles: 'Explore the Lab',
    read: 'Read article',
    contactTitle: 'Hiring a Senior Analytics Engineer — or tackling a hard data problem?',
    contactText:
      'Write directly or connect on LinkedIn. Happy to walk through architecture decisions, performance tuning, or team challenges.',
    email: 'Send an email',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied',
    footer: 'Analytics engineering, semantic modeling and investigative data work.',
    back: 'Back',
    projectsTitle: 'Case studies',
    projectsIntro:
      'Real performance and investigative outcomes alongside an interactive Power BI architecture build. Client details are anonymized where required.',
    blogTitle: 'Lab',
    blogIntro: 'Case studies, essays and interactive data experiments.',
    filterAll: 'All',
    filterGroupType: 'Type',
    filterGroupTopic: 'Topic',
    clearFilters: 'Clear filters',
    emptyFeed: 'No entries match these filters.',
    resultsCount: (n: number) => (n === 1 ? '1 entry' : `${n} entries`),
    glance: 'At a glance',
    published: 'Published',
    notFoundTitle: 'This path does not exist.',
    notFoundText: 'Head back home, browse the case studies, or check the Lab.',
    noTranslation: 'This post is only available in Portuguese for now.',
    types: { project: 'Case', article: 'Article', note: 'Note' },
    typesPlural: { project: 'Cases', article: 'Articles', note: 'Notes' },
    privacy: 'Privacy',
    consent: {
      title: 'Cookie preferences',
      text: 'Optional analytics cookies stay off unless you allow them.',
      more: 'Privacy notice',
      analytics: 'Analytics',
      analyticsHint: 'Google Analytics and Microsoft Clarity: aggregated visits and reading flow.',
      ads: 'Marketing',
      adsHint: 'Campaign attribution if external campaigns are ever measured.',
      choose: 'Customize',
      accept: 'Accept',
      reject: 'Decline',
      save: 'Save choice',
      close: 'Close cookie preferences',
      settings: 'Cookie settings',
    },
  },
  pt: {
    siteDescription:
      'Eric Ramos Souza — Senior Analytics Engineer. Modelagem semântica, Databricks, SQL, performance em Power BI e análise investigativa de dados.',
    homeTitle: 'Senior Analytics Engineer',
    nav: { projects: 'Cases', blog: 'Lab', about: 'Sobre' },
    contact: 'Contato',
    skip: 'Pular para o conteúdo',
    menu: 'Menu',
    close: 'Fechar menu',
    langLabel: 'Idioma',
    mainNav: 'Navegação principal',
    homeAria: 'Eric Ramos Souza — Início',
    heroRole: 'Senior Analytics Engineer · BI, Modelagem & Performance',
    heroTitle: 'Arquitetura de dados e BI com impacto mensurável.',
    heroIntro:
      'Sou Eric Ramos Souza. Há 6+ anos estruturo modelos analíticos em Databricks e SQL, otimizo camadas semânticas em Power BI e investigo processos de negócio em operações como BEES (AB InBev), Visa / Banco XP e Grupo Senff.',
    seeCases: 'Ver estudos de caso',
    aboutLink: 'Trajetória e stack',
    dossierTitle: 'Resultados em destaque',
    dossierStack: 'Databricks · SQL · Power BI · DAX · Python',
    dossierCases: [
      {
        metric: '31×',
        unit: 'mais rápido',
        title: 'Redesenho de modelo semântico e DAX no BEES (AB InBev)',
        detail: 'Eliminação de gargalos movendo lógica para a camada gold e reescrevendo iteradores pesados.',
        href: '/blog/bees-semantic-model-31x/',
      },
      {
        metric: 'R$ 400k+',
        unit: 'em 3 meses · proj. R$ 2M+/ano',
        title: 'Erro em processo de cashback encontrado via conciliação em SQL',
        detail: 'Auditoria ponta a ponta entre regras do benefício e créditos reais, convertida em monitoramento contínuo.',
        href: '/blog/cashback-anomaly-investigation/',
      },
    ],
    workTitle: 'Estudos de caso e demos',
    workIntro: 'Entregas reais de engenharia e análise investigativa — anonimizadas quando há confidencialidade — e um relatório Power BI aberto para navegação.',
    allProjects: 'Todos os cases',
    viewProject: 'Ler estudo de caso',
    capabilitiesTitle: 'Entre a engenharia de dados e a pergunta de negócio.',
    capabilitiesIntro:
      'A maioria dos relatórios falha na fronteira entre as tabelas brutas e a decisão semanal do time. É exatamente nessa camada que eu atuo: modelagem, performance e investigação.',
    capabilities: [
      {
        title: 'Modelagem dimensional e camadas analíticas',
        text: 'Esquemas estrela e pipelines bronze / silver / gold em Databricks e SQL para que os KPIs signifiquem a mesma coisa em finanças, comercial e marketing.',
        stack: 'Databricks · SQL · Arquitetura medalhão',
      },
      {
        title: 'Camada semântica e performance em DAX',
        text: 'Diagnóstico de Storage vs. Formula Engine, redução de cardinalidade desnecessária e refatoração de medidas para painéis Power BI responderem em segundos.',
        stack: 'Power BI · DAX · Otimização VertiPaq',
      },
      {
        title: 'Análise investigativa e automação',
        text: 'Conciliação de fluxos críticos (cartões, cashback, fraude, cross-sell) e automação de rotinas repetitivas com Python e APIs REST.',
        stack: 'Python · APIs REST · Qualidade de dados',
      },
    ],
    aboutMore: 'Ver linha do tempo completa',
    labTitle: 'Do Lab',
    labIntro: 'Experimentos interativos e textos para testar como métricas se comportam quando olhamos de perto.',
    allArticles: 'Explorar o Lab',
    read: 'Ler artigo',
    contactTitle: 'Procurando um Senior Analytics Engineer — ou quer trocar ideia sobre dados?',
    contactText:
      'Escreva direto por e-mail ou me chame no LinkedIn. Posso detalhar decisões de arquitetura, otimização de modelos ou desafios do seu time.',
    email: 'Enviar e-mail',
    copyEmail: 'Copiar e-mail',
    emailCopied: 'E-mail copiado',
    footer: 'Analytics engineering, modelagem semântica e análise investigativa.',
    back: 'Voltar',
    projectsTitle: 'Estudos de caso',
    projectsIntro:
      'Resultados reais de performance e investigação ao lado de uma demonstração interativa em Power BI. Dados sensíveis de clientes permanecem anonimizados.',
    blogTitle: 'Lab',
    blogIntro: 'Estudos de caso, artigos e experimentos interativos em dados.',
    filterAll: 'Tudo',
    filterGroupType: 'Tipo',
    filterGroupTopic: 'Tema',
    clearFilters: 'Limpar filtros',
    emptyFeed: 'Nenhum item corresponde a esses filtros.',
    resultsCount: (n: number) => (n === 1 ? '1 item' : `${n} itens`),
    glance: 'Em resumo',
    published: 'Publicado',
    notFoundTitle: 'Este caminho não existe.',
    notFoundText: 'Você pode voltar ao início, ver os estudos de caso ou explorar o Lab.',
    noTranslation: 'Este texto ainda está disponível apenas em inglês.',
    types: { project: 'Case', article: 'Artigo', note: 'Nota' },
    typesPlural: { project: 'Cases', article: 'Artigos', note: 'Notas' },
    privacy: 'Privacidade',
    consent: {
      title: 'Preferências de cookies',
      text: 'Cookies opcionais de análise ficam desligados até você escolher.',
      more: 'Aviso de privacidade',
      analytics: 'Análise',
      analyticsHint: 'Google Analytics e Microsoft Clarity: visitas agregadas e leitura.',
      ads: 'Marketing',
      adsHint: 'Medição de campanhas externas caso algum dia sejam usadas.',
      choose: 'Personalizar',
      accept: 'Aceitar',
      reject: 'Recusar',
      save: 'Salvar escolha',
      close: 'Fechar preferências de cookies',
      settings: 'Preferências de cookies',
    },
  },
} satisfies Record<Lang, Record<string, unknown> & { types: Record<PostType, string>; typesPlural: Record<PostType, string> }>;
