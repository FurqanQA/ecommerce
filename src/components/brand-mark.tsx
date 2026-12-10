import Image from 'next/image';
import { brand } from '@/lib/brand';
export function BrandMark(){return brand.logo?<Image src={brand.logo} alt={brand.name} width={145} height={40}/>:<>{brand.name}</>;}
