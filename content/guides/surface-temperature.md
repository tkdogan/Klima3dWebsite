# Surface temperature

**Surface** calculates exterior surface temperatures through the weather year. It requires weather, constructions and thermal sampling. A pedestrian reporting grid is not required.

## Prepare surfaces

Open **Material** for each relevant layer and check the construction, exposed solar absorptance, longwave emissivity, indoor or ground boundary, indoor setpoint and surface sampling pitch.

The initial indoor setpoint is **24 °C**. Imported colours do not define thermal properties. Review downloaded or default material assignments.

## Run

1. Open **Surface → Simulate Surface Temperatures…**.
2. Review terrain, convection, buoyancy, sky and sun sampling, ground temperature and longwave settings.
3. Check the listed calculation steps and choose **Simulate**.
4. Review completion notes for convergence problems.

Terrain controls the background wind profile used for surface convection. The local wind field used for comfort does not replace that convection model.

## Inspect temperatures

Select an hour or a mean, minimum or maximum over the summary period. **Hottest** and **Coldest** help locate extremes. Check the map and hourly history as well as the period mean.

For vegetation, the water-balance display reports rainfall and root-zone water where available. Unsuitable precipitation data can affect water-limited evaporation.

## Interpretation

Surface temperature differs from air temperature and MRT. A hot surface can increase radiant exposure without changing weather-file air temperature.

Heat transfer through constructions is one-dimensional. The calculation does not resolve thermal bridges or the EnergyPlus rain-wetting film. Convection and longwave approximations contribute to differences from other software.

See [Calculation methods](../methodology/index.html) and [EnergyPlus validation](../validation/energyplus.html) for assumptions and measured errors.
