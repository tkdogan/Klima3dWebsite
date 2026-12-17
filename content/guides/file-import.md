# Importing a model

The desktop application reads **OBJ/MTL** and **Rhino 3DM** files. In Rhino, use the open document through its panel. In Grasshopper, supply geometry through **Scene Layer**, or prepare a mapped site with **Site**.

## Prepare geometry

Separate buildings, roofs, paving, vegetation and reporting surfaces into useful layers. Materials, grids and summaries can then be assigned independently.

Check units and north orientation. Analysis axes are east +X, north +Y and up +Z. Remove duplicate or unnecessary geometry and check the exposed surface normals.

## OBJ

1. Select the OBJ import action in **File** and choose the model.
2. In **OBJ Orientation and Units**, set **Up axis**, **File units** and **Group layers by**.
3. Check the displayed dimensions and choose **Import**.
4. Review layers, materials and grids.

Keep an accompanying MTL beside its OBJ. Appearance materials do not replace the thermal constructions required for surface temperature and comfort.

## Rhino 3DM

Use the Rhino-file import action in **File** to select a `.3dm` model. Review its scale and layers after import.

If modelling will continue in Rhino, use the [Rhino panel](rhino-plugin.html) to run analyses directly on the document.

## Before analysis

- Confirm building heights and ground dimensions.
- Check location, weather and north.
- Review visible layers and their participation.
- Assign constructions for temperature and comfort calculations.
- Enable reporting grids on the intended surfaces.
- Inspect a shadow at a known date and time.

Save the prepared study as a `.k3d` project before a larger calculation. See [Saving projects](project-files.html).
