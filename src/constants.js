/**
 * Chemical group color assignments.
 * To change a group's color, just edit the hex value here.
 */
export const GROUP_COLORS = {
  LTPOT: '#2563eb',
  HTPOT: '#7c3aed',
  HAOT:  '#0891b2',
  ALK1:  '#dc2626',
  ALK2:  '#f59e0b',
  HNbA:  '#16a34a',
  LNbA:  '#65a30d',
  DAC:   '#9333ea',
  OAC:   '#be185d',
  RHY:   '#6b7280',
  GR:    '#78716c',
};

/**
 * Full names for each chemical group.
 */
export const GROUP_NAMES = {
  LTPOT: 'Low-Ti,P Olivine Tholeiite',
  HTPOT: 'High-Ti,P Olivine Tholeiite',
  HAOT:  'High-Alumina Olivine Tholeiite',
  ALK1:  'Low-Mg Alkaline Basalt',
  ALK2:  'High-Mg Alkaline Basalt (Basanite)',
  HNbA:  'High-Nb Andesite',
  LNbA:  'Low-Nb Andesite',
  DAC:   'Dacite',
  OAC:   'Older Calc-Alkaline',
  RHY:   'Rhyolite',
  GR:    'Grande Ronde Basalt',
};

/**
 * Groups interpreted as delamination-related.
 * Edit this set to change which groups get highlighted.
 */
export const DELAM_GROUPS = new Set(['ALK2', 'HNbA']);

/**
 * Peridotite-source groups for comparison statistics.
 */
export const PERIDOTITE_GROUPS = new Set(['LTPOT', 'HTPOT', 'HAOT']);

/**
 * Options for Harker diagram Y-axis.
 * Add or remove elements here to change what's available.
 */
export const HARKER_OPTIONS = [
  'MgO', 'FeO', 'CaO', 'Al2O3', 'TiO2', 'Na2O', 'K2O', 'P2O5',
  'Ni', 'Cr', 'Ba', 'Sr', 'Nb', 'Zr',
];

/**
 * Delamination indicator plot configurations.
 * Add new objects here to create additional delamination plots.
 */
export const DELAM_PLOTS = [
  {
    title: 'Ni/MgO vs SiO₂ — Pyroxenite Source Indicator',
    xKey: 'SiO2', yKey: 'NiMgO',
    xLabel: 'SiO₂ (wt%)', yLabel: 'Ni/MgO',
    note: 'ALK2 basanites show Ni/MgO ~27 (pyroxenite source) vs ~15 for peridotite tholeiites',
  },
  {
    title: 'Ba/Nb vs La/Yb — Source Discrimination',
    xKey: 'BaNb', yKey: 'LaYb',
    xLabel: 'Ba/Nb', yLabel: 'La/Yb',
    note: 'Low Ba/Nb + high La/Yb = OIB-like garnet source (delamination signature)',
  },
  {
    title: 'Ni vs MgO — Compatible Element Systematics',
    xKey: 'MgO', yKey: 'Ni',
    xLabel: 'MgO (wt%)', yLabel: 'Ni (ppm)',
    note: 'At comparable MgO, ALK2 has elevated Ni — diagnostic of olivine-free (pyroxenite) source',
  },
  {
    title: 'Nb vs SiO₂ — Enrichment Signature',
    xKey: 'SiO2', yKey: 'Nb',
    xLabel: 'SiO₂ (wt%)', yLabel: 'Nb (ppm)',
    note: 'HNbA shares elevated Nb with ALK2 — potential crustal-contaminated derivatives of same enriched source',
  },
];

/**
 * Tab definitions. Add new tabs here and handle them in App.jsx.
 */
export const TABS = [
  'TAS Diagram',
  'Delamination',
  'Harker Diagrams',
  'Geochronology',
  'Data Table',
];
