import Papa from 'papaparse';
import { DELAM_GROUPS } from '../constants';

/**
 * Fetch and parse a CSV file from the data/ directory.
 * Returns an array of objects with parsed numeric values.
 */
async function fetchCSV(filename) {
  const base = import.meta.env.BASE_URL || '/';
  const url = `${base}data/${filename}`;
  const response = await fetch(url);
  const text = await response.text();
  const { data } = Papa.parse(text, { header: true, skipEmptyLines: true });
  return data;
}

/**
 * Normalize group names to handle common variants in the source data.
 * Add new mappings here if you encounter inconsistent naming.
 */
const GROUP_ALIASES = {
  'Hnba': 'HNbA',
  'HNba': 'HNbA',
  'llNbA': 'HNbA',
  'ALKl': 'ALK1',
};

function normalizeGroup(grp) {
  if (!grp) return null;
  const clean = grp.replace(/\n.*/g, '').trim();
  return GROUP_ALIASES[clean] || clean;
}

/**
 * Parse a value as a float, returning null for missing/invalid data.
 */
function num(val) {
  if (val === null || val === undefined || val === '' || val === '—') return null;
  const n = parseFloat(val);
  return isFinite(n) ? n : null;
}

/**
 * Load and process the main geochemistry dataset.
 * Computes derived ratios used for delamination analysis.
 */
export async function loadGeochem() {
  const raw = await fetchCSV('PRVF_geochemistry.csv');

  return raw
    .filter(r => r.Sample_ID && num(r.SiO2) !== null)
    .map(r => {
      const d = {
        id:    r.Sample_ID,
        grp:   normalizeGroup(r.Chemical_Group),
        src:   r.Source || null,
        lith:  r.Lithology || null,
        lat:   num(r.Latitude),
        lon:   num(r.Longitude),
        // Major elements (wt%)
        SiO2:  num(r.SiO2),
        TiO2:  num(r.TiO2),
        Al2O3: num(r.Al2O3),
        FeO:   num(r.FeO),
        MnO:   num(r.MnO),
        MgO:   num(r.MgO),
        CaO:   num(r.CaO),
        Na2O:  num(r.Na2O),
        K2O:   num(r.K2O),
        P2O5:  num(r.P2O5),
        // Trace elements (ppm)
        Ba:  num(r.Ba),
        Rb:  num(r.Rb),
        Sr:  num(r.Sr),
        Zr:  num(r.Zr),
        Nb:  num(r.Nb),
        Ni:  num(r.Ni),
        Zn:  num(r.Zn),
        Cr:  num(r.Cr),
        V:   num(r.V),
        Y:   num(r.Y),
        // REE
        La:  num(r.La),
        Ce:  num(r.Ce),
        Nd:  num(r.Nd),
        Sm:  num(r.Sm),
        Eu:  num(r.Eu),
        Yb:  num(r.Yb),
      };

      // --- Derived ratios ---
      // Total alkalis for TAS diagram
      d.alkalis = (d.Na2O || 0) + (d.K2O || 0);

      // Ni/MgO — pyroxenite source indicator
      // Values >20 suggest olivine-free (pyroxenite) source
      d.NiMgO = d.Ni != null && d.MgO ? d.Ni / d.MgO : null;

      // La/Yb — garnet in residue indicator
      // Elevated values (>15) indicate deep garnet-bearing source
      d.LaYb = d.La != null && d.Yb ? d.La / d.Yb : null;

      // Ba/Nb — arc vs OIB source discriminator
      // Low values (<30) suggest OIB-like enriched source
      d.BaNb = d.Ba != null && d.Nb ? d.Ba / d.Nb : null;

      // Flag delamination-suite samples
      d.isDelam = DELAM_GROUPS.has(d.grp);

      return d;
    });
}

/**
 * Load the geochronology dataset.
 */
export async function loadGeochron() {
  const raw = await fetchCSV('PRVF_geochronology.csv');

  return raw
    .filter(r => num(r.Age_Ma) !== null)
    .map(r => ({
      id:     r.Sample_ID || null,
      age:    num(r.Age_Ma),
      prec:   num(r.Precision_Ma),
      lith:   r.Lithology || null,
      lat:    num(r.Latitude),
      lon:    num(r.Longitude),
      src:    r.Source || null,
      unit:   r.Unit || null,
      method: r.Method || null,
    }));
}
