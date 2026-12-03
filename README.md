# New Bedford Ship Supply storefront

A clothing-first NBSS storefront with a vintage New Bedford waterfront identity. Customers can browse hats, tees, hoodies and workwear, choose product options, use the shopping bag and continue to Shopify checkout.

## Storefront features

- Shop-focused home page, collection filters, search and sorting.
- Individual product pages with variant selection, live catalog refresh, availability, bag controls and Shopify cart checkout.
- Brand story, contact, shipping and returns FAQ pages.
- Responsive layouts, local fonts, product photography and accessible navigation.
- Legacy `/marine-supply` and `/admin` URLs redirect to `/shop`.

The Google Sheets order desk, marine-supply pages, inventory administration, vessel invoicing, disbursement accounts and staff Google sign-in have been removed from this site. They are not needed for the apparel storefront.

## Run locally

Requires Node.js 22 or later. The project has no runtime dependencies.

```sh
npm run build
npm test
npm run dev
```

The local site runs at `http://localhost:4173` and serves the same catalog endpoint as the deployment. Build output is in `dist/`.

## Vercel

The project uses the repository root, framework preset **Other**, build command `npm run build`, output directory `dist`, and Node.js 22 or later. `vercel.json` contains the deployment settings. The storefront does not require Google Sheets, OAuth or service-account environment variables.

If the previous supply-order system's Vercel variables are still present, remove these from Project Settings → Environment Variables: `APP_BASE_URL`, `GOOGLE_SHEETS_SPREADSHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`, `ADMIN_GOOGLE_CLIENT_ID`, `ADMIN_GOOGLE_CLIENT_SECRET`, `ADMIN_EMAILS`, and `ADMIN_SESSION_SECRET`. Redeploy after removing them.

## Shopify catalog and checkout

The existing NBSS Shopify store is `new-bedford.myshopify.com`. The site refreshes its public product catalog through `/api/catalog` and uses Shopify cart permalinks for checkout. Shopify confirms final inventory, shipping, tax and payment. This preserves the current online apparel sales path; the more complete Shopify product/admin integration can be a later phase.

Product titles, descriptions, options, prices and variant IDs are also stored as a build-time snapshot in `data/catalog.json`. When the collection changes, run:

```sh
npm run sync:catalog
npm run build
npm test
```

A product needs a primary image at `public/images/<product-handle>.jpg`. Product gallery images can load from Shopify.

## Brand and proposal materials

- NBSS logo and apparel imagery: `public/images/`.
- Brand proposal pages are standalone, unlinked materials under `/proposal`, `/proposal-v2` and `/plan`.
- Barlow and Barlow Condensed fonts are bundled in `public/fonts/` under the SIL Open Font License.
