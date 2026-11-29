(()=>{'use strict';
const basePath=location.pathname.split('/').filter(Boolean).length>1?'../':'';
const pathName=location.pathname.split('/').filter(Boolean).pop()||'index.html';
const siteNav=[
 ['The Group','group.html'],
 ['Businesses','businesses.html'],
 ['Products','catalogue.html'],
 ['Applications','applications.html'],
 ['Consultancy','consultancy.html'],
 ['Contact','contact.html'],
 ['Locations','locations.html']
];
const headerShell=document.querySelector('header.nav');
if(headerShell){
 headerShell.classList.remove('wrap');
 headerShell.innerHTML=
  '<a class="brandlock" href="'+basePath+'index.html" aria-label="ENFORD Group home"><img class="logo" src="'+basePath+'brand/enford-logo.svg" alt="ENFORD"></a>'+
  '<nav class="navlinks" id="primary-navigation" aria-label="Main navigation">'+siteNav.map(([label,file])=>'<a href="'+basePath+file+'"'+(pathName===file?' class="active"':'')+'>'+label+'</a>').join('')+'</nav>'+
  '<a class="btn btn-primary" href="'+basePath+'contact.html">Discuss a Requirement</a>'+
  '<button class="menu-toggle" type="button" aria-label="Open navigation" aria-controls="primary-navigation" aria-expanded="false">☰</button>';
}
const siteFooter=document.querySelector('footer');
if(siteFooter){
 siteFooter.className='footer enford-footer';
 siteFooter.innerHTML=
  '<div class="wrap">'+
   '<div class="enford-footer-brand"><a href="'+basePath+'index.html" aria-label="ENFORD home"><img class="logo" src="'+basePath+'brand/enford-logo.svg" alt="ENFORD"></a><p>Ingredients, specialty chemicals and industrial materials for manufacturing businesses.</p></div>'+
   '<div class="enford-footer-column"><strong>Explore</strong><a href="'+basePath+'group.html">The Group</a><a href="'+basePath+'businesses.html">Business Divisions</a><a href="'+basePath+'catalogue.html">Product Catalogue</a><a href="'+basePath+'industries.html">Industries</a></div>'+
   '<div class="enford-footer-column"><strong>Services</strong><a href="'+basePath+'applications.html">Application Support</a><a href="'+basePath+'consultancy.html">Consultancy</a><a href="'+basePath+'locations.html">Locations</a><a href="'+basePath+'contact.html">Contact ENFORD</a></div>'+
   '<div class="enford-footer-column enford-footer-contact"><strong>Contact</strong><a href="tel:+917585870505">+91 75858 70505</a><a href="mailto:contact@enfordindustries.com">contact@enfordindustries.com</a><a href="https://wa.me/917585870505" target="_blank" rel="noopener">WhatsApp ENFORD</a></div>'+
   '<div class="enford-footer-bottom"><span>© '+new Date().getFullYear()+' ENFORD Industries Private Limited. All rights reserved.</span><span><a href="'+basePath+'privacy.html">Privacy Notice</a><a href="'+basePath+'image-credits.html">Image Credits</a></span></div>'+
  '</div>';
}
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header=document.querySelector('.nav');const onScroll=()=>{if(header)header.classList.toggle('scrolled',window.scrollY>12);const b=document.querySelector('.backtop');if(b)b.classList.toggle('show',window.scrollY>500)};window.addEventListener('scroll',onScroll,{passive:true});onScroll();
const toggle=document.querySelector('header.nav .menu-toggle');
const mobileLinks=document.querySelector('header.nav .navlinks');
const closeMenu=()=>{
 if(!toggle||!mobileLinks)return;
 mobileLinks.classList.remove('open');
 toggle.setAttribute('aria-expanded','false');
 toggle.setAttribute('aria-label','Open navigation');
 toggle.innerHTML='&#9776;';
};
const openMenu=()=>{
 if(!toggle||!mobileLinks)return;
 mobileLinks.classList.add('open');
 toggle.setAttribute('aria-expanded','true');
 toggle.setAttribute('aria-label','Close navigation');
 toggle.innerHTML='&times;';
};
if(toggle&&mobileLinks){
 toggle.addEventListener('click',()=>{
  mobileLinks.classList.contains('open')?closeMenu():openMenu();
 });
 mobileLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
 document.addEventListener('click',event=>{
  if(!headerShell?.contains(event.target))closeMenu();
 });
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape')closeMenu();
 });
 window.addEventListener('resize',()=>{
  if(window.innerWidth>1050)closeMenu();
 },{passive:true});
}
if(!reduced&&'IntersectionObserver'in window){document.documentElement.classList.add('enford-motion-ready');const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');obs.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});document.querySelectorAll('.reveal').forEach(el=>obs.observe(el))}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in-view'));
document.querySelectorAll('.js-year').forEach(el=>el.textContent=new Date().getFullYear());
let back=document.querySelector('.backtop');if(!back){back=document.createElement('button');back.className='backtop';back.type='button';back.setAttribute('aria-label','Back to top');back.textContent='↑';document.body.append(back)}back.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduced?'auto':'smooth'}));
if(!document.querySelector('.whatsapp-float')){const wa=document.createElement('a');wa.className='whatsapp-float';wa.href='https://wa.me/917585870505?text=Hello%20ENFORD%20Team%2C%20I%20would%20like%20to%20discuss%20a%20product%20or%20application%20requirement.';wa.target='_blank';wa.rel='noopener';wa.setAttribute('aria-label','Chat with ENFORD on WhatsApp');wa.innerHTML='<svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.4 23.5l5.9-1.5A11.8 11.8 0 0 0 20.5 3.5Zm-8.4 17a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.5.9.9-3.4-.2-.4a9.8 9.8 0 1 1 8.2 4.5Zm5.4-7.3c-.3-.2-1.7-.9-2-.9-.2-.1-.4-.2-.6.2-.2.3-.7.9-.8 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 2-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.3-.6-.4Z"/></svg>';document.body.append(wa)}
const hs=document.getElementById('home-search'),hb=document.getElementById('home-search-btn');if(hs&&hb){const go=()=>{const v=hs.value.trim();if(v)location.href='catalogue.html?q='+encodeURIComponent(v);else location.href='catalogue.html'};hb.addEventListener('click',go);hs.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}})}
const enquiryType=document.getElementById('type');const presetType=new URLSearchParams(location.search).get('type');const typeMap={'food-consultancy':'Food consultancy','industrial-consultancy':'Industrial consultancy','application-support':'Application support','custom-formulation':'Custom formulation'};if(enquiryType&&typeMap[presetType])enquiryType.value=typeMap[presetType];
document.querySelectorAll('.wa-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const f=new FormData(form);const lines=['Hello ENFORD Team, I would like to discuss a product / application requirement.','',...Array.from(f.entries()).filter(([k,v])=>String(v).trim()).map(([k,v])=>k.replace(/_/g,' ')+': '+v),'','Please let me know the next steps.'];window.open('https://wa.me/917585870505?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener')}));

// Legacy product and category pages are routed to the main Consultancy page.
document.querySelectorAll('a[href*="consultancy-network.html"]').forEach(a=>{
  const old=a.getAttribute('href')||'';
  a.setAttribute('href',old.startsWith('../')?'../consultancy.html':'consultancy.html');
  if(/specialist|directory|ecosystem/i.test(a.textContent))a.textContent='Consultancy';
});
// Keep the photo credits in one place, while making the page reachable from older catalogue templates.
document.querySelectorAll('.footlinks').forEach(nav=>{
  if(!nav.querySelector('a[href*="image-credits.html"]')){
    const a=document.createElement('a');
    a.href=(location.pathname.includes('/products/')||location.pathname.includes('/categories/'))?'../image-credits.html':'image-credits.html';
    a.textContent='Image Credits';
    nav.append(a);
  }
});
// Keep product and category pages focused on the products, not internal stock disclaimers.
if(!/image-credits\.html$/i.test(location.pathname)){
  const caveat=/current stock|limited stock|availability|supplier appointment|in-house manufacture|enquiry directory|product listings are subject to|guaranteed availability|confirmed individually|confirmed per requirement|confirmed per enquiry/i;
  document.querySelectorAll('.notice,.catalogue-disclaimer,.product-disclaimer').forEach(el=>{
    if(caveat.test(el.textContent||''))el.remove();
  });
  document.querySelectorAll('small').forEach(el=>{
    if(/product listings are subject to.*availability|availability confirmation/i.test(el.textContent||''))el.remove();
  });
}

// Make product enquiry links direct and uncomplicated.
document.querySelectorAll('a[href*="wa.me"]').forEach(link=>{
  try{
    const url=new URL(link.href);
    const message=url.searchParams.get('text')||'';
    const product=message.match(/I would like to enquire about ([^\\n.]+)/i);
    if(product){
      url.searchParams.set('text','Hello ENFORD Team, I would like to enquire about '+product[1]+'.');
      link.href=url.toString();
    }else if(/subject to specification and availability|grade \/ specification|required documentation/i.test(message)){
      url.searchParams.set('text','Hello ENFORD Team, I would like to discuss a product requirement.');
      link.href=url.toString();
    }
  }catch(e){}
});


/* Add a relevant product visual to static product-detail pages. */
const productSlug=location.pathname.match(/\/products\/([^/]+)\.html$/)?.[1];
if(productSlug){
  const productImages={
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
  const categoryImages={
  "Proteins & Dairy Ingredients": {
    "src": "https://images.pexels.com/photos/32936318/pexels-photo-32936318.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Cheese curds and dairy production"
  },
  "Plant Proteins": {
    "src": "https://images.pexels.com/photos/15120889/pexels-photo-15120889.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Unbranded protein powder being measured"
  },
  "Hydrocolloids & Stabilizers": {
    "src": "https://images.pexels.com/photos/5947523/pexels-photo-5947523.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Fine food powder and baking ingredients"
  },
  "Starches & Fibres": {
    "src": "https://images.pexels.com/photos/5947523/pexels-photo-5947523.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Flour and starch ingredients"
  },
  "Sweeteners & Carbohydrates": {
    "src": "https://images.pexels.com/photos/5947523/pexels-photo-5947523.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Powdered food ingredient close-up"
  },
  "Food Acids, Salts & Preservatives": {
    "src": "https://images.pexels.com/photos/15120889/pexels-photo-15120889.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Fine powdered ingredient"
  },
  "Emulsifiers": {
    "src": "https://images.pexels.com/photos/3735769/pexels-photo-3735769.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Laboratory formulation and ingredient handling"
  },
  "Vitamins & Minerals": {
    "src": "assets/product-images/vitamins-minerals.svg",
    "alt": "Vitamin and mineral ingredient powders with molecular structures"
  },
  "Premixes & Nutraceutical Ingredients": {
    "src": "assets/product-images/vitamin-mineral-premix.svg",
    "alt": "Fine vitamin and mineral premix powder with micronutrient granules"
  },
  "Enzymes & Processing Aids": {
    "src": "https://images.pexels.com/photos/3735769/pexels-photo-3735769.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Laboratory formulation work"
  },
  "Bakery & Food Processing": {
    "src": "https://images.pexels.com/photos/6291408/pexels-photo-6291408.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Bakery dough production line"
  },
  "Oils, Fats & Bakery": {
    "src": "https://images.pexels.com/photos/31275834/pexels-photo-31275834.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Golden oils in unbranded glass bottles"
  },
  "Industrial Chemicals": {
    "src": "https://images.pexels.com/photos/7598915/pexels-photo-7598915.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Stainless steel industrial process tank"
  },
  "Water & Wastewater Treatment": {
    "src": "https://images.pexels.com/photos/20309517/pexels-photo-20309517.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial wastewater treatment tanks"
  },
  "Metal Treatment & Surface Finishing": {
    "src": "https://images.pexels.com/photos/33514501/pexels-photo-33514501.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial metalworking equipment"
  },
  "Aluminium, Foundry & Casting": {
    "src": "https://images.pexels.com/photos/33514501/pexels-photo-33514501.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial metal processing"
  },
  "Polymers, Resins & Plastics": {
    "src": "https://images.pexels.com/photos/14745095/pexels-photo-14745095.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Close-up of polymer granules"
  },
  "Paints, Coatings & Construction": {
    "src": "https://images.pexels.com/photos/29842696/pexels-photo-29842696.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial manufacturing and pipework"
  },
  "Home Care & Institutional Cleaning": {
    "src": "https://images.pexels.com/photos/7598915/pexels-photo-7598915.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial chemical process equipment"
  },
  "Textile & Leather Chemicals": {
    "src": "https://images.pexels.com/photos/8246480/pexels-photo-8246480.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial textile yarn production line"
  },
  "Paper, Pulp & Process Chemicals": {
    "src": "https://images.pexels.com/photos/7598915/pexels-photo-7598915.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial process vessels and pipework"
  },
  "Rubber & Elastomer Chemicals": {
    "src": "https://images.pexels.com/photos/14745095/pexels-photo-14745095.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial polymer and elastomer granules"
  },
  "Lubricants & Metalworking Fluids": {
    "src": "https://images.pexels.com/photos/33514501/pexels-photo-33514501.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Metalworking process equipment"
  },
  "Mining & Mineral Processing": {
    "src": "https://images.pexels.com/photos/29842696/pexels-photo-29842696.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Heavy industrial material processing"
  },
  "Minerals, Fillers & Extenders": {
    "src": "https://images.pexels.com/photos/14745095/pexels-photo-14745095.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial granules and raw materials"
  },
  "Personal Care & Cosmetic Ingredients": {
    "src": "https://images.pexels.com/photos/3735769/pexels-photo-3735769.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Laboratory formulation work"
  },
  "Construction & Industrial Additives": {
    "src": "https://images.pexels.com/photos/29842696/pexels-photo-29842696.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial materials production"
  },
  "Oilfield & Drilling Chemicals": {
    "src": "https://images.pexels.com/photos/7598915/pexels-photo-7598915.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Industrial process plant and tanks"
  },
  "Adhesives & Sealants": {
    "src": "https://images.pexels.com/photos/3735769/pexels-photo-3735769.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Laboratory formulation sample"
  },
  "Colours, Flavours & Extracts": {
    "src": "https://images.pexels.com/photos/5947523/pexels-photo-5947523.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Powdered food ingredient preparation"
  },
  "Customized Solutions": {
    "src": "https://images.pexels.com/photos/3735769/pexels-photo-3735769.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Laboratory formulation work"
  },
  "Animal Nutrition": {
    "src": "https://images.pexels.com/photos/12928245/pexels-photo-12928245.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Animal feed pellets in a bowl"
  },
  "Glass & Ceramics": {
    "src": "https://images.pexels.com/photos/34667373/pexels-photo-34667373.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Glass manufacturing workshop with active furnace"
  },
  "Soap & Oleochemicals": {
    "src": "https://images.pexels.com/photos/8298499/pexels-photo-8298499.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Soap products and raw material textures"
  },
  "Pharmaceutical Excipients": {
    "src": "https://images.pexels.com/photos/3735769/pexels-photo-3735769.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Laboratory sample preparation for pharmaceutical formulations"
  },
  "Fruit Pulp & Purees": {"src":"https://images.pexels.com/photos/12132222/pexels-photo-12132222.jpeg?auto=compress&cs=tinysrgb&w=900","alt":"Fresh fruit ingredients for pulp and puree processing"},
  "Fruit Powders": {"src":"https://images.pexels.com/photos/5947523/pexels-photo-5947523.jpeg?auto=compress&cs=tinysrgb&w=900","alt":"Fine fruit and food ingredient powders"},
  "Fruit Pulp & Purees": {"src":"https://images.pexels.com/photos/12132222/pexels-photo-12132222.jpeg?auto=compress&cs=tinysrgb&w=900","alt":"Fresh fruit ingredients for pulp and puree processing"},
  "Fruit Concentrates": {"src":"https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=900","alt":"Fresh fruit juice and concentrate ingredients"},
  "Fruit Powders": {"src":"https://images.pexels.com/photos/5947523/pexels-photo-5947523.jpeg?auto=compress&cs=tinysrgb&w=900","alt":"Fine fruit and food ingredient powders"},
  "Cafe & Beverage Ingredients": {"src":"https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=900","alt":"Cafe beverage ingredients and iced drinks"},
  "Agricultural & Fertilizer Inputs": {
    "src": "https://images.pexels.com/photos/3067707/pexels-photo-3067707.jpeg?auto=compress&cs=tinysrgb&w=900",
    "alt": "Green plant leaves and agricultural crop material"
  }
};
  fetch('../products.json').then(r=>{if(!r.ok)throw Error('Catalogue unavailable');return r.json()}).then(rows=>{
    const product=rows.find(item=>item.slug===productSlug);
    if(!product)return;
    const selected=productImages[productSlug]||categoryImages[product.category];
    const column=document.querySelector('main .section .wrap.split>div:first-child');
    if(!selected||!column||column.querySelector('.product-detail-visual'))return;
    const figure=document.createElement('figure');
    figure.className='product-detail-visual';
    const img=document.createElement('img');
    img.src=selected.src.startsWith('assets/')?'../'+selected.src:selected.src;
    img.alt=selected.alt||product.name;
    img.loading='lazy';
    img.decoding='async';
    img.addEventListener('error',()=>figure.remove(),{once:true});
    figure.append(img);
    column.prepend(figure);
  }).catch(()=>{});
}

})();