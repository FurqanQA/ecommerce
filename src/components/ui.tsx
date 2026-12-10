'use client';
import { createContext, useContext, useEffect, useRef, useId, type ReactNode } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { money } from '@/lib/commerce';
export const UIContext=createContext<{bag:()=>void;search:()=>void;quick:(id:string)=>void;toast:(s:string)=>void}>({bag:()=>{},search:()=>{},quick:()=>{},toast:()=>{}});
export const useUI=()=>useContext(UIContext);
export function useLocale(){const language=useStore(s=>s.language);return {ar:language==='ar',language,t:(en:string,ar:string)=>language==='ar'?ar:en};}
export function Price({value}:{value:number}){const country=useStore(s=>s.country);const lang=useStore(s=>s.language);return <span dir="auto">{money(value,country,lang)}</span>;}
export function Modal({title,children,onClose,side=false}:{title:string;children:ReactNode;onClose:()=>void;side?:boolean}){
const titleId=useId();const ref=useRef<HTMLDialogElement>(null);useEffect(()=>{const el=ref.current;el?.showModal();const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{el?.close();document.body.style.overflow=old;};},[]);
return <dialog ref={ref} className={side?'modal drawer':'modal'} onCancel={onClose} onClick={e=>{if(e.target===e.currentTarget)onClose();}} aria-labelledby={titleId}><div className="modal-head"><h2 id={titleId}>{title}</h2><button className="icon-btn" aria-label="Close / إغلاق" onClick={onClose}><X size={22}/></button></div>{children}</dialog>;
}
export function SectionHeading({eyebrow,title,href,link}:{eyebrow:string;title:string;href?:string;link?:string}){return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{href&&<Link className="text-link" href={href}>{link}<ArrowUpRight size={17}/></Link>}</div>;}
export function Empty({title,text}:{title:string;text:string}){const {t}=useLocale();return <div className="empty"><span className="empty-mark">V.</span><h2>{title}</h2><p>{text}</p><Link className="btn" href="/shop">{t('Explore the collection','اكتشف المجموعة')}<ArrowUpRight size={17}/></Link></div>;}
