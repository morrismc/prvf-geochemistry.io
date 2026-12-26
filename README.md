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

## Ideas Tested in Earlier Work

The delamination idea has already been tested in this volcanic field, largely through undergraduate research. The 2012 Keck Geology Consortium project in northeast Oregon, led by Nicholas Bader and Kirsten Nicolaysen (Whitman College), mapped and sampled the PRVF lavas. Later conference abstracts built on that sampling and on newer work. Most of these are abstracts or student papers, not peer-reviewed articles.

| Idea tested | How | What was reported | Source |
|---|---|---|---|
| The basanite is related to the Columbia River Basalt Group (CRBG) | Whole-rock chemistry and petrography of 13 basanite samples | Not related. The basanite needs a different source and/or degree of melting, plus some crustal contamination. Ni and Cr are lower than in the PRVF olivine basalts. | Baez (2013), Keck |
| The olivine basalts are more primitive than the CRBG | Whole-rock chemistry and olivine mapping | Yes: higher Ni and Cr, and a higher degree of melting. Delamination is one of several causes considered. | Ferguson (2013), Keck |
| The basanite came from delaminated, eclogitic lithosphere | Zn/Fe, Sr/Y, and olivine chemistry | Basanites have higher Zn/Fe and Sr/Y (55–80) and Mn-rich olivine, read as an eclogite source. Olivine basalts look like peridotite melts (Sr/Y ~14). Melting of a torn slab edge is not ruled out. | Nicolaysen and others (2014), GSA |
| Losing the lowest ~10 km of lithosphere let the basalts and basanites erupt | MELTS models of magma density at 0.25–11 kbar, dry and with 3–4 wt% H₂O | At 11 kbar (~43 km), dry basanite (2.83–2.93 g/cm³), olivine basalt (2.85) and Imnaha basalt (2.89–2.90) are all modeled as too dense to rise and erupt. | Wilner and others (2018), AGU |
| Pre-eruptive conditions of the Imnaha and olivine basalts | MELTS models of magma density | See the abstract. | Bedoyan and others (2019), GSA |

**A competing view:** Schoettle-Greene and others (2022) find that low-temperature cooling ages do not fit delamination models that call for localized uplift of the Wallowa Mountains.

MELTS is a thermodynamic model of how magmas melt and crystallize. GSA is the Geological Society of America; AGU is the American Geophysical Union.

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

### Geochemistry data

- **Bailey (1990):** Bailey, D.G., 1990, Geochemistry and petrogenesis of Miocene volcanic rocks in the Powder River volcanic field, northeastern Oregon: Pullman, Washington State University, Ph.D. dissertation.
- **Ferns and others (2002):** Ferns, M.L., Madin, I.P., McConnell, V.S., and Van Tassell, J., 2002, Geologic map of the Imbler quadrangle, Union County, Oregon: DOGAMI Geological Map Series GMS-114.
- **Ferns and others (2002), Cove, Craig Mountain, La Grande and Union samples (probable match):** Ferns, M.L., Madin, I.P., McConnell, V.S., and Johnson, J.J., Geology of the surface and subsurface of the southern Grande Ronde Valley and Lower Catherine Creek drainage, Union County, Oregon: DOGAMI Open-File Report O-02-02.
- **Ferns and McConnell (2005) (probable match):** Ferns, M.L., and McConnell, V.S., 2005, Geoanalytical Information Layer for Oregon (GILO), release 1: DOGAMI.
- **McConnell and others (2003):** McConnell, V.S., Betteridge, I.P., and Ferns, M.L., 2003, Geologic map of the Mt. Fanny and Little Catherine Creek quadrangles, Union and Wallowa Counties, Oregon: DOGAMI Geological Map Series GMS-115.
- **Ferns and Madin (1999):** Ferns, M.L., and Madin, I.P., 1999, Geologic map of the Summerville quadrangle, Union County, Oregon: DOGAMI Geological Map Series GMS-111.
- **Madin (2004):** Madin, I.P., 2004, Geologic map of the LaGrande Reservoir quadrangle, Union and Baker Counties, Oregon: DOGAMI Open-File Report O-04-06.
- **Madin (1998 in the data):** Madin, I.P., 1997, Geologic map of the Tucker Flat quadrangle, Union and Baker Counties, Oregon: DOGAMI Geological Map Series GMS-110.

