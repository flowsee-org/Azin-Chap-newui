import React from 'react';

interface PackagingArtworkProps {
  type: 'pouch' | 'sleeve' | 'roll' | 'laminate';
}

export const PackagingArtwork: React.FC<PackagingArtworkProps> = ({ type }) => {
  if (type === 'pouch') {
    return (
      <svg viewBox="0 0 220 150" className="w-44 h-32 mx-auto" fill="none" aria-hidden="true">
        <rect x="64" y="14" width="92" height="122" rx="10" fill="var(--text-primary)" />
        <line x1="64" y1="30" x2="156" y2="30" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="110" cy="46" r="6" stroke="var(--border-subtle)" strokeWidth="1.5" />
        <circle cx="110" cy="46" r="2" fill="var(--border-subtle)" />
        <rect x="64" y="62" width="92" height="28" fill="url(#foilGrad)" />
        <line x1="88" y1="72" x2="132" y2="72" stroke="var(--bg-footer)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="94" y1="79" x2="126" y2="79" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="82" y="100" width="56" height="18" rx="4" stroke="var(--text-muted)" strokeWidth="1.2" />
        <path d="M74 136L84 124H136L146 136" stroke="var(--text-muted)" strokeWidth="1.2" />
        <line x1="50" y1="14" x2="50" y2="136" stroke="var(--text-muted)" strokeWidth="1" />
        <line x1="46" y1="14" x2="54" y2="14" stroke="var(--text-muted)" strokeWidth="1" />
        <line x1="46" y1="136" x2="54" y2="136" stroke="var(--text-muted)" strokeWidth="1" />
        <text x="26" y="78" fill="var(--text-muted)" fontSize="7" fontFamily="monospace">
          240MM
        </text>
        <defs>
          <linearGradient id="foilGrad" x1="64" y1="62" x2="156" y2="90" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--border-subtle)" />
            <stop offset="0.5" stopColor="var(--bg-surface)" />
            <stop offset="1" stopColor="var(--border-subtle)" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (type === 'sleeve') {
    return (
      <svg viewBox="0 0 220 150" className="w-44 h-32 mx-auto" fill="none" aria-hidden="true">
        <rect x="96" y="12" width="28" height="12" rx="3" fill="var(--bg-overlay)" />
        <path
          d="M94 24H126L136 48V126C136 132.627 130.627 138 124 138H96C89.3726 138 84 132.627 84 126V48L94 24Z"
          fill="var(--bg-ash)"
          stroke="var(--text-primary)"
          strokeWidth="2"
        />
        <path d="M84 54H136V114H84V54Z" fill="var(--text-primary)" />
        <rect x="84" y="72" width="52" height="22" fill="var(--accent)" />
        <line x1="96" y1="81" x2="124" y2="81" stroke="var(--bg-surface)" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="101" y1="87" x2="119" y2="87" stroke="var(--border-subtle)" strokeWidth="1.4" strokeLinecap="round" />
        <text x="142" y="86" fill="var(--text-muted)" fontSize="6.5" fontFamily="monospace">
          55–60% SHRINK
        </text>
      </svg>
    );
  }

  if (type === 'roll') {
    return (
      <svg viewBox="0 0 220 150" className="w-44 h-32 mx-auto" fill="none" aria-hidden="true">
        <ellipse cx="78" cy="75" rx="34" ry="48" fill="var(--text-primary)" />
        <ellipse cx="78" cy="75" rx="14" ry="20" fill="var(--bg-ash)" />
        <ellipse cx="78" cy="75" rx="8" ry="11" fill="var(--text-muted)" />
        <path d="M78 27H148C166 27 178 48 178 75C178 102 166 123 148 123H78" fill="var(--bg-footer)" />
        <path d="M98 123H182V135H90L98 123Z" fill="var(--accent)" />
        <line x1="112" y1="54" x2="158" y2="54" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="112" y1="96" x2="158" y2="96" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="116" y="78" fill="var(--border-subtle)" fontSize="7.5" fontFamily="monospace">
          FFS WEB ROLL
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 150" className="w-44 h-32 mx-auto" fill="none" aria-hidden="true">
      <path d="M46 46L110 24L174 46L110 68L46 46Z" fill="var(--text-primary)" />
      <path d="M46 66L110 44L174 66L110 88L46 66Z" fill="var(--accent)" fillOpacity="0.9" />
      <path d="M46 86L110 64L174 86L110 108L46 86Z" fill="var(--border-subtle)" />
      <path d="M46 106L110 84L174 106L110 128L46 106Z" fill="var(--text-muted)" />
      <text x="150" y="34" fill="var(--text-muted)" fontSize="7" fontFamily="monospace">
        4-PLY
      </text>
    </svg>
  );
};
