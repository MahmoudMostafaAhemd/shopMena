export interface PaymentMethod {
  id: 'fawry' | 'stc_pay' | 'payoneer' | 'bank_transfer'
  name: string
  nameAr: string
  logo: string
  available_countries: string[]
  min_payout: number
  currency: string
  description: string
  descriptionAr: string
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'fawry',
    name: 'Fawry',
    nameAr: 'فوري',
    logo: '/payment/fawry.svg',
    available_countries: ['EG'],
    min_payout: 50,
    currency: 'EGP',
    description: 'Cash pickup or mobile wallet in Egypt',
    descriptionAr: 'استلام نقدي أو محفظة إلكترونية في مصر',
  },
  {
    id: 'stc_pay',
    name: 'STC Pay',
    nameAr: 'STC Pay',
    logo: '/payment/stc-pay.svg',
    available_countries: ['SA', 'KW', 'BH'],
    min_payout: 50,
    currency: 'SAR',
    description: 'Digital wallet for Saudi Arabia & Gulf',
    descriptionAr: 'محفظة رقمية للمملكة العربية السعودية والخليج',
  },
  {
    id: 'payoneer',
    name: 'Payoneer',
    nameAr: 'بايونير',
    logo: '/payment/payoneer.svg',
    available_countries: ['SA', 'AE', 'EG', 'KW', 'QA', 'BH', 'OM', 'JO', 'LB', 'MA', 'TN', 'IQ'],
    min_payout: 20,
    currency: 'USD',
    description: 'International payments, receive in USD',
    descriptionAr: 'مدفوعات دولية، استلام بالدولار الأمريكي',
  },
  {
    id: 'bank_transfer',
    name: 'Bank Transfer',
    nameAr: 'تحويل بنكي',
    logo: '/payment/bank.svg',
    available_countries: ['SA', 'AE', 'EG', 'KW', 'QA', 'BH', 'OM', 'JO', 'LB', 'MA', 'TN', 'IQ'],
    min_payout: 100,
    currency: 'USD',
    description: 'Direct bank wire transfer (IBAN/SWIFT)',
    descriptionAr: 'حوالة بنكية مباشرة (IBAN/SWIFT)',
  },
]
