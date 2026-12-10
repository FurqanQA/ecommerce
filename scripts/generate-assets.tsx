import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { mkdirSync, writeFileSync } from 'node:fs';
import { ProductArt } from '../src/components/art';
import { categories, products } from '../src/lib/data';
mkdirSync('public/products',{recursive:true});
for(const c of categories){const svg=renderToStaticMarkup(<ProductArt category={c.id}/>).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');writeFileSync(`public/products/${c.id}.svg`,svg);}

for(const p of products){const svg=renderToStaticMarkup(<ProductArt productId={p.id} category={p.category} color={p.variants[0].hex}/>).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');writeFileSync(`public/products/${p.id}.svg`,svg);}
