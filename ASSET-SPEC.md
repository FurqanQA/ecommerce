# Studio asset contract

The shipped Studio is an **original illustrated style visualization**. It is not realistic fitting, a body scan, or a sizing tool. Product cards use original vector illustrations; the original generated editorial photograph is separate from the Studio.

## Replacement assets

Use one adult male model, modern grooming, neutral front-facing stance, naturally proportioned, arms slightly away from torso. Keep identity, pose, camera, focal length, exposure, light and framing identical in every asset. Obtain appropriate commercial/model rights before replacing assets.

- Canvas: **400 × 700**, or exactly proportional 1200 × 2100 source assets.
- All garment files: transparent PNG or WebP with real alpha, full canvas, **never cropped to the garment**.
- Base model: `/public/studio/model-base.webp`, same full canvas. Minimal neutral undergarments.
- Origin: upper left; shared center anchor `(200, 350)`.
- Head center `(200, 112)`; shoulders `(153, 187)` and `(247, 187)`; waist `(200, 366)`; wrists `(112, 377)` and `(286, 377)`; trouser hem `y=638`; feet `y=674`.
- Tops: roughly `x=105…295, y=175…382`.
- Trousers: roughly `x=143…257, y=359…640`.
- Shoes: roughly `x=135…272, y=630…676`.
- Traditional: roughly `x=108…290, y=175…624`.
- Outerwear: roughly `x=108…292, y=176…417`.
- Watch: left wrist around `(109, 375)`. Sunglasses: eyes around `(200, 112)`.

Layers from back to front: base model, bottoms (10), footwear (20), tops (30), traditional (40), outerwear (50), watch (60), accessory (70). Traditional garments remove tops, bottoms and jackets. Selecting separates removes traditional garments. One item per slot.

File names: `/public/studio/v01-0.webp` for product `v01`, variant 0; repeat for every product and color. The manifest is `src/lib/assets.ts`, keyed `productId:variant`. Set a layer's `kind` to `photo` and its path to the supplied file. Set `baseModelAsset.kind` to `photo` when the base is ready. No component changes are required. The UI remains explicitly a style visualization.

## Acceptance before photographic assets ship

Check all eight presets at desktop and phone sizes, alpha edges, sleeve/hand occlusion, seams, collars, waistline, trouser/shoe overlap and shadows. Test each jacket with each supported shirt. Do not enable presets with missing assets. Size/color availability must match catalog data. Flat assets cannot support honest 360° rotation or body shape controls.

The existing accessory illustrations are generic style placeholders. Sunglasses, belts and scarves require their own accurate photography before production. Garment fit, product specifications and inventory in this demo are fictional.
