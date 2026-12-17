# Site and weather

**Set Up Site…** prepares buildings, ground, trees, materials, an analysis grid and weather for a selected area. The map dialog is available in the desktop application, Rhino and Grasshopper.

## Select an area

1. Search for a place or enter `latitude, longitude`.
2. Pan and zoom to the site.
3. Drag the rectangle's corners or sides to resize it. Drag elsewhere to move the map underneath.
4. For exact bounds, edit the minimum and maximum coordinate fields, then choose **Apply**.

**Reset box** restores the initial proportions. Zooming changes the geographic area inside the rectangle.

## Review settings

Set outdoor grid spacing and height. The initial setup uses a **5 m** grid at **0.05 m** above open ground. This offset is separate from wind sampling height and may need adjustment for pedestrian comfort.

Review the building-height fallback, thermal sampling pitch and tree reconstruction. **Trees → Tree sizes & municipal census** accepts a municipal GeoJSON or CSV tree census; check its fields and units.

Mapped geometry may have missing heights, simplified outlines or assumed materials. Review the imported layers before analysis.

## Choose weather and download

Choose a OneBuilding station from the selector or map pins. **Show station pins** displays nearby stations; **Return to site** restores the selected crop.

Consider climate, elevation and exposure as well as distance. A nearby station across a mountain range or in different terrain may be unsuitable.

Select **Download site**. **Stop** cancels preparation; cancellation or failure preserves the existing study.

## Load an EPW

Choose **Load EPW…** and select an `.epw` file. Extract downloaded ZIPs first. Local EPWs work offline.

Annual results contain 8,760 hours and exclude 29 February. Times follow the EPW's **local standard time**, without daylight-saving adjustment. Typical-year weather describes representative conditions, not a forecast.

## Local OSM and large sites

Choose **Binary OSM file**, select an `.osm.pbf` or `.pbf`, frame the crop and choose **Load selected crop**. **Fit file bounds** returns to the file's coverage.

Large online selections can require regional OSM downloads. Cached geometry, weather and map tiles can be reused where available.

Generation limits are 1,500 building volumes, 250,000 triangles, 2,000 reconstructed trees and 20,000 analysis points. Reduce the area, disable unnecessary trees or increase spacing if a limit is reached.
