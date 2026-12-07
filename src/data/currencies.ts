export interface CurrencySpec {
  code: string;
  name: string;
  monthlyMajor: number;
  yearlyMajor: number;
  decimals: 0 | 2 | 3;
  stripeHundredMultiplier?: boolean;
}

// Curated & comprehensive Stripe-supported presentment currencies (~135 ISO 4217 currencies)
export const SUPPORTED_CURRENCIES: CurrencySpec[] = [
  // Primary / Anchor Tiers
  { code: 'ZAR', name: 'South African Rand', monthlyMajor: 99, yearlyMajor: 999, decimals: 2 },
  { code: 'USD', name: 'US Dollar', monthlyMajor: 4.99, yearlyMajor: 49.99, decimals: 2 },
  { code: 'EUR', name: 'Euro', monthlyMajor: 4.99, yearlyMajor: 49.99, decimals: 2 },
  { code: 'GBP', name: 'British Pound', monthlyMajor: 3.99, yearlyMajor: 39.99, decimals: 2 },
  { code: 'CAD', name: 'Canadian Dollar', monthlyMajor: 6.99, yearlyMajor: 69.99, decimals: 2 },
  { code: 'AUD', name: 'Australian Dollar', monthlyMajor: 7.49, yearlyMajor: 74.99, decimals: 2 },

  // Global Alphabetical (A - Z)
  { code: 'AED', name: 'UAE Dirham', monthlyMajor: 18.5, yearlyMajor: 185, decimals: 2 },
  { code: 'AFN', name: 'Afghan Afghani', monthlyMajor: 350, yearlyMajor: 3500, decimals: 2 },
  { code: 'ALL', name: 'Albanian Lek', monthlyMajor: 450, yearlyMajor: 4500, decimals: 2 },
  { code: 'AMD', name: 'Armenian Dram', monthlyMajor: 1950, yearlyMajor: 19500, decimals: 2 },
  { code: 'ANG', name: 'Netherlands Antillean Guilder', monthlyMajor: 8.99, yearlyMajor: 89.99, decimals: 2 },
  { code: 'AOA', name: 'Angolan Kwanza', monthlyMajor: 4500, yearlyMajor: 45000, decimals: 2 },
  { code: 'ARS', name: 'Argentine Peso', monthlyMajor: 4900, yearlyMajor: 49000, decimals: 2 },
  { code: 'AWG', name: 'Aruban Florin', monthlyMajor: 8.99, yearlyMajor: 89.99, decimals: 2 },
  { code: 'AZN', name: 'Azerbaijani Manat', monthlyMajor: 8.49, yearlyMajor: 84.99, decimals: 2 },
  { code: 'BAM', name: 'Bosnia-Herzegovina Convertible Mark', monthlyMajor: 8.99, yearlyMajor: 89.99, decimals: 2 },
  { code: 'BBD', name: 'Barbadian Dollar', monthlyMajor: 9.99, yearlyMajor: 99.99, decimals: 2 },
  { code: 'BDT', name: 'Bangladeshi Taka', monthlyMajor: 590, yearlyMajor: 5900, decimals: 2 },
  { code: 'BGN', name: 'Bulgarian Lev', monthlyMajor: 9.49, yearlyMajor: 94.9, decimals: 2 },
  { code: 'BHD', name: 'Bahraini Dinar', monthlyMajor: 1.9, yearlyMajor: 19, decimals: 3 },
  { code: 'BIF', name: 'Burundian Franc', monthlyMajor: 14500, yearlyMajor: 145000, decimals: 0 },
  { code: 'BMD', name: 'Bermudian Dollar', monthlyMajor: 4.99, yearlyMajor: 49.99, decimals: 2 },
  { code: 'BND', name: 'Brunei Dollar', monthlyMajor: 6.49, yearlyMajor: 64.99, decimals: 2 },
  { code: 'BOB', name: 'Bolivian Boliviano', monthlyMajor: 34.5, yearlyMajor: 345, decimals: 2 },
  { code: 'BRL', name: 'Brazilian Real', monthlyMajor: 28.9, yearlyMajor: 289, decimals: 2 },
  { code: 'BSD', name: 'Bahamian Dollar', monthlyMajor: 4.99, yearlyMajor: 49.99, decimals: 2 },
  { code: 'BWP', name: 'Botswana Pula', monthlyMajor: 68, yearlyMajor: 680, decimals: 2 },
  { code: 'BYN', name: 'Belarusian Ruble', monthlyMajor: 16.5, yearlyMajor: 165, decimals: 2 },
  { code: 'BZD', name: 'Belize Dollar', monthlyMajor: 9.99, yearlyMajor: 99.99, decimals: 2 },
  { code: 'CDF', name: 'Congolese Franc', monthlyMajor: 14200, yearlyMajor: 142000, decimals: 2 },
  { code: 'CHF', name: 'Swiss Franc', monthlyMajor: 4.49, yearlyMajor: 44.99, decimals: 2 },
  { code: 'CLP', name: 'Chilean Peso', monthlyMajor: 4700, yearlyMajor: 47000, decimals: 0 },
  { code: 'CNY', name: 'Chinese Yuan', monthlyMajor: 35, yearlyMajor: 350, decimals: 2 },
  { code: 'COP', name: 'Colombian Peso', monthlyMajor: 21000, yearlyMajor: 210000, decimals: 2 },
  { code: 'CRC', name: 'Costa Rican Colon', monthlyMajor: 2550, yearlyMajor: 25500, decimals: 2 },
  { code: 'CVE', name: 'Cape Verdean Escudo', monthlyMajor: 510, yearlyMajor: 5100, decimals: 2 },
  { code: 'CZK', name: 'Czech Koruna', monthlyMajor: 119, yearlyMajor: 1190, decimals: 2 },
  { code: 'DJF', name: 'Djiboutian Franc', monthlyMajor: 890, yearlyMajor: 8900, decimals: 0 },
  { code: 'DKK', name: 'Danish Krone', monthlyMajor: 35, yearlyMajor: 350, decimals: 2 },
  { code: 'DOP', name: 'Dominican Peso', monthlyMajor: 299, yearlyMajor: 2990, decimals: 2 },
  { code: 'DZD', name: 'Algerian Dinar', monthlyMajor: 670, yearlyMajor: 6700, decimals: 2 },
  { code: 'EGP', name: 'Egyptian Pound', monthlyMajor: 245, yearlyMajor: 2450, decimals: 2 },
  { code: 'ETB', name: 'Ethiopian Birr', monthlyMajor: 620, yearlyMajor: 6200, decimals: 2 },
  { code: 'FJD', name: 'Fijian Dollar', monthlyMajor: 11.49, yearlyMajor: 114.99, decimals: 2 },
  { code: 'FKP', name: 'Falkland Islands Pound', monthlyMajor: 3.99, yearlyMajor: 39.99, decimals: 2 },
  { code: 'GEL', name: 'Georgian Lari', monthlyMajor: 13.9, yearlyMajor: 139, decimals: 2 },
  { code: 'GHS', name: 'Ghanaian Cedi', monthlyMajor: 75, yearlyMajor: 750, decimals: 2 },
  { code: 'GIP', name: 'Gibraltar Pound', monthlyMajor: 3.99, yearlyMajor: 39.99, decimals: 2 },
  { code: 'GMD', name: 'Gambian Dalasi', monthlyMajor: 350, yearlyMajor: 3500, decimals: 2 },
  { code: 'GNF', name: 'Guinean Franc', monthlyMajor: 43000, yearlyMajor: 430000, decimals: 0 },
  { code: 'GTQ', name: 'Guatemalan Quetzal', monthlyMajor: 39, yearlyMajor: 390, decimals: 2 },
  { code: 'GYD', name: 'Guyanese Dollar', monthlyMajor: 1050, yearlyMajor: 10500, decimals: 2 },
  { code: 'HKD', name: 'Hong Kong Dollar', monthlyMajor: 39, yearlyMajor: 390, decimals: 2 },
  { code: 'HNL', name: 'Honduran Lempira', monthlyMajor: 125, yearlyMajor: 1250, decimals: 2 },
  { code: 'HTG', name: 'Haitian Gourde', monthlyMajor: 660, yearlyMajor: 6600, decimals: 2 },
  { code: 'HUF', name: 'Hungarian Forint', monthlyMajor: 1890, yearlyMajor: 18900, decimals: 2 },
  { code: 'IDR', name: 'Indonesian Rupiah', monthlyMajor: 79000, yearlyMajor: 790000, decimals: 2 },
  { code: 'ILS', name: 'Israeli New Shekel', monthlyMajor: 18.9, yearlyMajor: 189, decimals: 2 },
  { code: 'INR', name: 'Indian Rupee', monthlyMajor: 399, yearlyMajor: 3999, decimals: 2 },
  { code: 'ISK', name: 'Icelandic Krona', monthlyMajor: 690, yearlyMajor: 6900, decimals: 0, stripeHundredMultiplier: true },
  { code: 'JMD', name: 'Jamaican Dollar', monthlyMajor: 790, yearlyMajor: 7900, decimals: 2 },
  { code: 'JOD', name: 'Jordanian Dinar', monthlyMajor: 3.5, yearlyMajor: 35, decimals: 3 },
  { code: 'JPY', name: 'Japanese Yen', monthlyMajor: 750, yearlyMajor: 7500, decimals: 0 },
  { code: 'KES', name: 'Kenyan Shilling', monthlyMajor: 650, yearlyMajor: 6500, decimals: 2 },
  { code: 'KGS', name: 'Kyrgyzstani Som', monthlyMajor: 435, yearlyMajor: 4350, decimals: 2 },
  { code: 'KHR', name: 'Cambodian Riel', monthlyMajor: 20500, yearlyMajor: 205000, decimals: 2 },
  { code: 'KMF', name: 'Comorian Franc', monthlyMajor: 2290, yearlyMajor: 22900, decimals: 0 },
  { code: 'KRW', name: 'South Korean Won', monthlyMajor: 6900, yearlyMajor: 69000, decimals: 0 },
  { code: 'KWD', name: 'Kuwaiti Dinar', monthlyMajor: 1.5, yearlyMajor: 15, decimals: 3 },
  { code: 'KYD', name: 'Cayman Islands Dollar', monthlyMajor: 4.19, yearlyMajor: 41.99, decimals: 2 },
  { code: 'KZT', name: 'Kazakhstani Tenge', monthlyMajor: 2450, yearlyMajor: 24500, decimals: 2 },
  { code: 'LAK', name: 'Lao Kip', monthlyMajor: 109000, yearlyMajor: 1090000, decimals: 2 },
  { code: 'LBP', name: 'Lebanese Pound', monthlyMajor: 448000, yearlyMajor: 4480000, decimals: 2 },
  { code: 'LKR', name: 'Sri Lankan Rupee', monthlyMajor: 1490, yearlyMajor: 14900, decimals: 2 },
  { code: 'LRD', name: 'Liberian Dollar', monthlyMajor: 960, yearlyMajor: 9600, decimals: 2 },
  { code: 'LSL', name: 'Lesotho Loti', monthlyMajor: 99, yearlyMajor: 999, decimals: 2 },
  { code: 'MAD', name: 'Moroccan Dirham', monthlyMajor: 49, yearlyMajor: 490, decimals: 2 },
  { code: 'MDL', name: 'Moldovan Leu', monthlyMajor: 89, yearlyMajor: 890, decimals: 2 },
  { code: 'MGA', name: 'Malagasy Ariary', monthlyMajor: 23000, yearlyMajor: 230000, decimals: 0 },
  { code: 'MKD', name: 'Macedonian Denar', monthlyMajor: 285, yearlyMajor: 2850, decimals: 2 },
  { code: 'MMK', name: 'Myanmar Kyat', monthlyMajor: 10500, yearlyMajor: 105000, decimals: 2 },
  { code: 'MNT', name: 'Mongolian Tugrik', monthlyMajor: 17000, yearlyMajor: 170000, decimals: 2 },
  { code: 'MOP', name: 'Macanese Pataca', monthlyMajor: 40, yearlyMajor: 400, decimals: 2 },
  { code: 'MUR', name: 'Mauritian Rupee', monthlyMajor: 230, yearlyMajor: 2300, decimals: 2 },
  { code: 'MVR', name: 'Maldivian Rufiyaa', monthlyMajor: 77, yearlyMajor: 770, decimals: 2 },
  { code: 'MWK', name: 'Malawian Kwacha', monthlyMajor: 8700, yearlyMajor: 87000, decimals: 2 },
  { code: 'MXN', name: 'Mexican Peso', monthlyMajor: 99, yearlyMajor: 990, decimals: 2 },
  { code: 'MYR', name: 'Malaysian Ringgit', monthlyMajor: 21.9, yearlyMajor: 219, decimals: 2 },
  { code: 'MZN', name: 'Mozambican Metical', monthlyMajor: 320, yearlyMajor: 3200, decimals: 2 },
  { code: 'NAD', name: 'Namibian Dollar', monthlyMajor: 99, yearlyMajor: 999, decimals: 2 },
  { code: 'NGN', name: 'Nigerian Naira', monthlyMajor: 7900, yearlyMajor: 79000, decimals: 2 },
  { code: 'NIO', name: 'Nicaraguan Cordoba', monthlyMajor: 185, yearlyMajor: 1850, decimals: 2 },
  { code: 'NOK', name: 'Norwegian Krone', monthlyMajor: 54, yearlyMajor: 540, decimals: 2 },
  { code: 'NPR', name: 'Nepalese Rupee', monthlyMajor: 670, yearlyMajor: 6700, decimals: 2 },
  { code: 'NZD', name: 'New Zealand Dollar', monthlyMajor: 8.49, yearlyMajor: 84.99, decimals: 2 },
  { code: 'OMR', name: 'Omani Rial', monthlyMajor: 1.9, yearlyMajor: 19, decimals: 3 },
  { code: 'PAB', name: 'Panamanian Balboa', monthlyMajor: 4.99, yearlyMajor: 49.99, decimals: 2 },
  { code: 'PEN', name: 'Peruvian Sol', monthlyMajor: 18.9, yearlyMajor: 189, decimals: 2 },
  { code: 'PGK', name: 'Papua New Guinean Kina', monthlyMajor: 19.9, yearlyMajor: 199, decimals: 2 },
  { code: 'PHP', name: 'Philippine Peso', monthlyMajor: 279, yearlyMajor: 2790, decimals: 2 },
  { code: 'PKR', name: 'Pakistani Rupee', monthlyMajor: 1390, yearlyMajor: 13900, decimals: 2 },
  { code: 'PLN', name: 'Polish Zloty', monthlyMajor: 19.99, yearlyMajor: 199.99, decimals: 2 },
  { code: 'PYG', name: 'Paraguayan Guarani', monthlyMajor: 39000, yearlyMajor: 390000, decimals: 0 },
  { code: 'QAR', name: 'Qatari Riyal', monthlyMajor: 18.5, yearlyMajor: 185, decimals: 2 },
  { code: 'RON', name: 'Romanian Leu', monthlyMajor: 23.9, yearlyMajor: 239, decimals: 2 },
  { code: 'RSD', name: 'Serbian Dinar', monthlyMajor: 540, yearlyMajor: 5400, decimals: 2 },
  { code: 'RWF', name: 'Rwandan Franc', monthlyMajor: 6900, yearlyMajor: 69000, decimals: 0 },
  { code: 'SAR', name: 'Saudi Riyal', monthlyMajor: 18.99, yearlyMajor: 189.99, decimals: 2 },
  { code: 'SBD', name: 'Solomon Islands Dollar', monthlyMajor: 42, yearlyMajor: 420, decimals: 2 },
  { code: 'SCR', name: 'Seychellois Rupee', monthlyMajor: 69, yearlyMajor: 690, decimals: 2 },
  { code: 'SEK', name: 'Swedish Krona', monthlyMajor: 54, yearlyMajor: 540, decimals: 2 },
  { code: 'SGD', name: 'Singapore Dollar', monthlyMajor: 6.49, yearlyMajor: 64.99, decimals: 2 },
  { code: 'SHP', name: 'Saint Helena Pound', monthlyMajor: 3.99, yearlyMajor: 39.99, decimals: 2 },
  { code: 'SLE', name: 'Sierra Leonean Leone', monthlyMajor: 115, yearlyMajor: 1150, decimals: 2 },
  { code: 'SOS', name: 'Somali Shilling', monthlyMajor: 2850, yearlyMajor: 28500, decimals: 2 },
  { code: 'SRD', name: 'Surinamese Dollar', monthlyMajor: 175, yearlyMajor: 1750, decimals: 2 },
  { code: 'STD', name: 'Sao Tome & Principe Dobra', monthlyMajor: 112000, yearlyMajor: 1120000, decimals: 2 },
  { code: 'SZL', name: 'Swazi Lilangeni', monthlyMajor: 99, yearlyMajor: 999, decimals: 2 },
  { code: 'THB', name: 'Thai Baht', monthlyMajor: 169, yearlyMajor: 1690, decimals: 2 },
  { code: 'TJS', name: 'Tajikistani Somoni', monthlyMajor: 54, yearlyMajor: 540, decimals: 2 },
  { code: 'TND', name: 'Tunisian Dinar', monthlyMajor: 15.5, yearlyMajor: 155, decimals: 3 },
  { code: 'TOP', name: 'Tongan Paanga', monthlyMajor: 11.9, yearlyMajor: 119, decimals: 2 },
  { code: 'TRY', name: 'Turkish Lira', monthlyMajor: 169, yearlyMajor: 1690, decimals: 2 },
  { code: 'TTD', name: 'Trinidad & Tobago Dollar', monthlyMajor: 34, yearlyMajor: 340, decimals: 2 },
  { code: 'TWD', name: 'New Taiwan Dollar', monthlyMajor: 159, yearlyMajor: 1590, decimals: 2 },
  { code: 'TZS', name: 'Tanzanian Shilling', monthlyMajor: 13500, yearlyMajor: 135000, decimals: 2 },
  { code: 'UAH', name: 'Ukrainian Hryvnia', monthlyMajor: 205, yearlyMajor: 2050, decimals: 2 },
  { code: 'UGX', name: 'Ugandan Shilling', monthlyMajor: 18500, yearlyMajor: 185000, decimals: 0, stripeHundredMultiplier: true },
  { code: 'UYU', name: 'Uruguayan Peso', monthlyMajor: 210, yearlyMajor: 2100, decimals: 2 },
  { code: 'UZS', name: 'Uzbekistani Som', monthlyMajor: 64000, yearlyMajor: 640000, decimals: 2 },
  { code: 'VND', name: 'Vietnamese Dong', monthlyMajor: 125000, yearlyMajor: 1250000, decimals: 0 },
  { code: 'VUV', name: 'Vanuatu Vatu', monthlyMajor: 590, yearlyMajor: 5900, decimals: 0 },
  { code: 'WST', name: 'Samoan Tala', monthlyMajor: 13.9, yearlyMajor: 139, decimals: 2 },
  { code: 'XAF', name: 'Central African CFA Franc', monthlyMajor: 3100, yearlyMajor: 31000, decimals: 0 },
  { code: 'XCD', name: 'East Caribbean Dollar', monthlyMajor: 13.49, yearlyMajor: 134.99, decimals: 2 },
  { code: 'XOF', name: 'West African CFA Franc', monthlyMajor: 3100, yearlyMajor: 31000, decimals: 0 },
  { code: 'XPF', name: 'CFP Franc', monthlyMajor: 560, yearlyMajor: 5600, decimals: 0 },
  { code: 'YER', name: 'Yemeni Rial', monthlyMajor: 1250, yearlyMajor: 12500, decimals: 2 },
  { code: 'ZMW', name: 'Zambian Kwacha', monthlyMajor: 135, yearlyMajor: 1350, decimals: 2 },
];

