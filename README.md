# PRVF Geochemistry Explorer

Interactive dashboard for exploring geochemical data from the **Powder River Volcanic Field** (PRVF), NE Oregon — investigating evidence for lithospheric delamination through temporal and compositional evolution of Miocene volcanism.

🔗 **[Live Dashboard](https://morrismc.github.io/prvf-geochemistry.io/)**

## Overview

The Powder River Volcanic Field produced a diverse suite of volcanic rocks from ~14 to ~3 Ma in the Wallowa Mountains region of northeastern Oregon. This project compiles geochemical and geochronological datasets to examine the timing and nature of a proposed lithospheric delamination event, evidenced by a shift from depleted spinel peridotite mantle sources to enriched garnet peridotite/pyroxenite sources around 10–13.5 Ma.

## Dashboard Features

- **TAS Classification** — Total Alkali-Silica diagram (Le Bas et al., 1986) with interactive filtering by chemical group and data source
- **Delamination Indicators** — Diagnostic ratio plots (Ni/MgO, Ba/Nb vs La/Yb, Ni vs MgO, Nb vs SiO₂) highlighting proposed pyroxenite source signatures
- **Harker Variation Diagrams** — Major and trace element variation with 14 selectable Y-axis parameters
- **Geochronology Timeline** — ⁴⁰Ar/³⁹Ar and K-Ar ages showing temporal evolution of volcanism
- **Data Table** — Searchable, filterable table with computed delamination indicator ratios

## Chemical Groups

| Group | Description | Significance |
|-------|-------------|--------------|
| LTPOT | Low-Ti,P Olivine Tholeiite | Dominant basalt type; spinel peridotite source |
| HTPOT | High-Ti,P Olivine Tholeiite | More enriched tholeiites |
| HAOT | High-Alumina Olivine Tholeiite | Depleted asthenospheric source |
| ALK1 | Low-Mg Alkaline Basalt | Alkaline suite |
| **ALK2** | **High-Mg Alkaline Basalt (Basanite)** | **Key delamination indicator — pyroxenite source** |
| **HNbA** | **High-Nb Andesite** | **Potential crustal-contaminated derivative of ALK2 source** |
| LNbA | Low-Nb Andesite | Calc-alkaline andesites |
| DAC | Dacite | Evolved compositions |
| OAC | Older Calc-Alkaline | Pre-delamination calc-alkaline suite |
| RHY | Rhyolite | Silicic endmember |
| GR | Grande Ronde Basalt | Columbia River Basalt Group |

Only Bailey (1990) samples have an assigned chemical group in the source spreadsheet. The other 201 samples, plus 18 of Bailey's, have none, so they plot in grey and are not part of the highlighted delamination suite. That includes the 14 samples logged as basanite.

## Key Delamination Signatures

- **Ni/MgO ratios**: ALK2 averages ~27 (only 3 samples) vs ~15 for the peridotite-source tholeiites — proposed as diagnostic of an olivine-free (pyroxenite) source
- **La/Yb ratios**: Elevated values indicate garnet in the residue (deeper, enriched source)
- **Ba/Nb ratios**: Low values distinguish OIB-like from arc-like sources
- **Temporal shift**: Peridotite-source magmatism at ~13.5 Ma → pyroxenite/eclogite-source basanites at ~10 Ma

## Data Sources

| Source | Samples | Coverage |
|--------|---------|----------|
| Bailey (1990) | 533 | Wallowa Mountains — major + trace elements |
| Ferns and others (2002) | 85 | Grande Ronde Valley area — major + trace elements + coordinates |
| Ferns and McConnell (2005) | 78 | Grande Ronde Valley area — major + trace elements + coordinates |
| McConnell and others (2003) | 21 | Horseshoe Basin area — includes basanites + coordinates |
| Ferns and Madin (1999) | 9 | Mt Emily area |
| Other (Madin 1998, 2004; Wright; Ferns) | 8 | |

## Data Files

All in `public/data/`:

- `PRVF_geochemistry.csv` — 734 samples. Major element oxides (wt%), trace elements (ppm), chemical group, map unit, source, coordinates, lithology. The dashboard shows the 728 with a numeric SiO₂ value.
- `PRVF_geochronology.csv` — 22 dated samples: age (Ma), precision (Ma), method, lithology, coordinates, source
- `GRV_geochemistry.csv` — 197 samples from the Grande Ronde Valley (GRV) dataset. Included for download; not plotted in the dashboard.

## Project Structure

```
├── .github/workflows/deploy.yml   ← Auto-deploys to Pages on push
├── public/data/                   ← CSV data files (served as-is)
├── src/
│   ├── main.jsx                   ← React entry point
│   ├── App.jsx                    ← Layout, state management, tab routing
│   ├── styles.css                 ← Global styles
│   ├── constants.js               ← Colors, group names, plot configs
│   ├── utils/dataLoader.js        ← CSV parsing + derived ratio calculations
│   └── components/                ← One file per plot, plus sidebar, table, tooltips
├── index.html                     ← Vite HTML shell
├── package.json
└── vite.config.js
```

## Development

Requires [Node.js](https://nodejs.org/) 18+ (20 LTS recommended).

```bash
git clone https://github.com/morrismc/prvf-geochemistry.io.git
cd prvf-geochemistry.io
npm install
npm run dev       # local preview; the URL is printed in the terminal
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## How to Update

| What you want to do | File to edit |
|---|---|
| Add or update samples | `public/data/PRVF_geochemistry.csv` |
| New delamination plot | `DELAM_PLOTS` in `src/constants.js` (no component changes needed) |
| New Harker option | `HARKER_OPTIONS` in `src/constants.js` |
| New computed ratio | `src/utils/dataLoader.js` |
| New chemical group | `GROUP_COLORS` and `GROUP_NAMES` in `src/constants.js` |
| New tab | New component in `src/components/`, add to `TABS` in `src/constants.js`, wire into `src/App.jsx` |

## Deployment

Every push to `main` builds the project and deploys `dist/` to GitHub Pages through GitHub Actions.

**First-time setup:** repo Settings → Pages → Source: **GitHub Actions**

## License

MIT — see [LICENSE](LICENSE) for details.

## References

- Bailey, D.G., 1990, Geochemistry and petrogenesis of Miocene volcanic rocks in the Powder River volcanic field, northeastern Oregon: Ph.D. dissertation, Washington State University.
- Le Bas, M.J., et al., 1986, A chemical classification of volcanic rocks based on the total alkali-silica diagram: Journal of Petrology, v. 27, p. 745-750.

Full citations for the Oregon Department of Geology and Mineral Industries (DOGAMI) sources are still to be added. Until then, sources are labelled as they appear in the original spreadsheets.
