# VELORA

A self-contained, fictional Gulf menswear sales demo built with Next.js 16 App Router, React 19, TypeScript, Tailwind 4, Motion, GSAP ScrollTrigger, Zustand and Lucide. No API keys, paid services or backend required. Original generated editorial photography and original illustrated products are included locally. Fonts are self-hosted.

## Run

Requires Node.js 22+ and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. For a production preview:

```sh
npm run build
npm run start
```

## Present the demo

1. Open `/presentation` (also linked by the small `V.` in the footer).
2. Reset Demo, choose a country and language, then start the experience.
3. Open the Outfit Studio, choose one of eight illustrated presets, change categories and colors, undo changes or save the look.
4. Add Outfit to Bag. Each garment becomes an individually editable item. Try `WELCOME10`.
5. Continue to checkout. Use a fictional name, `demo@example.com`, a sample phone and address. Choose delivery and a regional simulated payment method, review and confirm.
6. View the demo confirmation and order details. Nothing is charged or shipped.

On mobile, region and language controls are inside the full-screen menu. Persistent purchase actions sit above the bottom navigation. Clear demo state through Reset Demo or the browser’s site storage settings. Personal details entered during demo checkout are saved only in local browser storage with the demo order; use fictional data.

## Implemented

- Editorial homepage, first-visit skippable intro, mega menu, mobile menu, instant search, suggestions and recent searches.
- 32 fictional products, category and collection routes, eight looks, filters for category, price, size, color, availability, collection and occasion; featured, newest and price sorting.
- Product color/size/quantity, illustration zoom/detail crop, size guide, quick view, quick add, wishlist, related items and complete-the-look links.
- Illustrated Outfit Studio: shared canvas and layer order, traditional/separates compatibility, eight presets, colors, removal, undo, reset, saved looks, rule-based pairing and full outfit purchasing.
- Shop the Look with illustrated scenes, product hotspots, size choices, individual purchases and whole looks.
- Persistent bag, quantity and removal, shared color inventory limits across sizes, regional free-delivery progress, discount and cost breakdown.
- Guest checkout with customer, address, delivery, payment, review and confirmation, duplicate-submit protection, region validation and a replaceable payment adapter.
- English and Arabic RTL, unflipped imagery, six configured currencies, three decimals for KWD/BHD/OMR, regional shipping/tax/payment settings.
- About, contact simulation, sample delivery/returns and privacy pages, presentation controls.
- Reduced motion, keyboard dialogs, focus visibility, skip link, local optimized editorial imagery, page metadata, Open Graph and product structured data. Search indexing is deliberately disabled for a fictional sales demo.

## Re-branding and data ownership

**`src/lib/brand.ts`** controls the name, optional local logo path, taglines, colors, example contacts, optional WhatsApp number (digits, international format), social link, default country, site URL, shipping, tax, payment methods and discount. Add a local logo and set `logo` to its public path; otherwise the name is typeset. Set `siteUrl` before deployment. All prices are explicit merchandising price lists, not live or simulated exchange rates. Prices exclude the configured demo tax.

`src/lib/types.ts` contains typed domain models. `src/lib/data.ts` contains products, price tiers, categories, collections and presets. `src/lib/commerce.ts` owns price formatting, totals, inventory validation and outfit compatibility. `src/lib/store.ts` owns browser persistence and mutations. `src/lib/payment.ts` defines the adapter boundary; the provided adapter only validates and simulates payment. Replace local persistence with authenticated server operations before accepting real customers/orders; client storage is not an authorization or payment boundary.

`src/lib/assets.ts` controls replacement Studio layers. Read **[ASSET-SPEC.md](./ASSET-SPEC.md)** for exact dimensions, anchor points, layer ordering, file names and photographic replacement acceptance criteria. `npm run assets` regenerates the standalone SVG product illustrations used by structured metadata.

## Verification

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

Browser tests use installed Microsoft Edge in headless mode and launch the production server if port 3000 is free. They cover desktop (1440×1000), mobile (390×844), all six countries in English/Arabic, shopping and persistence, responsive overflow and automated homepage accessibility. Screenshots and failure traces are written to `test-results/` (ignored by Git). Unit tests verify regional totals/precision, payment validation, inventory and outfit compatibility.

## Honest limitations

- **The Studio and catalog use clearly labeled original illustrations, not photographic garments or realistic fitting.** The adult model is illustrated. Product artwork varies by type/color; it does not represent distinct physical merchandise. The editorial photo is an original generated image. Only one photographic campaign image is included and reused editorially.
- The Studio has no photographic fit prediction, draggable garments, body-type/skin-tone controls, video, alternate camera views, 3D or 360°. Saved looks live in this browser only. Garment entrance animations are supported; there is no physically simulated cloth.
- Products, materials, stock, shipping estimates, taxes, discounts and payment availability are fictional and editable. They have not been legally or commercially verified. No customer testimonials or sales metrics are fabricated.
- Payment, contact and newsletter submission are simulations. Contact and newsletter forms do not send or permanently save submissions. No backend, real gateway, email provider, authentication, dashboard or order fulfillment is included.
- WhatsApp is hidden until a real number is configured. Example contact details and sample legal policies must be replaced before launch. Production deployment needs merchant policies, reviewed regional settings, accurate photography, a real backend/payment integration and privacy/security review.
- Automated browser checks use Edge with emulated phone dimensions, not physical iOS/Android devices. Lighthouse scores, real-device performance, Safari/Firefox, screen-reader usability and manual bilingual copy review have not been certified. No public deployment has been performed.
