(()=>{'use strict';
const $=id=>document.getElementById(id);const industry=$('finder-industry'),application=$('finder-application'),search=$('finder-search'),grid=$('finder-grid'),count=$('finder-count'),chips=$('finder-chips'),heading=$('finder-heading');let products=[];
const rules={
 food:{terms:['food','bakery','dairy','beverage','texture','starch','gum','protein','sweetener','cocoa','fibre','pectin','emulsifier','preservative','flavour','oil']},
 nutrition:{terms:['vitamin','mineral','protein','premix','nutraceutical','amino','nutrition','fortification']},
 pharma:{terms:['pharma','pharmaceutical','vitamin','mineral','excipient','cellulose','lactose']},
 water:{terms:['water','wastewater','treatment','filtration','coagulant','flocculant','antiscalant','biocide','membrane']},
 polymer:{terms:['polymer','pvc','resin','plastic','plasticizer','stabilizer','lubricant','coating','adhesive']},
 metal:{terms:['metal','foundry','pickling','phosphating','passivation','surface','corrosion','cleaning']},
 industrial:{terms:['industrial','process','surfactant','cleaning','chemical','solvent','lubricant','drilling','polymer']}
};
const appTerms={
 stabilise:['stabil','thicken','viscos','gum','hydrocolloid','emulsif','suspend','pectin','cellulose','xanthan','guar','carrageenan','gellan'],
 protein:['protein','amino','vitamin','mineral','premix','fortif','nutri'],
 bakery:['bakery','dough','bread','flour','wheat','starch','fibre','gluten','enzyme','gum'],
 dairy:['dairy','milk','whey','casein','lactose','ice cream','dessert','beverage','cocoa'],
 preservation:['shelf','preserv','antioxid','acid','sorbate','benzoate'],
 'water-treatment':['water','wastewater','treatment','coagulant','flocculant','antiscalant','biocide','membrane'],
 cleaning:['clean','surfactant','detergent','foam','solvent','degreas'],
 'polymer-app':['polymer','pvc','resin','plastic','plasticizer','stabilizer','lubricant','coating'],
 surface:['metal','foundry','pickling','phosphat','passivat','surface','corrosion'],
 custom:['blend','premix','custom','formulation','stabilizer system']
};
const norm=s=>(s||'').toLowerCase();
function matches(p){const hay=norm([p.name,p.category,p.description].join(' '));const q=norm(search.value).trim();if(q&&!hay.includes(q))return false;const it=industry.value;if(it){const terms=rules[it]?.terms||[];if(!terms.some(t=>hay.includes(t)))return false;}const at=application.value;if(at){const terms=appTerms[at]||[];if(!terms.some(t=>hay.includes(t)))return false;}return true;}
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(){const found=products.filter(matches);count.textContent=found.length+' matching '+(found.length===1?'listing':'listings');heading.textContent=industry.value||application.value||search.value?'Relevant products to explore':'Explore the product range';chips.innerHTML=[industry.options[industry.selectedIndex]?.text,application.options[application.selectedIndex]?.text,search.value.trim()].filter((v,i)=>v&&((i===0&&industry.value)||(i===1&&application.value)||(i===2&&search.value.trim()))).map(v=>'<span class="finder-chip">'+esc(v)+'</span>').join('');if(!found.length){grid.innerHTML='<div class="finder-empty">No direct keyword matches found. Try a broader application or <a href="contact.html">send ENFORD your requirement</a>.</div>';return;}grid.innerHTML=found.slice(0,60).map(p=>'<article class="finder-card"><span class="finder-category">'+esc(p.category)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.description)+'</p><div class="finder-card-bottom"><a href="product/'+encodeURIComponent(p.slug)+'.html">View product ↗</a><span class="finder-status">Sourcing enquiry</span></div></article>').join('');}
async function init(){try{const res=await fetch('products.json',{cache:'no-cache'});if(!res.ok)throw new Error('Directory unavailable');products=await res.json();count.textContent=products.length+' products indexed';render();}catch(e){grid.innerHTML='<div class="finder-empty">The product directory could not be loaded. Please use the <a href="catalogue.html">full product catalogue</a> or contact ENFORD.</div>';count.textContent='Directory unavailable';}}
[industry,application].forEach(el=>el.addEventListener('change',render));search.addEventListener('input',render);$('finder-reset').addEventListener('click',()=>{industry.value='';application.value='';search.value='';render();});init();
})();