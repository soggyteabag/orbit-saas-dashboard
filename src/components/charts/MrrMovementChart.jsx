import {
  ComposedChart,
  Bar,
  Line,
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

// New + expansion stack up (teal), churned + contraction stack down (red),
// with net MRR change as a line overlay. 18-month view.
export default function MrrMovementChart({ selectedMonth }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={metrics} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
        <CartesianGrid {...gridStyle} />
        <XAxis dataKey="month" tickFormatter={monthLabelShort} interval={1} {...axisStyle} />
        <YAxis
          tickFormatter={(v) => formatCurrency(v, { compact: true })}
          width={52}
          {...axisStyle}
        />
        <ReferenceLine y={0} stroke={colors.muted} />
        {selectedMonth && (
          <ReferenceLine x={selectedMonth} stroke={colors.ink} strokeDasharray="3 3" strokeOpacity={0.35} />
        )}
        <Tooltip
          cursor={{ fill: colors.hairline, fillOpacity: 0.4 }}
          content={
            <ChartTooltip
              labelFormatter={monthLabel}
              formatValue={(v) => formatCurrency(v)}
            />
          }
        />
        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
        />
        <Bar dataKey="newMRR" name="New" stackId="pos" fill={colors.accent} radius={[2, 2, 0, 0]} />
        <Bar dataKey="expansionMRR" name="Expansion" stackId="pos" fill={colors.accentLight} radius={[2, 2, 0, 0]} />
        <Bar dataKey="churnedMRR" name="Churned" stackId="neg" fill={colors.danger} radius={[0, 0, 2, 2]} />
        <Bar dataKey="contractionMRR" name="Contraction" stackId="neg" fill={colors.dangerLight} radius={[0, 0, 2, 2]} />
        <Line
          dataKey="netNewMRR"
          name="Net MRR change"
          type="monotone"
          stroke={colors.ink}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
