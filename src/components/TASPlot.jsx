import {
  ScatterChart, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Label,
} from 'recharts';
import { ChartTooltip } from './ChartTooltip';
import { renderScatterGroups } from './ScatterGroups';

/**
 * TAS field boundary line segments (Le Bas et al., 1986).
 * Each entry is [[x1,y1],[x2,y2]].
 * Add or modify segments to adjust field boundaries.
 */
const TAS_BOUNDARIES = [
  [[41,0],[41,7]], [[45,0],[45,5]], [[52,0],[52,5]],
  [[57,0],[57,5.9]], [[63,0],[63,7]], [[69,0],[69,8]],
  [[45,5],[52,5]], [[52,5],[57,5.9]], [[57,5.9],[63,7]], [[63,7],[69,8]],
  [[41,7],[52.5,14]], [[45,9.4],[49.4,7.3]], [[49.4,7.3],[52,5]],
  [[48.4,11.5],[53,9.3]], [[53,9.3],[57,5.9]],
];

export default function TASPlot({ groupedData, highlightDelam }) {
  return (
    <div>
      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 4px' }}>
        Total Alkali-Silica (TAS) Classification
      </h2>
      <p style={{ fontSize: 11, color: '#64748b', margin: '0 0 12px' }}>
        Le Bas et al. (1986) — Na₂O + K₂O vs SiO₂
      </p>

      <ResponsiveContainer width="100%" height={480}>
        <ScatterChart margin={{ top: 10, right: 20, bottom: 30, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis
            dataKey="SiO2" type="number" domain={[38, 80]}
            stroke="#475569" fontSize={11} tick={{ fill: '#94a3b8' }}
          >
            <Label value="SiO₂ (wt%)" position="bottom" offset={10}
              style={{ fill: '#94a3b8', fontSize: 12 }} />
          </XAxis>
          <YAxis
            dataKey="alkalis" type="number" domain={[0, 16]}
            stroke="#475569" fontSize={11} tick={{ fill: '#94a3b8' }}
          >
            <Label value="Na₂O + K₂O (wt%)" angle={-90} position="left"
              offset={-5} style={{ fill: '#94a3b8', fontSize: 12 }} />
          </YAxis>
          <Tooltip content={<ChartTooltip />} />

          {/* TAS field boundaries */}
          {TAS_BOUNDARIES.map((seg, i) => (
            <ReferenceLine
              key={`tas-${i}`}
              segment={[{ x: seg[0][0], y: seg[0][1] }, { x: seg[1][0], y: seg[1][1] }]}
              stroke="#334155" strokeWidth={0.5}
            />
          ))}

          {renderScatterGroups(groupedData, 'SiO2', 'alkalis', highlightDelam)}
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
