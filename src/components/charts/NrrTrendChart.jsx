import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ReferenceArea,
  ResponsiveContainer,
  Label,
} from 'recharts';
import { metrics } from '../../data/metrics.js';
import { colors, axisStyle, gridStyle } from '../../lib/theme.js';
import { formatPercent, monthLabel, monthLabelShort } from '../../lib/format.js';
import ChartTooltip from '../ChartTooltip.jsx';

// NRR over 18 months, with a dashed 100% benchmark and the Sep–Oct pricing-change
// window shaded + annotated.
export default function NrrTrendChart({ selectedMonth }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={metrics} margin={{ top: 16, right: 8, left: 4, bottom: 0 }}>
        <CartesianGrid {...gridStyle} />
        <XAxis dataKey="month" tickFormatter={monthLabelShort} interval={1} {...axisStyle} />
        <YAxis
          domain={[88, 106]}
          tickFormatter={(v) => `${v}%`}
          width={44}
          {...axisStyle}
        />
        <ReferenceArea x1="2024-09" x2="2024-10" fill={colors.danger} fillOpacity={0.06}>
          <Label value="Pricing change" position="insideTop" fill={colors.danger} fontSize={11} />
        </ReferenceArea>
        <ReferenceLine y={100} stroke={colors.muted} strokeDasharray="4 4">
          <Label value="100% — break-even retention" position="insideBottomRight" fill={colors.muted} fontSize={11} />
        </ReferenceLine>
        {selectedMonth && (
          <ReferenceLine x={selectedMonth} stroke={colors.ink} strokeDasharray="3 3" strokeOpacity={0.35} />
        )}
        <Tooltip
          content={
            <ChartTooltip labelFormatter={monthLabel} formatValue={(v) => formatPercent(v)} />
          }
        />
        <Line
          dataKey="nrr"
          name="Net revenue retention"
          type="monotone"
          stroke={colors.accent}
          strokeWidth={2.5}
          dot={{ r: 2, fill: colors.accent }}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
