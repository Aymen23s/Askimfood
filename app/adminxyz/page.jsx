import {redirect} from 'next/navigation'
import Staff from '../staff/staff'
export const metadata={title:'Askim Food',robots:{index:false,follow:false},referrer:'no-referrer'}
export default function Owner(){
 if(process.env.ASKIM_MENU_ONLY==='1') redirect('https://askim-git-nextjs-xyz-3783.vercel.app/adminxyz')
 return <Staff owner/>
}
