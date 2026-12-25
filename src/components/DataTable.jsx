import { GROUP_COLORS } from '../constants';

const COLUMNS = [
  { key: 'id',    label: 'Sample',  align: 'left' },
  { key: 'grp',   label: 'Group',   align: 'left', isGroup: true },
  { key: 'src',   label: 'Source',  align: 'left', maxW: 80 },
  { key: 'SiO2',  label: 'SiO₂' },
  { key: 'TiO2',  label: 'TiO₂' },
  { key: 'Al2O3', label: 'Al₂O₃' },
  { key: 'FeO',   label: 'FeO' },
  { key: 'MgO',   label: 'MgO' },
  { key: 'CaO',   label: 'CaO' },
  { key: 'Na2O',  label: 'Na₂O' },
  { key: 'K2O',   label: 'K₂O' },
  { key: 'Ni',    label: 'Ni' },
  { key: 'Cr',    label: 'Cr' },
  { key: 'Nb',    label: 'Nb' },
  { key: 'Ba',    label: 'Ba' },
  { key: 'Sr',    label: 'Sr' },
  { key: 'NiMgO', label: 'Ni/MgO', derived: true, threshold: 20 },
  { key: 'LaYb',  label: 'La/Yb',  derived: true, threshold: 15 },
  { key: 'BaNb',  label: 'Ba/Nb',  derived: true },
];

const MAX_ROWS = 200;

export default function DataTable({ filteredData }) {
  return (
    <div>
      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 8px' }}>
        Sample Data ({filteredData.length} samples)
      </h2>

      <div style={{ overflowX: 'auto', maxHeight: 600, overflowY: 'auto' }}>
        <table style={{ width: '100%', fontSize: 10, borderCollapse: 'collapse', minWidth: 900 }}>
          <thead style={{ position: 'sticky', top: 0, background: '#1e293b', zIndex: 1 }}>
            <tr>
              {COLUMNS.map(col => (
                <th key={col.key} style={{
                  padding: '6px 4px', textAlign: col.align || 'right',
                  color: '#64748b', fontWeight: 500, borderBottom: '1px solid #334155',
                  whiteSpace: 'nowrap',
                }}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.slice(0, MAX_ROWS).map((d, i) => (
              <tr key={i} style={{
                borderBottom: '1px solid #0f172a',
                background: d.isDelam ? '#92400e11' : 'transparent',
              }}>
                {COLUMNS.map(col => {
                  const val = d[col.key];
                  const display = val != null
                    ? (col.derived ? val.toFixed(1) : val)
                    : '—';
                  const isHighlighted = col.threshold && val != null && val > col.threshold;

                  let color = val != null ? '#cbd5e1' : '#334155';
                  if (col.key === 'id') color = d.isDelam ? '#fbbf24' : '#e2e8f0';
                  if (col.isGroup) color = GROUP_COLORS[val] || '#94a3b8';
                  if (col.key === 'src') color = '#64748b';
                  if (isHighlighted) color = '#f59e0b';

                  return (
                    <td key={col.key} style={{
                      padding: '3px 4px',
                      textAlign: col.align || 'right',
                      color,
                      fontWeight: (col.key === 'id' || col.isGroup || isHighlighted) ? 600 : 400,
                      maxWidth: col.maxW || undefined,
                      overflow: col.maxW ? 'hidden' : undefined,
                      textOverflow: col.maxW ? 'ellipsis' : undefined,
                    }}>
                      {display}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        {filteredData.length > MAX_ROWS && (
          <p style={{ fontSize: 11, color: '#64748b', padding: 8 }}>
            Showing first {MAX_ROWS} of {filteredData.length} samples
          </p>
        )}
      </div>
    </div>
  );
}
