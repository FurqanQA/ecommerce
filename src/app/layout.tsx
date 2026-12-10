import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { brand } from '@/lib/brand';
import Shell from '@/components/shell';
import './globals.css';
export const metadata:Metadata={metadataBase:new URL(brand.siteUrl),title:{default:`${brand.name} — Wear Your Identity.`,template:`%s | ${brand.name}`},description:'Contemporary luxury menswear for the Gulf. Explore the collection and create your signature look in the Virtual Outfit Studio.',openGraph:{title:`${brand.name} — Wear Your Identity.`,description:'Don’t Just Shop. Style Yourself.',images:[{url:'/images/editorial.webp',width:1536,height:1024}],type:'website'},robots:{index:false,follow:true},icons:{icon:'/icon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){const style=Object.fromEntries(Object.entries(brand.colors).map(([k,v])=>[`--${k}`,v])) as CSSProperties;return <html lang="en" dir="ltr" suppressHydrationWarning><body style={style}><Shell>{children}</Shell></body></html>;}
