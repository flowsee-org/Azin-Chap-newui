import type { LangMode } from '@/context/SiteContext';
import type { SiteDataDictionary } from '@/data/siteData';
import { CONTACT_INFO } from '@/data/navigation';

export interface ContactPhoneLine {
  label: string;
  display: string;
  href?: string;
}

export interface ContactView {
  email: string;
  address: string;
  hours: string;
  phoneSectionLabel: string;
  phoneLines: ContactPhoneLine[];
  factoryPhone: { label: string; display: string; href: string };
  factoryFax: { label: string; display: string };
  tehranPhone: { label: string; display: string; href: string };
  salesMobiles: ContactPhoneLine[];
  whatsapp: { label: string; display: string; href: string };
  map: {
    title: string;
    latitude: number;
    longitude: number;
    links: { google: string; balad: string; neshan: string };
  };
}

function pick(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed ? trimmed : fallback;
}

function pickNumber(value: unknown, fallback: number): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim()) {
    const parsed = Number(value.trim());
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function stripFaxPrefix(value: string): string {
  return value.replace(/^(فاکس|fax)\s*[:：]\s*/i, '').trim();
}

/**
 * Phone numbers entered via the CMS pass through SiteContext.normalizePhoneNumbers
 * which strips hyphens/en-dashes/spaces (e.g. ۰۲۱-۶۶۰۱۶۹۴۴ → ۰۲۱۶۶۰۱۶۹۴۴). Static
 * fallback values keep their separators, so every display number is normalized the
 * same way to keep CMS-edited and fallback rendering identical.
 */
function normalizePhoneDisplay(value: string): string {
  // A trailing 1–2 digit suffix after a full number is a line range
  // (e.g. ۰۲۸-۳۲۸۴۸۱۶۴-۷ = lines …164 to …167), not a separator: keep it as
  // «–۷» instead of gluing it onto the number and producing a wrong 12-digit one.
  const range = value.match(/^(.*[0-9۰-۹]{4})\s*[-–]\s*([0-9۰-۹]{1,2})\s*$/);
  if (range) return `${range[1].replace(/[-–—\s]/g, '')}–${range[2]}`;
  return value.replace(/[-–—\s]/g, '');
}

function buildMapLinks(latitude: number, longitude: number) {
  return {
    google: `https://www.google.com/maps/search/?api=1&query=${latitude}%2C${longitude}`,
    balad: `https://balad.ir/location?latitude=${latitude}&longitude=${longitude}`,
    neshan: `https://neshan.org/maps/@${longitude},${latitude},16z`,
  };
}

/**
 * Resolves every contact surface (header, footer, floating actions, home
 * contact section, contact page and factory map) from the CMS `contactInfo`
 * block, falling back to the verified static values in navigation.ts so a
 * partial or legacy CMS record never renders an empty phone or map link.
 */
export function getContactView(t: SiteDataDictionary, lang: LangMode): ContactView {
  const info = t.contactInfo;
  const isFa = lang === 'fa';

  const email = pick(info?.email, CONTACT_INFO.email);
  const factoryPhoneLabel = pick(
    info?.factoryPhoneLabel,
    isFa ? 'تلفن کارخانه' : 'Factory phone',
  );
  const factoryPhoneDisplay = normalizePhoneDisplay(
    pick(
      info?.factoryPhoneDisplay,
      isFa ? CONTACT_INFO.factoryPhoneDisplayFa : CONTACT_INFO.factoryPhoneDisplayEn,
    ),
  );
  const factoryTel = pick(info?.factoryTel, CONTACT_INFO.factoryTel);

  const factoryFaxLabel = pick(info?.factoryFaxLabel, isFa ? 'فاکس کارخانه' : 'Factory fax');
  const factoryFaxDisplay = normalizePhoneDisplay(
    stripFaxPrefix(
      pick(
        info?.factoryFaxDisplay,
        isFa ? CONTACT_INFO.factoryFaxDisplayFa : CONTACT_INFO.factoryFaxDisplayEn,
      ),
    ),
  );

  const tehranPhoneLabel = pick(info?.tehranPhoneLabel, isFa ? 'دفتر تهران' : 'Tehran office');
  const tehranPhoneDisplay = normalizePhoneDisplay(
    pick(
      info?.tehranPhoneDisplay,
      isFa ? CONTACT_INFO.tehranPhoneDisplayFa : CONTACT_INFO.tehranPhoneDisplayEn,
    ),
  );
  const tehranTel = pick(info?.tehranTel, CONTACT_INFO.tehranTel);

  const salesLabel = pick(info?.salesLabel, isFa ? 'کارشناس فروش' : 'Sales expert');
  const salesMobile1Display = normalizePhoneDisplay(
    pick(
      info?.salesMobile1Display,
      isFa ? '۰۹۱۰۷۵۱۳۰۰۴' : '+98 910 751 3004',
    ),
  );
  const salesMobile2Display = normalizePhoneDisplay(
    pick(
      info?.salesMobile2Display,
      isFa ? '۰۹۱۰۷۵۱۲۰۰۵' : '+98 910 751 2005',
    ),
  );
  const mobileTel1 = pick(info?.mobileTel1, CONTACT_INFO.mobileTel1);
  const mobileTel2 = pick(info?.mobileTel2, CONTACT_INFO.mobileTel2);

  const whatsappLabel = pick(info?.whatsappLabel, isFa ? 'واتساپ' : 'WhatsApp');
  const whatsappDisplay = normalizePhoneDisplay(
    pick(
      info?.whatsappDisplay,
      isFa ? '۰۹۱۰۷۵۱۳۰۰۴' : '+98 910 751 3004',
    ),
  );
  const whatsappHref = pick(info?.whatsapp, CONTACT_INFO.whatsapp);

  const latitude = pickNumber(info?.mapLatitude, CONTACT_INFO.factoryCoordinates.latitude);
  const longitude = pickNumber(info?.mapLongitude, CONTACT_INFO.factoryCoordinates.longitude);
  const mapTitle = pick(
    info?.mapTitle,
    isFa
      ? 'موقعیت کارخانه: شهرک صنعتی کاسپین ۱، میدان دهخدا، خیابان نهم'
      : 'Factory location: Caspian Industrial City 1, Dehkhoda Sq., 9th St., Qazvin',
  );

  const salesMobiles: ContactPhoneLine[] = [
    { label: salesLabel, display: salesMobile1Display, href: mobileTel1 },
    { label: salesLabel, display: salesMobile2Display, href: mobileTel2 },
  ];

  const factoryPhone = { label: factoryPhoneLabel, display: factoryPhoneDisplay, href: factoryTel };
  const factoryFax = { label: factoryFaxLabel, display: factoryFaxDisplay };
  const tehranPhone = { label: tehranPhoneLabel, display: tehranPhoneDisplay, href: tehranTel };

  const phoneLines: ContactPhoneLine[] = [
    factoryPhone,
    { label: factoryFax.label, display: factoryFax.display },
    tehranPhone,
    ...salesMobiles,
  ];

  return {
    email,
    address: t.contact.addressValue,
    hours: t.contact.hoursValue,
    phoneSectionLabel: t.contact.phoneLabel,
    phoneLines,
    factoryPhone,
    factoryFax,
    tehranPhone,
    salesMobiles,
    whatsapp: { label: whatsappLabel, display: whatsappDisplay, href: whatsappHref },
    map: {
      title: mapTitle,
      latitude,
      longitude,
      links: buildMapLinks(latitude, longitude),
    },
  };
}
