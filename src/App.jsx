import { useState, useMemo, useEffect } from 'react';
import { loadGeochem, loadGeochron } from './utils/dataLoader';
import { GROUP_COLORS, GROUP_NAMES, DELAM_GROUPS, TABS } from './constants';
import Sidebar from './components/Sidebar';
import TASPlot from './components/TASPlot';
import DelamPlot from './components/DelamPlot';
import HarkerPlot from './components/HarkerPlot';
import GeochronPlot from './components/GeochronPlot';
import DataTable from './components/DataTable';

export default function App() {
  // ─── Data state ────────────────────────────────────────────
  const [allData, setAllData] = useState([]);
  const [ageData, setAgeData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ─── Filter state ──────────────────────────────────────────
  const [activeTab, setActiveTab] = useState(0);
  const [selectedGroups, setSelectedGroups] = useState(new Set());
  const [selectedSources, setSelectedSources] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [highlightDelam, setHighlightDelam] = useState(true);

  // ─── Load data on mount ────────────────────────────────────
  useEffect(() => {
    async function load() {
      try {
        const [geochem, geochron] = await Promise.all([
          loadGeochem(),
          loadGeochron(),
        ]);
        setAllData(geochem);
        setAgeData(geochron);

        // Initialize filters with all available values
        const groups = [...new Set(geochem.map(d => d.grp).filter(Boolean))];
        const sources = [...new Set(geochem.map(d => d.src).filter(Boolean))];
        setSelectedGroups(new Set(groups));
        setSelectedSources(new Set(sources));
      } catch (err) {
        console.error('Failed to load data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // ─── Derived data ──────────────────────────────────────────
  const allGroups = useMemo(
    () => [...new Set(allData.map(d => d.grp).filter(Boolean))].sort(),
    [allData]
  );
  const allSources = useMemo(
    () => [...new Set(allData.map(d => d.src).filter(Boolean))].sort(),
    [allData]
  );

  const filteredData = useMemo(
    () => allData.filter(d => {
      if (d.grp && !selectedGroups.has(d.grp)) return false;
      if (d.src && selectedSources.size > 0 && !selectedSources.has(d.src)) return false;
      if (searchTerm && !d.id?.toString().toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    }),
    [allData, selectedGroups, selectedSources, searchTerm]
  );

  const groupedData = useMemo(() => {
    const map = {};
    filteredData.forEach(d => {
      const g = d.grp || 'unknown';
      if (!map[g]) map[g] = [];
      map[g].push(d);
    });
    return map;
  }, [filteredData]);

  const stats = useMemo(() => ({
    total: filteredData.length,
    groups: Object.keys(groupedData).length,
    withREE: filteredData.filter(d => d.La != null).length,
    delamCount: filteredData.filter(d => DELAM_GROUPS.has(d.grp)).length,
  }), [filteredData, groupedData]);

  const toggleSource = (s) => {
    setSelectedSources(prev => {
      const next = new Set(prev);
      next.has(s) ? next.delete(s) : next.add(s);
      return next;
    });
  };

  // ─── Loading / Error states ────────────────────────────────
  if (loading) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: '100vh', background: '#0f172a', color: '#94a3b8', fontSize: 14,
      }}>
        Loading PRVF geochemistry data...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: '100vh', background: '#0f172a', color: '#ef4444', fontSize: 14,
        flexDirection: 'column', gap: 8,
      }}>
        <div>Failed to load data: {error}</div>
        <div style={{ color: '#64748b', fontSize: 12 }}>
          Make sure CSV files exist in the /data/ directory
        </div>
      </div>
    );
  }

  // ─── Render ────────────────────────────────────────────────
  return (
    <div style={{ background: '#0f172a', color: '#e2e8f0', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1e293b, #0f172a, #1a1a2e)',
        borderBottom: '1px solid #1e293b', padding: '20px 24px 16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <div style={{
            width: 10, height: 10, borderRadius: '50%',
            background: '#f59e0b', boxShadow: '0 0 8px #f59e0b88',
          }} />
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>
            PRVF Geochemistry Explorer
          </h1>
        </div>
        <p style={{ fontSize: 12, color: '#64748b', maxWidth: 700 }}>
          Powder River Volcanic Field — Investigating lithospheric delamination
          through geochemical signatures
        </p>
        <div style={{ display: 'flex', gap: 20, marginTop: 12, flexWrap: 'wrap' }}>
          {[
            [stats.total, 'Samples'],
            [stats.groups, 'Groups'],
            [stats.withREE, 'With REE'],
            [stats.delamCount, 'Delam. Suite'],
          ].map(([val, label], i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: i === 3 ? '#f59e0b' : '#e2e8f0' }}>
                {val}
              </div>
              <div style={{
                fontSize: 10, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em',
              }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 140px)' }}>
        {/* Sidebar */}
        <Sidebar
          allGroups={allGroups}
          allSources={allSources}
          groupedData={groupedData}
          selectedGroups={selectedGroups}
          setSelectedGroups={setSelectedGroups}
          selectedSources={selectedSources}
          toggleSource={toggleSource}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          highlightDelam={highlightDelam}
          setHighlightDelam={setHighlightDelam}
        />

        {/* Main content area */}
        <div style={{ flex: 1, padding: 16, overflowY: 'auto', overflowX: 'hidden' }}>
          {/* Tabs */}
          <div style={{
            display: 'flex', gap: 2, marginBottom: 16,
            borderBottom: '1px solid #334155', flexWrap: 'wrap',
          }}>
            {TABS.map((tab, i) => (
              <button
                key={i}
                className={`tab-btn ${activeTab === i ? 'active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {activeTab === 0 && <TASPlot groupedData={groupedData} highlightDelam={highlightDelam} />}
          {activeTab === 1 && <DelamPlot filteredData={filteredData} groupedData={groupedData} highlightDelam={highlightDelam} />}
          {activeTab === 2 && <HarkerPlot groupedData={groupedData} highlightDelam={highlightDelam} />}
          {activeTab === 3 && <GeochronPlot ageData={ageData} />}
          {activeTab === 4 && <DataTable filteredData={filteredData} />}

          {/* Legend */}
          <div style={{
            display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16,
            padding: '12px 0', borderTop: '1px solid #1e293b',
          }}>
            {Object.entries(GROUP_COLORS).map(([grp, color]) => (
              <div key={grp} style={{
                display: 'flex', alignItems: 'center', gap: 4,
                fontSize: 10, color: '#94a3b8',
                opacity: selectedGroups.has(grp) ? 1 : 0.3,
              }}>
                <span style={{
                  width: 8, height: 8, borderRadius: '50%', background: color,
                  border: DELAM_GROUPS.has(grp) ? '2px solid #fff' : 'none',
                }} />
                {grp} ({GROUP_NAMES[grp]})
              </div>
            ))}
          </div>

          <div style={{ fontSize: 10, color: '#475569', marginTop: 8, paddingBottom: 16 }}>
            Data: Bailey (1990), Ferns et al. (2002), Ferns & McConnell (2005),
            McConnell et al. (2003), Ferns & Madin (1999).{' '}
            <a href="https://github.com/morrismc/prvf-geochemistry.io" style={{ color: '#3b82f6' }}>
              GitHub Repository
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
