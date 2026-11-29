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
const productImageMap={
  "vitamin-c-ascorbic-acid": {
    "src": "assets/product-images/vitamin-c-ascorbic-acid.svg",
    "alt": "White crystalline ascorbic acid powder with orange and molecular structure motif"
  },
  "whey-protein-concentrate-wpc": {
    "src": "assets/product-images/whey-protein-concentrate-wpc.webp",
    "alt": "AI-generated whey protein powder and scoop"
  },
  "whey-protein-isolate-wpi": {
    "src": "assets/product-images/whey-protein-isolate-wpi.webp",
    "alt": "AI-generated whey protein isolate in a spoon"
  },
  "milk-protein-concentrate-mpc": {
    "src": "assets/product-images/milk-protein-concentrate-mpc.webp",
    "alt": "AI-generated milk protein concentrate powder"
  },
  "milk-protein-isolate-mpi": {
    "src": "assets/product-images/milk-protein-isolate-mpi.webp",
    "alt": "AI-generated milk protein powder"
  },
  "sodium-caseinate": {
    "src": "assets/product-images/sodium-caseinate.webp",
    "alt": "AI-generated sodium caseinate powder"
  },
  "skimmed-milk-powder": {
    "src": "assets/product-images/skimmed-milk-powder.webp",
    "alt": "AI-generated skimmed milk powder"
  },
  "whole-milk-powder": {
    "src": "assets/product-images/whole-milk-powder.webp",
    "alt": "AI-generated whole milk powder"
  },
  "lactose": {
    "src": "assets/product-images/lactose.webp",
    "alt": "AI-generated lactose crystals"
  },
  "soy-protein-isolate": {
    "src": "assets/product-images/soy-protein-isolate.webp",
    "alt": "AI-generated soy protein ingredient"
  },
  "pea-protein": {
    "src": "assets/product-images/pea-protein.webp",
    "alt": "AI-generated pea protein ingredient"
  },
  "xanthan-gum": {
    "src": "assets/product-images/xanthan-gum.webp",
    "alt": "AI-generated xanthan gum powder"
  },
  "guar-gum": {
    "src": "assets/product-images/guar-gum.webp",
    "alt": "AI-generated guar gum powder and guar pods"
  },
  "carrageenan": {
    "src": "assets/product-images/carrageenan.webp",
    "alt": "AI-generated carrageenan seaweed ingredient"
  },
  "locust-bean-gum": {
    "src": "assets/product-images/locust-bean-gum.webp",
    "alt": "AI-generated locust bean gum ingredient"
  },
  "gellan-gum": {
    "src": "assets/product-images/gellan-gum.webp",
    "alt": "AI-generated gellan gum gel ingredient"
  },
  "pectin": {
    "src": "assets/product-images/pectin.webp",
    "alt": "AI-generated pectin and apples"
  },
  "carboxymethyl-cellulose-cmc": {
    "src": "https://images.pexels.com/photos/6088886/pexels-photo-6088886.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Dry food powders in a glass bowl"
  },
  "modified-starch": {
    "src": "https://images.pexels.com/photos/6287221/pexels-photo-6287221.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Fine flour being sifted into a bowl"
  },
  "native-tapioca-starch": {
    "src": "https://images.pexels.com/photos/7235925/pexels-photo-7235925.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Flour and water mixed in a bowl"
  },
  "maltodextrin": {
    "src": "https://images.pexels.com/photos/6088870/pexels-photo-6088870.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Baking ingredients arranged in glass bowls"
  },
  "dextrose-monohydrate": {
    "src": "https://images.pexels.com/photos/37105770/pexels-photo-37105770.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "White sugar crystals on a spoon"
  },
  "sorbitol": {
    "src": "https://images.pexels.com/photos/40632004/pexels-photo-40632004.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Macro photograph of crystalline sugar"
  },
  "erythritol": {
    "src": "https://images.pexels.com/photos/5988340/pexels-photo-5988340.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Close-up of white sugar crystals"
  },
  "stevia-extract": {
    "src": "https://images.pexels.com/photos/3067707/pexels-photo-3067707.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Fresh green herbal leaves"
  },
  "citric-acid": {
    "src": "https://images.pexels.com/photos/12132222/pexels-photo-12132222.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Close-up of sliced citrus fruits"
  },
  "lactic-acid": {
    "src": "https://images.pexels.com/photos/15239070/pexels-photo-15239070.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Creamy dairy mixture in a bowl"
  },
  "sodium-benzoate": {
    "src": "https://images.pexels.com/photos/8980448/pexels-photo-8980448.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Powdered food ingredients with a spoon"
  },
  "potassium-sorbate": {
    "src": "https://images.pexels.com/photos/5078584/pexels-photo-5078584.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Powdered ingredients arranged in spoons"
  },
  "lecithin": {
    "src": "https://images.pexels.com/photos/4518617/pexels-photo-4518617.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Soybeans and soy milk on a clean surface"
  },
  "mono-and-diglycerides": {
    "src": "https://images.pexels.com/photos/31275834/pexels-photo-31275834.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Golden vegetable oils in clear bottles"
  },
  "datem": {
    "src": "https://images.pexels.com/photos/37290074/pexels-photo-37290074.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Fresh bread and bakery production"
  },
  "choline-chloride": {
    "src": "https://images.pexels.com/photos/7782871/pexels-photo-7782871.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Animal feed and grain ingredients being scooped"
  },
  "dl-methionine": {
    "src": "https://images.pexels.com/photos/10201570/pexels-photo-10201570.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Close-up of barley grains"
  },
  "l-lysine-hcl": {
    "src": "https://images.pexels.com/photos/11768113/pexels-photo-11768113.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Assorted beans and legumes on a wooden spoon"
  },
  "l-threonine": {
    "src": "https://images.pexels.com/photos/33971787/pexels-photo-33971787.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Mixed feed seeds including corn and millet"
  },
  "feed-vitamin-mineral-premix": {
    "src": "https://images.pexels.com/photos/12627160/pexels-photo-12627160.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Assorted powdered seasonings and seeds"
  },
  "dicalcium-phosphate-dcp": {
    "src": "https://images.pexels.com/photos/7420883/pexels-photo-7420883.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Close-up of sesame seeds"
  },
  "sodium-sulphate-anhydrous": {
    "src": "https://images.pexels.com/photos/34667373/pexels-photo-34667373.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Glass blowing workshop and furnace"
  },
  "borax-pentahydrate": {
    "src": "https://images.pexels.com/photos/36423798/pexels-photo-36423798.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial glass blowing process"
  },
  "feldspar-powder": {
    "src": "https://images.pexels.com/photos/7519892/pexels-photo-7519892.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Glassblowing burner in a workshop"
  },
  "soap-noodles": {
    "src": "https://images.pexels.com/photos/17571841/pexels-photo-17571841.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Soap products and raw-material packaging"
  },
  "ferric-chloride": {
    "src": "https://images.pexels.com/photos/5532839/pexels-photo-5532839.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Stainless industrial tank and process hose"
  },
  "polyamine-coagulant": {
    "src": "https://images.pexels.com/photos/25858432/pexels-photo-25858432.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Stainless steel fermentation and process tank"
  },
  "pvc-processing-aid": {
    "src": "https://images.pexels.com/photos/8940464/pexels-photo-8940464.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Stainless industrial pipe and pressure gauge"
  },
  "drilling-grade-barite": {
    "src": "https://images.pexels.com/photos/257770/pexels-photo-257770.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial machinery and steel pipework"
  },
  "oilfield-demulsifier": {
    "src": "https://images.pexels.com/photos/5411674/pexels-photo-5411674.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Large industrial refinery storage tanks"
  },
  "paper-retention-aids": {
    "src": "https://images.pexels.com/photos/25300276/pexels-photo-25300276.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Close-up of rolled paper material"
  },
  "paper-sizing-agents": {
    "src": "https://images.pexels.com/photos/3729179/pexels-photo-3729179.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Rolls of craft paper in a paper goods workshop"
  },
  "textile-levelling-agents": {
    "src": "https://images.pexels.com/photos/31335997/pexels-photo-31335997.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Fabric processing on a textile factory line"
  },
  "dye-fixing-agent": {
    "src": "https://images.pexels.com/photos/8246486/pexels-photo-8246486.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial textile spinning and fabric machinery"
  }
};
// Use the product-specific image where one exists; otherwise keep the product in its own category visual family.
// Never substitute an unrelated image just to make every catalogue card look different.
const imageFor=p=>{
 const specific=productImageMap[p.slug];
 if(specific)return specific;
 return imageMap[p.category]||imageMap['Industrial Chemicals'];
};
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
 let rows=allProducts.filter(p=>(!cat||p.category===cat)&&(!rule||rule.test(p.category))&&(!term||(p.name+' '+p.category+' '+p.description).toLocaleLowerCase().includes(term)));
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
   '<div class="catalogue-product-category">'+esc(p.category)+'</div>'+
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