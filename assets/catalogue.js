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
const legacyGroups={
 food:"food-functional",foodfunctional:"food-functional",
 branded:"branded-blends",blended:"branded-blends",
 nutrition:"nutraceutical-pharmaceutical",pharma:"nutraceutical-pharmaceutical",
 industrial:"specialty-industrial",materials:"specialty-industrial",metal:"specialty-industrial",
 polymer:"specialty-industrial",construction:"specialty-industrial",glass:"specialty-industrial",
 agriculture:"specialty-industrial",oleo:"specialty-industrial",
 water:"water-wastewater",
 homecare:"housekeeping-cleaning",cleaning:"housekeeping-cleaning",
 custom:"branded-blends",animal:"branded-blends"
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enquiryUrl=p=>'https://wa.me/917585870505?text='+encodeURIComponent('Hello ENFORD Team, I would like to enquire about '+p.name+'.');
const params=new URLSearchParams(location.search);
if(params.get('q'))q.value=params.get('q');
const initialCategory=params.get('category')||'';
const initialGroup=params.get('group')||'';
const groupAliases={polymer:'materials',homecare:'industrial',construction:'materials'};
const resolvedGroup=legacyGroups[initialGroup.toLowerCase()]||initialGroup;
if(resolvedGroup)vertical.value=resolvedGroup;
function populateFilters(){
 category.innerHTML='<option value="">All categories</option>';
 [...new Set(allProducts.filter(p=>!vertical.value||p.businessAreaSlug===vertical.value).map(p=>p.category))].sort((a,b)=>a.localeCompare(b)).forEach(name=>{
  const option=document.createElement('option');option.value=name;option.textContent=name;category.append(option);
 });
}
function filtered(){
 const term=q.value.trim().toLocaleLowerCase();
 const cat=category.value;
 let rows=allProducts.filter(p=>(!cat||p.category===cat)&&(!vertical.value||p.businessAreaSlug===vertical.value)&&(!term||(p.name+' '+p.category+' '+p.businessArea+' '+p.description+' '+(p.applications||[]).join(' ')+' '+(p.specifications||[]).join(' ')).toLocaleLowerCase().includes(term)));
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
   '<div class="catalogue-product-area">'+esc(p.businessArea||'ENFORD product portfolio')+'</div>'+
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
[q,category,sort].forEach(el=>el.addEventListener(el===q?'input':'change',()=>{visibleCount=PAGE_SIZE;render()}));
vertical.addEventListener('change',()=>{visibleCount=PAGE_SIZE;populateFilters();render()});
more.addEventListener('click',()=>{visibleCount+=PAGE_SIZE;render()});
out.addEventListener('error',event=>{
 const img=event.target;
 if(!img||img.tagName!=='IMG'||img.dataset.fallbackApplied)return;
 img.dataset.fallbackApplied='1';
 const fallback=img.dataset.fallback;
 if(fallback&&img.getAttribute('src')!==fallback)img.src=fallback;
 else img.closest('.catalogue-product-image')?.classList.add('image-unavailable');
},true);
Promise.all([fetch('products.json'),fetch('product-images.json?v=20261216-product-visuals-1', {cache:'no-store'})]).then(async ([productsResponse,imagesResponse])=>{
 if(!productsResponse.ok||!imagesResponse.ok)throw Error('Catalogue data unavailable');
 const [data,images]=await Promise.all([productsResponse.json(),imagesResponse.json()]);
 if(!Array.isArray(data)||!images||!images.products)throw Error('Invalid catalogue data');
 allProducts=data;productImageMap=images.products;imageMap=images.categories||{};populateFilters();if(initialCategory)category.value=initialCategory;render();
}).catch(()=>{
 meta.textContent='The product catalogue could not be loaded. Please contact ENFORD for assistance.';
 out.innerHTML='<div class="catalogue-empty"><strong>Catalogue temporarily unavailable.</strong><p>Please contact ENFORD for assistance.</p></div>';
});
})();