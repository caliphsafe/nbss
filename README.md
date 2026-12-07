# New Bedford Ship Supply storefront

An apparel storefront for New Bedford Ship Supply, built around the real people, gear and working waterfront of New Bedford. The visual system uses the NBSS wordmark, archival photography and a restrained paper, black and signal-red palette.

## Storefront

- Main navigation: Home, Shop, About and Contact, presented as an unboxed numbered route index.
- A fixed-height, five-frame homepage feature: the New Bedford fleet opens the sequence, followed by four shoppable products.
- Compact collection filters: All goods, Headwear, T-Shirts, Hoodies, Sweatshirts, Pants & Joggers, and Youth.
- T-shirts and long-sleeve shirts share the T-Shirts collection. All children's sizes and styles share Youth.
- Shopify product variants, availability refresh, shopping bag and cart checkout.
- A researched company history, fishing-port timeline, contact page and shopping FAQ.
- Responsive layouts, reduced-motion support, keyboard access and locally bundled Barlow fonts.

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

The NBSS Shopify store is `new-bedford.myshopify.com`. The site refreshes its public product catalog through `/api/catalog` and uses Shopify cart permalinks for checkout. Shopify confirms final inventory, shipping, tax and payment.

Product titles, descriptions, options, prices and variant IDs are also stored as a build-time snapshot in `data/catalog.json`. When the collection changes, run:

```sh
npm run sync:catalog
npm run build
npm test
```

A product needs a primary image at `public/images/<product-handle>.jpg`. Product gallery images can load from Shopify.

## Assets and design direction

- NBSS wordmark: `public/images/nbss-wordmark.png`.
- Supplied New Bedford photo archive: `public/images/2021_03_nbss_*.jpg`.
- Barlow and Barlow Condensed fonts are bundled in `public/fonts/` under the SIL Open Font License.
- The 43DOU creative brief, reference review and two design-critique passes are recorded in `docs/creative-direction-43dou.md`.
