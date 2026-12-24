import "./globals.css";
export const metadata={referrer:"no-referrer",title:"Askim Food | Menu Digital",description:"Découvrez notre carte interactive en arabe, français et anglais.",icons:{icon:"/profile.png"},openGraph:{title:"Askim Food | Menu Digital",description:"Notre carte interactive en trois langues.",images:["https://askim-food-menu.vercel.app/profile.png"]}};
export default function Layout({children}){return <html lang="ar" dir="rtl" suppressHydrationWarning><head><script src="/appearance.js" defer></script></head><body>{children}</body></html>;}
