# New Bedford Ship Supply storefront

An apparel-focused storefront for New Bedford Ship Supply, built around the Front Street home port and the company's working-waterfront photo archive. The visual system pairs the NBSS wordmark, black/red/white identity and archival harbor imagery with a clear, product-first shopping experience.

## Storefront

- Main navigation: Home, Shop, About and Contact.
- Product-type collection filters for headwear, tees, long sleeves, hoodies, sweatshirts, pants, youth and toddler goods, plus search and sorting.
- Product variants, availability refresh, shopping bag and Shopify cart checkout.
- A New Bedford field history with a researched founder profile, fishing-port timeline, source notes and the supplied waterfront photo archive.
- Contact and shopping FAQ pages.
- A custom numbered port-signal navigation, hand-drawn marine SVG icon set and an accessible moving homepage feature with a harbor opening frame followed by direct-to-product features.
- Responsive layouts, reduced-motion support, local Barlow fonts and product photography.

## Run locally

Requires Node.js 22 or later. The project has no runtime dependencies.

```sh
npm run build
npm test
npm run dev
```

The local site runs at `http://localhost:4173` and serves the same catalog endpoint as the deployment. Build output is in `dist/`.

## Vercel

The project uses the repository root, framework preset **Other**, build command `npm run build`, output directory `dist`, and Node.js 22 or later. `vercel.json` contains the deployment settings. The storefront does not need Google Sheets, OAuth or service-account environment variables.

## Shopify catalog and checkout

The existing NBSS Shopify store is `new-bedford.myshopify.com`. The site refreshes its public product catalog through `/api/catalog` and uses Shopify cart permalinks for checkout. Shopify confirms final inventory, shipping, tax and payment.

Product titles, descriptions, options, prices and variant IDs are also stored as a build-time snapshot in `data/catalog.json`. When the collection changes, run:

```sh
npm run sync:catalog
npm run build
npm test
```

A product needs a primary image at `public/images/<product-handle>.jpg`. Product gallery images can load from Shopify.

## Assets

- NBSS wordmark and logo: `public/images/nbss-wordmark.png` and `public/images/nbss-logo.png`.
- Supplied New Bedford photo archive: `public/images/2021_03_nbss_*.jpg`.
- Barlow and Barlow Condensed fonts are bundled in `public/fonts/` under the SIL Open Font License.
