# Using Klima3D in Rhino

The panel calculates radiation, wind, surface temperature, MRT and UTCI on the open document. Rhino 8.27 or later and the Klima3D plugin are required.

## Prepare

Run **Klima3D** to show the panel. Use **Set Up Site…** or **Klima3DSite** for a mapped site, or use existing document geometry.

Check units and north: east +X, north +Y. Site setup adds geometry, layers, assignments and weather in one undo step.

In **Layers**, the eye follows Rhino visibility. Use **Grid** for reporting locations and **Material** for constructions, thermal boundaries, sampling, transmission and wind roles. Model tree crowns as closed solids or meshes and shade screens as open surfaces.

## Run

1. Select an analysis and open **Settings…**.
2. Choose weather appropriate to the site.
3. Review settings and choose **Run**.
4. Inspect the map and run notes in **Results**.

MRT calculates required surface temperatures; UTCI calculates its required inputs and local wind when selected. Switching analyses retains completed compatible results.

## Review, bake and export

Select heatmap hours for the viewport, pick sensors for their histories and use **Grid averages** for a layer. Set consistent legend limits for comparisons.

**Bake** adds the displayed coloured mesh and legend to a `Klima3D Results` layer excluded from calculations. A baked mesh is a display result, not an annual dataset.

**Export CSV…** exports the retained analysis for the full year or selected days. See [Results and export](results.html).

## Save

Assignments, analysis settings, site information and imported weather are saved with the Rhino document. Panel results are not. Export data before closing or rerun after reopening.

## Commands

| Command | Action |
|---|---|
| `Klima3D` | Show or hide the panel |
| `Klima3DSite` | Prepare a site |
| `Klima3DExample` | Add the desktop's example study with materials and grids |
| `Klima3DRun` | Run an analysis |
| `Klima3DPickSensor` | Pick a sensor |
| `Klima3DBake` | Bake the displayed result |
| `Klima3DClearResults` | Clear the displayed result |