### Additional age data

- **Ferns and others (2001):** Ferns, M.L., Madin, I.P., and Taubeneck, W.H., 2001, Reconnaissance geologic map of the La Grande 30' x 60' quadrangle, Baker, Grant, Umatilla, and Union Counties, Oregon: DOGAMI Reconnaissance Map Series RMS-1.
- **Kienle (1979):** Kienle, C.F., Jr., Hamill, M.L., and Clayton, D.N., 1979, Geologic reconnaissance of the Wallula Gap, Washington–Blue Mountains–La Grande, Oregon region: Shannon & Wilson, Inc., for the Washington Public Power Supply System.
- **Van Tassell and others (2001):** Van Tassell, J., Ferns, M., McConnell, V., and Smith, G.R., 2001, The mid-Pliocene Imbler fish fossils, Grande Ronde Valley, Union County, Oregon: Oregon Geology, v. 63, no. 3.

DOGAMI is the Oregon Department of Geology and Mineral Industries. These labels are not yet matched to a publication: "Madin, 2001" and "Ferns and others, 2005" (ages), and "Wright" and "Ferns" (chemistry).

### Earlier tests of the delamination idea

- Baez, M., 2013, Mineralogy and geochemistry of basanite erupted from the Powder River Volcanic Field, northeastern Oregon: Proceedings of the 26th Annual Keck Research Symposium in Geology, p. 72–76. [PDF](https://keckgeology.org/wp-content/uploads/26thSymVol_Oregon_Baez.pdf)
- Ferguson, L., 2013, Olivine basalt: Earliest lavas of the Powder River Volcanic Field, northeastern Oregon: Proceedings of the 26th Annual Keck Research Symposium in Geology. [PDF](https://keckgeology.org/wp-content/uploads/26thSymVol_Oregon_Ferguson.pdf)
- Nicolaysen, K.P., Ferguson, L.A., Cohen, A.M., Lackey, J.S., Bindeman, I.N., and Ferns, M.L., 2014, The significance of contemporaneous olivine basalts and basanites to Columbia River Basalt Group genesis: Evidence for lithospheric delamination?: GSA Annual Meeting, Vancouver, Paper 14-13. [Abstract](https://studio.m-anage.com/gsa/2014AM/webprogram/Paper245396.html)
- Wilner, M., Bedoyan, L.A., and Nicolaysen, K.P., 2018, Did the lithosphere drip under NE Oregon? Comparison of MELTS models for Columbia River Basalt Group and Powder River Volcanic Field primitive basalts and basanites: AGU Fall Meeting, abstract V12A-02. [Abstract](https://ui.adsabs.harvard.edu/abs/2018AGUFM.V12A..02W/abstract)
- Bedoyan, L.A., Waters, L., Nicolaysen, K.P., Wilner, M., and Humphreys, E., 2019, Pre-eruptive conditions and MELTS modeling of magmatic densities for Imnaha and Powder River olivine basalts: GSA Cordilleran Section Meeting, Portland, Paper 9-2.
- Hales, T.C., Abt, D.L., Humphreys, E.D., and Roering, J.J., 2005, A lithospheric instability origin for Columbia River flood basalts and Wallowa Mountains uplift in northeast Oregon: Nature, v. 438, p. 842–845. [doi](https://doi.org/10.1038/nature04313)
- Darold, A., and Humphreys, E., 2013, Upper mantle seismic structure beneath the Pacific Northwest: A plume-triggered delamination origin for the Columbia River flood basalt eruptions: Earth and Planetary Science Letters, v. 365, p. 232–242. [doi](https://doi.org/10.1016/j.epsl.2013.01.024)
- Schoettle-Greene, P., Duvall, A.R., and Crowley, P.D., 2022, Multiphase topographic and thermal histories of the Wallowa and Elkhorn Mountains, Blue Mountains Province, Oregon, USA: Tectonics, v. 41, e2021TC006704. [doi](https://doi.org/10.1029/2021TC006704)

### Method

- Le Bas, M.J., Le Maitre, R.W., Streckeisen, A., and Zanettin, B., 1986, A chemical classification of volcanic rocks based on the total alkali-silica diagram: Journal of Petrology, v. 27, p. 745–750. [doi](https://doi.org/10.1093/petrology/27.3.745)
