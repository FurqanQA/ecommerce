import { products } from './data';
import type { GarmentAsset } from './types';
// Change kind to 'photo' and path to an aligned transparent asset; no component edits needed.
export const studioAssets:Record<string,GarmentAsset> = Object.fromEntries(products.flatMap(p=>p.variants.map((_,i)=>[`${p.id}:${i}`,{slot:p.slot,layer:{bottom:10,footwear:20,top:30,traditional:40,outerwear:50,watch:60,accessory:70}[p.slot],canvas:[400,700],anchor:[200,350],path:`/studio/${p.id}-${i}.webp`,kind:'illustration'}])));
export const baseModelAsset:{kind:'illustration'|'photo';path:string}={kind:'illustration',path:'/studio/model-base.webp'};
