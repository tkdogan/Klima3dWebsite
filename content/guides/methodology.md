# Calculation methods

Klima3D calculates annual radiation, surface temperature and thermal comfort from 3D geometry, layered constructions and EPW weather. Wind is calculated for selected directions and combined with weather when hourly speeds are needed.

## Weather and geometry

Annual calculations use 8,760 hourly records and exclude 29 February. Solar position uses the site coordinates and the EPW's local-standard-time UTC offset. A typical meteorological year represents typical conditions and does not contain every possible extreme event.

Thermal sampling represents the surfaces exchanging heat. Reporting grids locate radiation and comfort evaluations. Wind sampling height is specified above each reporting surface. These settings have different purposes and should be checked independently.

Mesh orientation, gaps and simplified site geometry affect obstruction and exposure. Imported building heights, trees and materials may use fallback assumptions. Review them before analysis.

## Solar radiation

Direct radiation is calculated from weather irradiance and geometric sun visibility. Sun positions are sampled on representative days, with interpolation between days. Representative-day spacing and hourly substeps control the accuracy of moving shadow edges.

The default diffuse model integrates a Perez all-weather sky over visible directions, initially using 577 sky patches. Perez transposition is an alternative approximation. Under obstruction, these methods can give different diffuse irradiance because sky brightness is not uniform.

Reflected shortwave radiation includes one bounce from visible surfaces, using their assigned albedos. It is not a converged multiple-reflection calculation.

Solar transmission is applied once per closed crown crossed, or once per open sheet. Deciduous dates change transmission. Longwave exchange treats foliage and shade fabric as opaque.

**Setting implications:** use finer sun sampling for short exposure windows and narrow canyons. Increasing reporting-grid density alone does not improve temporal or sky sampling.

## Surface heat balance

Surface temperature depends on absorbed solar radiation, convection, longwave exchange, conduction through the construction and its inner boundary. Vegetated constructions can also exchange latent heat.

The default forced-convection correlation is Watmuff. Walton free convection is combined with it in quadrature. The longwave coefficient is linearised about air temperature:

```text
Forced convection:       h_f = 2.8 + 3.0 v
Combined convection:    h_c = √(h_f² + h_n²)
Longwave coefficient:   h_r = 4 ε σ (T_air + 273.15)³
Environmental driving temperature:
T_e = (h_c T_air + h_r T_rad) / (h_c + h_r)
Sol-air temperature:
T_sol = T_e + α_eff Q / (h_c + h_r)
```

Here v is local background-profile speed in m/s; Q is incident shortwave in W/m²; ε is longwave emissivity; and α_eff is the sensible solar absorptance. Heat-transfer coefficients are in W/(m²·K).

Surface convection uses the atmospheric background profile at surface height. The diagnostic wind field used for comfort is not a coupled flow-and-heat solution for the surface calculation.

**Setting implications:** absorptance, emissivity, terrain and boundary temperature can materially change peaks. Check them when comparing constructions or software.

## Conduction and boundary conditions

Layer thickness, conductivity, density and specific heat define one-dimensional heat transfer through the construction. ISO 13786 transfer matrices describe its frequency response. Applying that response to the annual driving conditions gives the hourly exterior surface temperatures.

The material editor lists layers outside to inside and accepts thicknesses in millimetres. Exposed finish absorptance and emissivity are specified separately from the stack.

Indoor-backed surfaces use a stated setpoint, initially 24 °C, and an inside film resistance. Ground-backed surfaces use the weather-derived annual mean or a Kusuda–Achenbach soil-temperature wave at the construction depth. The calculation does not simulate indoor building loads, three-dimensional thermal bridges or a three-dimensional soil domain.

Variable convection is solved iteratively. Buoyancy and vegetation latent exchange are updated from the preceding temperature estimate. Penman–Monteith describes latent exchange; available water constrains evaporation. Convergence failures are reported.

A second longwave pass accounts for surrounding calculated surface temperatures. Rainfall can contribute to vegetation water balance, but the EnergyPlus wet-surface exterior film is not modelled.

## Wind

The Röckle-family diagnostic model follows URock v2023a. Solid geometry is represented as stacked blocks on a voxel grid. Empirical displacement, vortex, cavity, wake, rooftop and street-canyon zones initialise the flow for each direction. Overlap rules combine zones; vegetation attenuates flow within the canopy.

A mass-consistent adjustment reduces divergence in that field. There is no flow through the ground. The resulting velocities are sampled at reporting probes.

Amplification is local speed divided by the undisturbed-profile speed. Hourly speeds combine directional factors with EPW speed and direction. Directions are wind-from bearings clockwise from north.

The ASHRAE background profile is required for comfort. URock power-law and urban profiles are available for comparison. UTCI uses a 10 m wind reference; SET uses body-level wind, including the selected height for local-wind calculations.

**Limits:** this model has no prognostic turbulence, pollutant-dispersion or air-temperature calculation. It does not resolve thermally driven flow, every concave-plan recirculation or a downstream vegetation wake. Voxelisation simplifies topography, pitched roofs and overhangs. See the [AIJ comparisons](../validation/wind.html) for case-specific errors.

## Mean radiant temperature and comfort

Longwave MRT combines surrounding surface temperatures with their view factors. SolarCal adds absorbed shortwave radiation from direct exposure, diffuse sky and ground reflection, using the selected body assumptions.

MRT, air temperature, humidity and wind feed UTCI and SET. The metrics use different human heat-balance and wind conventions. Their numerical values are not interchangeable with each other or with air temperature.

Review applicability and convergence notes, especially for extreme conditions. Weather-file air temperature is an input; these calculations do not predict a coupled urban air-temperature field.

## Resolution and recalculation

Grid spacing controls spatial reporting. Thermal pitch controls surface sampling. Sky resolution and sun substeps control different parts of radiation accuracy. Refine the setting relevant to the feature under study and compare the resulting change.

Changes to geometry, weather, materials or physical sampling require affected results to be recalculated. Displayed hours, summary periods and colour scales use existing results. Completed compatible calculations can be reused after cancellation.

## Validation and interpretation

[EnergyPlus comparisons](../validation/energyplus.html) separate conduction, radiation and exterior-film effects before comparing the product defaults. Urban cases evaluate strips across streets and facades rather than only whole-surface averages.

[Wind comparisons](../validation/wind.html) use AIJ measurements and an undisturbed-profile baseline. OpenFOAM provides an additional reference on the same experiments. Some measured groups are less accurately predicted than the background profile.

Agreement between two models measures consistency under the stated conditions. Experimental accuracy must be judged against the relevant measurements and quantities. Review the benchmark geometry, instruments, weather, sampling and boundaries when applying a result to another site.

## References

- Bernard, Lindberg & Oswald (2023), [URock v2023a](https://gmd.copernicus.org/articles/16/5703/2023/), Geoscientific Model Development 16, 5703–5730.
- Kikumoto et al. (2026), [AIJ experimental benchmark database](https://doi.org/10.1002/2475-8876.70083), Japan Architectural Review 9(1), e70083.
- [EnergyPlus](https://energyplus.net/), version 25.2.0 for the recorded thermal comparisons.
