# Materials and constructions

A layer can have a construction, thermal boundary, solar transmission and wind role. These settings should describe the actual surface or a stated study assumption.

## Assign a construction

1. Click the layer's **Material** chip.
2. Search or filter the list by construction type.
3. Select a construction and check its exposed finish.
4. Review the indoor or ground boundary, indoor setpoint and surface sampling pitch.
5. Apply the settings and rerun affected analyses.

Indoor-backed surfaces use the specified setpoint, initially **24 °C**. Ground-backed surfaces ignore that indoor setpoint. Surface sampling pitch controls temperature calculation locations and is separate from the reporting grid.

## Edit a construction

Choose **Duplicate & edit…** to start from a preset, **New…** for a new construction, or **Edit…** for the layer's project copy.

Layers are listed **outside to inside**. Thickness is entered in **millimetres**, regardless of model units. Check conductivity, density and specific heat for each layer.

Solar absorptance and longwave emissivity describe the exposed finish; reordering layers does not automatically change them. Review total thickness, areal heat capacity and reference U-value before applying.

A reference U-value is a steady heat-transfer property under stated film resistances. It is not an outdoor temperature result.

## Trees and screens

Use **Tree canopy** for closed crowns that transmit sunlight and are porous to wind. Use **Shading sail or screen** for open shading surfaces.

**Sunlight through (%)** specifies solar transmission: 10% transmission means 90% shading. Longwave exchange treats these surfaces as opaque.

For deciduous vegetation, enable **Deciduous** and check leaf-out and leaf-fall dates. Dates are used as entered in the local calendar; suggested dates are not measured phenology.

Closed crowns attenuate sunlight once per crown crossed. Open sheets attenuate once per surface.

## Reuse and compare

**Import…** loads a `.k3dmaterials.json` library; **Export…** saves a construction. The picker distinguishes **Project**, **My libraries** and **Built-in** sources.

Project edits do not overwrite the source library. Assigned definitions are saved with the project.

For a material comparison, hold geometry, weather, grids, boundaries and period fixed. Change the intended construction, rerun and compare using the same legend range. Check hourly peaks as well as means.
