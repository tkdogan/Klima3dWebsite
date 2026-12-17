# Getting started

This guide describes a first study in the desktop application. Separate guides cover [Rhino](rhino-plugin.html) and [Grasshopper](grasshopper.html).

## 1. Set the site and weather

Choose **Set Up Site…** under Location. Search for an address or enter coordinates, move and resize the selection rectangle, then choose a weather station, grid spacing and grid height. Select **Download site**.

Alternatively, [import an OBJ or Rhino model](file-import.html) and choose **Load EPW…** to select its weather file. Check scale, orientation and location. The included Ithaca weather is an example; replace it with weather appropriate to the project.

## 2. Review layers and materials

In **Layers**, check the buildings, ground and vegetation. The eye includes or excludes a layer. Click its **Material** chip to select a construction.

For surface temperature or comfort, check the exposed finish, indoor or ground boundary, indoor setpoint and surface sampling pitch. Downloaded materials and missing building or tree dimensions may use defaults. Verify them against the site.

## 3. Place the analysis grid

Use **Grid** on the reporting surfaces. Set spacing and offset. Ground radiation and pedestrian comfort can require different offsets; wind also has a separate sampling-height setting.

Start with a coarse grid over a small area. Put roofs, paving and occupied areas on separate layers so their results can be reported independently. See [Analysis grids](analysis-grids.html).

## 4. Run an analysis

| Tab | Result |
|---|---|
| **Shadows** | Shadow position, sun paths and sky exposure |
| **Radiation** | Solar energy or hours of sun on the reporting grid |
| **Surface** | Exterior surface temperatures |
| **Wind** | Wind amplification and weather-based wind speeds |
| **Comfort** | Mean radiant temperature, UTCI and SET |

Open the analysis's simulation dialog, review the settings and choose **Simulate**. The dialog lists the calculations required for the run. Comfort requires a reporting grid as well as weather and surrounding surface constructions.

## 5. Review and save

Open **Results**. Select an hour in the heatmap to show it in the viewport. Pick a sensor for its annual history, or use **Grid averages** to report a layer. Check units and the legend range before comparing maps.

Choose **File → Save Project** to save a `.k3d` file. **Save Results With Project** controls whether calculated results are included.

Before relying on a result, compare part of the study at finer grid and sun sampling. See [Results and export](results.html), [Calculation methods](../methodology/index.html) and [Validation](../validation/index.html).
