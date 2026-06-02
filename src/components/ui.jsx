// Small presentational primitives shared across the dashboard.

export function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-card border border-hairline bg-card shadow-card ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ title, subtitle, right }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        <h2 className="text-sm font-semibold text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

// A panel = titled card wrapping a chart or content block.
export function Panel({ title, subtitle, right, children, className = '' }) {
  return (
    <Card className={`p-4 sm:p-5 ${className}`}>
      <SectionTitle title={title} subtitle={subtitle} right={right} />
      {children}
    </Card>
  );
}
