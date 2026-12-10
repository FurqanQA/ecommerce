import { countryByCode } from './brand';
import type { CountryCode } from './types';
export interface PaymentRequest { country:CountryCode; method:string; total:number; idempotencyKey:string }
export interface PaymentAdapter { authorize(request:PaymentRequest):Promise<{status:'simulated';reference:string}> }
export const demoPayment:PaymentAdapter={async authorize(r){if(!countryByCode(r.country).payments.includes(r.method))throw new Error('Payment method unavailable in this region');if(!Number.isFinite(r.total)||r.total<=0)throw new Error('Invalid order total');return {status:'simulated',reference:`DEMO-${r.idempotencyKey}`};}};
