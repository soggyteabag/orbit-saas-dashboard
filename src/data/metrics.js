// ---------------------------------------------------------------------------
// Orbit — mock SaaS metrics
// ---------------------------------------------------------------------------
// Orbit is a fictional B2B project-management SaaS, Series A stage, peaking at
// roughly £180k MRR. The 18-month series (Jan 2024 – Jun 2025) is hand-authored
// to tell a deliberate story:
//
//   • Jan–Aug 2024  — steady growth, low churn, expansion > churn (NRR > 100%)
//   • Sep–Oct 2024  — a pricing change triggers a churn spike: revenue churn
//                     jumps, expansion stalls, NRR drops below 100%
//   • Nov 2024 on   — recovery led by strong expansion revenue; NRR climbs back
//                     above 100% and MRR reaches its ~£180k peak by Jun 2025
//
// Raw movements are the source of truth. Everything downstream (MRR, ARR, NRR,
// GRR, churn rates, LTV, payback) is *derived* from them in withDerived() so the
// numbers are always internally consistent.
//
// Sign convention: churnedMRR and contractionMRR are stored as NEGATIVE numbers
// (they reduce MRR). Derived formulas rely on that.
// ---------------------------------------------------------------------------

// Snapshot of the month *before* the series starts (Dec 2023). Used as the
// "previous month" base for the first data point's running totals and ratios.
const BASE = {
  mrr: 68400,
  totalCustomers: 130,
};

// Raw monthly movements. totalCustomers is derived (see withDerived) to stay
// consistent with newCustomers / churnedCustomers.
const RAW = [
  // ---- Growth: Jan–Aug 2024 (expansion outpaces churn) ----
  { month: '2024-01', newMRR: 3750, expansionMRR: 2450, churnedMRR: -1000, contractionMRR: -300, newCustomers: 16, churnedCustomers: 3, cac: 2590 },
  { month: '2024-02', newMRR: 3950, expansionMRR: 2600, churnedMRR: -1050, contractionMRR: -350, newCustomers: 17, churnedCustomers: 3, cac: 2660 },
  { month: '2024-03', newMRR: 4200, expansionMRR: 2750, churnedMRR: -1100, contractionMRR: -350, newCustomers: 17, churnedCustomers: 3, cac: 2770 },
  { month: '2024-04', newMRR: 4400, expansionMRR: 2950, churnedMRR: -1150, contractionMRR: -350, newCustomers: 18, churnedCustomers: 4, cac: 2880 },
  { month: '2024-05', newMRR: 4600, expansionMRR: 3150, churnedMRR: -1200, contractionMRR: -400, newCustomers: 19, churnedCustomers: 4, cac: 2990 },
  { month: '2024-06', newMRR: 4800, expansionMRR: 3300, churnedMRR: -1250, contractionMRR: -400, newCustomers: 19, churnedCustomers: 4, cac: 3100 },
  { month: '2024-07', newMRR: 5050, expansionMRR: 3500, churnedMRR: -1350, contractionMRR: -450, newCustomers: 20, churnedCustomers: 4, cac: 3200 },
  { month: '2024-08', newMRR: 5250, expansionMRR: 3650, churnedMRR: -1400, contractionMRR: -450, newCustomers: 21, churnedCustomers: 5, cac: 3310 },

  // ---- Churn spike: Sep–Oct 2024 (pricing change) ----
  { month: '2024-09', newMRR: 3900, expansionMRR: 1850, churnedMRR: -6050, contractionMRR: -2450, newCustomers: 15, churnedCustomers: 18, cac: 3890 },
  { month: '2024-10', newMRR: 3550, expansionMRR: 1600, churnedMRR: -6900, contractionMRR: -2800, newCustomers: 13, churnedCustomers: 21, cac: 4180 },

  // ---- Recovery: Nov 2024 – Jun 2025 (expansion-led) ----
  { month: '2024-11', newMRR: 5350, expansionMRR: 4450, churnedMRR: -2450, contractionMRR: -800, newCustomers: 19, churnedCustomers: 8, cac: 3100 },
  { month: '2024-12', newMRR: 5700, expansionMRR: 5050, churnedMRR: -2300, contractionMRR: -700, newCustomers: 20, churnedCustomers: 7, cac: 2950 },
  { month: '2025-01', newMRR: 6000, expansionMRR: 5450, churnedMRR: -2250, contractionMRR: -700, newCustomers: 21, churnedCustomers: 7, cac: 2810 },
  { month: '2025-02', newMRR: 6200, expansionMRR: 5850, churnedMRR: -2200, contractionMRR: -700, newCustomers: 21, churnedCustomers: 6, cac: 2740 },
  { month: '2025-03', newMRR: 6400, expansionMRR: 6100, churnedMRR: -2200, contractionMRR: -700, newCustomers: 22, churnedCustomers: 6, cac: 2660 },
  { month: '2025-04', newMRR: 6550, expansionMRR: 6350, churnedMRR: -2250, contractionMRR: -700, newCustomers: 22, churnedCustomers: 6, cac: 2630 },
  { month: '2025-05', newMRR: 6700, expansionMRR: 6500, churnedMRR: -2300, contractionMRR: -700, newCustomers: 23, churnedCustomers: 7, cac: 2590 },
  { month: '2025-06', newMRR: 6850, expansionMRR: 6600, churnedMRR: -2400, contractionMRR: -750, newCustomers: 23, churnedCustomers: 7, cac: 2560 },
];

