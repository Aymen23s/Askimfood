const original=[["خبز صغير", [["دجاج", 300], ["لحم مفروم", 350], ["دجاج مفروم", 350], ["مرقاز سبيسيال", 500], ["كبدة", 450], ["مكسيكي", 450], ["مشكل لحوم", 500], ["دجاج متبل", 450], ["أجبان", 350], ["5 أجبان", 500], ["سبيسيال", 300]]], ["خبز الدار", [["دجاج", 300], ["لحم مفروم", 350], ["لحم", 400], ["مرقاز سبيسيال", 350], ["مكسيكي", 350], ["دجاج متبل", 300], ["مشكل", 350], ["أجبان", 250], ["سبيسيال", 300], ["تونة", 600]]], ["بانيني", [["دجاج", 450], ["دجاج مفروم", 250], ["مرقاز سبيسيال", 450], ["دجاج متبل", 300], ["مكسيكي", 450], ["أجبان", 550], ["5 أجبان", 400], ["سبيسيال", 400]]], ["غريك", [["دجاج", 450], ["لحم مفروم", 500], ["مرقاز سبيسيال", 500], ["كبدة", 500], ["مكسيكي", 650], ["مشكل لحوم", 500], ["دجاج متبل", 500], ["أجبان", 500], ["5 أجبان", 500], ["سبيسيال", 650]]], ["مصري", [["دجاج", 400], ["لحم مفروم", 450], ["دجاج مفروم", 450], ["مرقاز سبيسيال", 450]]], ["سوماران", [["دجاج", 450], ["لحم مفروم", 450], ["مرقاز سبيسيال", 750], ["مشكل لحوم", 650], ["أجبان", 450], ["5 أجبان", 450], ["سبيسيال", 750], ["مكسيكي", 650]]], ["برغر", [["تشيز برغر", 250], ["دبل تشيكن برغر", 900], ["برغر باربكيو", 450]]], ["تاكوس كلاسيك", [["دجاج", 500], ["لحم مفروم", 700], ["دجاج سبيسيال", 750], ["كبدة", 700], ["مكسيكي باني", 750], ["مشكل لحوم", 750], ["3 أجبان", 700], ["سبيسيال غرويير", 700], ["ماي تاكوس دجاج", 750], ["ناغتس", 700], ["كوردون بلو", 750]]], ["تاكوس كرانشي", [["دجاج باني", 750], ["لحم مفروم", 900], ["دجاج مفروم", 800], ["مرقاز سبيسيال", 800], ["كبدة", 800], ["مكسيكي", 800], ["دجاج متبل", 1000], ["مشكل لحوم", 1200], ["أجبان", 1100], ["5 أجبان", 1300], ["غراتيني غرويير سبيسيال", 1200], ["كوردون بلو", 600], ["ناغتس", 900]]], ["تاكوس كريسبي", [["دجاج", 850], ["دجاج باني", 1000], ["لحم مفروم", 600], ["دجاج مفروم", 800], ["مرقاز سبيسيال", 900], ["كبدة", 850], ["مكسيكي", 600], ["دجاج متبل", 800], ["لحم", 1000], ["إضافة أشكم تاكوس", 600], ["5 أجبان سبيسيال إكسترا", 800], ["كلاسيك سبيسيال أجبان", 1150], ["غراتيني غرويير", 1250]]], ["فاهيتا", [["دجاج", 600], ["لحم مفروم", 650], ["دجاج مفروم", 750], ["مرقاز سبيسيال", 650], ["مكسيكي", 650], ["دجاج متبل", 850], ["مشكل لحوم", 1150], ["3 أجبان", 1250], ["5 أجبان", 1250], ["إكسترا", 1250]]], ["غاليت", [["دجاج", 350], ["لحم مفروم", 400], ["كبدة", 400], ["مرقاز سبيسيال", 450], ["مشكل لحوم", 400], ["دجاج متبل", 400], ["مكسيكي", 400], ["سبيسيال", 500]]], ["سلطات", [["سلطة طازجة", 250], ["سلطة دجاج", 350], ["سلطة تونة", 400], ["سلطة سيزر", 500]]], ["بطاطا بالأجبان", [["كلاسيك", 400], ["غرويير", 600], ["جبن أحمر", 600], ["غودا", 750], ["كامامبير", 750], ["مشكل أجبان", 1100], ["3 أجبان", 1100], ["5 أجبان", 1100], ["سبيسيال", 1100]]], ["غراتان", [["دجاج", 600], ["لحم مفروم", 650], ["مرقاز سبيسيال", 700], ["كبدة", 650], ["دجاج متبل", 650], ["أجبان", 600], ["كريسبي بلو", 650], ["ناغتس", 650], ["أجبان سبيسيال", 650], ["مشكل لحوم", 650]]], ["بانوزو", [["دجاج", 700], ["لحم مفروم", 650], ["مرقاز سبيسيال", 800], ["دجاج متبل", 1100], ["مشكل لحوم", 1300], ["3 أجبان", 1500], ["5 أجبان", 1200], ["إكسترا تشيز", 700], ["بانوزو الشيف", 650]]], ["تاستي كروستي", [["صلصة حلوة", 650], ["صلصة حارة", 650], ["صلصة مشكلة", 750], ["سبيسيال", 900]]], ["كريسبي أجبان ودجاج", [["كريسبي غرويير ×4", 600], ["كريسبي كامامبير ×4", 850], ["كريسبي جبن أحمر ×4", 1000], ["كريسبي شيدر ×6", 600], ["كريسبي مشكل أجبان ×10", 700], ["كريسبي دبل ×10", 3000], ["تندرز دجاج", 600], ["أفخاذ دجاج", 700], ["وينغز ناغتس دجاج بلو", 3000]]], ["بيتزا صلصة حمراء", [["مارغريتا", 500], ["دجاج", 600], ["لحم مفروم", 500], ["مرقاز سبيسيال", 550], ["نباتية", 500], ["نابوليتان", 1000], ["تونة", 1300], ["جبنان", 1200], ["4 فصول", 1250], ["ثمار البحر", 1150], ["بيتزا الشيف", 1350], ["فطر", 1050]]], ["بيتزا صلصة بيضاء", [["دجاج", 500], ["لحم مفروم", 500], ["مرقاز سبيسيال", 600], ["نباتية", 600], ["3 أجبان", 1000], ["5 أجبان", 1000], ["4 فصول", 1000], ["ثمار البحر", 1000], ["بيتزا الشيف", 650], ["فطر", 600]]], ["سوفلي", [["دجاج", 400], ["لحم مفروم", 450], ["مرقاز سبيسيال", 550], ["كبدة", 450], ["مكسيكي", 450], ["مشكل لحوم", 500], ["3 أجبان", 750], ["5 أجبان", 900], ["سبيسيال", 1000]]], ["بطاطا مقلية", [["بطاطا", 100], ["علبة", 150], ["علبة متوسطة", 350], ["علبة أشكم", 350], ["علبة سبيسيال", 350]]], ["إضافات وصلصات", [["غرويير", 100], ["كامامبير", 100], ["جبن", 100], ["جبن الماعز", 100], ["لحم مفروم", 100], ["صلصة جزائرية", 200], ["صلصة بريزيدون", 150], ["صلصة بصل", 150], ["صلصة برغر", 150], ["صلصة باربكيو", 150], ["صلصة أجبان", 150], ["صلصة شيدر", 150], ["صلصة كامامبير", 150], ["صلصة غودا", 150], ["صلصة طازجة", 150], ["صلصة أشكم", 150], ["صلصة غرويير أبيض", 150], ["بطاطا منفصلة", 150]]]];const labels={"دجاج": ["Poulet", "Chicken"], "لحم مفروم": ["Viande hachée", "Ground beef"], "دجاج مفروم": ["Poulet haché", "Ground chicken"], "مرقاز سبيسيال": ["Merguez spécial", "Special merguez"], "كبدة": ["Kebda", "Liver"], "مكسيكي": ["Mexicain", "Mexican"], "مشكل لحوم": ["Mixte viande", "Mixed meats"], "دجاج متبل": ["Poulet mariné", "Marinated chicken"], "أجبان": ["Fromages", "Cheeses"], "5 أجبان": ["5 fromages", "5 cheeses"], "سبيسيال": ["Spécial", "Special"], "لحم": ["Viande", "Meat"], "مشكل": ["Mixte", "Mixed"], "تونة": ["Thon", "Tuna"], "تشيز برغر": ["Cheeseburger", "Cheeseburger"], "دبل تشيكن برغر": ["Double chicken burger", "Double chicken burger"], "برغر باربكيو": ["Burger barbecue", "Barbecue burger"], "دجاج سبيسيال": ["Poulet spécial", "Special chicken"], "مكسيكي باني": ["Mexicain pané", "Breaded Mexican"], "3 أجبان": ["3 fromages", "3 cheeses"], "سبيسيال غرويير": ["Spécial gruyère", "Special Gruyère"], "ماي تاكوس دجاج": ["May tacos poulet", "May chicken tacos"], "ناغتس": ["Nuggets", "Nuggets"], "كوردون بلو": ["Cordon bleu", "Cordon bleu"], "دجاج باني": ["Poulet pané", "Breaded chicken"], "غراتيني غرويير سبيسيال": ["Spécial gratiné gruyère", "Special Gruyère gratin"], "إضافة أشكم تاكوس": ["Supplément Askim tacos", "Askim tacos extra"], "5 أجبان سبيسيال إكسترا": ["5 fromages spécial extra", "Special extra 5 cheeses"], "كلاسيك سبيسيال أجبان": ["Classic spécial fromages", "Classic special cheeses"], "غراتيني غرويير": ["Gratiné gruyère", "Gruyère gratin"], "إكسترا": ["Extra", "Extra"], "سلطة طازجة": ["Salade fraîche", "Fresh salad"], "سلطة دجاج": ["Salade poulet", "Chicken salad"], "سلطة تونة": ["Salade de thon", "Tuna salad"], "سلطة سيزر": ["Salade César", "Caesar salad"], "كلاسيك": ["Classic", "Classic"], "غرويير": ["Gruyère", "Gruyère"], "جبن أحمر": ["Fromage rouge", "Red cheese"], "غودا": ["Gouda", "Gouda"], "كامامبير": ["Camembert", "Camembert"], "مشكل أجبان": ["Mixte fromage", "Mixed cheeses"], "كريسبي بلو": ["Crispy bleu", "Crispy bleu"], "أجبان سبيسيال": ["Fromages spécial", "Special cheeses"], "إكسترا تشيز": ["Extra cheese", "Extra cheese"], "بانوزو الشيف": ["Panuzzo du chef", "Chef’s panuzzo"], "صلصة حلوة": ["Sauce douce", "Sweet sauce"], "صلصة حارة": ["Sauce piquante", "Spicy sauce"], "صلصة مشكلة": ["Sauce mixte", "Mixed sauce"], "كريسبي غرويير ×4": ["Crispy gruyère ×4", "Crispy Gruyère ×4"], "كريسبي كامامبير ×4": ["Crispy camembert ×4", "Crispy Camembert ×4"], "كريسبي جبن أحمر ×4": ["Crispy rouge ×4", "Crispy red cheese ×4"], "كريسبي شيدر ×6": ["Crispy cheddar ×6", "Crispy cheddar ×6"], "كريسبي مشكل أجبان ×10": ["Crispy mixte cheese ×10", "Crispy mixed cheese ×10"], "كريسبي دبل ×10": ["Crispy double ×10", "Crispy double ×10"], "تندرز دجاج": ["Chicken tenders", "Chicken tenders"], "أفخاذ دجاج": ["Cuisses de poulet", "Chicken legs"], "وينغز ناغتس دجاج بلو": ["Wings nuggets poulet bleu", "Wings nuggets chicken bleu"], "مارغريتا": ["Marguerite", "Margherita"], "نباتية": ["Végétarienne", "Vegetarian"], "نابوليتان": ["Napolitaine", "Neapolitan"], "جبنان": ["2 fromages", "2 cheeses"], "4 فصول": ["4 saisons", "4 seasons"], "ثمار البحر": ["Fruits de mer", "Seafood"], "بيتزا الشيف": ["Pizza du chef", "Chef’s pizza"], "فطر": ["Champignons", "Mushrooms"], "بطاطا": ["Frites", "Fries"], "علبة": ["Barquette", "Fries tray"], "علبة متوسطة": ["Barquette moyenne", "Medium fries tray"], "علبة أشكم": ["Barquette Askim", "Askim fries tray"], "علبة سبيسيال": ["Barquette spéciale", "Special fries tray"], "جبن": ["Fromage", "Cheese"], "جبن الماعز": ["Chèvre", "Goat cheese"], "صلصة جزائرية": ["Sauce algérienne", "Algerian sauce"], "صلصة بريزيدون": ["Sauce Président", "Président sauce"], "صلصة بصل": ["Sauce oignons", "Onion sauce"], "صلصة برغر": ["Sauce burger", "Burger sauce"], "صلصة باربكيو": ["Sauce barbecue", "Barbecue sauce"], "صلصة أجبان": ["Sauce fromagère", "Cheese sauce"], "صلصة شيدر": ["Sauce cheddar", "Cheddar sauce"], "صلصة كامامبير": ["Sauce camembert", "Camembert sauce"], "صلصة غودا": ["Sauce gouda", "Gouda sauce"], "صلصة طازجة": ["Sauce fraîche", "Fresh sauce"], "صلصة أشكم": ["Sauce Askim", "Askim sauce"], "صلصة غرويير أبيض": ["Sauce gruyère blanc", "White Gruyère sauce"], "بطاطا منفصلة": ["Frites séparées", "Fries on the side"]};const cats=[["Petit pain", "Small bread sandwich"], ["Pain maison", "House bread sandwich"], ["Panini", "Panini"], ["Grec", "Greek sandwich"], ["Égyptien", "Egyptian sandwich"], ["Sous-marin", "Sub sandwich"], ["Burger", "Burgers"], ["Tacos classic", "Classic tacos"], ["Crunchy tacos", "Crunchy tacos"], ["Crispy tacos", "Crispy tacos"], ["Fajitas", "Fajitas"], ["Galette", "Flatbread"], ["Salades", "Salads"], ["Cheese fries", "Cheese fries"], ["Gratin", "Gratin"], ["Panuzzo", "Panuzzo"], ["Tasty crousty", "Tasty crousty"], ["Crispy fromage et poulet", "Crispy cheese and chicken"], ["Pizza sauce rouge", "Red sauce pizza"], ["Pizza sauce blanche", "White sauce pizza"], ["Soufflé", "Soufflé"], ["Frites", "Fries"], ["Suppléments et sauces", "Extras and sauces"]];const ui=[["تواصل معنا", "Contact", "Contact us"], ["أشكم فود", "Askim Food", "Askim Food"], ["الذوق اللي يجمعنا", "Le goût qui nous rassemble", "The taste that brings us together"], ["اكتشف قائمة الطعام ↓", "Découvrir le menu ↓", "Explore the menu ↓"], ["قائمة الطعام", "Menu", "Menu"], ["الأسعار بالدينار الجزائري.", "Prix en dinars algériens.", "Prices in Algerian dinars."], ["ابحث عن طبق أو صنف…", "Rechercher un plat…", "Search for a dish…"], ["البحث", "Recherche", "Search"], ["التوصيل والتواصل", "Livraison et contact", "Delivery and contact"], ["الحجار", "El Hadjar", "El Hadjar"], ["سيدي عمار", "Sidi Amar", "Sidi Amar"], ["إنستغرام", "Instagram", "Instagram"], ["تيك توك", "TikTok", "TikTok"], ["فيسبوك", "Facebook", "Facebook"], ["موقع المطعم", "Localisation", "Location"], ["أفكار وشراكات", "Idées et partenariats", "Ideas and partnerships"], ["Askim Food • الحجار / سيدي عمار", "Askim Food • El Hadjar / Sidi Amar", "Askim Food • El Hadjar / Sidi Amar"], ["طلبك", "Votre commande", "Your order"], ["اتصل بخدمة التوصيل لتأكيد طلبك، أو اعرض طلبك على طاقم المطعم لتحضيره وتقديمه على طاولتك.", "Appelez notre service de livraison pour confirmer votre commande, ou présentez-la à notre équipe pour une préparation et un service à table.", "Call our delivery service to confirm your order, or show your order to our restaurant team to have it prepared and served at your table."], ["اتصل للتأكيد", "Appeler pour confirmer", "Call to confirm"], ["إغلاق", "Fermer", "Close"], ["الكل", "Tout", "All"], ["لا توجد نتائج", "Aucun résultat", "No results"], ["السلة فارغة", "Panier vide", "Cart is empty"], ["المجموع: ", "Total : ", "Total: "], ["سلة الطلبات", "Panier", "Cart"], ["إضافة ", "Ajouter ", "Add "], ["دج", "DA", "DA"], ["اطلب على الطاولة", "Commander à table", "Order at table"], ["اعرض هذه القائمة على طاقم المطعم لتأكيد طلبك.", "Présentez cette liste à notre équipe pour confirmer votre commande.", "Show this list to our restaurant team to confirm your order."], ["اختر فرع التوصيل", "Choisissez votre service de livraison", "Choose your delivery branch"]];let lang='ar',data=original;const t=i=>ui[i][['ar','fr','en'].indexOf(lang)];function setLang(l){lang=l;document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(+e.dataset.t));document.getElementById('search').placeholder=t(6);document.getElementById('search').setAttribute('aria-label',t(7));document.title='Askim Food | '+t(4);document.getElementById('language').value=l;data=original.map(([c,items],i)=>[l==='ar'?c:cats[i][l==='fr'?0:1],items.map(([n,p],j)=>[l==='ar'?n:labels[n][l==='fr'?0:1],liveCatalog.get(i+'-'+j)?.price_dzd??p])]);try{localStorage.setItem('askim-lang',l)}catch(e){}render();update();}let selected=-1,basket={};const $=id=>document.getElementById(id);let liveCatalog=new Map(), menuReady=false, menuRequest, menuError=false;
const liveCatalogRequired=Boolean(document.querySelector('[data-live-catalog="required"]'));
const menuPending={ar:"جارٍ تحميل القائمة…",fr:"Chargement du menu…",en:"Loading the menu…"};
const menuOffline={ar:"القائمة غير متاحة الآن. اتصل بالمطعم لتأكيد الأسعار.",fr:"Menu indisponible. Appelez le restaurant pour confirmer les prix.",en:"The menu is unavailable. Call the restaurant to confirm prices."};
const stockText={ar:"نفد",fr:"Épuisé",en:"Sold out"};
const isVisible=id=>liveCatalog.get(id)?.archived!==true;
const isAvailable=id=>isVisible(id)&&liveCatalog.get(id)?.active!==false;
const visibleCount=i=>data[i][1].filter((_,j)=>isVisible(i+'-'+j)).length;
async function refreshLiveMenu(){
 if(menuRequest)return menuRequest;
 menuRequest=(async()=>{
  try{
   const response=await fetch('/api/menu',{cache:'no-store'});
   if(!response.ok)throw new Error('catalog unavailable');
   const {items}=await response.json();
   const expected=original.reduce((n,[,variants])=>n+variants.length,0);
   if(!Array.isArray(items)||items.length!==expected)throw new Error('incomplete catalog');
   const next=new Map(items.map(x=>[x.id,x]));
   if(next.size!==expected||original.some(([,variants],i)=>variants.some((_,j)=>{
     const x=next.get(i+'-'+j);return !x||!Number.isInteger(x.price_dzd)||x.price_dzd<1||typeof x.active!=='boolean'||typeof x.archived!=='boolean';
   })))throw new Error('invalid catalog');
   const changed=next.size!==liveCatalog.size||[...next].some(([id,x])=>{
    const old=liveCatalog.get(id);return !old||old.price_dzd!==x.price_dzd||old.active!==x.active||old.archived!==x.archived;
   });
   let cartChanged=false;
   for(const id of Object.keys(basket)){
    const [i,j]=id.split('-').map(Number),x=next.get(id);
    if(!x.active||x.archived){delete basket[id];cartChanged=true;}
    else if(x.price_dzd!==data[i][1][j][1])cartChanged=true;
   }
   const wasReady=menuReady;liveCatalog=next;menuReady=true;menuError=false;
   if(tOrder&&!tOrder.pending&&cartChanged){tOrder.status='menu_changed';tOrder.key=null;tOrder.requestId=null;}
   if(changed||!wasReady)setLang(lang);else syncTableOrder();
   return true;
  }catch{menuReady=false;menuError=true;if(liveCatalogRequired)render();syncTableOrder();return false;}
  finally{menuRequest=null;}
 })();
 return menuRequest;
}
const categoryImages = [
  "petit-pain","khobz-eddar","panini","greek-pita","egyptian-sandwich","submarine",
  "burger","tacos-classic","tacos-crunchy","tacos-crispy","fajitas","galette",
  "salad","cheese-fries","gratin","panuozzo","tasty-crousty","crispy-chicken-cheese",
  "red-pizza","white-pizza","souffle","fries","sauces"
];
const stockNote = {ar:"الصور للتوضيح فقط.",fr:"Photos à titre illustratif.",en:"Images are for illustration."};
const menuAction = {ar:"عرض الأطباق",fr:"Voir les plats",en:"View dishes"};
const itemCount = (n) => lang === 'ar' ? n + ' خيارات' : lang === 'fr' ? n + ' choix' : n + ' choices';
const backLabel = {ar:"كل الأصناف",fr:"Toutes les catégories",en:"All categories"};
function categoryPicture(i, isCard = false) {
  return '<img alt="" width="496" height="496" decoding="async" loading="' + (isCard && i < 4 ? 'eager' : 'lazy') + '" src="/food/' + categoryImages[i] + '.webp">';
}
function categoryCard(c, n, i) {
  return `<button class="collection collection-photo" type="button" data-category="${i}" data-card-index="${i}" style="--stagger:${Math.min(i,8)}" onclick="openCategory(${i})">
    ${categoryPicture(i,true)}
    <span class="collection-info"><strong>${c}</strong><small>${itemCount(n)}</small></span>
    <span class="collection-arrow" aria-hidden="true">↗</span>
    <span class="collection-sr"> · ${menuAction[lang]}</span>
  </button>`;
}
function openCategory(i) {
  selectCat(i);
  const group = document.querySelector('.group-title');
  group?.focus({preventScroll:true});
  group?.scrollIntoView?.({block:'start'});
}
function backToCategories(i) {
  selected=-1;
  $('search').value='';
  render(true);
  const card = document.querySelector('[data-category="' + i + '"]');
  card?.focus({preventScroll:true});
  if (card?.getBoundingClientRect().top < 115) card.scrollIntoView?.({block:'center'});
}
function categoryHeading(c,i) {
  if (selected === i) {
    return `<div class="category-banner">${categoryPicture(i)}<div class="category-banner-text"><button type="button" class="collection-back" onclick="backToCategories(${i})">${backLabel[lang]}</button><h2 tabindex="-1" class="group-title">${c}</h2></div></div>`;
  }
  return `<h2 class="search-group-title">${c}</h2>`;
}
let renderedMenuOnce=false;
function revealRenderedMenu(requested=false){
 const run=!renderedMenuOnce||requested===true;
 renderedMenuOnce=true;
 if(!run||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const root=$('menuList'),cards=[...root.querySelectorAll('.collection-photo')];
 const reveal=(el,delay=0,dy=6,duration=240)=>{
  if(!el?.animate)return;
  el.animate([{opacity:.84,transform:'translateY('+dy+'px)'},{opacity:1,transform:'translateY(0)'}],{duration,delay,easing:'cubic-bezier(.2,.75,.28,1)',fill:'backwards'});
 };
 if(cards.length){cards.slice(0,6).forEach((card,i)=>reveal(card,i*24,6,250));return;}
 reveal(root.querySelector('.category-banner'),0,5,220);
 [...root.querySelectorAll('.item')].slice(0,6).forEach((card,i)=>reveal(card,i*19,4,220));
}
function render(animateNavigation=false){if(liveCatalogRequired&&!menuReady){$('filters').textContent='';$('menuList').textContent=(menuError?menuOffline:menuPending)[lang];return;}if(selected>=0&&!visibleCount(selected))selected=-1;const q=$('search').value.trim().toLowerCase();$('filters').innerHTML=[[t(21),-1],...data.map((x,i)=>[x[0],i]).filter(([,i])=>visibleCount(i)>0)].map(([c,i])=>`<button type="button" data-filter="${i}" aria-pressed="${selected===i}" class="${selected===i?'active':''}" onclick="selectCat(${i})">${c}</button>`).join('');if(selected===-1&&!q){$('menuList').innerHTML='<div class="collection-grid">'+data.map(([c],i)=>visibleCount(i)?categoryCard(c,visibleCount(i),i):'').join('')+'</div><p class="photo-note">'+stockNote[lang]+'</p>';revealRenderedMenu(animateNavigation);return;} $('menuList').innerHTML=data.map(([c,items],i)=>{if(selected!==-1&&selected!==i)return '';let rows=items.map(([n,p],j)=>isVisible(i+'-'+j)&&((c+' '+n).toLowerCase().includes(q))?`<article class="item"><div>${n}<br><strong>${p} ${t(27)}</strong></div>${isAvailable(i+'-'+j)?`<button aria-label="${t(26)}${n}" onclick="change('${i}-${j}',1)">+</button>`:`<span class="sold-out">${stockText[lang]}</span>`}</article>`:'').join('');return rows?`<section class="group">${categoryHeading(c,i)}<div class="items">${rows}</div></section>`:''}).join('')||'<p>'+t(22)+'</p>';revealRenderedMenu(animateNavigation)}function selectCat(i){const key=document.activeElement?.matches?.('#filters button')?document.activeElement.dataset.filter:null;const changed=selected!==i;selected=i;render(changed);if(key!==null&&key!==undefined)document.querySelector('[data-filter="'+key+'"]')?.focus({preventScroll:true})}function change(k,d){if(d>0&&!isAvailable(k))return;const active=document.activeElement,cartFocus=active?.matches?.('#cartItems button');basket[k]=(basket[k]||0)+d;if(basket[k]<=0)delete basket[k];update();if(cartFocus){const next=[...$('cartItems').querySelectorAll('button')].find(b=>b.dataset.line===k&&b.dataset.change===String(d));(next||$('cart-title'))?.focus({preventScroll:true})}if(d>0)printCounterTicket()}function update(){syncTableOrder();syncDineOrder();let total=0,count=0; $('cartItems').innerHTML=Object.entries(basket).map(([k,v])=>{let [i,j]=k.split('-').map(Number),[n,p]=data[i][1][j];total+=p*v;count+=v;return `<div class="line"><span>${data[i][0]} — ${n}<br><b>${p*v} ${t(27)}</b></span><button type="button" data-line="${k}" data-change="-1" aria-label="${({ar:'إنقاص ',fr:'Retirer ',en:'Remove '}[lang])+n}" onclick="change('${k}',-1)">−</button>${v}<button type="button" data-line="${k}" data-change="1" aria-label="${t(26)+n}" onclick="change('${k}',1)">+</button></div>`}).join('')||t(23);$('total').textContent=total+' '+t(27);$('cartTotal').textContent=t(24)+total+' '+t(27);$('openCart').textContent=t(25)+' ('+count+')'}$('search').addEventListener('input',render);$('openCart').onclick=()=>{$('deliveryOptions').hidden=true;closeDineOrder();$('cart').showModal()};document.getElementById('language').onchange=e=>setLang(e.target.value);var dineOrder;
const dineCopy={
 ar:{branch:'اختر الفرع',table:'اختر الطاولة',el:'الحجار',si:'سيدي عمار',hint:'طلب تجريبي داخل المطعم. لن يتم تحضير الطعام.',send:'إرسال طلب الطاولة التجريبي',sent:'وصل طلب الطاولة التجريبي رقم '},
 fr:{branch:'Choisir le restaurant',table:'Choisir la table',el:'El Hadjar',si:'Sidi Amar',hint:'Essai sur place. Aucune commande réelle ne sera préparée.',send:'Envoyer la commande test à table',sent:'Commande test à table reçue : n° '},
 en:{branch:'Choose a branch',table:'Choose a table',el:'El Hadjar',si:'Sidi Amar',hint:'Dine-in test only. No food will be prepared.',send:'Send test table order',sent:'Test table order received: #'}
};
function closeDineOrder(){
 $('tableNotice').hidden=true;
 if($('dine-order'))$('dine-order').hidden=true;
}
function openDineOrder(){
 $('deliveryOptions').hidden=true;
 if(tOrder?.kind!=='pickup'&&tOrder?.table){showTableReview('qr');return;}
 const panel=$('dine-order');
 $('tableNotice').hidden=!!panel;
 if(panel){panel.hidden=false;syncDineOrder();if(tableReviewData('dine'))showTableReview('dine');else if(!dineOrder.branch)$('dine-branch').focus();else $('dine-result').focus();}
}
function initDineOrder(){
 const endpoint=liveCatalogRequired?'/api/dine-in-live':'/api/dine-in-order';
 fetch(endpoint,{cache:'no-store'}).then(async r=>{
  if(!r.ok)return;
  const data=await r.json();
  if(data.mode!==(liveCatalogRequired?'live':'test')||!Array.isArray(data.tables)||!data.tables.length)return;
  dineOrder={tables:data.tables,branch:null,ref:null,endpoint,mode:data.mode,pending:false,key:null,requestId:null,status:null};
  const panel=document.createElement('section');panel.id='dine-order';panel.className='pickup-box';panel.hidden=true;
  const hint=document.createElement('p');hint.id='dine-hint';hint.className='notice';panel.append(hint);
  for(const part of ['branch','table']){
   const label=document.createElement('label');label.htmlFor='dine-'+part;
   const title=document.createElement('span');title.id='dine-'+part+'-label';label.append(title);
   const select=document.createElement('select');select.id='dine-'+part;label.hidden=part==='table';label.append(select);
   select.add(new Option('',''));panel.append(label);
  }
  const branch=panel.querySelector('#dine-branch');
  for(const id of [...new Set(data.tables.map(t=>t.branch))])branch.add(new Option('',id));
  branch.onchange=()=>{dineOrder.branch=branch.value;resetDineAttempt();renderDineTables();const table=$('dine-table');if(table.options.length===2)table.selectedIndex=1;dineOrder.ref=table.value||null;syncDineOrder()};
  panel.querySelector('#dine-table').onchange=e=>{dineOrder.ref=e.target.value;resetDineAttempt();syncDineOrder()};
  const status=document.createElement('p');status.id='dine-result';status.tabIndex=-1;status.className='notice';status.setAttribute('role','status');panel.append(status);
  const submit=document.createElement('button');submit.id='dine-submit';submit.type='button';submit.className='cta';submit.onclick=()=>showTableReview("dine");panel.append(submit);
  $('tableNotice').after(panel);renderDineTables();syncDineOrder();
 }).catch(()=>{});
}
function resetDineAttempt(){dineOrder.key=null;dineOrder.requestId=null;dineOrder.status=null;}
function renderDineTables(){
 const select=$('dine-table');if(!select)return;
 select.replaceChildren(new Option('',''));
 for(const t of dineOrder.tables.filter(t=>t.branch===dineOrder.branch))select.add(new Option(t.label,t.ref));
 select.closest('label').hidden=select.options.length<=2;
}
function syncDineOrder(){
 if(!dineOrder||!$('dine-branch'))return;
 const c=dineCopy[lang],b=$('dine-branch'),t=$('dine-table'),button=$('dine-submit');
 $('dine-hint').textContent=dineOrder.mode==='live'?'':c.hint;
 $('dine-branch-label').textContent=c.branch;$('dine-table-label').textContent=c.table;
 for(const o of b.options)o.text=o.value==='el-hadjar'?c.el:o.value==='sidi-amar'?c.si:c.branch;
 t.options[0].text=c.table;
 b.disabled=dineOrder.pending;t.disabled=dineOrder.pending||!dineOrder.branch;
 $('dine-result').textContent=dineOrder.status==='sent'?(dineOrder.mode==='live'?tableCopy('sent',dineOrder.order):c.sent+dineOrder.order):dineOrder.status?tableCopy(dineOrder.status):!menuReady?tableCopy('offline'):!Object.keys(basket).length?tableCopy('empty'):'';
 button.textContent=reviewCopy[lang].title;button.disabled=!menuReady||dineOrder.pending||!dineOrder.branch||!dineOrder.ref||!Object.keys(basket).length;
}
async function submitDineOrder(){
 if(!dineOrder?.branch||!dineOrder.ref||!menuReady||dineOrder.pending)return;
 const items=Object.entries(basket).map(([id,qty])=>({id,qty,price:liveCatalog.get(id).price_dzd}));
 if(!items.length)return;
 if(items.length>20||items.some(i=>i.qty>12)||items.reduce((n,i)=>n+i.qty,0)>30){dineOrder.status='invalid_order';syncDineOrder();return;}
 const branch=dineOrder.branch,tableRef=dineOrder.ref,snapshot=JSON.stringify([branch,tableRef,items]);
 if(snapshot!==dineOrder.key||!dineOrder.requestId){dineOrder.key=snapshot;dineOrder.requestId=crypto.randomUUID();}
 dineOrder.pending=true;dineOrder.status='wait';syncDineOrder();
 try{
  const r=await fetch(dineOrder.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({branch,tableRef,requestId:dineOrder.requestId,items})});
  const data=await r.json();
  if(r.ok){
   for(const {id,qty} of items){if((basket[id]??0)<=qty)delete basket[id];else basket[id]-=qty;}
   resetDineAttempt();dineOrder.order=data.id;dineOrder.status='sent';update();
  }else if(data.error==='menu_changed'){
   await refreshLiveMenu();resetDineAttempt();dineOrder.status='menu_changed';
  }else dineOrder.status=['invalid_order','table_rate_limit'].includes(data.error)?data.error:data.error==='invalid_table'?'invalid':data.error==='unavailable'?'offline':'failed';
 }catch{dineOrder.status='failed';}finally{dineOrder.pending=false;syncDineOrder();}
}

