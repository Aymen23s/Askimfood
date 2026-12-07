import { redirect } from 'next/navigation';
import Staff from './staff';
export const metadata={title:'Askim Food | Staff',robots:{index:false,follow:false}};
export default function StaffPage(){
  if (process.env.ASKIM_MENU_ONLY === "1") redirect("https://askim-git-nextjs-xyz-3783.vercel.app/staff");
  return <Staff rewardsEnabled={process.env.ASKIM_REWARDS_STAFF === "1"}/>;
}
