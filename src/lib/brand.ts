import type { Country, CountryCode } from './types';
export const brand = {
  name: 'VELORA', logo: '', tagline: 'Wear Your Identity.', taglineAr: 'ارتدِ هويتك.', siteUrl: 'http://localhost:3000',
  colors: { obsidian: '#0B0B0D', ivory: '#F5F2EB', sand: '#D8C8B5', gold: '#C8A97E', charcoal: '#202024', white: '#FFFFFF' },
  email: 'hello@velora.example', whatsapp: '', instagram: '', defaultCountry: 'AE' as CountryCode,
  discount: { code: 'WELCOME10', rate: 0.1 },
  countries: [
    { code: 'AE', name: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة', currency: 'AED', tax: .05, shipping: 25, freeShipping: 500, delivery: '2–4 business days', deliveryAr: '٢–٤ أيام عمل', payments: ['Visa', 'Mastercard', 'Apple Pay', 'Google Pay', 'Cash on Delivery', 'Tabby', 'Tamara'] },
    { code: 'SA', name: 'Saudi Arabia', ar: 'المملكة العربية السعودية', currency: 'SAR', tax: .15, shipping: 30, freeShipping: 550, delivery: '3–5 business days', deliveryAr: '٣–٥ أيام عمل', payments: ['Visa', 'Mastercard', 'Apple Pay', 'Google Pay', 'Cash on Delivery', 'Tabby', 'Tamara', 'Mada'] },
    { code: 'QA', name: 'Qatar', ar: 'قطر', currency: 'QAR', tax: 0, shipping: 25, freeShipping: 500, delivery: '3–5 business days', deliveryAr: '٣–٥ أيام عمل', payments: ['Visa', 'Mastercard', 'Apple Pay', 'Google Pay', 'Cash on Delivery'] },
    { code: 'KW', name: 'Kuwait', ar: 'الكويت', currency: 'KWD', tax: 0, shipping: 2.5, freeShipping: 45, delivery: '3–5 business days', deliveryAr: '٣–٥ أيام عمل', payments: ['Visa', 'Mastercard', 'Apple Pay', 'Google Pay', 'Cash on Delivery', 'KNET'] },
    { code: 'BH', name: 'Bahrain', ar: 'البحرين', currency: 'BHD', tax: .1, shipping: 2.5, freeShipping: 50, delivery: '3–5 business days', deliveryAr: '٣–٥ أيام عمل', payments: ['Visa', 'Mastercard', 'Apple Pay', 'Google Pay', 'Cash on Delivery', 'Benefit'] },
    { code: 'OM', name: 'Oman', ar: 'عُمان', currency: 'OMR', tax: .05, shipping: 2.5, freeShipping: 50, delivery: '3–5 business days', deliveryAr: '٣–٥ أيام عمل', payments: ['Visa', 'Mastercard', 'Apple Pay', 'Google Pay', 'Cash on Delivery'] },
  ] satisfies Country[],
};
export const countryByCode = (code: CountryCode): Country => brand.countries.find(c => c.code === code) ?? brand.countries[0];
