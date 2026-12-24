'use client';
import { useCallback,useEffect,useMemo,useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import QRCode from 'qrcode';
import './staff.css';
import Catalog from './catalog';
import {matchesKitchenQueue} from '../lib/kitchen-queue.mjs';

const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const labels={new:'Nouvelle',preparing:'En préparation',ready:'Prête',served:'Servie',cancelled:'Annulée'};
const moves={new:['preparing','Préparer'],preparing:['ready','Marquer prête'],ready:['served','Marquer servie']};
const money=(n)=>new Intl.NumberFormat('fr-DZ').format(n)+' DA';
const clock=(value)=>new Intl.DateTimeFormat('fr-DZ',{dateStyle:'short',timeStyle:'short',timeZone:'Africa/Algiers'}).format(new Date(value));
const openStates=['new','preparing','ready'];
function TableCard({table,onToggle}){
 const [qr,setQr]=useState(null);
 const pickup=table.channel==='pickup';
 const dineTest=table.label.startsWith('TEST SUR PLACE · ');
 const hasQr=!pickup&&!dineTest&&!table.label.startsWith('SUR PLACE · ');
 const link=useMemo(()=>{
  const u=new URL('/',process.env.NEXT_PUBLIC_MENU_BASE_URL||location.origin);
  u.searchParams.set('table',table.token); return u.href;
 },[table.token]);
 useEffect(()=>{
  let alive=true;
  if(table.active&&hasQr) QRCode.toDataURL(link,{errorCorrectionLevel:'M',width:240,margin:3}).then(x=>{if(alive)setQr(x)}).catch(()=>{if(alive)setQr(null)});
  return()=>{alive=false};
 },[link,table.active,hasQr]);
 return <article className="staff-card"><strong>{table.label}</strong><p>{pickup?'Retrait en ligne · ':dineTest?'Test sur place · ':''}{table.active?'Active':'Désactivée'}</p>
 {table.active&&hasQr&&qr&&<a download={'askim-table-'+table.id+'.png'} href={qr}><img alt={'Télécharger le QR de '+table.label} src={qr} width="150" height="150"/></a>}
 <div className="staff-actions">{table.active&&hasQr&&<a className="cta" href={link} target="_blank" rel="noreferrer">Tester le lien</a>}<button type="button" onClick={()=>onToggle(table)}>{table.active?'Désactiver':'Réactiver'}</button></div></article>;
}
export default function Staff({owner=false}){
 const db=useMemo(()=>typeof window!=='undefined'&&url&&key?createClient(url,key):null,[]);
 const [queueFilter,setQueueFilter]=useState('all');
 const [viewer,setViewer]=useState(undefined),[role,setRole]=useState(undefined),[orders,setOrders]=useState([]),[tables,setTables]=useState([]),[summary,setSummary]=useState(null),[days,setDays]=useState(7),[tab,setTab]=useState('kitchen'),[connection,setConnection]=useState(false),[message,setMessage]=useState(''),[pending,setPending]=useState(null);
 useEffect(()=>{
  if(!db)return;
  const {data:{subscription}}=db.auth.onAuthStateChange((_event,session)=>{setViewer(session?.user?.id??null)});
  return()=>subscription.unsubscribe();
 },[db]);
 useEffect(()=>{
  let alive=true; setRole(undefined); setOrders([]);setTables([]);setSummary(null);setConnection(false);setTab('kitchen');
  if(!db||!viewer)return;
  db.from('staff_members').select('role').eq('user_id',viewer).maybeSingle().then(({data,error})=>{
   if(!alive)return;setRole(owner ? (data?.role==='admin'?'admin':null) : (data?.role?'staff':null));if(error)setMessage('Impossible de vérifier les droits.');
  });
  return()=>{alive=false};
 },[db,viewer,owner]);
 const refresh=useCallback(async()=>{
  if(!db||!role||!viewer)return;
  let q=db.from('orders').select('id,table_label,status,total_dzd,created_at,order_items(title,quantity,unit_dzd)');
  if(tab==='kitchen') q=q.in('status',openStates).order('created_at',{ascending:true});
  else q=q.order('created_at',{ascending:false}).limit(100);
  const {data,error}=await q;
  if(error){setMessage('Impossible de charger les commandes.');return;}
  setOrders(data);
 },[db,role,viewer,tab]);
 const loadTables=useCallback(async()=>{
  const {data,error}=await db.from('dining_tables').select('id,label,token,active,channel').order('id');
  if(error)setMessage('Impossible de charger les tables.');else {
   const current=data.filter(t=>t.active&&t.channel==='table'&&t.label.startsWith('SUR PLACE · '));
   setTables(current.length?current:data.filter(t=>t.active&&t.channel==='table'&&t.label.startsWith('TEST SUR PLACE · ')));
  }
 },[db]);
 const loadSummary=useCallback(async()=>{
  const {data,error}=await db.rpc('restaurant_summary',{p_days:days});
  if(error){setSummary(null);setMessage('Impossible de charger les statistiques.');}else setSummary(data);
 },[db,days]);
 useEffect(()=>{
  if(!db||!viewer||!role)return;
  if(tab==='menu')return;
  if(tab==='tables'){void loadTables();return;}
  if(tab==='analytics'){void loadSummary();return;}
  void refresh();
  const channel=db.channel('askim-staff-'+viewer)
   .on('postgres_changes',{event:'*',schema:'public',table:'orders'},()=>void refresh())
   .subscribe(status=>setConnection(status==='SUBSCRIBED'));
  const id=setInterval(()=>void refresh(),15000);
  return()=>{clearInterval(id);void db.removeChannel(channel);setConnection(false)};
 },[db,role,viewer,tab,refresh,loadTables,loadSummary]);
 async function signIn(e){
  e.preventDefault();setPending('login');setMessage('');
  const values=new FormData(e.currentTarget);
  try{
   const {error}=await db.auth.signInWithPassword({email:String(values.get('email')).trim(),password:String(values.get('password'))});
   if(error)setMessage('Connexion refusée. Vérifiez vos identifiants.');
  }catch{setMessage('Connexion indisponible. Réessayez.');}finally{setPending(null);}
 }
 async function move(order,status){
  setPending(order.id);setMessage('');
  const {error}=await db.rpc('set_order_status',{p_id:order.id,p_expected:order.status,p_status:status});
  if(error)setMessage('Modification refusée ou commande déjà mise à jour.');
  await refresh();setPending(null);
 }
 async function addTable(e){
  e.preventDefault();setMessage('');
  const f=e.currentTarget, label=String(new FormData(f).get('label')).trim();if(!label)return;
  const {error}=await db.from('dining_tables').insert({label});
  if(error)setMessage('Impossible d’ajouter cette table. Le nom doit être unique.');else{f.reset();await loadTables();}
 }
 async function toggleTable(t){
  setMessage('');const {error}=await db.from('dining_tables').update({active:!t.active}).eq('id',t.id);
  if(error)setMessage('Ce QR n’a pas été modifié.');else await loadTables();
 }
 if(!url||!key)return <main className="staff-shell" lang="fr" dir="ltr"><h1>{owner?'Administration':'Cuisine'}</h1><p>La connexion Supabase n’est pas configurée pour ce déploiement.</p></main>;
 if(viewer===undefined||viewer&&role===undefined)return <main className="staff-shell" lang="fr" dir="ltr"><p>Chargement…</p></main>;
 const visible=orders.filter(o=>matchesKitchenQueue(o.table_label,queueFilter));
 return <main className="staff-shell" lang="fr" dir="ltr">
  <div className="staff-header"><xyz-theme lang="fr"></xyz-theme><div><p>ASKIM FOOD</p><h1>{owner?'Administration':'Cuisine'}</h1></div>{viewer&&<button type="button" onClick={()=>{setMessage('');void db.auth.signOut()}}>Déconnexion</button>}</div>
  {message&&<p role="status" className="staff-notice">{message}</p>}
  {!viewer?<form className="staff-card staff-form" onSubmit={signIn}><label>Adresse e-mail<input name="email" type="email" required autoComplete="username"/></label><label>Mot de passe<input name="password" type="password" required autoComplete="current-password"/></label><button disabled={pending==='login'}>Se connecter</button></form>:!role?<p>Ce compte n’a pas accès à l’espace staff.</p>:<>
   <nav className="staff-tabs" aria-label="Sections staff">{[['kitchen','Cuisine'],...(role==='admin'?[['orders','Commandes'],['menu','Menu'],['tables','Tables'],['analytics','Statistiques']]:[])].map(([id,label])=><button key={id} type="button" aria-pressed={tab===id} onClick={()=>{setMessage('');setTab(id)}}>{label}</button>)}</nav>
   {role==='admin'&&tab==='menu'&&<Catalog db={db}/>}
   {tab==='tables'&&<><p>Commandes à table par branche. Aucun QR nécessaire pour le moment.</p><div className="staff-grid">{tables.map(table=><TableCard key={table.id} table={table} onToggle={toggleTable}/>)}</div></>}
   {tab==='analytics'&&<><label>Période <select value={days} onChange={e=>setDays(Number(e.target.value))}><option value={1}>Aujourd’hui</option><option value={7}>7 jours</option><option value={30}>30 jours</option></select></label>
    <div className="staff-grid">{summary&&[['Reçues',summary.received],['Servies',summary.served],['Annulées',summary.cancelled],['Valeur des commandes servies',money(summary.served_value)]].map(([name,n])=><article className="staff-card" key={name}><span>{name}</span><p><strong>{n}</strong></p></article>)}</div>
    <p>La valeur des commandes servies ne confirme pas les paiements encaissés.</p></>}
   {(tab==='orders'||tab==='kitchen')&&<><p className="staff-notice" role="status">{connection?'● En direct':'Actualisation toutes les 15 secondes'}</p>
   <label>Filtrer la file <select value={queueFilter} onChange={e=>setQueueFilter(e.target.value)}><optgroup label="Commandes réelles"><option value="all">Toutes les commandes réelles</option><option value="El Hadjar">El Hadjar · Retrait et sur place</option><option value="Sidi Amar">Sidi Amar · Retrait et sur place</option></optgroup><optgroup label="Tests"><option value="test">Tests uniquement</option><option value="test:El Hadjar">Tests · El Hadjar</option><option value="test:Sidi Amar">Tests · Sidi Amar</option></optgroup></select></label>
   <div className="staff-grid">{visible.length===0&&<p>Aucune commande à afficher.</p>}{visible.map(o=><article className="staff-card" key={o.id}><div className="staff-header"><xyz-theme lang="fr"></xyz-theme><strong>#{o.id} · {o.table_label}</strong><span>{labels[o.status]}</span></div><time dateTime={o.created_at}>{clock(o.created_at)}</time><ul>{o.order_items.map((item,i)=><li key={i}>{item.quantity} × {item.title}</li>)}</ul><p>{money(o.total_dzd)}</p><div className="staff-actions">{moves[o.status]&&<button type="button" disabled={pending!==null} onClick={()=>void move(o,moves[o.status][0])}>{moves[o.status][1]}</button>}
   {role==='admin'&&moves[o.status]&&<button type="button" className="staff-cancel" disabled={pending!==null} onClick={()=>{if(window.confirm('Annuler cette commande ?'))void move(o,'cancelled')}}>Annuler</button>}</div></article>)}</div></>}
  </>}
 </main>;
}
