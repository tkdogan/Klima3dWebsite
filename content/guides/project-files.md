# Saving and reopening projects

Desktop `.k3d` projects contain model geometry, layers, assigned constructions, study settings and the selected weather file.

## Save

Choose **File → Save Project** or **Save Project As…**. **File → Save Results With Project**, initially enabled, includes calculated results.

With results disabled, inputs are retained and results must be recalculated after reopening. Annual results can increase file size substantially.

## Retained information

- Geometry, layer visibility, reporting grids and thermal sampling.
- Construction definitions, boundaries, transmission and deciduous leaf dates.
- Exact weather and simulation settings.
- Site crop, source information and import assumptions for mapped sites.
- Optional radiation, temperature, wind and comfort results.

Reopening does not require the original model, EPW or personal material-library files.

## Reopen

Open the project from **File** and review status messages about omitted results. Saved results are restored only when compatible with the regenerated study.

Surface temperatures restored for viewing may be recalculated by a subsequent comfort run. Changes to geometry, materials, grids or physical settings can also require new calculations.

Shadow-study day lists and time mode, cut plane, display settings and vector shadows are not all retained. Review them separately after reopening.

## Rhino and Grasshopper

Rhino stores layer and analysis settings, downloaded site information and weather in the document. **Panel results are not saved with the Rhino file.** Export required data before closing and rerun analyses after reopening.

Grasshopper stores component settings with the definition. Use **Save Results** for separate `.k3dresults` files and **Read Results** to reopen them. Move definitions and relatively linked archives together.

## Compatibility

Older applications may reject newer file formats. Keep original copies when moving between versions. Check messages before altering study inputs to resolve a missing result.
