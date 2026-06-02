// Shared design tokens for charts. Teal is the single accent (positive +
// growth); red is reserved for churn / negative movements; slate/grey for
// neutral base series, grid, and axes.
export const colors = {
  accent: '#0D9488', // teal-600
  accentLight: '#2DD4BF', // teal-400
  danger: '#EF4444', // red-500
  dangerLight: '#FCA5A5', // red-300
  ink: '#111827',
  muted: '#6B7280',
  hairline: '#E5E7EB',
  slate: '#CBD5E1',
  warn: '#F59E0B',
};

// Common Recharts props so every chart shares grid, axis and margin styling.
export const axisStyle = {
  tick: { fill: colors.muted, fontSize: 12 },
  tickLine: false,
  axisLine: { stroke: colors.hairline },
};

export const gridStyle = {
  stroke: colors.hairline,
  strokeDasharray: '0',
  vertical: false,
};
