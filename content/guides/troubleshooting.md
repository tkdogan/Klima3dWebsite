# Troubleshooting

## No points or result map

Check that reporting layers are visible and have **Grid** enabled. Review spacing and offset. Surface temperature uses material thermal sampling; comfort also requires a reporting grid.

## Wrong model size or orientation

Check source units, dimensions and up axis. For OBJ, review **OBJ Orientation and Units** during import. Check north with a shadow at a known date and time before an annual calculation.

## Results disappear after an edit

Changes to geometry, weather, materials, grids and physical settings can invalidate results. Rerun the affected analysis. Legend and reporting-period changes use existing calculations.

## Inconsistent maps

Check metric, units, grid selection, period and legend range. Automatic colour scales can assign different colours to the same value. Compare numerical values using a common range.

For comfort, also check wind source and sampling height. Surface temperature, air temperature and MRT are different quantities.

## Site preparation is too large

Reduce the selected area, increase grid spacing or disable unnecessary trees. Large online selections may require regional OSM downloads. Test a smaller area first.

## Download failure

Check the connection and data source. Use **Load EPW…** for local weather, or **Set Up Site… → Binary OSM file** for a local PBF crop. Cached data may remain available offline.

## Saved results are missing

Check the application version and opening messages. Older applications may reject newer formats; incompatible grids or constructions can prevent result restoration. Recalculate from saved inputs if needed.

Rhino panel results are not saved in the Rhino file. Grasshopper results must be saved separately using **Save Results**.

## Application does not start

On Windows, extract the entire ZIP and retain supporting files beside **Klima3D.exe**. On macOS, use the correct architecture package and run from Applications. See [Installation](installation.html).
