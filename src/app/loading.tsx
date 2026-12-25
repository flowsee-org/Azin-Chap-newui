import React from 'react';
import { LoadingDots } from '@/components/shared/LoadingDots';

export default function Loading() {
  return (
    <div className="page-loading" role="status" aria-live="polite" aria-busy="true">
      <LoadingDots size="lg" label="در حال بارگذاری…" />
      <span className="page-loading__label" aria-hidden="true">
        در حال بارگذاری…
      </span>
    </div>
  );
}
