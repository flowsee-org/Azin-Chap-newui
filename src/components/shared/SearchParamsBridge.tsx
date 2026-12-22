'use client';

import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';

/**
 * Reads `useSearchParams` in an isolated Suspense boundary so the rest of a
 * page can render outside Suspense without delaying hydration.
 */
export function SearchParamsBridge({
  onChange,
  refreshKey,
}: {
  onChange: (params: URLSearchParams) => void;
  refreshKey?: string | number | boolean | null;
}) {
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    onChangeRef.current(new URLSearchParams(query));
  }, [query, refreshKey]);

  return null;
}
