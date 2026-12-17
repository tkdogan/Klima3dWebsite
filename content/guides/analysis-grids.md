# Analysis grids

A grid defines calculation or reporting locations. Spacing controls spatial resolution; offset places the sensors relative to the selected surface.

## Three separate settings

| Setting | Purpose |
|---|---|
| **Grid** layout, spacing and offset | Radiation, wind and comfort reporting locations |
| Surface grid pitch and layout in **Material** | Surface-temperature calculation locations |
| Wind sampling height | Height above each selected surface for wind evaluation |

Surface temperature can be calculated without a pedestrian reporting grid. Comfort needs reporting points as well as surrounding surface temperatures.

## Configure a grid

1. Enable **Grid** on the reporting layers.
2. Choose the layout and set spacing and normal offset.
3. Check the sensor positions and height.
4. Review wind sampling height separately when using wind or local-wind comfort.

Separate roof, paving and occupied-area grids by layer. **Grid averages** can then report each area independently.

## Choose the layout

| Layout | What it does |
|---|---|
| **Follow surface (quads)** | Even quads along each surface's edges and curvature, one sensor per quad. Suits rotated and curved facades and roofs. Default for newly imported or set up layers. |
| **World grid** | Square cells fixed to the world axes and cut at the surface's edges. Quick to lay out; used by studies saved before the layout could be chosen. |

Surfaces that quads cannot follow closely use the world grid automatically, and the app says how many. Laying out quads takes longer on large models; they are kept for later runs in the same session.

## Choose spacing

Start coarse to check the study. Refine where narrow shadows, building corners, small courtyards or local wind changes affect the result.

Compare part of the site at a finer spacing before accepting the result. More points increase calculation time and file size. A fine reporting grid does not compensate for coarse thermal or sun sampling.

## Changes after a run

Changing geometry, layout, spacing or offset can require recalculation. Saved results with incompatible grids may be omitted when reopened.

Changing a colour scale, displayed hour or summary period uses existing results. See [Results and export](results.html).
