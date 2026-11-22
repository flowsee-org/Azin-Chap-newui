import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number, locale: 'fa' | 'en' = 'fa'): string {
  if (locale === 'fa') {
    const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return num
      .toLocaleString('en-US')
      .replace(/\d/g, (x) => farsiDigits[parseInt(x, 10)]);
  }
  return num.toLocaleString('en-US');
}

