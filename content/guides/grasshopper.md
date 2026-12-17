# Using Klima3D in Grasshopper

The **Klima3D** tab contains site, analysis, comfort and result components. Rhino 8.27 or later running on .NET Core is required.

## Start with an example

Place **Examples**, choose **Load example…** and select the desktop app's example study, courtyard radiation, building wind, solar panels, a real site from the map or outdoor comfort. More definitions are under **Klima3D examples**: choose **Download from GitHub**. For your own templates, connect a folder or a public GitHub repository address to **Folders**. Examples contain geometry and a Read me panel; Run inputs are initially off.

Check the connections before substituting project geometry and weather.

## Prepare inputs

**Site** provides **Layers**, **Grid** and **Weather** from the map dialog. Connect them to the corresponding analysis inputs.

For your own model, use **Scene Layer** for geometry and material roles, **Weather** for an EPW, and **Analysis Grid** for reporting surfaces, spacing and offset. Each component's settings button opens its options; settings are saved with the definition.

## Analysis connections

| Component | Main inputs |
|---|---|
| **Radiation** | Layers, grid and weather |
| **Wind** | Layers, grid and direction |
| **Surface Temperature** | Layers and weather |
| **MRT** | Surface temperatures and reporting grid |
| **UTCI** | MRT and selected wind |

Radiation, wind and surface temperature run independently. For comfort, connect **Surface Temperature → MRT → UTCI**, with a compatible wind result when local wind is needed.

Hours are numbered **0–8759**. Omit Hour for the reporting summary. Check period and statistic in the component settings.

## Results

Connect **Hourly** to **Hourly Heatmap**, and use **Grid Averages** to report all surfaces or a named layer. Hide unnecessary previews to avoid overlapping meshes and legends.

Connect **Hourly** or **Wind** to **Export CSV** for the full year or selected days. See [Results and export](results.html).

## Save and read

Connect a complete **Hourly**, **Surfaces**, **MRT** or **Wind** result to **Save Results**, supply a path and trigger Save with a Button. Use one result and file per component.

Load its `.k3dresults` archive using **Read Results**. **Result** continues the relevant analysis chain, **Hourly** feeds heatmaps and CSV, and **Grid** feeds averages. Changing the displayed hour does not rerun the simulation.

Relative paths resolve beside the saved definition. Move definitions and archives together. A loaded archive retains its original study settings and weather.

## Materials

Use **Construction** for the shared editor or **Material Library** for saved definitions. **Layer Material → Build Construction** also supplies numerical constructions to **Scene Layer**.

Layers are ordered outside to inside. Thickness inputs are millimetres regardless of Rhino units. See [Materials](material-libraries.html).
