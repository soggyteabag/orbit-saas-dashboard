// Display formatters. Currency is GBP; charts use the compact variant on axes
// to keep tick labels short (e.g. £1.8M, £142k).

const gbp = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 0,
});

const gbpCompact = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  notation: 'compact',
  maximumFractionDigits: 1,
});

export function formatCurrency(value, { compact = false } = {}) {
  if (value == null || Number.isNaN(value)) return '—';
  return compact ? gbpCompact.format(value) : gbp.format(value);
}

export function formatPercent(value, { digits = 1, sign = false } = {}) {
  if (value == null || Number.isNaN(value)) return '—';
  const formatted = `${value.toFixed(digits)}%`;
  return sign && value > 0 ? `+${formatted}` : formatted;
}

export function formatRatio(value, { digits = 1 } = {}) {
  if (value == null || Number.isNaN(value)) return '—';
  return `${value.toFixed(digits)}:1`;
}

export function formatMonths(value, { digits = 1 } = {}) {
  if (value == null || Number.isNaN(value)) return '—';
  return `${value.toFixed(digits)} mo`;
}

// "2024-09" -> "Sep 2024"
export function monthLabel(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return date.toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

// "2024-09" -> "Sep '24" (compact, for chart x-axis ticks)
export function monthLabelShort(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, 1));
  const mon = date.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });
  return `${mon} '${String(year).slice(2)}`;
}
