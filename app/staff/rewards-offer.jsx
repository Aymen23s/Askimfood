"use client";
import {useEffect,useState} from "react";

export default function RewardsOffer({db}){
 const [current,setCurrent]=useState(null),[name,setName]=useState(""),[terms,setTerms]=useState("");
 const [pending,setPending]=useState(true),[ready,setReady]=useState(false),[message,setMessage]=useState("");
 async function load(){
  setPending(true);setReady(false);setMessage("");
  try{
   const {data,error}=await db.rpc("rewards_get_offer");
   if(error)throw error;
   setCurrent(data);setName(data?.name??"");setTerms(data?.terms??"");setReady(true);
  }catch{setMessage("Impossible de charger la récompense. Aucun changement n’a été effectué.");}
  finally{setPending(false);}
 }
 useEffect(()=>{void load();},[db]);
 async function save(e){
  e.preventDefault();
  if(pending||!ready)return;
  if(!name.trim()){setMessage("Saisissez le nom de la récompense.");return;}
  setPending(true);setMessage("");
  try{
   const {data,error}=await db.rpc("rewards_set_offer",{p_name:name,p_terms:terms,p_expected_version:current?.version??null});
   if(error?.message==="offer_changed"){setReady(false);setMessage("Un autre membre a mis à jour la récompense. Rechargez avant de modifier.");return;}
   if(error)throw error;
   setCurrent(data);setName(data.name);setTerms(data.terms);setMessage("Récompense enregistrée pour les prochains déblocages.");
  }catch{setMessage("Impossible d’enregistrer la récompense.");}
  finally{setPending(false);}
 }
 return <section className="staff-card">
  <h2>Récompense de fidélité</h2>
  <p>Modifiez l’offre débloquée après cinq visites payées dans la semaine. Les récompenses déjà obtenues restent valables selon leurs conditions initiales.</p>
  {message&&<p role="status">{message}</p>}
  {!ready&&!pending&&<button type="button" onClick={()=>void load()}>Recharger la récompense</button>}
  <form className="staff-form" onSubmit={save}>
   <label>Nom de la récompense<input required maxLength={70} placeholder="Ex. Un dessert offert" value={name} onChange={e=>setName(e.target.value)} disabled={!ready||pending}/></label>
   <label>Conditions (facultatives)<input maxLength={180} placeholder="Ex. Avec la prochaine commande payée" value={terms} onChange={e=>setTerms(e.target.value)} disabled={!ready||pending}/></label>
   <button type="submit" disabled={!ready||pending||!name.trim()}>Enregistrer la récompense</button>
  </form>
 </section>;
}
