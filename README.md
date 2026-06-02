# Orbit — SaaS Metrics Dashboard

A polished, single-page SaaS metrics dashboard for **Orbit**, a fictional B2B
project-management company (Series A, ~£180k MRR at peak). Built as a portfolio
piece to look and behave like a real internal BI tool — think Baremetrics or
ChartMogul — with no backend: all data lives in [`src/data/metrics.js`](src/data/metrics.js).

**Live demo:** https://soggyteabag.github.io/orbit-saas-dashboard/
&nbsp;·&nbsp; **Auto-play:** https://soggyteabag.github.io/orbit-saas-dashboard/?demo=true

---

## The story in the data

The mock data is deliberately authored to mirror a real business event rather
than a flawless "up and to the right" chart:

- **Jan–Aug 2024 — steady growth.** Low churn, expansion revenue outpacing
  losses, net revenue retention comfortably above 100%.
- **Sep–Oct 2024 — a pricing change triggers a churn spike.** Revenue churn
  jumps from ~1.3% to over 6% a month, expansion stalls, and NRR drops below
  100%. The dashboard surfaces this clearly with a shaded, annotated window.
- **Nov 2024 → Jun 2025 — expansion-led recovery.** Churn normalises, expansion
  revenue surges, NRR climbs back above 100%, and MRR reaches its ~£180k peak.

That arc — a real problem and the recovery that followed — is the point. A tool
that surfaces a business event is far more interesting than one that only shows
green numbers.

## Metrics tracked (and why they matter)

All headline metrics are **derived** from raw monthly MRR movements in
`withDerived()`, so the numbers are always internally consistent.

| Metric | What it is | Why it matters |
| --- | --- | --- |
| **MRR / ARR** | Monthly / annual recurring revenue (running total of all MRR movements) | The top-line health of a subscription business |
| **NRR** | Net revenue retention: expansion net of churn & contraction, over prior-month base, excluding new revenue | The single best signal of whether the existing base is healthy; > 100% means the business grows even with zero new sales |
| **GRR** | Gross revenue retention: as NRR but without expansion | Floor on retention — pure leakage from the base |
| **Revenue churn rate** | Gross MRR lost to churn ÷ prior-month MRR | Direct read on revenue leakage; the metric that spikes during the pricing change |
| **Logo churn rate** | Customers lost ÷ prior-month customers | Churn by count rather than value |
| **LTV** | Lifetime value = ARPA ÷ revenue churn rate | Expected revenue per customer over their lifetime |
| **CAC** | Blended customer acquisition cost | What it costs to win a customer |
| **LTV : CAC** | Ratio of the two | Efficiency of growth; ≥ 3:1 is the healthy benchmark |
| **CAC payback** | CAC ÷ ARPA (months) | How long until a customer pays back their acquisition cost; < 12 months is the benchmark |

> Metric definitions follow standard SaaS conventions (NRR/GRR are measured
> against the prior-month base cohort and exclude new MRR), rather than naive
> formulas, so the values read correctly to anyone familiar with the space.

## Dashboard layout

1. **Header** — Orbit wordmark, reporting range, and a month selector to view
   any month's KPI snapshot (defaults to the latest month).
2. **KPI strip** — six cards (ARR · MRR · NRR · revenue churn · CAC payback ·
   LTV:CAC) with month-over-month deltas. NRR is colour-coded: green ≥ 100%,
   amber 90–99%, red < 90%.
3. **MRR movement** — composed chart: new + expansion as positive bars, churn +
   contraction as negative bars, net change as a line.
4. **NRR trend** — 18-month line with a dashed 100% benchmark and the annotated
   Sep–Oct churn window.
5. **Revenue churn trend** — 18-month line; the spike is hard to miss.
6. **ARR composition** — stacked area splitting ARR into retained base, new, and
   expansion.
7. **Unit economics** — LTV, CAC, ratio and payback, plus a progress bar showing
   CAC payback against a 12-month benchmark.

## `?demo=true` auto-play

Append `?demo=true` to the URL and the dashboard cycles through all 18 months at
800 ms intervals, animating every chart's selected-month marker and the KPI
snapshot. Handy as a self-playing embed on a portfolio page. A play/pause button
in the header toggles it at any time.

## Tech stack

- **React 18** + **Vite**
- **Tailwind CSS v3**
- **Recharts** for all visualisations
- No backend — static build, deployable anywhere

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173/orbit-saas-dashboard/
```

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build
```

## Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which builds the site and publishes `dist/` to GitHub Pages. The Vite `base` is
set to `/orbit-saas-dashboard/` in [`vite.config.js`](vite.config.js) so assets
resolve correctly under the project subpath. To enable: in the repo settings,
set **Pages → Source → GitHub Actions**.

---

Built by **Thomas Miller Carr**. Orbit is fictional; all metrics are illustrative
mock data.
