export interface Country {
  code: string
  name: string
  nameAr: string
  currency: string
  currencySymbol: string
  currencySymbolAr: string
  flag: string
  phonePrefix: string
}

export const MENA_COUNTRIES: Country[] = [
  {
    code: 'SA',
    name: 'Saudi Arabia',
    nameAr: 'المملكة العربية السعودية',
    currency: 'SAR',
    currencySymbol: 'SAR',
    currencySymbolAr: 'ر.س',
    flag: '🇸🇦',
    phonePrefix: '+966',
  },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    nameAr: 'الإمارات العربية المتحدة',
    currency: 'AED',
    currencySymbol: 'AED',
    currencySymbolAr: 'د.إ',
    flag: '🇦🇪',
    phonePrefix: '+971',
  },
  {
    code: 'EG',
    name: 'Egypt',
    nameAr: 'مصر',
    currency: 'EGP',
    currencySymbol: 'EGP',
    currencySymbolAr: 'ج.م',
    flag: '🇪🇬',
    phonePrefix: '+20',
  },
  {
    code: 'KW',
    name: 'Kuwait',
    nameAr: 'الكويت',
    currency: 'KWD',
    currencySymbol: 'KWD',
    currencySymbolAr: 'د.ك',
    flag: '🇰🇼',
    phonePrefix: '+965',
  },
  {
    code: 'QA',
    name: 'Qatar',
    nameAr: 'قطر',
    currency: 'QAR',
    currencySymbol: 'QAR',
    currencySymbolAr: 'ر.ق',
    flag: '🇶🇦',
    phonePrefix: '+974',
  },
  {
    code: 'BH',
    name: 'Bahrain',
    nameAr: 'البحرين',
    currency: 'BHD',
    currencySymbol: 'BHD',
    currencySymbolAr: 'د.ب',
    flag: '🇧🇭',
    phonePrefix: '+973',
  },
  {
    code: 'OM',
    name: 'Oman',
    nameAr: 'عُمان',
    currency: 'OMR',
    currencySymbol: 'OMR',
    currencySymbolAr: 'ر.ع',
    flag: '🇴🇲',
    phonePrefix: '+968',
  },
  {
    code: 'JO',
    name: 'Jordan',
    nameAr: 'الأردن',
    currency: 'JOD',
    currencySymbol: 'JOD',
    currencySymbolAr: 'د.أ',
    flag: '🇯🇴',
    phonePrefix: '+962',
  },
  {
    code: 'LB',
    name: 'Lebanon',
    nameAr: 'لبنان',
    currency: 'LBP',
    currencySymbol: 'LBP',
    currencySymbolAr: 'ل.ل',
    flag: '🇱🇧',
    phonePrefix: '+961',
  },
  {
    code: 'MA',
    name: 'Morocco',
    nameAr: 'المغرب',
    currency: 'MAD',
    currencySymbol: 'MAD',
    currencySymbolAr: 'د.م',
    flag: '🇲🇦',
    phonePrefix: '+212',
  },
  {
    code: 'TN',
    name: 'Tunisia',
    nameAr: 'تونس',
    currency: 'TND',
    currencySymbol: 'TND',
    currencySymbolAr: 'د.ت',
    flag: '🇹🇳',
    phonePrefix: '+216',
  },
  {
    code: 'IQ',
    name: 'Iraq',
    nameAr: 'العراق',
    currency: 'IQD',
    currencySymbol: 'IQD',
    currencySymbolAr: 'د.ع',
    flag: '🇮🇶',
    phonePrefix: '+964',
  },
]

export const COUNTRY_MAP = Object.fromEntries(
  MENA_COUNTRIES.map((c) => [c.code, c])
)

export const CURRENCIES = [...new Set(MENA_COUNTRIES.map((c) => c.currency)), 'USD']
