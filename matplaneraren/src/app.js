import {ingredientSections,recipeSteps} from './recipe-sections.js';
import {formatQuantity,packageQuantity,kitchenUnits,toBaseQuantity,defaultKitchenInput} from './quantities.js';
import {products,recipes,stores,basket,total,portionCost,createPlan,swapOptions,fridgeMatches,eligible,matchesRestrictions,diets} from './planner.js';
const $=s=>document.querySelector(s),form=$('#settings-form');
const money=ore=>new Intl.NumberFormat('sv-SE',{style:'currency',currency:'SEK',maximumFractionDigits:0}).format(ore/100);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cuisines=[...new Set(recipes.map(r=>r.cuisine))].sort((a,b)=>a.localeCompare(b,'sv'));
const allergies=['Gluten','Mjölk','Ägg','Soja','Fisk','Jordnötter','Nötter','Sesam','Skaldjur','Senap','Selleri','Lupin','Sulfit','Blötdjur'];
const allergyLabels={Gluten:'Gluten (celiaki)',Nötter:'Nötter (trädnötter)',Skaldjur:'Kräftdjur (räkor m.m.)'};
function chips(id,name,items){$(id).innerHTML=items.map(value=>`<label class="chip"><input type="checkbox" name="${name}" value="${escape(value)}"><span>${escape(name==='allergies'?(allergyLabels[value]??value):value)}</span></label>`).join('');}
chips('#cuisine-options','cuisines',cuisines);chips('#allergy-options','allergies',allergies);
$('#pantry-options').innerHTML=['oil','rice','pasta','spice','soy','garlic','salt','blackpepper','cumin','paprikaPowder','curryPowder','oregano','stock'].map(id=>`<label class="check"><input type="checkbox" name="pantry" value="${id}"><span>${products[id].name}</span></label>`).join('');
let favorites=[],checked=[],menu=[],settings,hasStored=false;
let fridgeMeasures={},fridge={},fridgePortions=2,fridgeOnlyComplete=false;
let libraryLimit=24,fridgeLimit=24;
function readSettings(){const f=new FormData(form);return {diet:f.get('diet')??'all',period:f.get('period'),budget:Number(f.get('budget')),store:f.get('store'),dinners:Number(f.get('dinners')),portions:Number(f.get('portions')),time:Number(f.get('time')),lunchbox:f.has('lunchbox'),easy:f.has('easy'),cuisines:f.getAll('cuisines'),allergies:f.getAll('allergies'),dislikes:f.get('dislikes'),pantry:f.getAll('pantry'),mood:f.get('mood')};}
function save(){try{localStorage.setItem('matplaneraren-v1',JSON.stringify({settings,draft:readSettings(),menu:menu.map(r=>r.id),favorites,checked,fridge,fridgeMeasures,fridgePortions,fridgeOnlyComplete}));}catch{toast('Webbläsaren kunde inte spara dina val.');}}
function restoreFields(data){if(!data||typeof data!=='object')return;for(const input of form.elements){if(!input.name||!(input.name in data))continue;const value=data[input.name];if(input.type==='checkbox')input.checked=Array.isArray(value)?value.includes(input.value):value===true;else if(input.type==='radio')input.checked=input.value===value;else input.value=value;}}
try{const data=JSON.parse(localStorage.getItem('matplaneraren-v1'));if(data){fridge=Object.fromEntries(Object.entries(data.fridge??{}).filter(([id,q])=>products[id]&&Number.isFinite(q)&&q>0&&q<=100000));fridgeMeasures=Object.fromEntries(Object.entries(data.fridgeMeasures??{}).filter(([id,unit])=>products[id]&&kitchenUnits(id).some(u=>u.value===unit)));fridgePortions=[1,2,3,4,5,6,8].includes(data.fridgePortions)?data.fridgePortions:2;fridgeOnlyComplete=data.fridgeOnlyComplete===true;restoreFields(data.settings);settings=readSettings();favorites=Array.isArray(data.favorites)?data.favorites.filter(id=>recipes.some(r=>r.id===id)):[];checked=Array.isArray(data.checked)?data.checked:[];menu=Array.isArray(data.menu)?data.menu.map(id=>recipes.find(r=>r.id===id)).filter(Boolean):[];if(Array.isArray(data.menu)&&(menu.length!==data.menu.length||menu.some(r=>!matchesRestrictions(r,settings)))){menu=createPlan(settings);checked=[];}hasStored=true;restoreFields(data.draft);}}catch{}
settings??=readSettings();if(!hasStored)menu=createPlan(settings);
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('visible');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').classList.remove('visible'),3200);}
function art(recipe,detail=false){
 if(recipe.imagePending)return `<div class="recipe-photo photo-unavailable"><span class="photo-label">Receptbild kommer</span></div>`;
 const full=new URL(`../assets/recipes/${recipe.id}.jpg`,import.meta.url).href;
 const thumb=new URL(`../assets/recipes/${recipe.id}-thumb.jpg`,import.meta.url).href;
 return `<div class="recipe-photo"><img class="food-art recipe-photo-image" src="${detail?full:thumb}" srcset="${thumb} 640w, ${full} 1024w" sizes="${detail?'(max-width: 630px) 100vw, 630px':'(max-width: 430px) 100vw, (max-width: 760px) 50vw, 400px'}" width="1024" height="683" loading="${detail?'eager':'lazy'}" decoding="async" alt="AI-genererat bildexempel: ${escape(recipe.name)}"><span class="photo-label">Bildexempel</span></div>`;
}
function card(r,index,favoriteView=false){return `<article class="recipe-card"><div class="recipe-image">${art(r)}<span class="recipe-tag">${r.cuisine}</span><button class="favorite ${favorites.includes(r.id)?'selected':''}" data-favorite="${r.id}" aria-label="${favorites.includes(r.id)?'Ta bort favorit':'Spara som favorit'}" aria-pressed="${favorites.includes(r.id)}">${favorites.includes(r.id)?'♥':'♡'}</button></div><div class="recipe-body"><p class="day-label">${favoriteView?(favoriteView==='library'?'EGET RECEPT':'SPARAD FAVORIT'):`${settings.period==='month'?`VECKA ${Math.floor(index/settings.dinners)+1} · `:''}MIDDAG ${index%settings.dinners+1}`}</p><button class="recipe-title" data-recipe="${r.id}">${r.name}</button><div class="recipe-meta"><span>◷ ${r.time} min</span><span>≈ ${r.kcal} kcal / port.</span></div><div class="card-bottom"><span><strong>${money(portionCost(r,settings))}</strong> / portion</span>${favoriteView?`<button class="text-button" data-recipe="${r.id}">Visa recept</button>`:`<button class="swap" data-swap="${index}" aria-label="Byt ${r.name}">↻ Byt rätt</button>`}</div></div></article>`;}
function render(){
 const current=readSettings();
 $('#diet-description').textContent={all:'Alla typer av mat. Dina valda allergier filtreras fortfarande bort.',vegetarian:'Utan kött, fisk och skaldjur. Ägg och mejeri kan ingå. Parmesan och pecorino väljs bort; välj övrig ost med vegetabiliskt eller mikrobiellt ystenzym.',pescetarian:'Utan kött och fågel. Fisk, skaldjur, ägg och mejeri kan ingå.',vegan:'Utan kött, fisk, skaldjur, ägg, mejeri och honung.'}[current.diet];
 const visibleFavorites=favorites.map(id=>recipes.find(r=>r.id===id)).filter(r=>matchesRestrictions(r,current));
 const cost=total(menu,settings),limit=settings.budget*100,over=cost>limit,rows=basket(menu,settings);$('#plan-summary').textContent=`${menu.length} middagar · ${settings.portions} portioner · ${diets[settings.diet??'all']}`;
 $('#menu-heading').textContent=settings.period==='month'?'Fyra veckor av matglädje':'Din nästa goda vecka';
 $('#plan-message').innerHTML=!menu.length?'<div class="message">Inga recept matchar dina val. Prova att öka tillagningstiden eller ändra dina smakval. Behåll de allergier du behöver undvika.</div>':over?`<div class="message">Vi hittade ingen plan inom budgeten i vårt begränsade recepturval. Förslaget nedan går över med ${money(cost-limit)}. Öka budgeten, välj färre portioner eller fler varor du redan har hemma.</div>`:'';
 $('#budget-summary').innerHTML=`<div class="budget-box"><div><span>Hela handlingen · exempelpris</span><strong>${money(cost)} <small>/ ${money(limit)}</small></strong></div><div class="budget-remainder ${over?'over':''}"><strong>${money(Math.abs(limit-cost))}</strong><span>${over?'över budget':'kvar i budget'}</span></div><div class="budget-track"><div style="width:${Math.min(100,cost/limit*100)}%;background:${over?'#b3543b':'#52785a'}"></div></div><p>${rows.filter(r=>r.home).length} varor räknas som hemma · hela förpackningar ingår</p></div>`;
 $('#menu-caption').textContent=`${stores[settings.store].name} · ${settings.period==='month'?'4 veckor':'1 vecka'} · exempelpriser`;
 $('#recipe-grid').innerHTML=menu.map((r,i)=>card(r,i)).join('');$('#list-count').textContent=rows.filter(r=>!r.home).length;
 $('#favorites-grid').innerHTML=visibleFavorites.length?visibleFavorites.map(r=>card(r,0,true)).join(''):favorites.length?'<div class="empty-state">Dina sparade favoriter matchar inte din kost eller dina allergier just nu. De finns kvar när du ändrar dina val.</div>':'<div class="empty-state">Här får dina favoriter en egen plats. Spara ett recept med hjärtat.</div>';
 renderList();renderDirty();renderFridge();renderLibrary();save();}
