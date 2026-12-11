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
   '<div class="enford-footer-bottom"><span>© '+new Date().getFullYear()+' ENFORD Industries Private Limited. All rights reserved.</span><span><a href="'+basePath+'privacy.html">Privacy &amp; Data Protection</a><a href="'+basePath+'privacy.html#rights">Privacy Rights</a><a href="'+basePath+'image-credits.html">Image Credits</a></span></div>'+
  '</div>';
}
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header=document.querySelector('.nav');const onScroll=()=>{if(header)header.classList.toggle('scrolled',window.scrollY>12);const b=document.querySelector('.backtop');if(b)b.classList.toggle('show',window.scrollY>500)};window.addEventListener('scroll',onScroll,{passive:true});onScroll();
const toggle=document.querySelector('header.nav .menu-toggle');
const mobileLinks=document.querySelector('header.nav .navlinks');
const closeMenu=(restoreFocus=false)=>{
 if(!toggle||!mobileLinks)return;
 const wasOpen=mobileLinks.classList.contains('open');
 mobileLinks.classList.remove('open');
 toggle.setAttribute('aria-expanded','false');
 toggle.setAttribute('aria-label','Open navigation');
 toggle.innerHTML='&#9776;';
 if(restoreFocus&&wasOpen)toggle.focus();
};
const openMenu=()=>{
 if(!toggle||!mobileLinks)return;
 mobileLinks.classList.add('open');
 toggle.setAttribute('aria-expanded','true');
 toggle.setAttribute('aria-label','Close navigation');
 toggle.innerHTML='&times;';
 mobileLinks.querySelector('a')?.focus();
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
  if(event.key==='Escape')closeMenu(true);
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
document.querySelectorAll('.wa-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const f=new FormData(form);const lines=['Hello ENFORD Team, I would like to discuss a product / application requirement.','',...Array.from(f.entries()).filter(([k,v])=>k!=='privacy-acknowledgement'&&String(v).trim()).map(([k,v])=>k.replace(/_/g,' ')+': '+String(v).trim()),'','Please let me know the next steps.'];window.open('https://wa.me/917585870505?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener')}));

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


/* Render product-specific ingredient imagery from the central catalogue manifest. */
const productSlug=location.pathname.match(/\/products\/([^/]+)\.html$/)?.[1];
if(productSlug){
  Promise.all([fetch('../products.json'),fetch('../product-images.json')]).then(async ([productsResponse,imagesResponse])=>{
    if(!productsResponse.ok||!imagesResponse.ok)throw Error('Product image data unavailable');
    const [rows,manifest]=await Promise.all([productsResponse.json(),imagesResponse.json()]);
    const product=rows.find(item=>item.slug===productSlug);
    const selected=manifest.products?.[productSlug];
    const fallback=product?manifest.categories?.[product.category]:null;
    const column=document.querySelector('main .section .wrap.split>div:first-child');
    if(!selected||!column||column.querySelector('.product-detail-visual'))return;
    const figure=document.createElement('figure');
    figure.className='product-detail-visual';
    const img=document.createElement('img');
    const assetPath=src=>src.startsWith('assets/')?'../'+src:src;
    img.src=assetPath(selected.src);
    img.alt=selected.alt||product?.name||productSlug;
    img.loading='lazy';
    img.decoding='async';
    img.addEventListener('error',()=>{
      if(fallback&&img.dataset.fallbackApplied!=='1'){
        img.dataset.fallbackApplied='1';
        img.src=assetPath(fallback.src);
        img.alt=fallback.alt||product?.category||productSlug;
      }else{
        figure.remove();
      }
    });
    figure.append(img);
    column.prepend(figure);
  }).catch(()=>{});
}

})();
/* Liro-inspired motion system for secondary pages, content sections and catalogue.
   The homepage hero, molecular canvas and first-viewport composition are excluded. */
