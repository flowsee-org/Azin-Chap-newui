export interface PartnerLogoItem {
  id: string;
  file: string;
  nameFa: string;
  nameEn: string;
  /** Slug into the bundled Iranian brand-icons library (public/brand-icons/<slug>.svg). */
  brandSlug?: string;
  /** Official company website, when verified. */
  website?: string;
}

export const PARTNER_LOGOS: PartnerLogoItem[] = [
  { id: '01', file: '/images/logos/01_yek-o-yek.png', nameFa: 'یک و یک', nameEn: 'Yek o Yek', brandSlug: 'yekoyek', website: 'https://www.1and1group.com/' },
  { id: '02', file: '/images/logos/02_abbas.png', nameFa: 'عباس', nameEn: 'Abbas' },
  { id: '03', file: '/images/logos/03_apada.png', nameFa: 'آپادا', nameEn: 'Apada', website: 'https://zarringhazal.com/fa/' },
  { id: '04', file: '/images/logos/04_bidestan.png', nameFa: 'بیدستان', nameEn: 'Bidestan', website: 'https://bidestan.com' },
  { id: '05', file: '/images/logos/05_binalood.png', nameFa: 'بینالود', nameEn: 'Binalood', website: 'https://binalooddairy.com/' },
  { id: '06', file: '/images/logos/06_damash.png', nameFa: 'داماش', nameEn: 'Damash' },
  { id: '07', file: '/images/logos/07_daity.png', nameFa: 'دیتی', nameEn: 'Daity', website: 'https://zarringhazal.com/fa/' },
  { id: '08', file: '/images/logos/08_delpazir.png', nameFa: 'دلپذیر', nameEn: 'Delpazir', brandSlug: 'delpazir', website: 'https://delpazir.ir' },
  { id: '09', file: '/images/logos/09_delveseh.png', nameFa: 'دلوسه', nameEn: 'Delveseh', website: 'https://delveseh.com' },
  { id: '10', file: '/images/logos/10_darya.png', nameFa: 'دریا', nameEn: 'Darya' },
  { id: '11', file: '/images/logos/11_domino.png', nameFa: 'دومینو', nameEn: 'Domino', brandSlug: 'domino', website: 'https://dominodairy.com' },
  { id: '12', file: '/images/logos/12_ghoncheh.png', nameFa: 'غنچه', nameEn: 'Ghoncheh' },
  { id: '13', file: '/images/logos/13_golbanoo.png', nameFa: 'گل‌بانو', nameEn: 'Golbanoo' },
  { id: '14', file: '/images/logos/14_haraz.png', nameFa: 'هراز', nameEn: 'Haraz', brandSlug: 'haraz' },
  { id: '15', file: '/images/logos/15_kalleh.png', nameFa: 'کاله', nameEn: 'Kalleh', brandSlug: 'kalleh', website: 'https://kalleh.com' },
  { id: '16', file: '/images/logos/16_latifeh.png', nameFa: 'لطیفه', nameEn: 'Latifeh' },
  { id: '17', file: '/images/logos/17_majid.png', nameFa: 'مجید', nameEn: 'Majid', website: 'https://majidfood.com/' },
  { id: '18', file: '/images/logos/18_mihan.png', nameFa: 'میهن', nameEn: 'Mihan', brandSlug: 'mihan', website: 'https://mihan-food.com/' },
  { id: '19', file: '/images/logos/19_khoshnoosh.png', nameFa: 'خوش‌نوش', nameEn: 'Khoshnoosh', website: 'https://khoshnoush.ir/' },
  { id: '20', file: '/images/logos/20_mojezeh.png', nameFa: 'معجزه', nameEn: 'Mojezeh' },
  { id: '21', file: '/images/logos/21_nazgol.png', nameFa: 'نازگل', nameEn: 'Nazgol' },
  { id: '22', file: '/images/logos/22_paknam.png', nameFa: 'پاک‌نام', nameEn: 'Paknam', website: 'https://paknamco.com/' },
  { id: '23', file: '/images/logos/23_pakrokh.png', nameFa: 'پاک‌رخ', nameEn: 'Pakrokh' },
  { id: '24', file: '/images/logos/24_pardis.png', nameFa: 'پردیس', nameEn: 'Pardis' },
  { id: '25', file: '/images/logos/25_pegah.png', nameFa: 'پگاه', nameEn: 'Pegah', brandSlug: 'pegah', website: 'https://pegah.ir/' },
  { id: '26', file: '/images/logos/26_pershin.png', nameFa: 'پرشین', nameEn: 'Pershin' },
  { id: '27', file: '/images/logos/27_rana.png', nameFa: 'رعنا', nameEn: 'Rana' },
  { id: '28', file: '/images/logos/28_saleh.png', nameFa: 'صالح', nameEn: 'Saleh' },
  { id: '29', file: '/images/logos/29_shadnoosh.png', nameFa: 'شادنوش', nameEn: 'Shadnoosh', website: 'https://yazdsepar.ir/' },
  { id: '30', file: '/images/logos/30_somayeh.png', nameFa: 'سمیه', nameEn: 'Somayeh', website: 'https://www.somayehco.com/fa/' },
  { id: '31', file: '/images/logos/31_vagol.png', nameFa: 'واگل', nameEn: 'Vagol' },
  { id: '32', file: '/images/logos/32_varamin.png', nameFa: 'ورامین', nameEn: 'Varamin' },
  { id: '33', file: '/images/logos/33_zamzam.png', nameFa: 'زمزم', nameEn: 'Zamzam', brandSlug: 'zamzam', website: 'https://zamzam.ir/' },
  { id: '34', file: '/images/logos/34_zar-macaron.png', nameFa: 'زر ماکارون', nameEn: 'Zar Macaron', brandSlug: 'zar', website: 'https://zarmacaron.com' },
  { id: '35', file: '/images/logos/35_sobhan.png', nameFa: 'سبحان', nameEn: 'Sobhan' },
  { id: '36', file: '/images/logos/36_vitana.png', nameFa: 'ویتانا', nameEn: 'Vitana', website: 'https://vitana.co/fa/' },
];

/** Normalize a client name for lookup: strip ZWNJ/format chars, spaces and punctuation, lowercase. */
export function normalizeBrandName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[\u200c\u200e\u200f\s\-_.,/]+/g, '');
}

const BRAND_SLUG_BY_NAME: Record<string, string> = {};
for (const item of PARTNER_LOGOS) {
  if (item.brandSlug) {
    BRAND_SLUG_BY_NAME[normalizeBrandName(item.nameFa)] = item.brandSlug;
    BRAND_SLUG_BY_NAME[normalizeBrandName(item.nameEn)] = item.brandSlug;
  }
}

/** Resolve a client name (fa or en) to a bundled brand-icon slug, or undefined. */
export function resolveBrandSlug(name: string): string | undefined {
  return BRAND_SLUG_BY_NAME[normalizeBrandName(name)];
}
