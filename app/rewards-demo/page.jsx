import Rewards from "./rewards";
import "./rewards.css";
import {notFound} from "next/navigation";

export const metadata={title:"Askim Rewards | Prototype",robots:{index:false,follow:false}};
export default function RewardsDemo(){
 if(process.env.VERCEL_ENV==="production")notFound();
 return <Rewards/>;
}
