# Dream apartment - 3D view

Open: https://amrsamir-99.github.io/dream-apartment-3d/

Simple three.js view of the apartment. Walls come from the AutoCAD plan; Bedroom 2 is the detailed design model.

## Furniture library (مكتبة الفرش)

- Dark, Lumion-style panel: categories, search (Arabic or English), favourites, auto-rendered thumbnails.
- Realistic 3D models (badge **3D**) load from `models/*.glb` (meshopt + WebP). Credits and licences: [models/CREDITS.md](models/CREDITS.md).
- **📥 استورد**: add your own `.glb` (from SketchUp, Blender, 3D Warehouse exports…). Imported models are stored on the device (IndexedDB) under **📦 موديلاتي**; cm/mm files are detected and scaled to metres.
- Selected piece: drag to move, **⟳ لف** / **⬍ رفع** gizmos, **🧲 على الحيطة** snaps its back to the nearest wall, height field for items on tables or walls.
- To add a bundled model: optimise it (`npx @gltf-transform/cli optimize in.glb models/Name.glb --texture-compress webp --texture-size 1024 --compress meshopt`) and add a `glb:Name` row to `CAT` in `index.html`.
