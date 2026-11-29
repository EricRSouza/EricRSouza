import type { Lang as Locale } from '../i18n';

export type VisualKind = 'performance' | 'cashback' | 'finance' | 'explorer';

/** Exact-geometry architectural diagrams used on case cards and case study headers. */
export function ProjectVisual({ kind, locale }: { kind: VisualKind; locale: Locale }) {
  const pt = locale === 'pt';

  if (kind === 'performance') {
    return (
      <div className="case-visual is-dark" aria-hidden="true">
        <div className="visual-bar-header">
          <span>{pt ? 'BEES · MODELO SEMÂNTICO & DAX' : 'BEES · SEMANTIC MODEL & DAX'}</span>
          <span>VertiPaq / Gold</span>
        </div>
        <div className="perf-diagram">
          <div className="perf-row">
            <div className="perf-row-top">
              <span>{pt ? 'Antes — iteradores na tabela fato' : 'Before — row iterators on fact table'}</span>
              <strong>100%</strong>
            </div>
            <div className="perf-track">
              <div className="perf-fill is-before" />
            </div>
          </div>
          <div className="perf-row">
            <div className="perf-row-top">
              <span>{pt ? 'Depois — star schema + DAX colunar' : 'After — star schema + columnar DAX'}</span>
              <strong>~3.2%</strong>
            </div>
            <div className="perf-track">
              <div className="perf-fill is-after" />
            </div>
          </div>
          <div className="perf-factor">
            <strong>31×</strong>
            <span>{pt ? 'mais rápido no tempo de resposta' : 'faster query response time'}</span>
          </div>
        </div>
        <span className="visual-caption">
          {pt ? 'Proporção relativa de latência · escala normalizada' : 'Relative latency ratio · normalized scale'}
        </span>
      </div>
    );
  }

  if (kind === 'cashback') {
    return (
      <div className="case-visual" aria-hidden="true">
        <div className="visual-bar-header">
          <span>{pt ? 'CONCILIAÇÃO DE CASHBACK' : 'CASHBACK RECONCILIATION'}</span>
          <span>SQL Audit</span>
        </div>
        <div className="recon-diagram">
          <div className="recon-flow">
            <div className="recon-node">
              <span>01 · {pt ? 'REGRA' : 'RULE'}</span>
              <strong>{pt ? 'Elegibilidade esperada' : 'Expected eligibility'}</strong>
            </div>
            <div className="recon-node">
              <span>02 · {pt ? 'FLUXO' : 'FLOW'}</span>
              <strong>{pt ? 'Liquidação & estorno' : 'Settlement & reversal'}</strong>
            </div>
            <div className="recon-node is-alert">
              <span>03 · {pt ? 'DESVIO' : 'DRIFT'}</span>
              <strong>{pt ? 'Divergência isolada' : 'Leakage isolated'}</strong>
            </div>
          </div>
          <div className="recon-outcome">
            <div>
              <strong>R$ 400k+</strong>
              <span>{pt ? 'recuperados em 3 meses' : 'recovered in 3 months'}</span>
            </div>
            <div>
              <strong>R$ 2M+/ano</strong>
              <span>{pt ? 'impacto anual projetado' : 'projected annual run-rate'}</span>
            </div>
          </div>
        </div>
        <span className="visual-caption">
          {pt ? 'Operação anonimizada · controles recorrentes ativos' : 'Anonymized operation · recurring checks active'}
        </span>
      </div>
    );
  }

  if (kind === 'explorer') {
    return (
      <div className="case-visual" aria-hidden="true">
        <div className="visual-bar-header">
          <span>{pt ? 'RECEITA VS. MARGEM' : 'REVENUE VS. MARGIN'}</span>
          <span>Jan → Jun</span>
        </div>
        <div className="explorer-compare">
          <div>
            <span>{pt ? 'Receita' : 'Revenue'}</span>
            <strong>{pt ? '+72,5%' : '+72.5%'}</strong>
            <svg viewBox="0 0 220 64">
              <path d="M4 58 46 50 88 42 132 31 174 21 216 6" />
            </svg>
          </div>
          <div>
            <span>{pt ? 'Margem' : 'Margin'}</span>
            <strong>{pt ? '−13,9 p.p.' : '−13.9 pp'}</strong>
            <svg viewBox="0 0 220 64">
              <path d="M4 8 46 15 88 25 132 36 174 45 216 58" />
            </svg>
          </div>
        </div>
        <span className="visual-caption">
          {pt ? 'Experimento interativo · base sintética com CSV' : 'Interactive experiment · synthetic dataset + CSV'}
        </span>
      </div>
    );
  }

  return (
    <div className="case-visual" aria-hidden="true">
      <div className="visual-bar-header">
        <span>{pt ? 'STAR SCHEMA · POWER BI' : 'STAR SCHEMA · POWER BI'}</span>
        <span>DAX · What-If</span>
      </div>
      <div className="schema-diagram">
        <div className="schema-dims">
          <span>{pt ? 'DimCalendário' : 'DimCalendar'}</span>
          <span>{pt ? 'DimProdutos' : 'DimProducts'}</span>
          <span>{pt ? 'DimClientes' : 'DimCustomers'}</span>
          <span>{pt ? 'DimEquipes' : 'DimTeams'}</span>
        </div>
        <div className="schema-bridge" />
        <div className="schema-fact">
          <strong>{pt ? 'FatoComercial' : 'FactSales'}</strong>
          <span>{pt ? 'Finanças · Cross-sell' : 'Finance · Cross-sell'}</span>
          <span>{pt ? '4 visões sincronizadas' : '4 synced views'}</span>
        </div>
      </div>
      <span className="visual-caption">
        {pt ? 'Relatório público navegável · dados sintéticos' : 'Public clickable report · synthetic data'}
      </span>
    </div>
  );
}