const reviewCopy={
 ar:{title:'تأكد طلبك؟',yes:'نعم، أرسل الطلب',no:'لا، نعدّل الطلب',total:'المجموع'},
 fr:{title:'Confirmer votre commande ?',yes:'Oui, envoyer',no:'Non, modifier',total:'Total'},
 en:{title:'Confirm your order?',yes:'Yes, send order',no:'No, modify',total:'Total'}
};
function tableReviewData(kind){
 const qr=kind==='qr';
 const state=qr?tOrder:dineOrder;
 if(!state||!menuReady||state.pending)return null;
 const dest=qr&&state.kind!=='pickup'&&state.table?[state.token]:!qr&&state.branch&&state.ref?[state.branch,state.ref]:null;
 const entries=Object.entries(basket);
 if(!dest||!entries.length||entries.some(([id])=>!liveCatalog.has(id)||!isAvailable(id)))return null;
 const items=entries.map(([id,qty])=>({id,qty,price:liveCatalog.get(id).price_dzd}));
 return {snapshot:JSON.stringify([...dest,items]),items};
}
function showTableReview(kind){
 const review=tableReviewData(kind);
 if(!review)return;
 let sheet=$('table-confirmation');
 if(!sheet){
  sheet=document.createElement('dialog');
  sheet.id='table-confirmation';
  sheet.setAttribute('aria-labelledby','table-confirmation-title');
  sheet.setAttribute('aria-describedby','table-confirmation-location table-confirmation-total');
  sheet.innerHTML='<h2 id="table-confirmation-title"></h2><p id="table-confirmation-location"></p><ul id="table-confirmation-items"></ul><p id="table-confirmation-total"></p><div class="table-confirmation-actions"><button type="button" id="table-confirmation-no" autofocus></button><button type="button" class="cta" id="table-confirmation-yes"></button></div>';
  $('cart').after(sheet);
 }
 if(sheet.open)return;
 const copy=reviewCopy[lang];
 const exit=()=>{
  sheet.close();
  $('cart').close();
  closeDineOrder();
  const search=$('search');
  search.focus({preventScroll:true});
  $('menu').scrollIntoView({block:'start'});
 };
 $('table-confirmation-title').textContent=copy.title;
 const destination=kind==='qr'?tOrder.table:[...$('dine-branch').selectedOptions,...$('dine-table').selectedOptions].map(o=>o.text).join(' · ');
 $('table-confirmation-location').textContent=destination;
 $('table-confirmation-items').replaceChildren(...review.items.map(({id,qty})=>{
  const [i,j]=id.split('-').map(Number);
  const li=document.createElement('li');
  li.textContent=qty+' × '+data[i][1][j][0];
  return li;
 }));
 const total=review.items.reduce((n,item)=>n+item.qty*item.price,0);
 $('table-confirmation-total').textContent=copy.total+' : '+total.toLocaleString(lang==='ar'?'ar-DZ':lang)+' '+t(27);
 $('table-confirmation-no').textContent=copy.no;
 $('table-confirmation-yes').textContent=copy.yes;
 $('table-confirmation-no').onclick=exit;
 sheet.oncancel=e=>{e.preventDefault();exit();};
 $('table-confirmation-yes').onclick=()=>{
  if(!sheet.open)return;
  const current=tableReviewData(kind);
  sheet.close();
  if(current?.snapshot!==review.snapshot){
   if(kind==='qr'){tOrder.status='menu_changed';syncTableOrder();}
   else{dineOrder.status='menu_changed';syncDineOrder();}
   return;
  }
  if(kind==='qr')void submitTableOrder();
  else void submitDineOrder();
 };
 sheet.showModal();
 $('table-confirmation-no').focus();
}

