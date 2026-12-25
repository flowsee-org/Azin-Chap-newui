import React from 'react';

/**
 * Remounts on every route change (Next.js App Router template), so each new
 * page enters with a soft fade/slide instead of snapping into place.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
