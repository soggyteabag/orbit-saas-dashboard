// Shared Recharts tooltip: white card, 1px hairline border, 12px sans.
// `formatValue(value, entry)` formats each row; `labelFormatter(label)` formats
// the header. `hidden` keys are skipped (e.g. helper series used only for math).
export default function ChartTooltip({
  active,
  payload,
  label,
  formatValue = (v) => v,
  labelFormatter = (l) => l,
  hideKeys = [],
}) {
  if (!active || !payload || payload.length === 0) return null;

  const rows = payload.filter(
    (entry) => !hideKeys.includes(entry.dataKey) && entry.value != null,
  );
  if (rows.length === 0) return null;

  return (
    <div
      className="rounded-md border border-hairline bg-white px-3 py-2 shadow-card"
      style={{ fontSize: 12, lineHeight: 1.5 }}
    >
      <div className="mb-1 font-semibold text-ink">{labelFormatter(label)}</div>
      <div className="space-y-0.5">
        {rows.map((entry) => (
          <div key={entry.dataKey} className="flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-sm"
              style={{ backgroundColor: entry.color || entry.stroke || entry.fill }}
            />
            <span className="text-muted">{entry.name}</span>
            <span className="ml-auto font-medium text-ink tabular-nums">
              {formatValue(entry.value, entry)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
