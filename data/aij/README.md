# AIJ wind benchmark

The Röckle wind layer validated against the wind measurements of the Architectural Institute of
Japan's Urban Wind Environment benchmark, Cases A–M, as cleaned and served by
[aij.eddy3d.com](https://aij.eddy3d.com) (release 3.10.1).

## Data

`Data/` is a verbatim subset of the release (6.7 MB), with the release's own manifest
`Data/index.json`. `CommittedDataMatchesTheReleaseManifest` checks every committed file's SHA-256
against that manifest.

| Committed | Left out |
|---|---|
| `cases/{id}.json`: frame, units, normalisation, known issues | `points.json` (same table as the CSV) |
| `cases/{id}/points.csv`: every measured row, wind and dispersion | loose `geometry*.stl` (21 MB; the zip holds them) |
| `cases/{id}/approach_flow.csv`, `probes.csv`, `geometry.json` | `inflow_openfoam.txt` (OpenFOAM inlet files) |
| `geometry.zip`: every case's STL (3 MB) | community `submissions/` |
| `cases/{id}/validation.json`, `pairs/*.csv`: Eddy3D's OpenFOAM runs point by point (`openfoam12-*`; for J and L, `umf-*`, its OpenFOAM 12 buoyant solver) | other engines' pairs (FluidX3D, OpenLB, ML surrogate) |
| | schemas, `openapi.json`, `llms.txt` |

To move to a newer release, mirror the same files from `https://aij.eddy3d.com/api/<release>/`,
replace `index.json`, and re-record the floors.

Data © the AIJ contributors, CC BY 4.0. Kikumoto, H., Okaze, T., Yoshie, R., Tachibana, T.,
Ishihara, T., Nonomura, Y., Kiyota, N., Kondo, H., Mochida, A., Tominaga, Y. (2026).
*Comprehensive Experimental Database for Validating CFD Simulations in Urban Wind Environment:
Benchmark Cases Curated by the Architectural Institute of Japan.* Japan Architectural Review 9(1),
e70083. <https://doi.org/10.1002/2475-8876.70083>. Each case's own dataset citation is in its
`cases/{id}.json` (`citation`).

## Running

```
dotnet test Klima3D.Tests --filter "FullyQualifiedName~AijWindValidation" --logger "console;verbosity=detailed"
```

Cases A, B, G, H, I, J, K, L and M always run (about a minute). The district-scale cases C, D, E and
F take about six minutes more and run only with `KLIMA3D_AIJ_DISTRICTS=1`.

## Method

- **Production path.** Each case goes through `WindBaker.BakeDiagnostic` with the measured points as
  the analysis points.
- **Scaling.** Tunnel models are scaled to full scale: A, B, C, H and J at 1:100; I at 1:200; K and L
  at 1:250; D at 1:400.
- **Wind directions** are mapped from each case's own frame and rotation convention.
- **Profile.** Each case uses the ASHRAE terrain nearest its approach-flow power law.
- **Compared quantity.** The model's amplification (local speed over its own undisturbed profile)
  is multiplied by the tunnel's measured undisturbed speed at the probe, then divided by the
  benchmark's normalising speed. Measured speed is √(U² + V²) for vector instruments, or the
  published scalar speed and ratio for thermistor, cup and sonic instruments. Dispersion and
  temperature rows are not wind data and are skipped.
- **Metrics** follow the benchmark's scoring: FAC2, hit rate (25 % or 0.05 U_ref), FB, NMSE and R.
- **Gates.** Each group must stay at or above the floor recorded in `AijFloors`, within 0.02. Where
  the model was recorded beating the undisturbed profile on NMSE, it must keep doing so. Reversing
  the wind on the isolated-building cases fails all five of them.

## Results at release 3.10.1

Röckle model against the undisturbed approach flow ("profile") on the same points.

| Case | Group | n | FAC2 | Hit | NMSE | R | Profile NMSE | Beats profile |
|---|---|---:|---:|---:|---:|---:|---:|:---:|
| A 1:1:2 building | split fibre | 186 | 0.79 | 0.63 | 0.20 | 0.65 | 0.23 | ✔ |
| B 1:4:4 slab | split fibre | 224 | 0.76 | 0.55 | 0.19 | 0.81 | 0.43 | ✔ |
| C 3×3 block array | thermistor | 1080 | 0.66 | 0.28 | 0.40 | 0.14 | 0.17 | ✘ |
| D high-rise in blocks | split fibre | 33 | 0.61 | 0.33 | 0.57 | 0.44 | 0.63 | ✔ |
| D high-rise in blocks | thermistor | 198 | 0.44 | 0.16 | 0.79 | 0.27 | 0.18 | ✘ |
| E Niigata | thermistor | 2560 | 0.60 | 0.25 | 0.44 | 0.44 | 0.58 | ✔ |
| F Shinjuku | field cup | 208 | 0.68 | 0.34 | 0.34 | 0.39 | 0.27 | ✘ |
| F Shinjuku | thermistor | 264 | 0.74 | 0.48 | 0.23 | 0.47 | 0.18 | ✘ |
| G tree belt | field sonic | 28 | 0.79 | 0.00 | 0.35 | 0.23 | 0.37 | ✔ |
| H 1:1:2 building | split fibre | 826 | 0.64 | 0.38 | 0.28 | 0.73 | 0.37 | ✔ |
| I cube | LDV | 91 | 0.81 | 0.76 | 0.09 | 0.79 | 0.18 | ✔ |
| J 1:1:2, heated floor | split fibre | 444 | 0.81 | 0.56 | 0.22 | 0.62 | 0.26 | ✔ |
| K 9×9 cubes | split fibre | 203 | 0.70 | 0.32 | 0.19 | 0.97 | 0.28 | ✔ |
| L 9×14 cubes, heated floor | split fibre | 344 | 0.83 | 0.54 | 0.09 | 0.88 | 0.15 | ✔ |
| M Atsugi campus | split fibre | 15 | 0.73 | 0.40 | 0.63 | 0.40 | 1.77 | ✔ |

Known limits, also printed by the test:

- **C and D (street level among blocks).** The model reads street-level speed low against the
  thermistors (FB +0.18 and +0.55). Part of that is the instrument: a thermistor reads scalar speed,
  which sits above |mean U| (in Case D's overlap, 1.34 times). The rest is not yet attributed.
- **F (Shinjuku).** The model correlates better than the profile but has the larger NMSE.
- **G (tree belt).** URock's vegetation slows the air only inside the canopy and draws no lee wake.
  The probes behind the belt therefore see nearly open air, and "beats profile" holds by only 0.02.
- **J and L** are non-isothermal, and the model is isothermal.
- **M** has real topography, which the model voxelises into stacked blocks.