const round = (n, dp = 0) => {
  const f = 10 ** dp;
  return Math.round(n * f) / f;
};

// CAC payback benchmark used by the unit-economics panel (months).
export const CAC_PAYBACK_BENCHMARK = 12;

// The month the simulated pricing change landed — surfaced as an annotation.
export const CHURN_EVENT = {
  month: '2024-09',
  label: 'Pricing change',
  note: 'A Sep 2024 pricing change drove elevated churn through October before expansion-led recovery.',
};

function withDerived(raw) {
  let prevMrr = BASE.mrr;
  let prevCustomers = BASE.totalCustomers;

  // Running buckets so ARR composition (new vs expansion vs retained base)
  // always sums back to total ARR. Churn + contraction are applied
  // proportionally across the three buckets each month.
  let baseBucket = BASE.mrr;
  let newBucket = 0;
  let expansionBucket = 0;

  return raw.map((m) => {
    const netNewMRR = m.newMRR + m.expansionMRR + m.churnedMRR + m.contractionMRR;
    const mrr = prevMrr + netNewMRR;
    const totalCustomers = prevCustomers + m.newCustomers - m.churnedCustomers;

    // Apply this month's gross adds to their buckets...
    newBucket += m.newMRR;
    expansionBucket += m.expansionMRR;
    // ...then shrink all buckets proportionally by the month's losses so the
    // three buckets continue to sum to the running MRR.
    const losses = -(m.churnedMRR + m.contractionMRR); // positive
    const grossBefore = baseBucket + newBucket + expansionBucket;
    if (grossBefore > 0 && losses > 0) {
      const keep = (grossBefore - losses) / grossBefore;
      baseBucket *= keep;
      newBucket *= keep;
      expansionBucket *= keep;
    }

    const arpa = mrr / totalCustomers; // avg revenue per account (monthly)
    const revenueChurnRate = (-m.churnedMRR / prevMrr) * 100; // positive %
    const logoChurnRate = (m.churnedCustomers / prevCustomers) * 100;
    const nrr = ((prevMrr + m.expansionMRR + m.contractionMRR + m.churnedMRR) / prevMrr) * 100;
    const grr = ((prevMrr + m.contractionMRR + m.churnedMRR) / prevMrr) * 100;
    const ltv = revenueChurnRate > 0 ? arpa / (revenueChurnRate / 100) : null;
    const cacLtvRatio = ltv != null ? ltv / m.cac : null;
    const cacPaybackMonths = m.cac / arpa;

    const derived = {
      ...m,
      totalCustomers,
      netNewMRR,
      mrr: round(mrr),
      arr: round(mrr * 12),
      arpa: round(arpa),
      newArr: round(newBucket * 12),
      expansionArr: round(expansionBucket * 12),
      baseArr: round(baseBucket * 12),
      nrr: round(nrr, 1),
      grr: round(grr, 1),
      revenueChurnRate: round(revenueChurnRate, 2),
      logoChurnRate: round(logoChurnRate, 2),
      ltv: ltv != null ? round(ltv) : null,
      cacLtvRatio: cacLtvRatio != null ? round(cacLtvRatio, 1) : null,
      cacPaybackMonths: round(cacPaybackMonths, 1),
    };

    prevMrr = mrr;
    prevCustomers = totalCustomers;
    return derived;
  });
}

export const metrics = withDerived(RAW);

export const latestMonth = metrics[metrics.length - 1].month;
export const firstMonth = metrics[0].month;

export function getMonth(monthKey) {
  return metrics.find((m) => m.month === monthKey) ?? metrics[metrics.length - 1];
}

export function getMonthIndex(monthKey) {
  const idx = metrics.findIndex((m) => m.month === monthKey);
  return idx === -1 ? metrics.length - 1 : idx;
}

// Month-over-month delta for a derived field. Returns absolute and percent
// change vs the prior month (null for the first month).
export function getDelta(monthKey, field) {
  const idx = getMonthIndex(monthKey);
  if (idx <= 0) return { abs: null, pct: null };
  const curr = metrics[idx][field];
  const prev = metrics[idx - 1][field];
  if (curr == null || prev == null) return { abs: null, pct: null };
  const abs = curr - prev;
  const pct = prev !== 0 ? (abs / Math.abs(prev)) * 100 : null;
  return { abs, pct };
}

export { BASE };
