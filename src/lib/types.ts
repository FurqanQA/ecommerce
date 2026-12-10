export type Language = 'en' | 'ar';
export type CountryCode = 'AE' | 'SA' | 'QA' | 'KW' | 'BH' | 'OM';
export type Currency = 'AED' | 'SAR' | 'QAR' | 'KWD' | 'BHD' | 'OMR';
export type Category = 'shirts' | 'tees' | 'polos' | 'trousers' | 'outerwear' | 'footwear' | 'watches' | 'accessories' | 'traditional';
export type Collection = 'Essentials' | 'Modern Heritage' | 'Ramadan & Eid' | 'After Hours';
export type Slot = 'top' | 'bottom' | 'outerwear' | 'footwear' | 'watch' | 'accessory' | 'traditional';
export interface Country { code: CountryCode; name: string; ar: string; currency: Currency; tax: number; shipping: number; freeShipping: number; delivery: string; deliveryAr: string; payments: string[] }
export interface Variant { color: string; ar: string; hex: string; stock: number; surcharge: number }
export interface Product { id: string; name: string; ar: string; category: Category; collection: Collection; occasion: string; prices: Record<Currency, number>; variants: Variant[]; sizes: string[]; slot: Slot; featured: boolean; garment: boolean; fabric: string; fabricAr: string; image: string }
export interface CartItem { key: string; productId: string; variant: number; size: string; quantity: number }
export interface OutfitItem { productId: string; variant: number; size: string }
export interface Outfit { id: string; name: string; items: OutfitItem[] }
export interface Customer { name: string; email: string; phone: string }
export interface Address { city: string; street: string; country: CountryCode }
export interface Order { id: string; createdAt: string; country: CountryCode; items: CartItem[]; total: number; payment: string; customer: Customer; address: Address }
export interface Discount { code: string; rate: number }
export interface PaymentSettings { demo: boolean; methods: string[] }
export interface GarmentAsset { slot: Slot; layer: number; canvas: [number, number]; anchor: [number, number]; path: string; kind: 'illustration' | 'photo' }
export interface Wishlist { productIds: string[] }
