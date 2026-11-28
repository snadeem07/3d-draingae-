# 3D Drainage – Plot C62, Al Shahamah

Open `drainage3d.html` in any browser (works offline, nothing to install).

- Drag manholes, gully traps, stacks and the municipality MH; arrow keys nudge.
- Level mode: *Schedule* (invert levels from the manhole schedule) or *Auto from outfall* (recalculated upstream at the min slope).
- Live checks: slope vs 1:100, MH depth limits, cover, inlet/outlet angle ≥ 90° (note 7).
- Values tagged ASSUMED (datum, basement extent/level, branch slope, stack positions) await confirmation.

Rebuild after editing `src/drainage3d.template.html`:
`python3 src/build.py <three.min.js r128> <OrbitControls.js r128> src/underlay.jpg`

## High-level vs low-level view

`levels.html` – separate plan page showing which pipes run at high level (hung below the slab) and which run at low level (underground), with a filterable pipe table.
Rebuild after changing the model: `node src/export_model.js model.json && python3 src/build_levels.py model.json src/underlay.jpg`
