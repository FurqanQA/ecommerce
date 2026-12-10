import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProduct, categories, products } from '@/lib/data';
import { brand } from '@/lib/brand';
import { Catalog, ProductDetail, Wishlist, BagPage } from '@/components/shopping';
import Studio from '@/components/studio';
import Checkout, { Confirmation } from '@/components/checkout';
import { InfoPage, Looks, Presentation } from '@/components/pages';
type Props={params:Promise<{slug:string[]}>;searchParams:Promise<Record<string,string|undefined>>};
const pages=['shop','wishlist','bag','checkout','confirmation','studio','looks','about','contact','delivery','privacy','presentation'];
export function generateStaticParams(){return [...pages.map(p=>({slug:[p]})),...products.map(p=>({slug:['product',p.id]})),...categories.map(c=>({slug:['category',c.id]})),...['Essentials','Modern Heritage','Ramadan & Eid','After Hours'].map(c=>({slug:['collection',c]}))];}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const product=slug[0]==='product'?getProduct(slug[1]):null;return {title:product?.name??(slug[1]??slug[0]).replace(/-/g,' ').replace(/^./,s=>s.toUpperCase())};}
export default async function Page({params,searchParams}:Props){const {slug}=await params;const query=await searchParams;const [page,id]=slug;
 if(page==='product'&&slug.length===2){const p=getProduct(id);if(!p)notFound();return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Product',name:p.name,description:`Illustrated fictional demo product. ${p.fabric}`,image:p.image,brand:{'@type':'Brand',name:brand.name},sku:p.id,offers:{'@type':'Offer',price:p.prices.AED,priceCurrency:'AED',availability:'https://schema.org/InStock'}}).replace(/</g,'\\u003c')}}/><div className="page-wrap"><ProductDetail id={id}/></div></>;}
 if(page==='category'&&categories.some(c=>c.id===id)&&slug.length===2)return <Catalog key={id} category={id}/>;
 if(page==='collection'&&['Essentials','Modern Heritage','Ramadan & Eid','After Hours'].includes(id)&&slug.length===2)return <Catalog key={id} collection={id}/>;
 if(slug.length!==1||!pages.includes(page))notFound();
 switch(page){case 'shop':return <Catalog sort={query.sort}/>;case 'studio':return <Studio initialProduct={query.product}/>;case 'wishlist':return <Wishlist/>;case 'bag':return <BagPage/>;case 'checkout':return <Checkout/>;case 'confirmation':return <Confirmation id={query.order}/>;case 'looks':return <Looks/>;case 'presentation':return <Presentation/>;default:return <InfoPage page={page}/>;}
}
