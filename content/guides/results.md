# Results and export

**Results** contains maps, summary values and hourly heatmaps. A map, a layer average and a sensor history describe different parts of the result.

## Hours and sensors

Select an hour in the heatmap to show it in the viewport. Pick a sensor for its time series. **Grid mean** returns to the area-weighted history.

Annual results contain 8,760 hours and exclude 29 February. Times use the EPW's local standard time, without daylight-saving adjustment.

## Layer summaries

**Grid averages** selects **All grids** or an individual layer. Summary cards and the grid-mean heatmap then describe that selection.

Keep roof, paving and occupied-area reporting grids on separate layers. A combined average can conceal differences between them.

## Period and legend

Set the reporting months and hours with **Summary period**. Select mean, minimum or maximum where available. These display changes reuse existing results.

Edit legend limits to fix the range. Reset returns to the data range; the settings control changes the ramp and out-of-range colours.

For comparisons, use the same metric, units, grid, period and legend. A darker colour on an automatically rescaled map does not necessarily mean a larger value.

## CSV export

Use **File → Export Results as CSV** in the desktop application, **Export CSV…** in Rhino, or **Export CSV** in Grasshopper with an **Hourly** or **Wind** connection.

Choose the full year or comma-separated `MM-DD` dates, such as `06-21, 06-23`. Each selected day exports all 24 hours at every point, independently of the displayed hour or selected sensor.

Exports include metric, units, sensor coordinates, normals, area and weather time information. Coordinates are in metres. Directional wind exports describe the evaluated probes and have empty time columns.

**Sun exposure exports as a fraction:** 0.75 means 75%, even when the viewport displays percent. Check the unit column.

## Reopen results

CSV is a reporting format and does not restore an interactive result. Save desktop studies as `.k3d` with **Save Results With Project** enabled. In Grasshopper, use **Save Results** and **Read Results** with `.k3dresults` archives.
