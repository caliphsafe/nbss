import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,access} from 'node:fs/promises';
import {checkoutURL,safeCart} from '../public/shop-utils.js';
import {category,normalize} from '../lib/catalog.mjs';

const raw=JSON.parse(await readFile(new URL('../data/catalog.json',import.meta.url),'utf8'));

test('Shopify checkout preserves selected variant IDs and quantities',()=>{
 const [a,b]=raw.products.map(normalize);
 assert.equal(checkoutURL([{id:a.variants[0].id,handle:a.handle,quantity:2},{id:b.variants[0].id,handle:b.handle,quantity:3}]),`https://new-bedford.myshopify.com/cart/${a.variants[0].id}:2,${b.variants[0].id}:3`);
 assert.equal(checkoutURL([]),null);
});

test('persisted shopping bags are constrained to valid item quantities',()=>{
 assert.deepEqual(safeCart(null),[]);
 assert.deepEqual(safeCart([{id:'bad',quantity:3}]),[]);
 assert.equal(safeCart([{id:123,handle:'hat',quantity:-4}])[0].quantity,1);
 assert.equal(safeCart([{id:123,handle:'hat',quantity:500}])[0].quantity,99);
});

test('catalog has unique products and well-formed Shopify variants',()=>{
 const handles=new Set(),ids=new Set();
 for(const source of raw.products){
  const product=normalize(source);
  assert(!handles.has(product.handle));handles.add(product.handle);
  assert.match(product.handle,/^[a-z0-9-]+$/);assert(product.images.length>0);
  for(const variant of product.variants){assert(Number.isSafeInteger(variant.id));assert(!ids.has(variant.id));ids.add(variant.id);assert(Number.isFinite(variant.price));assert.equal(variant.options.length,product.options.length);}
 }
});

test('apparel is grouped into useful shopping categories',()=>{
 const counts={};
 for(const source of raw.products){const key=category(source);counts[key]=(counts[key]||0)+1;}
 assert.deepEqual(counts,{'Sweatshirts':1,'T-Shirts':3,'Pants & Joggers':1,'Youth':2,'Headwear':7,'Hoodies':3});
 assert.equal(category({title:'NBSS x Carhartt Henley Long Sleeve T-Shirt'}),'T-Shirts');
 assert.equal(category({title:'Toddler 1/2 Zip Sweatshirt'}),'Youth');
 assert.equal(category({title:'Youth Sweatshirt'}),'Youth');
});

test('generated customer pages and product routes link to existing local assets',async()=>{
 const pages=['index.html','shop.html','contact.html','our-story.html','faq.html','404.html',...(await readdir('dist/products')).map(file=>`products/${file}`)];
 for(const page of pages){
  const html=await readFile(`dist/${page}`,'utf8');
  for(const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[^"]*)"/g)){
   let target=match[1];if(target.startsWith('/api/'))continue;
   if(target==='/')target='/index.html';
   if(!/\.[a-z0-9]+$/i.test(target))target+='.html';
   await assert.doesNotReject(access(`dist${target}`),`${page}: ${target}`);
  }
 }
});

test('fresh storefront uses the NBSS archive, clear navigation and apparel commerce',async()=>{
 const html=['index.html','shop.html','our-story.html','contact.html','faq.html'].map(file=>readFile(`dist/${file}`,'utf8'));
 const pages=(await Promise.all(html)).join(' ');
 assert.match(pages,/Shop the collection|Shop all apparel|Shop NBSS/);
 assert.match(pages,/<style>:root\{/);
 assert.match(pages,/--paper:#e8e4d8/);
 assert.match(pages,/nbss-wordmark\.png/);
 for(const nav of pages.matchAll(/<nav class="desktop-nav"[^>]*>([\s\S]*?)<\/nav>/g)){
  assert.deepEqual([...nav[1].matchAll(/<a\b[^>]*aria-label="([^"]+)"/g)].map(link=>link[1]),['Home','Shop','About','Contact']);
  assert.doesNotMatch(nav[1],/<svg|nav-glyph|nav-copy/);
 }
 for(const nav of pages.matchAll(/<nav id="mobile-menu"[^>]*>([\s\S]*?)<\/nav>/g)){
  assert.deepEqual([...nav[1].matchAll(/<a\b[^>]*aria-label="([^"]+)"/g)].map(link=>link[1]),['Home','Shop','About','Contact']);
  assert.doesNotMatch(nav[1],/<svg|nav-glyph|nav-copy/);
 }
 const home=await readFile('dist/index.html','utf8'),shop=await readFile('dist/shop.html','utf8');
 assert.match(shop,/id="product-grid"/);
 assert.match(shop,/id="product-search"/);
 assert.match(home,/cart-trigger/);
 assert.match(home,/data-hero-carousel/);
 assert.ok(home.indexOf('class="hero-slide hero-port-slide is-active"')<home.indexOf('class="hero-slide hero-product-slide"'));
 assert.match(home,/data-hero-next/);assert.match(home,/data-hero-prev/);assert.match(home,/data-hero-toggle/);
 for(const category of ['All','Headwear','T-Shirts','Hoodies','Sweatshirts','Pants & Joggers','Youth']) assert.match(shop,new RegExp('data-filter="'+category.replace(/[&]/g,'&amp;')+'"'));
 assert.doesNotMatch(shop,/data-filter="(?:Long-Sleeve Tees|Youth Sweatshirts|Toddler Sweatshirts)"/);
 assert.match(shop,/category-total/);
 const styles=await readFile('public/styles.css','utf8');
 assert.match(styles,/--hero-stage-height:680px/);
 assert.match(styles,/\.hero-viewport\{position:relative;width:100%;height:var\(--hero-stage-height\)/);
 assert.match(styles,/@media\(max-width:800px\)[\s\S]*?\.hero-viewport\{height:var\(--hero-stage-height\)\}/);
 assert.match(styles,/\.brand,\.footer-wordmark\{width:178px;padding:0;border:0;background:transparent;box-shadow:none/);
 assert.match(styles,/\.category-ticket\{position:relative;min-height:47px/);
 assert.doesNotMatch(shop,/Tees & apparel|data-filter="Layers"/);
 const pictographs=new RegExp(`[${String.fromCodePoint(0x1f300)}-${String.fromCodePoint(0x1faff)}${String.fromCodePoint(0x2600)}-${String.fromCodePoint(0x27bf)}]`,'u');
 assert.doesNotMatch(home+shop,pictographs);
 assert.doesNotMatch(pages,/supply-order-form|vessel supply order|commercial supply/i);
 assert.doesNotMatch(pages,/admin-login|Google Sheets/i);
 const archive=await readFile('dist/our-story.html','utf8');
 for(const photo of ['1001','1008','1011','1926','1930','1932','2249','2252','2259','2260']) assert.match(archive,new RegExp('2021_03_nbss_'+photo+'\\.jpg'));
 assert.match(archive,/RASmus|RASMUS/);assert.match(archive,/Sarah Ellis/);assert.match(archive,/1931/);assert.match(archive,/1952/);assert.match(archive,/history-sources/);
 const config=JSON.parse(await readFile('vercel.json','utf8'));
 assert(config.redirects.some(route=>route.source==='/marine-supply'&&route.destination==='/shop'));
 assert(config.redirects.some(route=>route.source==='/admin'&&route.destination==='/shop'));
});
