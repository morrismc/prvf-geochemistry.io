import { useState, useMemo } from 'react';
import {
  ScatterChart, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Label,
} from 'recharts';
import { DELAM_PLOTS, DELAM_GROUPS, PERIDOTITE_GROUPS } from '../constants';
import { ChartTooltip } from './ChartTooltip';
import { renderScatterGroups } from './ScatterGroups';

export default function DelamPlot({ filteredData, groupedData, highlightDelam }) {
  const [activePlot, setActivePlot] = useState(0);
  const plot = DELAM_PLOTS[activePlot];

  const stats = useMemo(() => {
    const delam = filteredData.filter(d => DELAM_GROUPS.has(d.grp));
    const perid = filteredData.filter(d => PERIDOTITE_GROUPS.has(d.grp));
    const dNi = delam.filter(d => d.NiMgO != null);
    const pNi = perid.filter(d => d.NiMgO != null);
    return {
      delamAvg: dNi.length ? (dNi.reduce((s, d) => s + d.NiMgO, 0) / dNi.length).toFixed(1) : '—',
      peridAvg: pNi.length ? (pNi.reduce((s, d) => s + d.NiMgO, 0) / pNi.length).toFixed(1) : '—',
    };
  }, [filteredData]);

  return (
    <div>
      {/* Plot selector */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 12, flexWrap: 'wrap' }}>
        {DELAM_PLOTS.map((p, i) => (
          <button
            key={i}
            className={`option-btn ${activePlot === i ? 'active' : ''}`}
            onClick={() => setActivePlot(i)}
          >
            {p.title.split('—')[0].trim()}
          </button>
        ))}
      </div>

      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 4px' }}>{plot.title}</h2>
      <p style={{ fontSize: 11, color: '#fbbf2488', margin: '0 0 12px', fontStyle: 'italic' }}>
        {plot.note}
      </p>

      <div style={{ display: 'flex', gap: 16, marginBottom: 12, fontSize: 11, color: '#94a3b8' }}>
        <span>Delam. Suite avg Ni/MgO ≈ <b style={{ color: '#fbbf24' }}>{stats.delamAvg}</b></span>
        <span>Peridotite Source avg Ni/MgO ≈ <b style={{ color: '#3b82f6' }}>{stats.peridAvg}</b></span>
      </div>

      <ResponsiveContainer width="100%" height={440}>
        <ScatterChart margin={{ top: 10, right: 20, bottom: 30, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis
            dataKey={plot.xKey} type="number"
            stroke="#475569" fontSize={11} tick={{ fill: '#94a3b8' }}
          >
            <Label value={plot.xLabel} position="bottom" offset={10}
              style={{ fill: '#94a3b8', fontSize: 12 }} />
          </XAxis>
          <YAxis
            dataKey={plot.yKey} type="number"
            stroke="#475569" fontSize={11} tick={{ fill: '#94a3b8' }}
          >
            <Label value={plot.yLabel} angle={-90} position="left"
              offset={-5} style={{ fill: '#94a3b8', fontSize: 12 }} />
          </YAxis>
          <Tooltip content={<ChartTooltip />} />
          {renderScatterGroups(groupedData, plot.xKey, plot.yKey, highlightDelam)}
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
