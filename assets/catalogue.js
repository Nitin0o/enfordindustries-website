(()=>{'use strict';
const q=document.getElementById('catalogue-search');
const category=document.getElementById('catalogue-category');
const vertical=document.getElementById('catalogue-vertical');
const sort=document.getElementById('catalogue-sort');
const out=document.getElementById('catalogue-results');
const meta=document.getElementById('catalogue-meta');
const more=document.getElementById('catalogue-load-more');
if(!q||!category||!vertical||!sort||!out||!meta)return;
const PAGE_SIZE=18;
let allProducts=[];
let visibleCount=PAGE_SIZE;
let imageMap={};
let productImageMap={};
const imageFor=p=>productImageMap[p.slug]||imageMap[p.category]||{src:"assets/product-images/vitamins-minerals.svg",alt:p.name+" ingredient visual"};
const verticalRules={
 food:/proteins|plant proteins|hydrocolloids|starches|sweeteners|food acids|emulsifiers|bakery|oils|colours|flavours|fruit pulp|fruit powders|fruit concentrates|cafe & beverage/i,
 nutrition:/vitamins|premixes|proteins|plant proteins|nutraceutical/i,
 industrial:/industrial chemicals|home care|textile|paper|oilfield|lubricants|mining/i,
 water:/water & wastewater/i,
 materials:/polymers|paints|construction|adhesives|minerals|rubber/i,
 metal:/metal treatment|aluminium|foundry|metalworking/i,
 pharma:/pharmaceutical excipients/i,
 agriculture:/agricultural & fertilizer inputs/i,
 animal:/animal nutrition/i,
 glass:/glass & ceramics/i,
 oleo:/soap & oleochemicals/i,
 custom:/customized solutions/i
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enquiryUrl=p=>'https://wa.me/917585870505?text='+encodeURIComponent('Hello ENFORD Team, I would like to enquire about '+p.name+'.');
const params=new URLSearchParams(location.search);
if(params.get('q'))q.value=params.get('q');
const initialCategory=params.get('category')||'';
const initialGroup=params.get('group')||'';
const groupAliases={polymer:'materials',homecare:'industrial',construction:'materials'};
const resolvedGroup=groupAliases[initialGroup]||initialGroup;
if(resolvedGroup&&verticalRules[resolvedGroup])vertical.value=resolvedGroup;
function populateFilters(){
 [...new Set(allProducts.map(p=>p.category))].sort((a,b)=>a.localeCompare(b)).forEach(name=>{
  const option=document.createElement('option');option.value=name;option.textContent=name;category.append(option);
 });
}
function filtered(){
 const term=q.value.trim().toLocaleLowerCase();
 const cat=category.value;
 const rule=verticalRules[vertical.value]||null;
 let rows=allProducts.filter(p=>(!cat||p.category===cat)&&(!rule||rule.test(p.category))&&(!term||(p.name+' '+p.category+' '+p.description+' '+(p.applications||[]).join(' ')+' '+(p.specifications||[]).join(' ')).toLocaleLowerCase().includes(term)));
 if(sort.value==='name')rows.sort((a,b)=>a.name.localeCompare(b.name));
 else if(sort.value==='category')rows.sort((a,b)=>a.category.localeCompare(b.category)||a.name.localeCompare(b.name));
 else if(term)rows.sort((a,b)=>a.name.toLowerCase().indexOf(term)-b.name.toLowerCase().indexOf(term));
 return rows;
}
function card(p){
 const im=imageFor(p);
 const fallback=(imageMap[p.category]||{}).src||'assets/product-images/vitamins-minerals.svg';
 const detailUrl=p.detailPath||( 'products/'+encodeURIComponent(p.slug)+'.html');
 return '<article class="catalogue-product-card reveal in-view">'+
  '<a class="catalogue-product-image" href="'+detailUrl+'" aria-label="View '+esc(p.name)+' details">'+
   '<img src="'+esc(im.src)+'" data-fallback="'+esc(fallback)+'" alt="'+esc(im.alt||p.name)+'" loading="lazy" decoding="async">'+
  '</a><div class="catalogue-product-body">'+
   '<div class="catalogue-product-category">'+esc(p.category)+(p.newAddition?' <span class="catalogue-new-tag">New</span>':'')+'</div>'+
   '<h3><a href="'+detailUrl+'">'+esc(p.name)+'</a></h3>'+
   '<p>'+esc(p.description)+'</p>'+
   
   '<div class="catalogue-product-actions"><a class="catalogue-details-link" href="'+detailUrl+'">Product details <span aria-hidden="true">→</span></a><a class="catalogue-enquire-link" href="'+enquiryUrl(p)+'" target="_blank" rel="noopener">Enquire <span aria-hidden="true">↗</span></a></div>'+
  '</div></article>';
}
function render(){
 const rows=filtered();
 const shown=rows.slice(0,visibleCount);
 out.innerHTML=shown.map(p=>card(p)).join('')||'<div class="catalogue-empty"><strong>No matching product found.</strong><p>Try another keyword or category, or send ENFORD the product name and specification for a sourcing review.</p><a class="btn btn-primary" href="contact.html">Send a product enquiry</a></div>';
 meta.innerHTML='<strong>'+rows.length+'</strong> matching products <span>in the catalogue</span>';
 more.hidden=shown.length>=rows.length;
 more.textContent='Show more products ('+(rows.length-shown.length)+' remaining)';
}
[q,category,vertical,sort].forEach(el=>el.addEventListener(el===q?'input':'change',()=>{visibleCount=PAGE_SIZE;render()}));
more.addEventListener('click',()=>{visibleCount+=PAGE_SIZE;render()});
out.addEventListener('error',event=>{
 const img=event.target;
 if(!img||img.tagName!=='IMG'||img.dataset.fallbackApplied)return;
 img.dataset.fallbackApplied='1';
 const fallback=img.dataset.fallback;
 if(fallback&&img.getAttribute('src')!==fallback)img.src=fallback;
 else img.closest('.catalogue-product-image')?.classList.add('image-unavailable');
},true);
Promise.all([fetch('products.json'),fetch('product-images.json')]).then(async ([productsResponse,imagesResponse])=>{
 if(!productsResponse.ok||!imagesResponse.ok)throw Error('Catalogue data unavailable');
 const [data,images]=await Promise.all([productsResponse.json(),imagesResponse.json()]);
 if(!Array.isArray(data)||!images||!images.products)throw Error('Invalid catalogue data');
 allProducts=data;productImageMap=images.products;imageMap=images.categories||{};populateFilters();if(initialCategory)category.value=initialCategory;render();
}).catch(()=>{
 meta.textContent='The product catalogue could not be loaded. Please contact ENFORD for assistance.';
 out.innerHTML='<div class="catalogue-empty"><strong>Catalogue temporarily unavailable.</strong><p>Please contact ENFORD for assistance.</p></div>';
});
})();