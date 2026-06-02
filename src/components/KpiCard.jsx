import { Card } from './ui.jsx';
import { formatPercent } from '../lib/format.js';

// One KPI tile: label, big value, and a MoM delta chip.
// `valueColor` lets callers override (e.g. NRR health colour).
// `deltaGoodWhenUp` flips delta colouring for "lower is better" metrics
// (churn, payback) so a decrease shows as positive (teal).
export default function KpiCard({
  label,
  value,
  delta, // { abs, pct }
  deltaDisplay, // optional pre-formatted delta string (overrides pct)
  valueColor = 'text-ink',
  deltaGoodWhenUp = true,
  hint,
}) {
  const pct = delta?.pct;
  const hasDelta = pct != null && !Number.isNaN(pct);
  const isUp = hasDelta && pct > 0;
  const isFlat = hasDelta && Math.abs(pct) < 0.05;

  // "good" = direction we want. For most metrics up is good; for churn/payback
  // down is good.
  const isGood = isFlat ? null : (isUp ? deltaGoodWhenUp : !deltaGoodWhenUp);
  const deltaColor =
    isGood == null ? 'text-muted' : isGood ? 'text-accent' : 'text-danger';

  const arrow = isFlat ? '→' : isUp ? '↑' : '↓';

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wide text-muted">
          {label}
        </span>
        {hint && <span className="text-[11px] text-muted">{hint}</span>}
      </div>
      <div className={`mt-2 text-2xl font-bold tabular-nums ${valueColor}`}>
        {value}
      </div>
      {hasDelta ? (
        <div className={`mt-1 flex items-center gap-1 text-xs font-medium ${deltaColor}`}>
          <span>{arrow}</span>
          <span className="tabular-nums">
            {deltaDisplay ?? formatPercent(Math.abs(pct))}
          </span>
          <span className="font-normal text-muted">MoM</span>
        </div>
      ) : (
        <div className="mt-1 text-xs text-muted">—</div>
      )}
    </Card>
  );
}
