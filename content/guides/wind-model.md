# Wind

**Wind** estimates shelter and speed-up around buildings and vegetation. Directional amplification does not require weather; hourly wind speed requires an EPW.

## Prepare and run

1. Check solid-obstacle and porous-vegetation layer roles.
2. Enable a reporting grid on the required surfaces.
3. Open **Wind → Simulate Wind…**.
4. Review terrain, background profile, sampling height and spatial resolution.
5. Run, then select a wind direction or hourly result.

Wind sampling height is separate from the grid offset; the usual default is **1.5 m above the reporting surface**. Directions describe where wind comes **from**, clockwise from north.

## Amplification and speed

| Result | Meaning |
|---|---|
| Amplification | Local speed divided by the undisturbed background-profile speed |
| Hourly speed, m/s | Local speed using the EPW wind speed and direction |

Amplification below 1 indicates shelter relative to the background profile; above 1 indicates speed-up. It is not an absolute speed.

Hourly results interpolate between calculated directions. They describe the supplied weather and are not forecasts.

## Comfort use

Use the **ASHRAE** background profile for local-wind comfort. URock power-law and urban profiles are comparison options and require a compatible ASHRAE calculation before comfort can use local factors.

Comfort can calculate missing wind factors automatically. Changing terrain, geometry, sampling height or reporting locations may require another wind run.

## Limits

The diagnostic model does not resolve thermally driven flow, pollutant dispersion or all small-scale recirculation. Canopy attenuation has no downstream vegetation wake. Roofs, overhangs and topography are simplified.

The [AIJ results](../validation/wind.html) include cases less accurate than the undisturbed profile. Review those limitations for similar site conditions.
