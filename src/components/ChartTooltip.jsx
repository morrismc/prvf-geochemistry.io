import { GROUP_COLORS } from '../constants';

export function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;

  return (
    <div style={{
      background: '#1e293b', border: '1px solid #475569', borderRadius: 6,
      padding: '8px 12px', color: '#e2e8f0', fontSize: 12, maxWidth: 280,
    }}>
      <div style={{ fontWeight: 700, marginBottom: 4 }}>
        {d.id || '—'}{' '}
        <span style={{ color: GROUP_COLORS[d.grp] || '#94a3b8', fontWeight: 400 }}>
          ({d.grp})
        </span>
      </div>
      {d.src && <div style={{ color: '#94a3b8', fontSize: 11, marginBottom: 4 }}>{d.src}</div>}
      {d.SiO2 != null && <div>SiO₂: {d.SiO2} | Na₂O+K₂O: {d.alkalis?.toFixed(2)}</div>}
      {d.MgO != null && <div>MgO: {d.MgO} | FeO: {d.FeO}</div>}
      {d.Ni != null && <div>Ni: {d.Ni} | Cr: {d.Cr}</div>}
      {d.NiMgO != null && <div>Ni/MgO: {d.NiMgO.toFixed(1)}</div>}
      {d.LaYb != null && <div>La/Yb: {d.LaYb.toFixed(1)}</div>}
      {d.BaNb != null && <div>Ba/Nb: {d.BaNb.toFixed(1)}</div>}
      {d.lith && <div style={{ color: '#94a3b8', fontSize: 11, marginTop: 2 }}>{d.lith}</div>}
    </div>
  );
}

export function AgeTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;

  return (
    <div style={{
      background: '#1e293b', border: '1px solid #475569', borderRadius: 6,
      padding: '8px 12px', color: '#e2e8f0', fontSize: 12,
    }}>
      <div style={{ fontWeight: 700 }}>{d.id || 'unnamed'}</div>
      <div>{d.age} ± {d.prec} Ma</div>
      <div style={{ color: '#94a3b8' }}>{d.lith} — {d.unit}</div>
      <div style={{ color: '#64748b', fontSize: 11 }}>{d.src}</div>
    </div>
  );
}
