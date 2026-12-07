# 43DOU Creative Direction: New Bedford Ship Supply

## Goal

Make NBSS feel like the apparel label of a specific working port, not a generic outdoor shop or a ship-supply catalogue. Lead with the people and physical details of New Bedford, then make product discovery direct. Keep Shopify responsible for live merchandise and checkout.

## Research read-through

### Marine and fishing references

| Reference | Useful signal for NBSS |
| --- | --- |
| [New Bedford Ship Supply: Our History](https://nbshipsupply.com/pages/our-history) | The company story begins with a practical ship chandler and a multigenerational local business. The apparel story should continue that history without pretending the clothing itself is marine equipment. |
| [New Bedford Fishing Heritage Center: Industry Timeline](https://fishingheritagecenter.org/exhibits/industry-timeline/) | The 1930s were formative for the local scallop fleet. Dates and port facts make stronger brand storytelling than interchangeable “coastal” copy. |
| [New Bedford Fishing Heritage Center: Port of New Bedford](https://exhibits.fishingheritagecenter.org/exhibits/port-of-new-bedford/) | The waterfront is a living network of fishermen, families, gear suppliers and shoreside trades. Show an actual port and its people, not a stock coastal mood. |
| [Grundéns](https://grundens.com/) | A marine-work brand can make the demands of fishing tangible through the conditions and people its products serve. NBSS can borrow that specificity while speaking as an apparel label. |
| [Gill Marine](https://www.gillmarine.com/) | Product discovery works best when technical credentials and clear product types are visible without turning browsing into a dense specification sheet. |
| [XTRATUF](https://www.xtratuf.com/) | A durable fishing identity can be expressed through recognizable brand marks and community participation, not only product performance claims. |
| [Guy Cotten](https://www.guycotten.com/) | Industrial apparel heritage gains credibility from the origin, manufacturing knowledge and communities around the trade. |

### Cross-industry references

| Reference | Useful signal for NBSS |
| --- | --- |
| [Carhartt WIP: About](https://www.carhartt-wip.com/en/journal/about) | Workwear becomes cultural apparel when the work origin stays authentic and the product styling is allowed to stand on its own. |
| [Snow Peak](https://www.snowpeak.com/) | A coherent brand world can connect apparel, equipment and place, while product navigation still stays readable. |
| [A24 Shop](https://shop.a24films.com/) | A strong editorial point of view can make a small catalogue feel collected and memorable instead of padded with generic merchandising. |
| [FILA Explore, Your Majesty case study](https://yourmajesty.co/work/fila-explore) | Outdoor heritage can be translated into a clear digital story and distinctive typographic system without resorting to common commerce templates. |
| [Rottefella, Infinum case study](https://infinum.com/work/rottefella/) | Scrolling narrative and product detail can coexist when the storytelling gives each section a purposeful job. |

## Concepts considered

1. **The Cod Ledger**: a utility-first register with inventory-like codes and dense lists. It supports practical shopping but risks making an apparel brand look like a supply-order portal.
2. **The Crew Campaign**: full-bleed lifestyle photography and large seasonal product statements. It sells aspiration but can slide into a familiar outdoor-clothing template if the images do all the work.
3. **The Port Register**: a documentary image archive, newspaper-like typography and numbered references inspired by the way a working port records vessels, goods and places. This is the selected direction because it gives the NBSS archive a leading role while leaving apparel easy to browse.

## Signature elements

1. **Route-index navigation**: Home, Shop, About and Contact are numbered as route markers, set as plain type on a single baseline. No icon buttons or enclosing navigation cards. The active route is marked with one red underline.
2. **Port Dispatch carousel**: one fixed composition starts with an aerial fishing-fleet photograph, followed by four shoppable apparel frames. The art and copy stay in the same fixed stage across all slides: 680px on desktop and 640px on small screens.
3. **Goods Register**: a compact text-only filter row and denser product grid. Tees and long sleeves live together under T-Shirts; toddler and youth products live together under Youth.
4. **Archive plate captions**: restrained frame numbers and New Bedford identifiers turn the supplied waterfront photography into a coherent visual asset rather than decorative filler.

## Refinement passes

### Pass 1: Direction and structure

- Removed boxed icon navigation and decorative category tiles.
- Rebuilt the home feature around a documentary opening frame and shoppable product frames.
- Fixed carousel stage height so changing slide content and photography cannot change the page rhythm.
- Reorganized the shop into seven plain-language product classes and tightened the merchandise grid.

### Pass 2: Usability and polish

- Kept desktop navigation clear and mobile navigation text-led, with large tap targets and no nested filter scrolling.
- Preserved direct search, sorting, product detail pages, variant selection, bag, and Shopify checkout.
- Kept slide controls keyboard operable and the carousel stopped for reduced-motion preferences.
- Checked crop behavior for the overhead fleet archive image, the harbor panorama, rigging detail and transparent product images.

## Acceptance checks

- Desktop and mobile share the same required route labels and active state.
- Every carousel slide uses a fixed-height stage; the first is documentary photography and the remaining slides link to products.
- T-Shirts includes short- and long-sleeve tees; Youth includes toddler and youth products.
- Product cards remain compact at desktop and mobile widths; filter labels wrap without an inner scrolling box.
- Shopify products, variants, prices, bag persistence and checkout continue to use the existing live commerce path.
- Build, test, JavaScript syntax and production deployment checks pass before release.
