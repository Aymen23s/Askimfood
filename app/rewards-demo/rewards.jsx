"use client";
import {useState,useEffect} from "react";
import {GOAL,startDemo,moveDay,snapshot,stamp,redeem,changeOffer,defaultOffer} from "./rules.mjs";

const copy={
 en:{customer:"Customer card",staff:"Cashier demo",eyebrow:"THE ASKIM CLUB",hero:"Make it five.",line:"Five paid visits in one week. Your next treat is on Askim.",weeks:"Monday–Sunday · Algiers time",weekOf:"Week of",stamps:"paid visits",enrol:"Create a demo card",join:"Scan the counter QR once to open your card. Show your card after paying.",member:"Demo member",locked:"Keep coming back",ready:"Your reward is unlocked",usedReward:"Reward redeemed",rule:"One stamp per customer per day, across both branches.",example:"Demo only. This is not a real offer.",offerLabel:"Reward for five visits",editOffer:"Edit the reward",offerName:"Reward name",offerTerms:"Terms (optional)",saveOffer:"Save reward",offerSaved:"Reward saved for future unlocks.",offerInvalid:"Enter a name of up to 70 characters and terms of up to 180 characters.",offerRule:"Changes apply only to rewards that haven’t been earned yet.",wallet:"Wallet buttons aren’t connected in this demo. The web card works without Wallet.",simulation:"Interactive demo · no real orders or rewards",staffTitle:"Confirm a paid visit",staffLine:"For production, staff verify the receipt before adding a stamp. Here you can move the test clock to any future day.",branch:"Branch",receipt:"Receipt number",confirm:"Confirm paid visit",redeem:"Redeem the demo reward",next:"Next day",nextWeek:"Next week",restart:"Reset demo",day:"Demo date",enroll:"Create the demo card first.",duplicate:"That receipt has already been used at this branch.",receiptError:"Enter a valid receipt number.",same:"This card already earned a stamp today.",goal:"This card already completed the weekly challenge.",unlocked:"Fifth stamp added. The reward is ready!",stamped:"Paid visit recorded.",noReward:"No reward to redeem.",spent:"This reward has already been redeemed.",redeemed:"Reward redeemed. The code can’t be reused.",goCashier:"Try a visit in the cashier demo →"},
 fr:{customer:"Carte client",staff:"Démo caisse",eyebrow:"LE CLUB ASKIM",hero:"Et de cinq !",line:"Cinq visites payées dans la semaine. Askim vous offre la prochaine gourmandise.",weeks:"Du lundi au dimanche · heure d’Alger",weekOf:"Semaine du",stamps:"visites payées",enrol:"Créer une carte démo",join:"Scannez le QR du comptoir une seule fois pour ouvrir votre carte. Présentez-la après le paiement.",member:"Membre démo",locked:"Encore quelques visites",ready:"Votre récompense est débloquée",usedReward:"Récompense utilisée",rule:"Un tampon par jour et par client, dans les deux restaurants.",example:"Démo uniquement. Ce n’est pas une offre réelle.",offerLabel:"Récompense après cinq visites",editOffer:"Modifier la récompense",offerName:"Nom de la récompense",offerTerms:"Conditions (facultatives)",saveOffer:"Enregistrer la récompense",offerSaved:"Récompense enregistrée pour les prochains déblocages.",offerInvalid:"Saisissez un nom de 70 caractères maximum et des conditions de 180 caractères maximum.",offerRule:"Les récompenses déjà obtenues ne changent pas.",wallet:"Les boutons Wallet ne sont pas connectés dans cette démo. La carte web fonctionne sans Wallet.",simulation:"Démo interactive · aucune commande ni récompense réelle",staffTitle:"Valider une visite payée",staffLine:"En service, le personnel vérifie le ticket avant de valider la visite. Ici, vous pouvez faire avancer la date de test.",branch:"Restaurant",receipt:"Numéro de ticket",confirm:"Valider la visite payée",redeem:"Utiliser la récompense démo",next:"Jour suivant",nextWeek:"Semaine suivante",restart:"Réinitialiser",day:"Date de test",enroll:"Créez d’abord la carte démo.",duplicate:"Ce ticket a déjà été utilisé dans ce restaurant.",receiptError:"Saisissez un numéro de ticket valide.",same:"Cette carte a déjà reçu un tampon aujourd’hui.",goal:"Le défi de la semaine est déjà terminé.",unlocked:"Cinquième tampon ajouté. La récompense est prête !",stamped:"Visite payée enregistrée.",noReward:"Aucune récompense disponible.",spent:"Cette récompense a déjà été utilisée.",redeemed:"Récompense utilisée. Le code n’est plus valable.",goCashier:"Simuler une visite à la caisse →"}
};
const events={enroll:"enroll",receipt:"receiptError",duplicate:"duplicate",day:"same",goal:"goal",unlocked:"unlocked",stamped:"stamped",locked:"noReward",used:"spent",redeemed:"redeemed"};
const storeKey="askim-demo-rewards-v1";

