<!-- Written by scripts/sync_data.py; do not edit. -->

## Measured agreement

### Incident shortwave, annual kWh/m²

| Surface | Beam | E+ | Sky diffuse | E+ | Ground | E+ | Total Δ |
|---|---:|---:|---:|---:|---:|---:|---:|
| Horizontal | 757.2 | 752.4 | 595.7 | 593.9 | 0.0 | 0.0 | +0.5% |
| South wall | 528.0 | 527.9 | 361.2 | 363.6 | 135.4 | 134.8 | −0.2% |
| East wall | 315.7 | 314.7 | 304.7 | 308.1 | 135.4 | 134.8 | −0.2% |
| North wall | 22.7 | 22.6 | 240.9 | 241.8 | 135.4 | 134.8 | −0.1% |

| Surface | Beam | E+ | Sky diffuse | E+ | Ground | E+ | Total Δ |
|---|---:|---:|---:|---:|---:|---:|---:|
| Horizontal | 1594.8 | 1586.6 | 423.1 | 417.6 | 0.0 | 0.0 | +0.7% |
| South wall | 924.2 | 920.0 | 303.2 | 301.2 | 201.9 | 200.5 | +0.5% |
| East wall | 594.6 | 595.3 | 264.9 | 265.9 | 201.9 | 200.5 | −0.0% |
| North wall | 49.0 | 50.2 | 191.5 | 189.5 | 201.9 | 200.5 | +0.5% |

### Surface temperature

**Thermal core**

| Surface | MBE | RMSE | Peak | E+ peak | MBE | RMSE | Peak | E+ peak |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Asphalt, horizontal | −0.11 | 0.47 | 53.0 | 54.2 | −0.34 | 0.72 | 51.6 | 52.9 |
| Concrete paving | −0.12 | 0.41 | 44.8 | 46.2 | −0.38 | 0.61 | 43.7 | 45.1 |
| Grass (dry) | −0.10 | 0.32 | 50.6 | 51.2 | −0.33 | 0.48 | 49.7 | 50.3 |
| TPO cool roof | −0.03 | 0.53 | 37.5 | 37.5 | −0.23 | 0.50 | 37.5 | 38.2 |
| Zinc roof | +0.02 | 0.53 | 55.2 | 54.5 | −0.02 | 0.49 | 56.0 | 55.5 |
| Concrete, south | −0.17 | 0.49 | 39.5 | 40.6 | −0.43 | 0.73 | 42.6 | 44.5 |
| Concrete, east | −0.17 | 0.40 | 38.7 | 39.5 | −0.44 | 0.68 | 37.6 | 39.0 |
| Concrete, north | −0.17 | 0.31 | 33.7 | 34.1 | −0.43 | 0.51 | 32.8 | 34.5 |

**As shipped**

| Surface | MBE | RMSE | Peak | E+ peak | MBE | RMSE | Peak | E+ peak |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Asphalt, horizontal | −0.97 | 1.30 | 65.8 | 66.6 | −1.34 | 1.64 | 59.4 | 61.4 |
| Concrete paving | −0.76 | 0.98 | 52.9 | 53.8 | −0.97 | 1.15 | 48.8 | 50.1 |
| Grass (dry) | −0.70 | 1.07 | 63.3 | 64.2 | −0.90 | 1.34 | 57.8 | 58.9 |
| TPO cool roof | −0.02 | 0.68 | 41.3 | 42.0 | +0.12 | 0.83 | 38.4 | 39.2 |
| Zinc roof | −1.26 | 1.96 | 82.8 | 82.5 | −1.41 | 2.53 | 82.5 | 83.4 |
| Concrete, south | −1.91 | 2.16 | 43.6 | 45.2 | −1.72 | 1.90 | 46.1 | 49.4 |
| Concrete, east | −1.83 | 2.03 | 43.6 | 45.0 | −1.85 | 1.98 | 41.9 | 43.4 |
| Concrete, north | −1.49 | 1.61 | 34.5 | 34.6 | −1.40 | 1.45 | 32.8 | 33.3 |

### Where the disagreement comes from

| Difference added | Ithaca | Los Angeles |
|---|---:|---:|
| Conduction + longwave | 0.47 K | 0.72 K |
| \+ radiation mapping | 0.61 K | 0.87 K |
| \+ convection correlation | 1.30 K | 1.64 K |
| \+ surface wetting *(not modelled)* | see finding 3 | — |

