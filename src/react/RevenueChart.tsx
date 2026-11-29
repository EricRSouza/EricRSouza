import { useId, useState } from 'react';
import { monthlySales, sales, summarize } from '../lib/analytics';
import type { Channel, Metric } from '../lib/analytics';
import type { Lang as Locale } from '../i18n';

/**
 * Interactive synthetic Revenue vs. Margin explorer used in the Lab article.
 * Visual chart bars sit in an `aria-hidden` SVG paired with a semantic button group below
 * so keyboard users, screen readers, and narrow mobile touch targets stay accessible (≥ 44px).
 */
export function RevenueChart({ locale }: { locale: Locale }) {
  const [channel, setChannel] = useState<Channel>('all');
  const [metric, setMetric] = useState<Metric>('revenue');
  const [selectedIndex, setSelectedIndex] = useState(5);
  const id = useId();
  const pt = locale === 'pt';
  const format = new Intl.NumberFormat(pt ? 'pt-BR' : 'en-US', { maximumFractionDigits: 1 });
  const money = (value: number) =>
    new Intl.NumberFormat(pt ? 'pt-BR' : 'en-US', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(value);
  const months = pt
    ? ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun']
    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const data = monthlySales(channel);
  const totals = summarize(sales.filter((row) => channel === 'all' || row.channel === channel));
  const max = metric === 'revenue' ? 160000 : 50;
  const value = (row: (typeof data)[number]) => (metric === 'revenue' ? row.revenue : row.margin);
  const barLabel = (n: number) =>
    metric === 'revenue' ? `R$${Math.round(n / 1000)}k` : `${format.format(n)}%`;

  const first = data[0];
  const last = data[data.length - 1];
  const revenueDelta = first && last && first.revenue > 0 ? ((last.revenue - first.revenue) / first.revenue) * 100 : 0;
  const marginDelta = first && last ? last.margin - first.margin : 0;
  const formatSigned = (n: number) => `${n >= 0 ? '+' : '−'}${format.format(Math.abs(n))}`;
  const activeRow = data[selectedIndex] ?? last;

  return (
    <div className="revenue-chart">
      <div className="chart-heading">
        <span className="chart-title">
          {pt ? 'Explorador de receita e margem' : 'Revenue & margin explorer'}
        </span>
        <span className="demo-badge">{pt ? 'Dados sintéticos' : 'Synthetic data'}</span>
      </div>

      <div className="chart-controls">
        <div
          className="segmented"
          role="group"
          aria-label={pt ? 'Métrica do gráfico' : 'Chart metric'}
        >
          <button
            type="button"
            aria-pressed={metric === 'revenue'}
            onClick={() => setMetric('revenue')}
          >
            {pt ? 'Receita' : 'Revenue'}
          </button>
          <button
            type="button"
            aria-pressed={metric === 'margin'}
            onClick={() => setMetric('margin')}
          >
            {pt ? 'Margem' : 'Margin'}
          </button>
        </div>

        <label htmlFor={`${id}-channel`}>
          {pt ? 'Canal' : 'Channel'}
          <select
            id={`${id}-channel`}
            value={channel}
            onChange={(event) => {
              const next = event.target.value;
              if (next === 'all' || next === 'online' || next === 'store') setChannel(next);
            }}
          >
            <option value="all">{pt ? 'Todos os canais' : 'All channels'}</option>
            <option value="online">Online</option>
            <option value="store">{pt ? 'Loja física' : 'Store'}</option>
          </select>
        </label>
      </div>

      <div className="chart-kpis" aria-live="polite" aria-atomic="true">
        <div>
          <span>{pt ? 'Receita no semestre' : 'Six-month revenue'}</span>
          <strong>{money(totals.revenue)}</strong>
          <span className="kpi-delta is-up">Jan→Jun: {formatSigned(revenueDelta)}%</span>
        </div>
        <div>
          <span>{pt ? 'Margem no semestre' : 'Six-month margin'}</span>
          <strong>
            {format.format(totals.margin)}
            <small>%</small>
          </strong>
          <span className={`kpi-delta ${marginDelta < 0 ? 'is-down' : 'is-up'}`}>
            {pt ? `Jan→Jun: ${formatSigned(marginDelta)} p.p.` : `Jan→Jun: ${formatSigned(marginDelta)} pp`}
          </span>
        </div>
      </div>

      {activeRow && (
        <div className="chart-readout" aria-live="polite">
          <strong>{months[activeRow.month - 1]}</strong>
          <span>
            {pt ? 'Receita' : 'Revenue'}: {money(activeRow.revenue)}
          </span>
          <span>
            {pt ? 'Custo' : 'Cost'}: {money(activeRow.cost)}
          </span>
          <span>
            {pt ? 'Margem' : 'Margin'}: {format.format(activeRow.margin)}%
          </span>
        </div>
      )}

      <svg className="bar-chart" viewBox="0 0 540 240" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((tick) => (
          <g key={tick}>
            <line
              x1="62"
              x2="528"
              y1={206 - tick * 42}
              y2={206 - tick * 42}
              stroke="var(--rule)"
              strokeDasharray={tick ? '3 5' : undefined}
            />
            <text x="52" y={210 - tick * 42} textAnchor="end" className="chart-axis">
              {metric === 'revenue' ? `${tick * 40}k` : `${format.format(tick * 12.5)}%`}
            </text>
          </g>
        ))}
        {data.map((row, index) => {
          const val = value(row);
          const barHeight = (val / max) * 168;
          const barY = 206 - barHeight;
          const isSelected = index === selectedIndex;
          return (
            <g key={row.month} onMouseEnter={() => setSelectedIndex(index)} onClick={() => setSelectedIndex(index)}>
              <rect
                className="chart-bar-rect"
                x={80 + index * 76}
                y={barY}
                width="44"
                height={barHeight}
                rx="3"
                fill={isSelected ? 'var(--pine)' : 'var(--accent)'}
              />
              <text
                x={102 + index * 76}
                y={Math.max(16, barY - 8)}
                textAnchor="middle"
                className={`chart-value ${isSelected ? 'is-selected' : ''}`}
              >
                {barLabel(val)}
              </text>
              <text x={102 + index * 76} y="229" textAnchor="middle" className="chart-axis">
                {months[index]}
              </text>
            </g>
          );
        })}
      </svg>

      <div
        className="month-picker"
        role="group"
        aria-label={pt ? 'Selecionar mês para inspecionar' : 'Select month to inspect'}
      >
        {data.map((row, index) => (
          <button
            key={row.month}
            type="button"
            aria-pressed={index === selectedIndex}
            onClick={() => setSelectedIndex(index)}
          >
            {months[index]}
          </button>
        ))}
      </div>

      <div className="chart-note">
        <span className="legend-dot" />
        <span>
          {metric === 'revenue'
            ? pt
              ? 'Receita em R$ · barra escura destaca o mês selecionado'
              : 'Revenue in BRL · dark bar highlights the selected month'
            : pt
              ? 'Margem = (receita − custo) ÷ receita · barra escura destaca o mês selecionado'
              : 'Margin = (revenue − cost) ÷ revenue · dark bar highlights the selected month'}
        </span>
      </div>

      <details className="data-details">
        <summary>{pt ? 'Ver tabela de dados e metodologia' : 'View data table and methodology'}</summary>
        <p>
          {pt
            ? 'Exemplo sintético, sem relação com uma empresa real. Custos simplificados; não representa lucro líquido. A margem do período é calculada sobre os totais, não pela média das porcentagens.'
            : 'Synthetic example, unrelated to any real company. Costs are simplified; this is not net profit. Period margin is calculated from totals, not by averaging percentages.'}
        </p>
        <div
          tabIndex={0}
          role="region"
          aria-labelledby={`${id}-table-caption`}
          className="table-wrapper"
        >
          <table>
            <caption id={`${id}-table-caption`}>
              {pt
                ? 'Valores mensais para o canal selecionado'
                : 'Monthly values for the selected channel'}
            </caption>
            <thead>
              <tr>
                <th scope="col">{pt ? 'Mês' : 'Month'}</th>
                <th scope="col">{pt ? 'Receita' : 'Revenue'}</th>
                <th scope="col">{pt ? 'Custo' : 'Cost'}</th>
                <th scope="col">{pt ? 'Margem' : 'Margin'}</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.month}>
                  <th scope="row">{months[row.month - 1]}</th>
                  <td>{money(row.revenue)}</td>
                  <td>{money(row.cost)}</td>
                  <td>{format.format(row.margin)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a className="text-link" href="/data/revenue-demo.csv" download>
          {pt ? 'Baixar os dados (CSV)' : 'Download the data (CSV)'}
        </a>
      </details>
    </div>
  );
}