export default function Rewards(){
 const [lang,setLang]=useState("en"),[state,setState]=useState(startDemo),[panel,setPanel]=useState("customer"),[branch,setBranch]=useState("el-hadjar"),[receipt,setReceipt]=useState(""),[event,setEvent]=useState(""),[mounted,setMounted]=useState(false);
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem(storeKey));if(saved?.visits&&saved?.rewards)setState(saved);}catch{}setMounted(true);},[]);
 useEffect(()=>{if(mounted)try{localStorage.setItem(storeKey,JSON.stringify(state));}catch{}},[state,mounted]);
 const c=copy[lang], info=snapshot(state), offer=state.offer??defaultOffer, seenOffer=info.reward?(info.reward.offer??defaultOffer):offer;
 const shown=(d)=>new Intl.DateTimeFormat(lang==="fr"?"fr-DZ":"en-GB",{day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(d+"T00:00:00Z"));
 const advance=(n)=>{setState(s=>({...s,day:moveDay(s.day,n)}));setEvent("");};
 const handleStamp=(e)=>{e.preventDefault();const result=stamp(state,branch,receipt||"DEMO-"+String(state.serial).padStart(3,"0"));setState(result.state);setEvent(result.event);if(result.state!==state)setReceipt("");};
 const saveOffer=(e)=>{
  e.preventDefault();const form=new FormData(e.currentTarget);
  const next=changeOffer(state,String(form.get("name")??""),String(form.get("terms")??""));
  setEvent(next?"offerSaved":"offerInvalid");
  if(next)setState(next);
 };
 const handleRedeem=()=>{const result=redeem(state);setState(result.state);setEvent(result.event);};
 return <main className="ar-shell" lang={lang}>
  <header className="ar-top"><div className="ar-brand"><span aria-hidden="true">♥</span><div>ASKIM <strong>REWARDS</strong></div></div><button className="ar-lang" onClick={()=>setLang(lang==="en"?"fr":"en")}>{lang==="en"?"FR":"EN"}</button></header>
  <p className="ar-banner"><span aria-hidden="true">●</span> {c.simulation}</p>
  <nav aria-label={lang==="en"?"Demo views":"Vues de la démo"} className="ar-tabs">
   <button aria-pressed={panel==="customer"} onClick={()=>setPanel("customer")}>{c.customer}</button>
   <button aria-pressed={panel==="staff"} onClick={()=>setPanel("staff")}>{c.staff}</button>
  </nav>
  {panel==="customer"?<>
   <section className="ar-card">
    <p className="ar-kicker">{c.eyebrow}</p><h1>{c.hero}</h1><p className="ar-pitch">{c.line}</p>
    <div className="ar-progress"><div><p>{c.weekOf} {shown(info.week)}</p><strong>{info.count}<span> / {GOAL}</span></strong> {c.stamps}</div>
     <ol aria-label={c.stamps}>{Array.from({length:GOAL},(_,i)=><li key={i} className={i<info.count?"ar-earned":""} aria-label={i<info.count?"✓":String(i+1)}>{i<info.count?"✓":i+1}</li>)}</ol>
    </div>
    <p className="ar-window">{c.weeks}</p>
    <div className="ar-offer"><p>{c.offerLabel}</p><strong>{seenOffer.name}</strong>{seenOffer.terms&&<span>{seenOffer.terms}</span>}</div>
   </section>
   {!state.enrolled?<section className="ar-panel"><p>{c.join}</p><button className="ar-primary" onClick={()=>setState(s=>({...s,enrolled:true}))}>{c.enrol}</button></section>:<section className="ar-panel"><p className="ar-member">{c.member} · #AS-005</p>
    <h2>{info.reward?(info.reward.used?c.usedReward:c.ready):c.locked}</h2>
    {info.reward&&!info.reward.used&&<code>{info.reward.code}</code>}
    <p>{c.rule}</p><p>{c.example}</p><button className="ar-link" onClick={()=>setPanel("staff")}>{c.goCashier}</button>
   </section>}
   <p className="ar-foot">{c.wallet}</p>
  </>:<section className="ar-panel ar-staff">
   <p className="ar-kicker">{c.day} · {shown(state.day)}</p><h1>{c.staffTitle}</h1><p>{c.staffLine}</p>
   <div className="ar-clock"><button onClick={()=>advance(1)}>{c.next}</button><button onClick={()=>advance(7)}>{c.nextWeek}</button></div>
   <div className="ar-summary"><strong>{info.count} / {GOAL}</strong> {c.stamps} · {c.weekOf} {shown(info.week)}</div>
   <form onSubmit={handleStamp}>
    <label>{c.branch}<select value={branch} onChange={e=>setBranch(e.target.value)}><option value="el-hadjar">El Hadjar</option><option value="sidi-amar">Sidi Amar</option></select></label>
    <label>{c.receipt}<input maxLength={40} value={receipt} onChange={e=>setReceipt(e.target.value)} placeholder={"DEMO-"+String(state.serial).padStart(3,"0")}/></label>
    <button className="ar-primary" type="submit">{c.confirm}</button>
   </form>
   <button className="ar-redeem" onClick={handleRedeem}>{c.redeem}</button>
   <details className="ar-edit">
    <summary>{c.editOffer}</summary>
    <p>{c.offerRule}</p>
    <form onSubmit={saveOffer} key={offer.name+"|"+offer.terms}>
     <label>{c.offerName}<input name="name" required maxLength={70} defaultValue={offer.name}/></label>
     <label>{c.offerTerms}<input name="terms" maxLength={180} defaultValue={offer.terms}/></label>
     <button type="submit">{c.saveOffer}</button>
    </form>
   </details>
   {event&&<p role="status" className="ar-feedback">{c[events[event]??event]}</p>}
   <button className="ar-link" onClick={()=>{setState(startDemo());setReceipt("");setEvent("");setPanel("customer");}}>{c.restart}</button>
  </section>}
 </main>;
}