### Under obstruction

| Strip | Total | Beam | Sky diffuse | Ground | Open |
|---|---:|---:|---:|---:|---:|
| A floor, south edge | 363 / 360 | 235 / 240 | 128 / 120 | — | 2018 |
| A floor, north edge | 1301 / 1337 | 1114 / 1114 | 187 / 223 | — | 2018 |
| A south-facing, bottom | 652 / 659 | 486 / 488 | 95 / 101 | 71 / 70 | 1298 |
| A north-facing, top | 285 / 288 | 48 / 50 | 167 / 169 | 71 / 70 | 311 |
| B floor, centre | 454 / 462 | 360 / 362 | 94 / 100 | — | 2018 |
| B east-facing, bottom | 430 / 431 | 97 / 97 | 30 / 33 | 303 / 301 | 1162 |
| B west-facing, top | 1234 / 1226 | 716 / 711 | 215 / 214 | 303 / 301 | 1402 |
| C plaza, next to the tower's north face | 838 / 814 | 599 / 594 | 239 / 220 | — | 2018 |

| Surface | MBE | RMSE | Open RMSE | MBE | RMSE | Open RMSE |
|---|---:|---:|---:|---:|---:|---:|
| A asphalt floor | −0.13…+0.05 | ≤ 0.62 | 3.1–7.1 | −0.18…−0.04 | ≤ 0.72 | 4.2–9.1 |
| A south-facing concrete | −0.28…−0.24 | ≤ 0.48 | 0.5–2.5 | −0.41…−0.24 | ≤ 0.56 | 0.6–3.2 |
| A north-facing concrete | −0.39…−0.22 | ≤ 0.48 | 0.5–0.7 | −0.49…−0.23 | ≤ 0.57 | 0.7–1.0 |
| A roof (control) | −0.00 | 0.69 | 0.69 | −0.07 | 0.61 | 0.62 |
| B paving floor | −0.08…+0.01 | ≤ 0.52 | 4.1–4.3 | −0.14…+0.07 | ≤ 0.67 | 5.3–5.6 |
| B east-facing brick | −0.23…−0.06 | ≤ 0.52 | 0.7–3.0 | −0.42…−0.08 | ≤ 0.65 | 0.8–3.7 |
| B west-facing brick | −0.21…−0.06 | ≤ 0.44 | 0.9–3.5 | −0.38…−0.07 | ≤ 0.57 | 1.3–4.9 |
| C plaza, north | −0.07…+0.00 | ≤ 0.39 | 1.0–3.6 | −0.20…−0.08 | ≤ 0.44 | 1.2–4.6 |
| C plaza, south | −0.05…−0.04 | ≤ 0.35 | 0.4–0.7 | −0.19…−0.15 | ≤ 0.41 | 0.5–1.1 |

| Surface | MBE | RMSE | MBE | RMSE | Warm-hour MBE, LA |
|---|---:|---:|---:|---:|---:|
| A asphalt floor | −0.23…+0.57 | ≤ 1.50 | −0.63…+0.21 | ≤ 1.91 | −1.60…−0.01 |
| A south-facing concrete | −1.40…−0.65 | ≤ 1.70 | −1.39…−0.37 | ≤ 1.64 | −1.20…+0.35 |
| A north-facing concrete | −0.95…−0.57 | ≤ 1.13 | −0.80…−0.29 | ≤ 0.91 | −0.29…+0.41 |
| A roof (control) | −0.69 | 1.50 | −0.86 | 1.98 | −3.00 |
| B paving floor | +0.06…+0.31 | ≤ 0.82 | −0.18…+0.46 | ≤ 1.04 | −0.32…+0.87 |
| B east-facing brick | −1.17…−0.47 | ≤ 1.41 | −1.66…−0.56 | ≤ 1.85 | −2.23…−0.57 |
| B west-facing brick | −1.01…−0.38 | ≤ 1.21 | −1.30…−0.38 | ≤ 1.46 | −1.25…−0.21 |
| C plaza, north | −0.85…−0.27 | ≤ 1.12 | −1.31…−0.38 | ≤ 1.50 | −1.65…−0.49 |
| C plaza, south | −0.93…−0.91 | ≤ 1.17 | −1.52…−1.46 | ≤ 1.63 | −1.80…−1.72 |

## Findings
