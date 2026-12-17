# Thermal comfort

**Comfort** calculates mean radiant temperature (MRT), Universal Thermal Climate Index (UTCI) and Standard Effective Temperature (SET) at reporting points.

## Required inputs

- Appropriate weather, geometry, materials and solar transmission.
- Thermal sampling on surrounding surfaces.
- A reporting grid at the evaluation locations.
- Wind source, terrain and sampling height.

Check the reporting height. The site-setup grid's initial 0.05 m offset is not automatically appropriate for pedestrian comfort.

## Run

1. Open **Comfort → Compute Inputs & Thermal Comfort…**.
2. Review **Site terrain — surface convection and wind**.
3. Select **Wind for comfort metrics** and check its settings.
4. Review sky resolution, sun sampling and the listed calculation steps.
5. Choose **Simulate** and read the completion notes.

Required radiation and surface temperatures are calculated or reused when compatible. Local Röckle wind also calculates compatible factors when needed.

## Wind sources

| Source | Treatment |
|---|---|
| Direct weather wind | Uses EPW speed without a site-profile adjustment |
| ASHRAE profile | Adjusts background wind for terrain and evaluation height |
| Local Röckle wind | Includes calculated building shelter and speed-up |

UTCI retains a **10 m wind reference**. SET uses body-level wind; local-wind SET uses the selected sampling height. The metrics are not interchangeable temperatures.

## Interpretation

MRT describes the radiant environment, including sunlight and surrounding surface temperatures. It is not air temperature.

UTCI and SET combine conditions with their respective human heat-balance assumptions. Compare alternatives using the same metric, grid and reporting period. Inspect individual hours as well as summaries.

Review missing-value, applicability and convergence notes. Typical-year results do not represent every extreme event or individual response. See [Results and export](results.html) and [Calculation methods](../methodology/index.html).
