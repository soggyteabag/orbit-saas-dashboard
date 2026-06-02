import { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import KpiStrip from './components/KpiStrip.jsx';
import UnitEconomics from './components/UnitEconomics.jsx';
import { Panel } from './components/ui.jsx';
import MrrMovementChart from './components/charts/MrrMovementChart.jsx';
import NrrTrendChart from './components/charts/NrrTrendChart.jsx';
import RevenueChurnChart from './components/charts/RevenueChurnChart.jsx';
import ArrCompositionChart from './components/charts/ArrCompositionChart.jsx';
import {
  metrics,
  getMonth,
  latestMonth,
  firstMonth,
  CHURN_EVENT,
} from './data/metrics.js';
import { monthLabel } from './lib/format.js';
import useDemoMode from './hooks/useDemoMode.js';

export default function App() {
  const [selectedMonth, setSelectedMonth] = useState(latestMonth);

  const months = useMemo(() => metrics.map((m) => m.month), []);
  const month = getMonth(selectedMonth);
  const rangeLabel = `${monthLabel(firstMonth)} – ${monthLabel(latestMonth)}`;

  const demo = useDemoMode({ months, setMonth: setSelectedMonth, intervalMs: 800 });

  return (
    <div className="min-h-full">
      <Header
        months={months}
        selectedMonth={selectedMonth}
        onSelectMonth={setSelectedMonth}
        rangeLabel={rangeLabel}
        demo={demo}
      />

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Snapshot KPIs for the selected month */}
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h1 className="text-lg font-semibold text-ink">
              {monthLabel(selectedMonth)} snapshot
            </h1>
            <span className="text-xs text-muted">Month-over-month deltas</span>
          </div>
          <KpiStrip month={month} />
        </section>

        {/* Story hook — the deliberate churn event */}
        <div className="rounded-card border border-danger/30 bg-danger/[0.04] p-4">
          <p className="text-sm text-ink">
            <span className="font-semibold text-danger">{CHURN_EVENT.label} ·{' '}
              {monthLabel(CHURN_EVENT.month)}.</span>{' '}
            {CHURN_EVENT.note}
          </p>
        </div>

        {/* MRR movement — full width */}
        <Panel
          title="MRR movement"
          subtitle="New & expansion vs. churned & contracted, with net change"
        >
          <MrrMovementChart selectedMonth={selectedMonth} />
        </Panel>

        {/* Retention + churn trends — side by side on desktop */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel
            title="Net revenue retention"
            subtitle="Expansion net of churn & contraction, vs. 100% benchmark"
          >
            <NrrTrendChart selectedMonth={selectedMonth} />
          </Panel>
          <Panel
            title="Revenue churn rate"
            subtitle="Gross MRR lost to churn each month"
          >
            <RevenueChurnChart selectedMonth={selectedMonth} />
          </Panel>
        </div>

        {/* ARR composition — full width */}
        <Panel
          title="ARR composition"
          subtitle="Annual recurring revenue by source over time"
        >
          <ArrCompositionChart selectedMonth={selectedMonth} />
        </Panel>

        {/* Unit economics */}
        <UnitEconomics month={month} />
      </main>

      <Footer />
    </div>
  );
}