function renderList(){const rows=basket(menu,settings);$('#shopping-description').textContent=`${stores[settings.store].name} · ${money(total(menu,settings))} · exempelpriser för hela förpackningar`;let lastGroup='';$('#shopping-list').innerHTML=rows.length?rows.map(p=>{let heading='';if(lastGroup!==p.group){heading=`<h3>${p.group}</h3>`;lastGroup=p.group;}return `${heading}<div class="shopping-row ${p.home?'at-home':''}"><label class="check"><input type="checkbox" data-item="${p.id}" ${p.home||checked.includes(p.id)?'checked':''} ${p.home?'disabled':''}><span><strong>${p.name}</strong><small>${p.home?`Finns hemma · behövs ${formatQuantity(p.id,p.qty)}`:`${packageQuantity(p.id,p.packs)} · behövs ${formatQuantity(p.id,p.qty)}${p.left>0?` · ${formatQuantity(p.id,p.left)} blir över`:''}`}</small></span></label><span>${p.home?'Hemma':money(p.cost)}</span></div>`;}).join(''):'<p>Skapa en matplan för att få din inköpslista.</p>';}
function renderDirty(){const dirty=JSON.stringify(readSettings())!==JSON.stringify(settings);$('.generate').textContent=dirty?'Uppdatera min matplan ✦':'Skapa en ny matplan ✦';form.classList.toggle('dirty',dirty);}
function tab(name){if(name==='fridge')renderFridge();if(name==='library')renderLibrary();for(const n of ['plan','list','favorites','fridge','library'])$(`#${n}-view`).hidden=n!==name;document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('active',b.dataset.tab===name);if(b.dataset.tab===name)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});}
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));$('#show-list').addEventListener('click',()=>{tab('list');window.scrollTo({top:0,behavior:'smooth'});});
form.addEventListener('input',e=>{if(['diet','allergies'].includes(e.target.name)){settings=readSettings();menu=createPlan(settings);checked=[];libraryLimit=24;fridgeLimit=24;render();toast('Kost och allergier uppdaterade i alla receptförslag.');}else{renderDirty();save();}});form.addEventListener('submit',e=>{e.preventDefault();settings=readSettings();menu=createPlan(settings);checked=[];render();toast(menu.length?'Din matplan är klar.':'Inga recept matchar dina val.');});
document.addEventListener('click',e=>{const fav=e.target.closest('[data-favorite]');if(fav){const id=fav.dataset.favorite;favorites=favorites.includes(id)?favorites.filter(v=>v!==id):[...favorites,id];render();return;}const recipe=e.target.closest('[data-recipe]');if(recipe){openRecipe(recipes.find(r=>r.id===recipe.dataset.recipe));return;}const swap=e.target.closest('[data-swap]');if(swap){const i=Number(swap.dataset.swap),options=swapOptions(menu,i,settings);if(!options.length){toast('Ingen annan rätt ryms inom budgeten med dina val.');return;}const unique=options.filter(o=>!o.duplicate),choice=(unique.length?unique:options);menu[i]=choice[Math.floor(Math.random()*choice.length)].recipe;checked=[];render();toast('Ny rätt, uppdaterad inköpslista.');}});
document.addEventListener('change',e=>{if(e.target.matches('[data-item]')){const id=e.target.dataset.item;checked=checked.filter(v=>v!==id);if(e.target.checked)checked.push(id);save();}});
const dialog=$('#recipe-dialog');$('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
function openRecipe(r,portions=settings.portions){$('#recipe-detail').innerHTML=`${art(r,true)}<p class="eyebrow">${r.cuisine} · ${portions} portioner</p><h2>${r.name}</h2>${r.description?`<p class="message">${escape(r.description)}</p>`:''}<div class="detail-meta"><span>${r.time} min totalt</span><span>${r.active} min aktiv tid</span><span>≈ ${r.kcal} kcal / portion</span></div><p class="help">Bilder som visas är AI-genererade serveringsförslag baserade på recepten. Energi är en grov uppskattning per portion. Receptförslaget är inte provlagat och tillagningstiden är ungefärlig. Kontrollera alltid produktens innehållsförteckning vid allergi; prototypen verifierar inte produkter eller spår av allergener.</p><h3>Ingredienser</h3><div class="ingredient-sections">${ingredientSections(r).map(section=>`<section class="ingredient-section"><h4>${escape(section.name)}</h4><ul class="ingredients">${Object.entries(section.ingredients).map(([id,q])=>`<li><span>${products[id].name}</span><strong>${formatQuantity(id,q*portions)}</strong></li>`).join('')}</ul></section>`).join('')}</div><h3>Gör så här</h3><ol class="steps">${recipeSteps(r).map(s=>`<li>${s}</li>`).join('')}</ol><p class="help">Vatten till kokning och spädning anges i instruktionerna. Smaka av försiktigt med salt, särskilt med salta råvaror som soja och halloumi. För de ursprungliga exempelrecepten är kryddmix en förenkling.</p>`;dialog.showModal();}
$('#copy-list').addEventListener('click',async()=>{const text=`Matplaneraren · ${stores[settings.store].name}\nEXEMPELPRISER · ${money(total(menu,settings))}\n\n`+basket(menu,settings).filter(p=>!p.home).map(p=>`${checked.includes(p.id)?'☑':'☐'} ${p.name}: ${packageQuantity(p.id,p.packs)} · behövs ${formatQuantity(p.id,p.qty)} — ${money(p.cost)}`).join('\n');try{await navigator.clipboard.writeText(text);toast('Inköpslistan är kopierad.');}catch{toast('Kopiering stöds inte här. Markera och kopiera listan manuellt.');}});
const productSelect=$('#fridge-product');
productSelect.innerHTML=Object.entries(products).sort(([,a],[,b])=>a.name.localeCompare(b.name,'sv')).map(([id,p])=>`<option value="${id}">${p.name}</option>`).join('');
function resetFridgeQuantity(){const id=productSelect.value,initial=defaultKitchenInput(id);$('#fridge-unit').innerHTML=kitchenUnits(id).map(u=>`<option value="${u.value}">${u.label}</option>`).join('');$('#fridge-unit').value=initial.unit;$('#fridge-quantity').value=initial.quantity;}
$('#fridge-unit').addEventListener('change',()=>{$('#fridge-quantity').value=1;});
resetFridgeQuantity();
$('#fridge-portions').value=fridgePortions;$('#fridge-complete').checked=fridgeOnlyComplete;
productSelect.addEventListener('change',resetFridgeQuantity);
$('#fridge-form').addEventListener('submit',e=>{e.preventDefault();const id=productSelect.value,qty=toBaseQuantity(id,Number($('#fridge-quantity').value),$('#fridge-unit').value);if(!products[id]||!Number.isFinite(qty)||qty<=0||qty+(fridge[id]??0)>100000){toast('Ange en mängd mellan 0,01 och 100 000.');return;}fridge[id]=Math.round(((fridge[id]??0)+qty)*1e6)/1e6;fridgeMeasures[id]=$('#fridge-unit').value;renderFridge();save();toast(`${products[id].name} har lagts till.`);});
$('#fridge-portions').addEventListener('change',()=>{fridgePortions=Number($('#fridge-portions').value);renderFridge();save();});
$('#fridge-complete').addEventListener('change',()=>{fridgeOnlyComplete=$('#fridge-complete').checked;renderFridge();save();});
document.addEventListener('click',e=>{const remove=e.target.closest('[data-remove-fridge]');if(remove){delete fridge[remove.dataset.removeFridge];delete fridgeMeasures[remove.dataset.removeFridge];renderFridge();save();return;}const recipe=e.target.closest('[data-fridge-recipe]');if(recipe)openRecipe(recipes.find(r=>r.id===recipe.dataset.fridgeRecipe),fridgePortions);});
function renderFridge(){
 const entries=Object.entries(fridge).sort(([a],[b])=>products[a].name.localeCompare(products[b].name,'sv'));
 $('#fridge-inventory').innerHTML=entries.length?`<ul class="fridge-stock">${entries.map(([id,qty])=>`<li><div><strong>${products[id].name}</strong><span>${formatQuantity(id,qty,fridgeMeasures[id])}</span></div><button type="button" data-remove-fridge="${id}" aria-label="Ta bort ${products[id].name}">×</button></li>`).join('')}</ul>`:'<div class="fridge-empty">Din kyl väntar på sin första råvara. Lägg till något ovan för att hitta recept.</div>';
 const current={...readSettings(),portions:fridgePortions},matches=fridgeMatches(fridge,current,{onlyComplete:fridgeOnlyComplete});
 const complete=matches.filter(r=>r.complete).length;
 $('#fridge-status').textContent=!entries.length?'Lägg till råvaror för att se vad du kan laga.':matches.length?`${matches.length} recept matchar · ${complete} kan lagas helt av det du har · ${fridgePortions} portioner`:fridgeOnlyComplete?'Inget recept har tillräckligt av allt ännu. Avmarkera ”Bara recept där allt räcker” för att se vad du behöver komplettera med.':`Inget av våra ${recipes.length} recept matchar råvarorna och dina matval. Lägg till fler råvaror eller justera tidsgräns och smakval i Min matplan.`;
 $('#fridge-more').hidden=matches.length<=fridgeLimit;
 $('#fridge-recipes').innerHTML=matches.slice(0,fridgeLimit).map(m=>`<article class="recipe-card"><div class="recipe-image">${art(m.recipe)}<span class="recipe-tag">${m.complete?'Allt finns hemma':`${m.covered} av ${m.ingredients.length} råvaror räcker`}</span><button class="favorite ${favorites.includes(m.recipe.id)?'selected':''}" data-favorite="${m.recipe.id}" aria-label="${favorites.includes(m.recipe.id)?'Ta bort favorit':'Spara som favorit'}" aria-pressed="${favorites.includes(m.recipe.id)}">${favorites.includes(m.recipe.id)?'♥':'♡'}</button></div><div class="recipe-body"><p class="day-label">${m.recipe.cuisine}</p><button class="recipe-title" data-fridge-recipe="${m.recipe.id}">${m.recipe.name}</button><div class="recipe-meta"><span>◷ ${m.recipe.time} min</span><span>≈ ${m.recipe.kcal} kcal / port.</span></div><p class="fridge-match ${m.complete?'complete':''}">${m.complete?'Du har tillräckligt av alla ingredienser.':`Finns hemma: ${m.ingredients.filter(p=>p.used>0).map(p=>p.name).join(', ')}.`}</p>${m.missing.length?`<details class="missing-details"><summary>Komplettera ${m.missing.length} ${m.missing.length===1?'råvara':'råvaror'}</summary><ul>${m.missing.map(p=>`<li><strong>${p.name}</strong><span>Saknas ${formatQuantity(p.id,p.missing)} · köp ${packageQuantity(p.id,p.packs)}</span></li>`).join('')}</ul></details>`:''}<div class="card-bottom"><span><strong>${money(m.cost)}</strong> att komplettera</span><button class="text-button" data-fridge-recipe="${m.recipe.id}">Visa recept</button></div><p class="help">${m.complete?'Inga inköp behövs för den här rätten.':'Exempelpris för hela förpackningar.'}</p></div></article>`).join('');
}
$('#library-cuisine').innerHTML+=[...new Set(recipes.map(r=>r.cuisine))].sort((a,b)=>a.localeCompare(b,'sv')).map(c=>`<option value="${escape(c)}">${escape(c)}</option>`).join('');
$('#library-type').innerHTML+=[...new Set(recipes.map(r=>r.type??'övrigt'))].sort((a,b)=>a.localeCompare(b,'sv')).map(c=>`<option value="${escape(c)}">${escape(c)}</option>`).join('');
for(const selector of ['#library-search','#library-cuisine','#library-type','#library-time'])$(selector).addEventListener('input',()=>{libraryLimit=24;renderLibrary();});
$('#library-more').addEventListener('click',()=>{libraryLimit+=24;renderLibrary();});
$('#fridge-more').addEventListener('click',()=>{fridgeLimit+=24;renderFridge();});
function renderLibrary(){
 const query=$('#library-search').value.trim().toLocaleLowerCase('sv'),cuisine=$('#library-cuisine').value,type=$('#library-type').value;
 const current={...readSettings(),time:Number($('#library-time').value),lunchbox:false,easy:false};
 const matches=eligible(current).filter(r=>(cuisine==='all'||r.cuisine===cuisine)&&(type==='all'||(r.type??'övrigt')===type)&&(!query||[r.name,...Object.keys(r.ingredients).map(id=>products[id].name)].join(' ').toLocaleLowerCase('sv').includes(query))).sort((a,b)=>a.name.localeCompare(b.name,'sv'));
 $('#library-intro').textContent=`${recipes.length} utvalda maträtter · ett recept per rätt, utan automatiska varianter.`;
 $('#library-status').textContent=matches.length?`Visar ${Math.min(libraryLimit,matches.length)} av ${matches.length} matchande recept.`:'Inga recept matchar. Prova ett annat sökord eller ändra filtren.';
 $('#library-grid').innerHTML=matches.slice(0,libraryLimit).map((r,i)=>card(r,i,'library')).join('');
 $('#library-more').hidden=matches.length<=libraryLimit;
}
if(menu.some(r=>!matchesRestrictions(r,readSettings()))){settings=readSettings();menu=createPlan(settings);checked=[];}
render();

// Native popovers support touch, keyboard activation, Escape and outside clicks.
const infoButtons=[...document.querySelectorAll('.info-button')];
function positionInfo(panel,button){
 const rect=button.getBoundingClientRect(),gap=10,edge=12;
 const width=panel.offsetWidth,height=panel.offsetHeight;
 panel.style.left=`${Math.max(edge,Math.min(rect.left,window.innerWidth-width-edge))}px`;
 const below=rect.bottom+gap;
 panel.style.top=`${below+height<=window.innerHeight-edge?below:Math.max(edge,rect.top-height-gap)}px`;
}
for(const button of infoButtons){
 const panel=document.getElementById(button.getAttribute('popovertarget'));
 button.addEventListener('click',e=>{
  e.preventDefault();
  if(panel.matches(':popover-open')){panel.hidePopover();return;}
  panel.showPopover();positionInfo(panel,button);
 });
 panel.addEventListener('toggle',()=>{
  const open=panel.matches(':popover-open');button.setAttribute('aria-expanded',String(open));
  if(open)positionInfo(panel,button);
 });
}
function repositionInfo(){for(const button of infoButtons){const panel=document.getElementById(button.getAttribute('popovertarget'));if(panel.matches(':popover-open'))positionInfo(panel,button);}}
window.addEventListener('resize',repositionInfo);
window.addEventListener('scroll',repositionInfo,{passive:true});

document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement&&e.target.classList.contains('recipe-photo-image')){const frame=e.target.closest('.recipe-photo');if(frame){frame.classList.add('photo-unavailable');e.target.hidden=true;frame.querySelector('.photo-label').textContent='Bildexempel kunde inte laddas';}}},true);
