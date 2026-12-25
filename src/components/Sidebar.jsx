import { GROUP_COLORS, DELAM_GROUPS } from '../constants';

export default function Sidebar({
  allGroups, allSources, groupedData,
  selectedGroups, setSelectedGroups,
  selectedSources, toggleSource,
  searchTerm, setSearchTerm,
  highlightDelam, setHighlightDelam,
}) {
  const toggleGroup = (g) => {
    setSelectedGroups(prev => {
      const next = new Set(prev);
      next.has(g) ? next.delete(g) : next.add(g);
      return next;
    });
  };

  return (
    <div style={{
      width: 220, minWidth: 220, background: '#1e293b',
      borderRight: '1px solid #334155', padding: 16,
      overflowY: 'auto', fontSize: 12,
    }}>
      {/* Search */}
      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Search sample ID..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{
            width: '100%', padding: '6px 10px', background: '#0f172a',
            border: '1px solid #334155', borderRadius: 6, color: '#e2e8f0',
            fontSize: 12, outline: 'none', boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Chemical Groups */}
      <div style={{ marginBottom: 12 }}>
        <div style={{
          fontWeight: 600, marginBottom: 6, color: '#94a3b8',
          textTransform: 'uppercase', fontSize: 10, letterSpacing: '0.05em',
        }}>
          Chemical Groups
        </div>

        <div style={{ display: 'flex', gap: 4, marginBottom: 8, flexWrap: 'wrap' }}>
          <button className="pill-btn" onClick={() => setSelectedGroups(new Set(allGroups))}>All</button>
          <button className="pill-btn" onClick={() => setSelectedGroups(new Set())}>None</button>
          <button className="pill-btn accent" onClick={() => setSelectedGroups(new Set(['ALK2', 'HNbA']))}>Delam</button>
          <button className="pill-btn blue" onClick={() => setSelectedGroups(new Set(['LTPOT', 'HTPOT', 'HAOT', 'ALK1', 'ALK2']))}>Basalts</button>
        </div>

        {allGroups.map(g => (
          <label key={g} style={{
            display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4,
            cursor: 'pointer', opacity: selectedGroups.has(g) ? 1 : 0.4,
          }}>
            <input
              type="checkbox"
              checked={selectedGroups.has(g)}
              onChange={() => toggleGroup(g)}
              style={{ display: 'none' }}
            />
            <span style={{
              width: 10, height: 10, borderRadius: 2, flexShrink: 0,
              background: selectedGroups.has(g) ? GROUP_COLORS[g] : '#475569',
              border: `1px solid ${GROUP_COLORS[g] || '#475569'}`,
            }} />
            <span style={{ fontSize: 11, fontWeight: DELAM_GROUPS.has(g) ? 600 : 400 }}>
              {g} <span style={{ color: '#64748b' }}>({groupedData[g]?.length || 0})</span>
            </span>
          </label>
        ))}
      </div>

      {/* Sources */}
      <div style={{ marginBottom: 12 }}>
        <div style={{
          fontWeight: 600, marginBottom: 6, color: '#94a3b8',
          textTransform: 'uppercase', fontSize: 10, letterSpacing: '0.05em',
        }}>
          Sources
        </div>
        {allSources.map(s => (
          <label key={s} style={{
            display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3,
            cursor: 'pointer', opacity: selectedSources.has(s) ? 1 : 0.4,
          }}>
            <input
              type="checkbox"
              checked={selectedSources.has(s)}
              onChange={() => toggleSource(s)}
              style={{ display: 'none' }}
            />
            <span style={{
              width: 8, height: 8, borderRadius: 1, flexShrink: 0,
              background: selectedSources.has(s) ? '#3b82f6' : '#475569',
            }} />
            <span style={{ fontSize: 10 }}>{s}</span>
          </label>
        ))}
      </div>

      {/* Highlight toggle */}
      <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', marginTop: 12 }}>
        <input type="checkbox" checked={highlightDelam} onChange={e => setHighlightDelam(e.target.checked)} />
        <span style={{ fontSize: 11, color: '#fbbf24', fontWeight: 600 }}>Highlight Delamination Suite</span>
      </label>
    </div>
  );
}
