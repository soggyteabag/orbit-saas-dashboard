import KpiCard from './KpiCard.jsx';
import { getDelta } from '../data/metrics.js';
import {
  formatCurrency,
  formatPercent,
  formatRatio,
  formatMonths,
} from '../lib/format.js';

// NRR health colour: green >= 100, amber 90-99, red < 90.
function nrrColor(nrr) {
  if (nrr >= 100) return 'text-accent';
  if (nrr >= 90) return 'text-warn';
  return 'text-danger';
}

export default function KpiStrip({ month }) {
  const d = (field) => getDelta(month.month, field);

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      <KpiCard
        label="ARR"
        value={formatCurrency(month.arr, { compact: true })}
        delta={d('arr')}
      />
      <KpiCard
        label="MRR"
        value={formatCurrency(month.mrr, { compact: true })}
        delta={d('mrr')}
      />
      <KpiCard
        label="Net revenue retention"
        value={formatPercent(month.nrr)}
        delta={d('nrr')}
        valueColor={nrrColor(month.nrr)}
      />
      <KpiCard
        label="Revenue churn"
        value={formatPercent(month.revenueChurnRate, { digits: 2 })}
        delta={d('revenueChurnRate')}
        deltaGoodWhenUp={false}
      />
      <KpiCard
        label="CAC payback"
        value={formatMonths(month.cacPaybackMonths)}
        delta={d('cacPaybackMonths')}
        deltaGoodWhenUp={false}
      />
      <KpiCard
        label="LTV : CAC"
        value={formatRatio(month.cacLtvRatio)}
        delta={d('cacLtvRatio')}
      />
    </div>
  );
}
