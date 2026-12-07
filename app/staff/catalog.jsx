'use client';
import {useCallback,useEffect,useMemo,useState} from 'react';

export default function Catalog({db}){
 const [items,setItems]=useState(null),[query,setQuery]=useState(''),[stock,setStock]=useState('all'),[drafts,setDrafts]=useState({}),[status,setStatus]=useState(''),[pending,setPending]=useState(null);
 const reload=useCallback(async()=>{
  const {data,error}=await db.from('menu_items').select('id,title,price_dzd,active');
  if(error){setStatus('Impossible de charger le menu.');return false;}
  setItems(data.sort((a,b)=>a.id.localeCompare(b.id,'fr',{numeric:true})));return true;
 },[db]);
 useEffect(()=>{void reload()},[reload]);
 const visible=useMemo(()=>{
  const q=query.trim().toLowerCase();
  return (items??[]).filter(x=>(stock==='all'||x.active===(stock==='in'))&&(!q||x.title.toLowerCase().includes(q)||x.id.includes(q)));
 },[items,query,stock]);
 function edit(item,field,value){
  setDrafts(old=>({...old,[item.id]:{price:String(item.price_dzd),active:item.active,...old[item.id],[field]:value}}));
 }
 function drop(id){setDrafts(old=>{const next={...old};delete next[id];return next})}
 async function save(e,item){
  e.preventDefault();
  if(pending)return;
  const d=drafts[item.id];if(!d)return;
  if(!/^\d{1,6}$/.test(d.price)||Number(d.price)<1||Number(d.price)>100000){setStatus('Saisissez un prix entier entre 1 et 100 000 DA.');return;}
  const price=Number(d.price);
  if(price===item.price_dzd&&d.active===item.active){drop(item.id);return;}
  setPending(item.id);setStatus('');
  try{
   const {data,error}=await db.from('menu_items').update({price_dzd:price,active:d.active}).eq('id',item.id).eq('price_dzd',item.price_dzd).eq('active',item.active).select('id,title,price_dzd,active').maybeSingle();
   if(error){setStatus('Modification refusée. Vérifiez vos droits et réessayez.');return;}
   if(!data){drop(item.id);await reload();setStatus('Cet article a changé ailleurs. Vérifiez la nouvelle valeur avant de modifier.');return;}
   setItems(old=>old.map(x=>x.id===item.id?data:x));drop(item.id);setStatus('Enregistré : '+item.title);
  }catch{setStatus('La modification n’a pas pu être confirmée.');}
  finally{setPending(null);}
 }
 return <section className="catalog-admin" aria-label="Gestion du menu">
  <h2>Prix et disponibilité</h2>
  <p>Les changements enregistrés apparaissent dans le menu de test. Aucun prix n’est modifié sans enregistrer.</p>
  <div className="catalog-filters">
   <label>Rechercher<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Nom, catégorie ou référence" /></label>
   <label>Disponibilité<select value={stock} onChange={e=>setStock(e.target.value)}><option value="all">Tous</option><option value="in">Disponibles</option><option value="out">Épuisés</option></select></label>
  </div>
  <p className="staff-notice" role="status">{status||(items===null?'Chargement du menu…':visible.length+' article(s)')}</p>
  {visible.map(item=>{
   const d=drafts[item.id]??{price:String(item.price_dzd),active:item.active};
   const changed=d.price!==String(item.price_dzd)||d.active!==item.active;
   return <form key={item.id} className="staff-card catalog-line" onSubmit={e=>void save(e,item)}>
    <strong dir="auto">{item.title}</strong>
    <label>Prix (DA)<input aria-label={'Prix '+item.title} type="number" inputMode="numeric" min="1" max="100000" step="1" required value={d.price} disabled={pending===item.id} onChange={e=>edit(item,'price',e.target.value)}/></label>
    <label className="catalog-stock"><input type="checkbox" checked={d.active} disabled={pending===item.id} onChange={e=>edit(item,'active',e.target.checked)}/> {d.active?'Disponible':'Épuisé'}</label>
    <button disabled={!changed||pending!==null}>{pending===item.id?'Enregistrement…':'Enregistrer'}</button>
   </form>;
  })}
 </section>;
}
