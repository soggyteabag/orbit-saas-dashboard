import { Panel } from './ui.jsx';
import { CAC_PAYBACK_BENCHMARK } from '../data/metrics.js';
import {
  formatCurrency,
  formatRatio,
  formatMonths,
} from '../lib/format.js';

function Stat({ label, value, sub, valueColor = 'text-ink' }) {
  return (
    <div className="rounded-md border border-hairline p-3">
      <div className="text-xs font-medium uppercase tracking-wide text-muted">{label}</div>
      <div className={`mt-1.5 text-xl font-bold tabular-nums ${valueColor}`}>{value}</div>
      {sub && <div className="mt-0.5 text-xs text-muted">{sub}</div>}
    </div>
  );
}

// Horizontal progress toward the 12-month payback benchmark. Lower is better,
// so a shorter teal bar = healthier. Turns red if payback exceeds the benchmark.
function PaybackBar({ months, benchmark }) {
  const pct = Math.min((months / benchmark) * 100, 100);
  const within = months <= benchmark;
  const barColor = within ? 'bg-accent' : 'bg-danger';

  return (
    <div className="mt-2">
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="text-muted">CAC payback vs {benchmark}-month benchmark</span>
        <span className={`font-medium tabular-nums ${within ? 'text-accent' : 'text-danger'}`}>
          {formatMonths(months)}
        </span>
      </div>
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-hairline">
        <div
          className={`h-full rounded-full ${barColor} transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-muted">
        <span>0 mo</span>
        <span>{benchmark} mo</span>
      </div>
    </div>
  );
}

export default function UnitEconomics({ month }) {
  const ratioHealthy = month.cacLtvRatio != null && month.cacLtvRatio >= 3;

  return (
    <Panel
      title="Unit economics"
      subtitle="Customer lifetime value, acquisition cost and payback"
    >
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="LTV" value={formatCurrency(month.ltv)} sub="per customer" />
        <Stat label="CAC" value={formatCurrency(month.cac)} sub="blended" />
        <Stat
          label="LTV : CAC"
          value={formatRatio(month.cacLtvRatio)}
          sub={ratioHealthy ? 'healthy (≥ 3:1)' : 'below 3:1 target'}
          valueColor={ratioHealthy ? 'text-accent' : 'text-danger'}
        />
        <Stat
          label="Payback"
          value={formatMonths(month.cacPaybackMonths)}
          sub="to recover CAC"
        />
      </div>
      <PaybackBar months={month.cacPaybackMonths} benchmark={CAC_PAYBACK_BENCHMARK} />
    </Panel>
  );
}