initTableOrder();initPickupOrder();initDineOrder();let saved='ar';try{saved=localStorage.getItem('askim-lang')||'ar'}catch(e){}setLang(['ar','fr','en'].includes(saved)?saved:'ar');void refreshLiveMenu();window.addEventListener('focus',()=>void refreshLiveMenu());
var tOrder;
function initTableOrder(){
  if(liveCatalogRequired)return;
  const token=new URL(location.href).searchParams.get('table');
  if(!token||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token))return;
  tOrder={token,table:null,pending:false,requestId:null,key:null,status:null};
  const notice=document.createElement('p');
  notice.id='table-order-message'; notice.className='notice'; notice.setAttribute('role','status');
  const button=document.createElement('button');
  button.type='button'; button.id='send-table-order';button.className='cta';button.hidden=true;
  button.onclick=()=>showTableReview("qr");
  $('cartTotal').after(notice,button);
  tOrder.status='checking';syncTableOrder();
  fetch('/api/table-order?table='+encodeURIComponent(token),{cache:'no-store'}).then(async res=>{
   const data=await res.json();
   if(res.ok){tOrder.table=data.table;tOrder.status=null;}else tOrder.status=data.error==='invalid_table'?'invalid':'offline';
  }).catch(()=>{tOrder.status='offline';}).finally(syncTableOrder);
}
const pickupCopy={
  ar:{select:'اختر فرع الاستلام',el:'الحجار',sidi:'سيدي عمار',hint:'تجربة طلب للاستلام فقط. لا يُحضّر هذا الطلب.',send:'إرسال طلب تجريبي للمطبخ',sent:'وصل الطلب التجريبي رقم ',liveHint:'طلب للاستلام من الفرع فقط. احتفظ برقم طلبك.',liveSend:'إرسال طلب الاستلام',liveSent:'أُرسل طلبك إلى الفرع. رقم الطلب: ',closed:'الفرع لا يستقبل الطلبات عبر الموقع الآن. اتصل لتأكيد طلبك.'},
  fr:{select:'Choisir le point de retrait',el:'El Hadjar',sidi:'Sidi Amar',hint:'Essai du retrait sur place. Aucune commande réelle ne sera préparée.',send:'Envoyer une commande test',sent:'Commande test reçue en cuisine : n° ',liveHint:'Retrait sur place uniquement. Gardez votre numéro de commande.',liveSend:'Envoyer ma commande',liveSent:'Commande envoyée au point de retrait. Votre numéro : ',closed:'Ce point de retrait ne prend pas de commandes en ligne actuellement. Appelez le restaurant.'},
  en:{select:'Choose a pickup branch',el:'El Hadjar',sidi:'Sidi Amar',hint:'Pickup test only. No food will be prepared.',send:'Send test order to kitchen',sent:'Test order received in the kitchen: #',liveHint:'Pickup only. Keep your order number.',liveSend:'Send pickup order',liveSent:'Order sent to the branch. Your order number: #',closed:'This branch is not taking online orders right now. Please call the restaurant.'}
};
function initPickupOrder(){
  if(tOrder)return;
  fetch('/api/pickup-order',{cache:'no-store'}).then(async res=>{
   if(!res.ok)return;
   const {mode,branches}=await res.json();
   if(tOrder||!['test','live'].includes(mode)||!Array.isArray(branches))return;
   const ids=branches.filter(x=>['el-hadjar','sidi-amar'].includes(x));
   if(!ids.length)return;
   tOrder={kind:'pickup',mode,branch:null,table:null,pending:false,key:null,requestId:null,status:null};
   const group=document.createElement('section');group.className='pickup-box';
   const hint=document.createElement('p');hint.id='pickup-hint';hint.className='notice';
   const label=document.createElement('label');label.htmlFor='pickup-branch';
   const caption=document.createElement('span');caption.id='pickup-caption';label.append(caption);
   const select=document.createElement('select');select.id='pickup-branch';
   select.add(new Option('',''));for(const id of ids)select.add(new Option('',id));
   select.onchange=()=>{tOrder.branch=ids.includes(select.value)?select.value:null;tOrder.key=null;tOrder.requestId=null;tOrder.status=null;syncTableOrder()};
   label.append(select);
   const notice=document.createElement('p');notice.id='table-order-message';notice.className='notice';notice.setAttribute('role','status');
   const button=document.createElement('button');button.type='button';button.className='cta';button.id='send-table-order';button.onclick=submitTableOrder;
   group.append(hint,label,notice,button);$('cartTotal').after(group);
   syncTableOrder();
  }).catch(()=>{});
}
function tableCopy(key,value){
 const copy={
   ar:{checking:'يتم التحقق من الطاولة…',invalid:'رمز الطاولة غير صالح.',offline:'الطلب الرقمي غير متاح. اعرض سلتك على الطاقم.',empty:'أضف طبقًا إلى السلة أولاً.',wait:'جارٍ إرسال الطلب…',sent:'وصل الطلب رقم '+value+' للمطبخ.',failed:'لم يتم تأكيد الطلب. حاول من جديد.',invalid_order:'تحقق من الكميات: لا تتجاوز 12 من الصنف و30 قطعة إجمالاً.',table_rate_limit:'تم إرسال طلبات مؤخرًا. انتظر قليلًا.',menu_changed:'تغيّر السعر أو التوفّر. راجع سلتك.',confirm:'إرسال الطلب إلى المطبخ',table:'الطاولة: '},
   fr:{checking:'Vérification de la table…',invalid:'Le QR de cette table n’est pas actif.',offline:'Commande numérique indisponible. Présentez votre panier à l’équipe.',empty:'Ajoutez un plat au panier.',wait:'Envoi en cours…',sent:'Commande n° '+value+' transmise en cuisine.',failed:'Commande non confirmée. Réessayez.',invalid_order:'Vérifiez les quantités : 12 par plat et 30 articles au total maximum.',table_rate_limit:'Des commandes viennent d’être envoyées. Patientez.',menu_changed:'Le prix ou la disponibilité a changé. Vérifiez votre panier.',confirm:'Envoyer en cuisine',table:'Table : '},
   en:{checking:'Checking the table…',invalid:'This table QR is not active.',offline:'Online ordering is unavailable. Show your cart to the team.',empty:'Add an item to your cart first.',wait:'Sending order…',sent:'Order #'+value+' was sent to the kitchen.',failed:'Order not confirmed. Try again.',invalid_order:'Check the quantities: up to 12 per dish and 30 items in total.',table_rate_limit:'Recent orders were submitted. Please wait.',menu_changed:'Price or availability changed. Review your cart.',confirm:'Send order to kitchen',table:'Table: '}
 };
 return copy[lang][key];
}
function syncTableOrder(){
 if(!tOrder)return;
 const notice=$('table-order-message'),button=$('send-table-order');
 if(!notice||!button)return;
 if(tOrder.kind==='pickup'){
  const c=pickupCopy[lang],select=$('pickup-branch'),live=tOrder.mode==='live';
  $('pickup-hint').textContent=live?c.liveHint:c.hint;$('pickup-caption').textContent=c.select;
  for(const opt of select.options)opt.text=c[opt.value==='el-hadjar'?'el':opt.value==='sidi-amar'?'sidi':'select'];
  select.disabled=tOrder.pending;
  notice.textContent=tOrder.status==='sent'?(live?c.liveSent:c.sent)+tOrder.order:tOrder.status==='invalid'?c.closed:tOrder.status?tableCopy(tOrder.status):!menuReady?tableCopy('offline'):'';
  button.textContent=live?c.liveSend:c.send;button.disabled=!menuReady||tOrder.pending||!tOrder.branch||!Object.keys(basket).length;
  return;
 }

 notice.textContent=(tOrder.table?tableCopy('table')+tOrder.table+' · ':'')+(tOrder.status?tableCopy(tOrder.status,tOrder.order):tOrder.table&&!menuReady?tableCopy('offline'):'');
 button.textContent=tableCopy('confirm');
 button.hidden=true;
 button.disabled=!menuReady||tOrder.pending||!Object.keys(basket).length;
}
async function submitTableOrder(){
 if(!tOrder||!(tOrder.kind==='pickup'?tOrder.branch:tOrder.table)||!menuReady||tOrder.pending)return;
 const items=Object.entries(basket).map(([id,qty])=>({id,qty,price:liveCatalog.get(id).price_dzd}));
 if(!items.length)return;
 if(items.length>20||items.some(i=>i.qty>12)||items.reduce((n,i)=>n+i.qty,0)>30){tOrder.status='invalid_order';syncTableOrder();return;}
 const snapshot=JSON.stringify([tOrder.branch??tOrder.token,items]);
 if(snapshot!==tOrder.key||!tOrder.requestId){tOrder.key=snapshot;tOrder.requestId=crypto.randomUUID();}
 tOrder.pending=true;tOrder.status='wait';syncTableOrder();
 try{
  const pickup=tOrder.kind==='pickup';
  const res=await fetch(pickup?'/api/pickup-order':'/api/table-order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items,...(pickup?{branch:tOrder.branch}:{table:tOrder.token}),requestId:tOrder.requestId})});
  const data=await res.json();
  if(res.ok){
   for(const {id,qty} of items){if((basket[id]??0)<=qty)delete basket[id];else basket[id]-=qty;}
   tOrder.status='sent';tOrder.order=data.id;tOrder.key=null;tOrder.requestId=null; update();
  }else if(data.error==='menu_changed'){await refreshLiveMenu();tOrder.key=null;tOrder.requestId=null;tOrder.status='menu_changed';}
  else tOrder.status=['invalid_order','table_rate_limit'].includes(data.error)?data.error:data.error==='invalid_table'?'invalid':data.error==='unavailable'?'offline':'failed';
 }catch{tOrder.status='failed';}finally{tOrder.pending=false;syncTableOrder();}
}

function printCounterTicket() {
 const ticket=document.querySelector('.counter-ticket');
 if(!ticket||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 ticket.getAnimations().forEach(animation=>animation.cancel());
 ticket.animate([{transform:'translateY(7px)',clipPath:'inset(20% 0 0 0)'},{transform:'translateY(-2px)',clipPath:'inset(0 0 0 0)',offset:.76},{transform:'none',clipPath:'inset(0 0 0 0)'}],{duration:280,easing:'cubic-bezier(.2,.75,.3,1)'});
}
function translateCounter() {
 const dict={
  ar:{eyebrow:'عـنـابـة · قائمة الطعام',hero:'أشكم|فود',tag:'الذوق اللي يجمعنا',cta:'شوف المينو',branches:'الحجار · سيدي عمار',kicker:'اختار واش تشتهي',subtotal:'المجموع'},
  fr:{eyebrow:'ANNABA · MENU DIGITAL',hero:'Le comptoir|Askim',tag:'Du croustillant, du fondant, et de quoi se régaler.',cta:'Voir le menu',branches:'El Hadjar · Sidi Amar',kicker:'Choisissez votre envie',subtotal:'Sous-total'},
  en:{eyebrow:'ANNABA · DIGITAL MENU',hero:'The Askim|Counter',tag:'Something crispy, something cheesy, something good.',cta:'Explore the menu',branches:'El Hadjar · Sidi Amar',kicker:'Find your favorite',subtotal:'Subtotal'}
 };
 const copy=dict[document.documentElement.lang]||dict.ar;
 document.querySelectorAll('[data-counter]').forEach(el=>{
  const k=el.dataset.counter;
  if(k==='hero'){
   const [a,b]=copy.hero.split('|');const dot=document.createElement('span');dot.textContent='.';
   el.replaceChildren(a,document.createElement('br'),b,dot);
  }else el.textContent=copy[k];
 });
}
translateCounter();
document.getElementById('language').addEventListener('change',translateCounter);

(function initAskimShowcase(){
 const frame=document.querySelector('.showcase');
 if(!frame)return;
 const features=[
  {cat:6,word:'BURGER', ar:['برغر','خبز محمّص، جبن ذايب، ولقمة ما تتنساش.'],fr:['Burger','Pain doré, fromage fondant et cœur généreux.'],en:['Burger','Toasted bun, melted cheese and a big bite.']},
  {cat:8,word:'CRUNCH',ar:['تاكوس كرانشي','القرمشة من برا، والبنّة من داخل.'],fr:['Tacos crunchy','Une croûte qui craque, une garniture qui fond.'],en:['Crunchy tacos','A crisp shell with a melty filling.']},
  {cat:17,word:'CRISPY',ar:['دجاج مقرمش','دجاج كريسبي وجبن، لقمة ورا لقمة.'],fr:['Poulet crispy','Du poulet croustillant et une touche de fromage.'],en:['Crispy chicken','Crunchy chicken with a hit of cheese.']},
  {cat:18,word:'PIZZA',ar:['بيتزا','صوص طماطم وجبن فوق عجينة ذهبية.'],fr:['Pizza','Sauce tomate, fromage et pâte bien dorée.'],en:['Pizza','Tomato sauce and cheese on a golden crust.']}
 ];
 const labels={ar:['شوف الأطباق','السابق','التالي','الأصناف المختارة'],fr:['Voir les plats','Précédent','Suivant','Catégories en vedette'],en:['View dishes','Previous','Next','Featured categories']};
 const tabs=[...frame.querySelectorAll('[data-feature]')];
 const arrows=[...frame.querySelectorAll('[data-step]')];
 const image=frame.querySelector('.showcase-photo img');
 const heading=frame.querySelector('h1');
 const photo=frame.querySelector('.showcase-photo');
 const caption=frame.querySelector('.showcase-caption');
 const bands=[...frame.querySelectorAll('.showcase-bands i')];
 const action=frame.querySelector('.showcase-category');
 let active=0;
 function animate(el,frames,options){
  el.getAnimations().forEach(a=>a.cancel());
  el.animate(frames,{easing:'cubic-bezier(.18,.72,.24,1)',...options});
 }
 function show(index,dir=0){
  active=index;
  const l=document.documentElement.lang in labels ? document.documentElement.lang : 'ar';
  const f=features[active];
  const rtl=l==='ar';
  frame.dataset.scene=String(active);
  const dot=document.createElement('span');
  dot.textContent='.';
  heading.replaceChildren(f[l][0],dot);
  frame.querySelector('.showcase-lede').textContent=f[l][1];
  frame.querySelector('.showcase-count').textContent=String(index+1).padStart(2,'0')+' / 04';
  frame.querySelector('.showcase-word').textContent=f.word;
  const source='/food/'+categoryImages[f.cat]+'.webp';
  if(image.getAttribute('src')!==source)image.src=source;
  action.firstElementChild.textContent=labels[l][0];
  tabs.forEach((tab,i)=>{
   tab.lastElementChild.textContent=features[i][l][0];
   tab.setAttribute('aria-pressed',String(i===active));
  });
  arrows.forEach((arrow,i)=>arrow.setAttribute('aria-label',labels[l][i+1]));
  frame.querySelector('.showcase-rail').setAttribute('aria-label',labels[l][3]);
  if(!dir||matchMedia('(prefers-reduced-motion: reduce)').matches||!photo.animate)return;
  const x=(rtl?-1:1)*dir;
  bands.forEach((band,i)=>animate(band,[{clipPath:x>0?'inset(0 0 0 23%)':'inset(0 23% 0 0)',opacity:.5},{clipPath:'inset(0 0 0 0)',opacity:1}],{duration:480,delay:i*45,fill:'backwards'}));
  animate(photo,[{transform:'translateX('+x*28+'px) rotate('+x*6+'deg) scale(.95)',opacity:.68},{transform:'rotate(-7deg) scale(1)',opacity:1}],{duration:540});
  animate(caption,[{transform:'translateY(12px)',opacity:.4},{transform:'none',opacity:1}],{duration:330});
 }
 action.addEventListener('click',e=>{
  const i=features[active].cat;
  if((liveCatalogRequired&&!menuReady)||!visibleCount(i))return;
  e.preventDefault();
  $('search').value='';
  openCategory(i);
 });
 arrows.forEach(btn=>btn.addEventListener('click',()=>{
  const step=Number(btn.dataset.step);
  show((active+step+features.length)%features.length,step);
  const a=tabs[active], rail=a.parentElement;
  const child=a.getBoundingClientRect(), parent=rail.getBoundingClientRect();
  if(child.left<parent.left||child.right>parent.right) rail.scrollBy({left:child.left-parent.left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }));
 tabs.forEach((btn,i)=>btn.addEventListener('click',()=>{if(i!==active)show(i,i>active?1:-1);}));
 $('language').addEventListener('change',()=>show(active));
 show(0);
})();
