import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, Label,
} from 'recharts';
import { AgeTooltip } from './ChartTooltip';

export default function GeochronPlot({ ageData }) {
  const plotData = ageData
    .filter(d => d.age != null)
    .map((d, i) => ({ ...d, idx: i }));

  const sortedData = [...ageData]
    .filter(d => d.age != null)
    .sort((a, b) => a.age - b.age);

  return (
    <div>
      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 4px' }}>
        PRVF Geochronology — Temporal Evolution
      </h2>
      <p style={{ fontSize: 11, color: '#64748b', margin: '0 0 12px' }}>
        ⁴⁰Ar/³⁹Ar and K-Ar ages. Key transition: peridotite source (~13.5 Ma) → pyroxenite/eclogite (~10 Ma)
      </p>

      <ResponsiveContainer width="100%" height={400}>
        <ScatterChart margin={{ top: 10, right: 20, bottom: 30, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis
            dataKey="age" type="number" domain={[0, 28]} reversed
            stroke="#475569" fontSize={11} tick={{ fill: '#94a3b8' }}
          >
            <Label value="Age (Ma)" position="bottom" offset={10}
              style={{ fill: '#94a3b8', fontSize: 12 }} />
          </XAxis>
          <YAxis dataKey="idx" type="number" hide domain={[-1, plotData.length]} />
          <Tooltip content={<AgeTooltip />} />

          <ReferenceLine x={10} stroke="#f59e0b" strokeDasharray="6 3"
            label={{ value: '~10 Ma onset', fill: '#f59e0b', fontSize: 10, position: 'top' }} />
          <ReferenceLine x={13.5} stroke="#3b82f6" strokeDasharray="6 3"
            label={{ value: '~13.5 Ma tholeiites', fill: '#3b82f6', fontSize: 10, position: 'top' }} />

          <Scatter
            data={plotData}
            fill="#e2e8f0"
            shape={(props) => {
              const { cx, cy, payload } = props;
              const isBasanite = payload.lith?.toLowerCase().includes('basan');
              const isRhyolite = payload.lith?.toLowerCase().includes('rhyo');
              const color = isBasanite ? '#f59e0b' : isRhyolite ? '#6b7280' : '#3b82f6';
              return (
                <circle cx={cx} cy={cy} r={isBasanite ? 7 : 5}
                  fill={color} stroke="#fff" strokeWidth={1} fillOpacity={0.8} />
              );
            }}
          />
        </ScatterChart>
      </ResponsiveContainer>

      {/* Age data table */}
      <div style={{ marginTop: 8, overflowX: 'auto' }}>
        <table style={{ width: '100%', fontSize: 11, borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155' }}>
              {['Sample', 'Age (Ma)', '±', 'Lithology', 'Unit', 'Source'].map(h => (
                <th key={h} style={{
                  padding: '6px 8px', textAlign: 'left', color: '#64748b', fontWeight: 500,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((d, i) => {
              const isDelam = d.lith?.toLowerCase().includes('basan') ||
                              d.lith?.toLowerCase().includes('alkali');
              return (
                <tr key={i} style={{
                  borderBottom: '1px solid #1e293b',
                  background: isDelam ? '#92400e22' : 'transparent',
                }}>
                  <td style={{
                    padding: '4px 8px', fontWeight: isDelam ? 600 : 400,
                    color: isDelam ? '#fbbf24' : '#e2e8f0',
                  }}>{d.id || '—'}</td>
                  <td style={{ padding: '4px 8px' }}>{d.age}</td>
                  <td style={{ padding: '4px 8px', color: '#64748b' }}>{d.prec}</td>
                  <td style={{ padding: '4px 8px' }}>{d.lith || '—'}</td>
                  <td style={{ padding: '4px 8px', color: '#94a3b8' }}>{d.unit || '—'}</td>
                  <td style={{ padding: '4px 8px', color: '#64748b' }}>{d.src || '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