export const CURRENCY_MAP: Record<string, CurrencySpec> = Object.fromEntries(
  SUPPORTED_CURRENCIES.map((c) => [c.code, c])
);

export function getCurrencySpec(code: string): CurrencySpec {
  const upper = code.trim().toUpperCase();
  return CURRENCY_MAP[upper] ?? CURRENCY_MAP.ZAR;
}

export function toMinorUnits(
  amountMajor: number,
  decimals: 0 | 2 | 3,
  stripeHundredMultiplier?: boolean
): number {
  if (stripeHundredMultiplier) {
    return Math.round(amountMajor) * 100;
  }
  const factor = decimals === 0 ? 1 : decimals === 3 ? 1000 : 100;
  // Stripe 3-decimal currencies (BHD, JOD, KWD, OMR, TND) require minor units ending in 0 for API compatibility
  const raw = Math.round(amountMajor * factor);
  if (decimals === 3) {
    return Math.round(raw / 10) * 10;
  }
  return raw;
}

export function formatCurrencyAmount(
  amountMajor: number,
  spec: CurrencySpec
): string {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: spec.code,
      minimumFractionDigits: spec.decimals === 0 ? 0 : 2,
      maximumFractionDigits: spec.decimals === 0 ? 0 : spec.decimals,
    }).format(amountMajor);
  } catch {
    return `${spec.code} ${amountMajor.toFixed(spec.decimals)}`;
  }
}
