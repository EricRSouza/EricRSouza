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
    nav: { home: 'Home', projects: 'Cases', blog: 'Blog', about: 'About' },
    contact: 'Contact',
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close menu',
    langLabel: 'Language',
    mainNav: 'Main navigation',
    homeAria: 'Eric Ramos Souza — Home',
    heroRole: 'Eric Ramos Souza · Senior Analytics Engineer · BEES',
    heroTitle: 'Started in Excel. Stayed for the data.',
    heroIntro:
      'I studied civil engineering and ended up in data through a curiosity for software and processes. I started out automating construction reports in Excel and now work with Databricks, SQL, Python, and Power BI for banks and large operations, starting from how the process works before modeling the numbers.',
    seeCases: 'Read case studies',
    aboutLink: 'My story & background',
    dossierTitle: 'Selected outcomes',
    dossierStack: 'Databricks · SQL · Power BI · DAX · Python',
    dossierCases: [
      {
        metric: '31×',
        unit: 'faster',
        title: 'Power BI dashboard sped up by 31×',
        detail: 'Fixed charts that stopped loading in multi-metric tables by cleaning up redundant DAX and introducing Calculation Groups.',
        href: '/blog/power-bi-dax-31x-faster/',
      },
      {
        metric: 'R$ 400k+',
        unit: 'in 3 mo · proj. R$ 2M+/yr',
        title: 'Cashback leak caught through SQL reconciliation',
        detail: 'Audited benefit rules against actual payouts end to end, then turned the query into a recurring check.',
        href: '/blog/cashback-anomaly-investigation/',
      },
    ],
    workTitle: 'Case studies & demos',
    workIntro: 'Real performance work, SQL investigations, and an open Power BI report you can click through.',
    allProjects: 'All cases',
    viewProject: 'Read case study',
    capabilitiesTitle: 'Data only makes sense when you understand the process.',
    capabilitiesIntro:
      'I study business, project, and process management alongside data for a simple reason: a clean table doesn’t help much if you don’t know where the operation gets stuck or what decision the team needs to make.',
    capabilities: [
      {
        title: 'Dimensional modeling & lakehouse layers',
        text: 'Star schemas and bronze / silver / gold tables in Databricks and SQL so finance, sales, and marketing aren’t arguing over different versions of the same KPI.',
        stack: 'Databricks · SQL · Medallion architecture',
      },
      {
        title: 'Semantic layer & DAX performance',
        text: 'Finding where memory and query time actually go in Power BI, removing redundant calculations, and using Calculation Groups and PBIP CI/CD so heavy reports stay fast and governable.',
        stack: 'Power BI · DAX · Calculation Groups · PBIP CI/CD',
      },
      {
        title: 'Investigative analysis & automation',
        text: 'Auditing messy operational flows — cards, cashback, fraud, cross-sell — and replacing repetitive manual pulls with Python, Polars, and REST APIs.',
        stack: 'Python · Polars · REST APIs · Data quality',
      },
    ],
    aboutMore: 'Full experience timeline',
    labTitle: 'From the blog',
    labIntro: 'Notes, case breakdowns, and small interactive tools built to test how metrics behave up close.',
    allArticles: 'All posts',
    read: 'Read article',
    contactTitle: 'Looking for a Senior Analytics Engineer, or stuck on a data problem?',
    contactText:
      'Send an email or reach out on LinkedIn. I’m always glad to talk through architecture tradeoffs, slow Power BI models, or how I could help your team.',
    email: 'Send an email',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied',
    footer: 'Analytics engineering, Power BI performance, and investigative data work.',
    back: 'Back',
    projectsTitle: 'Case studies',
    projectsIntro:
      'Selected engineering and investigative cases — from fixing Power BI memory bottlenecks to auditing financial leakage — plus an interactive Power BI report.',
    blogTitle: 'Blog',
    blogIntro: 'Case studies, articles and interactive data experiments.',
    filterAll: 'All',
    filterGroupType: 'Type',
    filterGroupTopic: 'Topic',
    removeTopicFilter: 'Remove topic filter',
    clearFilters: 'Clear filters',
    emptyFeed: 'No entries match these filters.',
    resultsCount: (n: number) => (n === 1 ? '1 entry' : `${n} entries`),
    glance: 'At a glance',
    published: 'Published',
    notFoundTitle: 'This path does not exist.',
    notFoundText: 'Head back home, browse the case studies, or check the blog.',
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
    nav: { home: 'Início', projects: 'Cases', blog: 'Blog', about: 'Sobre' },
    contact: 'Contato',
    skip: 'Pular para o conteúdo',
    menu: 'Menu',
    close: 'Fechar menu',
    langLabel: 'Idioma',
    mainNav: 'Navegação principal',
    homeAria: 'Eric Ramos Souza — Início',
    heroRole: 'Eric Ramos Souza · Senior Analytics Engineer · BEES',
    heroTitle: 'Comecei no Excel. Me encontrei nos dados.',
    heroIntro:
      'Me formei em engenharia civil, mas acabei entrando em dados por curiosidade por softwares e processos. Comecei automatizando relatórios de obras no Excel e hoje trabalho com Databricks, SQL, Python e Power BI para bancos e grandes operações, sempre olhando como o processo funciona antes de modelar os números.',
    seeCases: 'Ver estudos de caso',
    aboutLink: 'Minha história e trajetória',
    dossierTitle: 'Resultados em destaque',
    dossierStack: 'Databricks · SQL · Power BI · DAX · Python',
    dossierCases: [
      {
        metric: '31×',
        unit: 'mais rápido',
        title: 'Dashboard em Power BI até 31× mais rápido',
        detail: 'Recuperei gráficos que não carregavam em tabelas multi-métrica limpando DAX redundante e aplicando Calculation Groups.',
        href: '/blog/power-bi-dax-31x-faster/',
      },
      {
        metric: 'R$ 400k+',
        unit: 'em 3 meses · proj. R$ 2M+/ano',
        title: 'Falha em cashback encontrada com conciliação em SQL',
        detail: 'Cruzei regras do benefício contra créditos reais ponta a ponta e transformei a checagem em rotina contínua.',
        href: '/blog/cashback-anomaly-investigation/',
      },
    ],
    workTitle: 'Estudos de caso e demos',
    workIntro: 'Trabalhos reais de performance, investigações em SQL e um relatório Power BI aberto para explorar.',
    allProjects: 'Todos os cases',
    viewProject: 'Ler estudo de caso',
    capabilitiesTitle: 'Dados só fazem sentido quando você entende o processo.',
    capabilitiesIntro:
      'Estudo gestão empresarial, projetos e processos em paralelo a dados por um motivo simples: não adianta montar uma tabela bonita sem saber em que etapa a operação trava ou que decisão o time precisa tomar.',
    capabilities: [
      {
        title: 'Modelagem dimensional e camadas analíticas',
        text: 'Esquemas estrela e camadas bronze / silver / gold em Databricks e SQL para finanças, comercial e marketing não brigarem por versões diferentes do mesmo KPI.',
        stack: 'Databricks · SQL · Arquitetura medalhão',
      },
      {
        title: 'Camada semântica e performance em DAX',
        text: 'Encontrar onde a memória e o tempo de consulta realmente vão embora no Power BI, cortar cálculos redundantes e usar Calculation Groups e CI/CD em PBIP para painéis pesados continuarem rápidos e governáveis.',
        stack: 'Power BI · DAX · Calculation Groups · PBIP CI/CD',
      },
      {
        title: 'Análise investigativa e automação',
        text: 'Auditar fluxos operacionais complexos (cartões, cashback, fraude, cross-sell) e substituir extrações manuais repetitivas por Python, Polars e APIs REST.',
        stack: 'Python · Polars · APIs REST · Qualidade de dados',
      },
    ],
    aboutMore: 'Ver linha do tempo completa',
    labTitle: 'Do blog',
    labIntro: 'Artigos, bastidores de cases e pequenos experimentos interativos para testar como métricas se comportam de perto.',
    allArticles: 'Ver tudo no blog',
    read: 'Ler artigo',
    contactTitle: 'Procurando um Senior Analytics Engineer ou travado em algum problema de dados?',
    contactText:
      'Mande um e-mail ou me chame no LinkedIn. Sempre vale conversar sobre decisões de arquitetura, painéis lentos em Power BI ou como posso ajudar o seu time.',
    email: 'Enviar e-mail',
    copyEmail: 'Copiar e-mail',
    emailCopied: 'E-mail copiado',
    footer: 'Analytics engineering, performance em Power BI e análise investigativa.',
    back: 'Voltar',
    projectsTitle: 'Estudos de caso',
    projectsIntro:
      'Casos reais de engenharia e análise investigativa — de gargalos de memória em Power BI a auditoria de vazamentos financeiros — mais um relatório Power BI interativo.',
    blogTitle: 'Blog',
    blogIntro: 'Estudos de caso, artigos e experimentos interativos em dados.',
    filterAll: 'Tudo',
    filterGroupType: 'Tipo',
    filterGroupTopic: 'Tema',
    removeTopicFilter: 'Remover filtro de tema',
    clearFilters: 'Limpar filtros',
    emptyFeed: 'Nenhum item corresponde a esses filtros.',
    resultsCount: (n: number) => (n === 1 ? '1 item' : `${n} itens`),
    glance: 'Em resumo',
    published: 'Publicado',
    notFoundTitle: 'Este caminho não existe.',
    notFoundText: 'Você pode voltar ao início, ver os estudos de caso ou explorar o blog.',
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
