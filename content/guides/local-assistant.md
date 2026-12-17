# Local assistant

The **Assistant** tab can explain settings and results, propose layer changes, create simple shade alternatives and run comparisons. Analyses are available without it.

## Setup

Choose **Download local assistant** once. Setup requires internet access, about 2.5 GB of downloads plus its runtime, and about 4 GB of free disk space. No account or API key is needed.

After setup, the assistant works locally and offline. Conversations and study context remain on the computer. Downloads are stored separately from the application and survive updates.

## Requests

Keep requests specific. For example:

> Create a 3 m shade with 10% solar transmission over Courtyards and compare June–August daytime UTCI.

You can also ask about a result, compare named intervention layers or request grid and material changes. The assistant receives limited layer information and readouts; it does not see the viewport, import files or change weather.

## Proposals

**Run requested analyses automatically** is initially enabled. Disable it to review a comparison before **Run proposal**.

Grid and construction edits show before/after proposals and require **Apply proposal**. **Undo last change** applies to those settings edits. Generated shade remains an editable layer.

Review material assumptions. Automatic library assignments are screening assumptions, not a site survey.

## Comparisons

Comparisons hold weather, reporting locations, period and threshold fixed while switching intervention layers. Reports give mean UTCI change and changes in area-weighted hours above the selected threshold.

Relative heat-stress reduction is undefined when baseline exposure is zero. A negative reduction means increased exposure. Saved reports describe their original inputs; rerun after study changes.

## Limits

Generated shade is a flat rectangle over each target mesh's bounds. Refine irregular boundaries manually. There are no support or structural calculations; fabric temperature is held at air temperature and wind shelter is not modelled.

Automatic comparisons are limited to 2,000 target sensors and 4,000 thermal patches. Coarsen sampling for larger work.

**Stop** cancels the current operation. **New chat** clears the conversation and unloads the model. Check interpretations against the actual settings and numerical results.
