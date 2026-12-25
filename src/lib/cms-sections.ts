'use client';

import { useEffect, useState } from 'react';
import { BASE_PATH } from '@/lib/assets';

export type CmsSection = {
  id: string;
  key: string;
  page: string;
  groupFa: string;
  groupEn: string | null;
  labelFa: string;
  labelEn: string;
  descriptionFa: string | null;
  descriptionEn: string | null;
  icon: string | null;
  sortOrder: number;
  active: boolean;
  dataFa: unknown;
  dataEn: unknown;
  createdAt: string;
  updatedAt: string;
};

export async function fetchPageSections(page: string): Promise<CmsSection[]> {
  const response = await fetch(
    `${BASE_PATH}/api/public/content?type=sections&page=${encodeURIComponent(page)}`,
    { cache: 'no-store' },
  );
  if (!response.ok) return [];
  const payload = await response.json();
  return Array.isArray(payload.items) ? payload.items : [];
}

/** Find one section by key, preferring the localized data blob. */
export function findSectionData(
  sections: CmsSection[],
  key: string,
  lang: 'fa' | 'en',
): unknown {
  const section = sections.find((item) => item.key === key);
  if (!section) return undefined;
  return lang === 'en' ? section.dataEn : section.dataFa;
}

export function usePageSections(page: string): CmsSection[] {
  const [sections, setSections] = useState<CmsSection[]>([]);
  useEffect(() => {
    let cancelled = false;
    fetchPageSections(page).then((items) => {
      if (!cancelled) setSections(items);
    });
    return () => {
      cancelled = true;
    };
  }, [page]);
  return sections;
}
