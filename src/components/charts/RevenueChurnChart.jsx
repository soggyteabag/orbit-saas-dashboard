import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Label,
} from 'recharts';
import { metrics } from '../../data/metrics.js';
import { colors, axisStyle, gridStyle } from '../../lib/theme.js';
import { formatPercent, monthLabel, monthLabelShort } from '../../lib/format.js';
import ChartTooltip from '../ChartTooltip.jsx';

// Monthly revenue (gross MRR) churn rate. The pricing-change window spikes
// clearly above the otherwise low baseline.
export default function RevenueChurnChart({ selectedMonth }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={metrics} margin={{ top: 16, right: 8, left: 4, bottom: 0 }}>
        <CartesianGrid {...gridStyle} />
        <XAxis dataKey="month" tickFormatter={monthLabelShort} interval={1} {...axisStyle} />
        <YAxis
          domain={[0, 7]}
          tickFormatter={(v) => `${v}%`}
          width={40}
          {...axisStyle}
        />
        <ReferenceArea x1="2024-09" x2="2024-10" fill={colors.danger} fillOpacity={0.06}>
          <Label value="Pricing change" position="insideTop" fill={colors.danger} fontSize={11} />
        </ReferenceArea>
        {selectedMonth && (
          <ReferenceLine x={selectedMonth} stroke={colors.ink} strokeDasharray="3 3" strokeOpacity={0.35} />
        )}
        <Tooltip
          content={
            <ChartTooltip
              labelFormatter={monthLabel}
              formatValue={(v) => formatPercent(v, { digits: 2 })}
            />
          }
        />
        <Line
          dataKey="revenueChurnRate"
          name="Revenue churn rate"
          type="monotone"
          stroke={colors.danger}
          strokeWidth={2.5}
          dot={{ r: 2, fill: colors.danger }}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
