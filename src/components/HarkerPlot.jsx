import { useState } from 'react';
import {
  ScatterChart, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Label,
} from 'recharts';
import { HARKER_OPTIONS } from '../constants';
import { ChartTooltip } from './ChartTooltip';
import { renderScatterGroups } from './ScatterGroups';

export default function HarkerPlot({ groupedData, highlightDelam }) {
  const [yAxis, setYAxis] = useState('MgO');

  return (
    <div>
      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 8px' }}>
        Harker Variation Diagrams
      </h2>

      <div style={{ display: 'flex', gap: 4, marginBottom: 12, flexWrap: 'wrap' }}>
        {HARKER_OPTIONS.map(opt => (
          <button
            key={opt}
            className={`harker-btn ${yAxis === opt ? 'active' : ''}`}
            onClick={() => setYAxis(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={440}>
        <ScatterChart margin={{ top: 10, right: 20, bottom: 30, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis
            dataKey="SiO2" type="number"
            stroke="#475569" fontSize={11} tick={{ fill: '#94a3b8' }}
          >
            <Label value="SiO₂ (wt%)" position="bottom" offset={10}
              style={{ fill: '#94a3b8', fontSize: 12 }} />
          </XAxis>
          <YAxis
            dataKey={yAxis} type="number"
            stroke="#475569" fontSize={11} tick={{ fill: '#94a3b8' }}
          >
            <Label value={yAxis} angle={-90} position="left"
              offset={-5} style={{ fill: '#94a3b8', fontSize: 12 }} />
          </YAxis>
          <Tooltip content={<ChartTooltip />} />
          {renderScatterGroups(groupedData, 'SiO2', yAxis, highlightDelam)}
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