(()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const pageHero=document.querySelector('.page-hero,.division-hero,.catalogue-hero,.presence-hero');
 const progress=document.createElement('div');
 progress.className='motion-progress';
 progress.setAttribute('aria-hidden','true');
 progress.innerHTML='<span></span>';
 document.body.append(progress);
 const progressFill=progress.firstElementChild;
 let scrollTick=false;
 const updateProgress=()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const pct=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
  progressFill.style.transform='scaleX('+pct+')';
  scrollTick=false;
 };
 const onScroll=()=>{if(!scrollTick){requestAnimationFrame(updateProgress);scrollTick=true;}};
 window.addEventListener('scroll',onScroll,{passive:true});
 window.addEventListener('resize',updateProgress,{passive:true});
 updateProgress();

 const pageIntro=[];
 if(pageHero){
  const nodes=pageHero.querySelectorAll('.breadcrumbs,.eyebrow,h1,.intro,.lead,.actions,.catalogue-hero-stats');
  nodes.forEach((el,i)=>{
   el.classList.add('motion-page-intro');
   el.style.transitionDelay=(i*85)+'ms';
   pageIntro.push(el);
  });
 }
 const selectors=[
  '.section-head',
  '.catalogue-toolbar-heading',
  '.home-positioning-image',
  '.home-positioning-copy',
  '.home-industry-grid > a',
  '.home-value-list > div',
  '.home-process-card',
  '.home-development-copy',
  '.home-development-image',
  '.home-division-card',
  '.division-hub-card',
  '.division-product-card',
  '.division-category-links',
  '.usecase-tile',
  '.photo-card',
  '.application-image-card',
  '.application-service-card',
  '.consult-card',
  '.service-card',
  '.consultancy-band',
  '.steps .step',
  '.tile',
  '.product-card',
  '.product-detail-visual',
  '.presence-map-card',
  '.office-panel',
  '.presence-side > *',
  '.catalogue-filter-panel',
  '.catalogue-download-panel',
  '.catalogue-product-grid > *',
  '.division-product-grid > *',
  '.division-hub-grid > *',
  '.home-division-grid > *',
  '.home-industry-grid > *',
  '.home-process-grid > *',
  '.grid > *',
  '.grid-2 > *',
  '.service-grid > *'
 ];
 const seen=new WeakSet();
 let observer=null;
 const motionContainers=document.querySelectorAll('.catalogue-product-grid,.catalogue-grid,.product-grid,.division-product-grid,.division-hub-grid,.home-division-grid,.home-industry-grid,.home-process-grid,.grid,.grid-2,.service-grid');
 const observe=(el,delay)=>{
  if(!el||seen.has(el)||el.classList.contains('reveal')||el.closest('.hero.home-hero'))return;
  seen.add(el);
  el.classList.add('motion-reveal');
  if(el.matches('.division-hub-card,.application-image-card,.application-service-card,.home-division-card,.home-industry-grid > a,.home-process-card,.service-card,.division-product-card,.product-card,.tile')){
   el.classList.add('motion-card');
  }
  el.style.setProperty('--motion-delay',(delay||0)+'ms');
  if(reduced||!observer){el.classList.add('motion-in');return;}
  observer.observe(el);
 };
 if(!reduced&&'IntersectionObserver'in window){
  observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('motion-in');observer.unobserve(entry.target);}
   });
  },{threshold:.12,rootMargin:'0px 0px -45px 0px'});
 }
 pageIntro.forEach(el=>observe(el,0));
 const allTargets=[...new Set(selectors.flatMap(s=>Array.from(document.querySelectorAll(s))))];
 const perParent=new Map();
 allTargets.forEach(el=>{
  const parent=el.parentElement;
  const n=perParent.get(parent)||0;
  perParent.set(parent,n+1);
  observe(el,Math.min(n,6)*70);
 });
 motionContainers.forEach(container=>{
  if(!('MutationObserver'in window))return;
  const mo=new MutationObserver(records=>{
   records.forEach(record=>record.addedNodes.forEach(node=>{
    if(node.nodeType!==1)return;
    const children=[node,...node.querySelectorAll('*')];
    children.forEach((el,i)=>{
     if(el.matches(selectors.join(',')))observe(el,Math.min(i,5)*55);
    });
   }));
  });
  mo.observe(container,{childList:true,subtree:true});
 });
})();
