# Solar radiation

**Radiation** calculates incident solar energy or hours of sun on selected surfaces. It requires geometry, location, weather and reporting points. Assigned albedos affect reflected radiation.

## Run

1. Load the model and an appropriate EPW.
2. Enable **Grid** on the reporting layers and check spacing and offset.
3. Open **Radiation → Simulate Radiation…**.
4. Select the metric and radiation components.
5. Review sky model, sky resolution and sun sampling, then choose **Simulate**.

For sun exposure, check **Counts as “sun” above (W/m² DNI)**. The result depends on that irradiance threshold as well as sun visibility.

## Metrics

| Result | Meaning |
|---|---|
| Solar energy, kWh/m² | Radiation received during the reporting period |
| Sun hours | Hours meeting the selected sun threshold |
| Hourly irradiance, W/m² | Incident solar power per unit area for an hour |

Check whether direct, sky-diffuse and reflected components are included before comparing results.

## Sampling

The default diffuse calculation integrates visible sky patches. Perez transposition is an alternative approximation. Sky settings are shared with surface temperature and comfort.

Representative-day spacing and time substeps control sun sampling. Narrow streets and brief sun exposure can be sensitive to these settings. Check a representative part of the site with finer sampling when timing matters.

## Review and export

Set the summary period, inspect individual hours and use **Grid averages** to isolate a layer. Changing the reporting period or legend does not recalculate radiation.

Geometry, weather, transmission, reflectance or physical sampling changes may require another run. Use **File → Export Results as CSV** to export the retained result. See [Results and export](results.html).
