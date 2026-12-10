'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { brand } from './brand';
import { getProduct, presets } from './data';
import { lineKey, validItem, wear } from './commerce';
import type { CartItem, CountryCode, Language, Order, Outfit, OutfitItem } from './types';
interface Store { language:Language;country:CountryCode;cart:CartItem[];wishlist:string[];outfit:OutfitItem[];previous:OutfitItem[][];saved:Outfit[];orders:Order[];recent:string[];discount:string;introSeen:boolean;setLanguage:(v:Language)=>void;setCountry:(v:CountryCode)=>void;add:(items:OutfitItem[])=>void;quantity:(key:string,n:number)=>void;remove:(key:string)=>void;toggleWish:(id:string)=>void;wear:(item:OutfitItem)=>void;unwear:(id:string)=>void;undo:()=>void;resetOutfit:()=>void;setOutfit:(items:OutfitItem[])=>void;saveLook:()=>void;placeOrder:(order:Order)=>void;setDiscount:(s:string)=>void;remember:(s:string)=>void;seen:()=>void;reset:()=>void }
const initial={language:'en' as Language,country:brand.defaultCountry,cart:[],wishlist:[],outfit:presets[4].items,previous:[],saved:[],orders:[],recent:[],discount:'',introSeen:false};
export const useStore=create<Store>()(persist((set)=>({...initial,
setLanguage:language=>set({language}),setCountry:country=>set({country}),
add:items=>set(s=>{const cart=[...s.cart];for(const i of items){if(!validItem({...i,quantity:1}))continue;const key=lineKey(i.productId,i.variant,i.size);const old=cart.find(x=>x.key===key);const stock=getProduct(i.productId)!.variants[i.variant].stock;const used=cart.filter(x=>x.productId===i.productId&&x.variant===i.variant).reduce((n,x)=>n+x.quantity,0);if(used>=stock)continue;if(old){cart[cart.indexOf(old)]={...old,quantity:old.quantity+1};}else cart.push({...i,key,quantity:1});}return {cart};}),
quantity:(key,n)=>set(s=>({cart:s.cart.map(i=>i.key===key?{...i,quantity:Math.min(getProduct(i.productId)!.variants[i.variant].stock-s.cart.filter(x=>x.key!==key&&x.productId===i.productId&&x.variant===i.variant).reduce((sum,x)=>sum+x.quantity,0),Math.max(1,n))}:i)})),remove:key=>set(s=>({cart:s.cart.filter(i=>i.key!==key)})),
toggleWish:id=>set(s=>({wishlist:s.wishlist.includes(id)?s.wishlist.filter(x=>x!==id):[...s.wishlist,id]})),
wear:item=>set(s=>({previous:[...s.previous.slice(-19),s.outfit],outfit:wear(s.outfit,item)})),unwear:id=>set(s=>({previous:[...s.previous,s.outfit],outfit:s.outfit.filter(i=>i.productId!==id)})),
undo:()=>set(s=>s.previous.length?{outfit:s.previous.at(-1)!,previous:s.previous.slice(0,-1)}:{}),resetOutfit:()=>set(s=>({previous:[...s.previous,s.outfit],outfit:[]})),setOutfit:outfit=>set(s=>({previous:[...s.previous,s.outfit],outfit})),
saveLook:()=>set(s=>({saved:[...s.saved,{id:`look-${Date.now()}`,name:`Look ${s.saved.length+1}`,items:s.outfit}]})),placeOrder:order=>set(s=>({orders:[order,...s.orders],cart:[],discount:''})),setDiscount:discount=>set({discount}),remember:q=>set(s=>({recent:[q,...s.recent.filter(x=>x!==q)].slice(0,5)})),seen:()=>set({introSeen:true}),reset:()=>set({...initial,introSeen:true}),
}),{name:'velora-demo-v1',skipHydration:true,partialize:s=>({language:s.language,country:s.country,cart:s.cart,wishlist:s.wishlist,outfit:s.outfit,saved:s.saved,orders:s.orders,recent:s.recent,discount:s.discount,introSeen:s.introSeen}),merge:(persisted,current)=>{const p=(persisted??{}) as Partial<Store>;return {...current,...p,cart:Array.isArray(p.cart)?p.cart.filter(validItem):[],country:brand.countries.some(c=>c.code===p.country)?p.country!:brand.defaultCountry,language:p.language==='ar'?'ar':'en'};}}));
