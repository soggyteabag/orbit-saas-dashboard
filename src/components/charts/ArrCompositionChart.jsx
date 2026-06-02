import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import { metrics } from '../../data/metrics.js';
import { colors, axisStyle, gridStyle } from '../../lib/theme.js';
import { formatCurrency, monthLabel, monthLabelShort } from '../../lib/format.js';
import ChartTooltip from '../ChartTooltip.jsx';

// Stacked ARR by source: retained base, new-customer ARR, and expansion ARR.
// The three series always sum to total ARR (see withDerived bucket logic).
export default function ArrCompositionChart({ selectedMonth }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={metrics} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
        <defs>
          <linearGradient id="fillBase" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colors.slate} stopOpacity={0.7} />
            <stop offset="100%" stopColor={colors.slate} stopOpacity={0.4} />
          </linearGradient>
          <linearGradient id="fillNew" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colors.accent} stopOpacity={0.85} />
            <stop offset="100%" stopColor={colors.accent} stopOpacity={0.5} />
          </linearGradient>
          <linearGradient id="fillExpansion" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colors.accentLight} stopOpacity={0.85} />
            <stop offset="100%" stopColor={colors.accentLight} stopOpacity={0.5} />
          </linearGradient>
        </defs>
        <CartesianGrid {...gridStyle} />
        <XAxis dataKey="month" tickFormatter={monthLabelShort} interval={1} {...axisStyle} />
        <YAxis
          tickFormatter={(v) => formatCurrency(v, { compact: true })}
          width={52}
          {...axisStyle}
        />
        {selectedMonth && (
          <ReferenceLine x={selectedMonth} stroke={colors.ink} strokeDasharray="3 3" strokeOpacity={0.35} />
        )}
        <Tooltip
          content={
            <ChartTooltip labelFormatter={monthLabel} formatValue={(v) => formatCurrency(v, { compact: true })} />
          }
        />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        <Area dataKey="baseArr" name="Retained base" stackId="arr" stroke={colors.slate} fill="url(#fillBase)" strokeWidth={1.5} />
        <Area dataKey="newArr" name="New ARR" stackId="arr" stroke={colors.accent} fill="url(#fillNew)" strokeWidth={1.5} />
        <Area dataKey="expansionArr" name="Expansion ARR" stackId="arr" stroke={colors.accentLight} fill="url(#fillExpansion)" strokeWidth={1.5} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
