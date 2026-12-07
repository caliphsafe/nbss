export const STORE = 'https://new-bedford.myshopify.com';
export function category(p) {
  const title = p.title || '';
  if (/toddler/i.test(title)) return 'Toddler Sweatshirts';
  if (/youth/i.test(title)) return 'Youth Sweatshirts';
  if (/hat|beanie/i.test(title)) return 'Headwear';
  if (/jogger|sweatpant|pant/i.test(title)) return 'Pants & Joggers';
  if (/hoodie/i.test(title)) return 'Hoodies';
  if (/long sleeve|henley/i.test(title)) return 'Long-Sleeve Tees';
  if (/sweatshirt/i.test(title)) return 'Sweatshirts';
  if (/t-shirt|tshirt|tee/i.test(title)) return 'T-Shirts';
  return 'Other Goods';
}
export function normalize(p) {
  return {
    id: p.id, handle: p.handle, title: p.title, category: category(p),
    description: p.body_html || '', images: p.images.map(i => ({id:i.id,src:i.src,alt:i.alt||p.title})),
    options: p.options.map(o=>({name:o.name,values:o.values})),
    variants:p.variants.map(v=>({id:v.id,title:v.title,options:[v.option1,v.option2,v.option3].filter(Boolean),price:Number(v.price),available:v.available,image:v.featured_image?.src||null,sku:v.sku}))
  };
}
export async function fetchCatalog() {
  const response = await fetch(`${STORE}/products.json?limit=250`, {signal:AbortSignal.timeout(12000)});
  if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
  const data=await response.json();
  if (!Array.isArray(data.products) || !data.products.length) throw new Error('Empty catalog');
  return data;
}
