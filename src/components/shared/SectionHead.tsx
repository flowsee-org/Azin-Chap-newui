import React from 'react';
import { RichText } from '@/components/shared/RichText';

export interface SectionHeadProps {
  /** Heading id used by the parent section's aria-labelledby. */
  id?: string;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  /** Use the smaller heading variant inside detail pages. */
  small?: boolean;
  align?: 'start' | 'center';
  className?: string;
}

/**
 * Canonical section heading: red rule + title, optional lead copy, and an
 * optional trailing action (link, badge or button). Every page uses this
 * primitive so section rhythm and typography stay identical across the site.
 */
export function SectionHead({
  id,
  eyebrow,
  title,
  subtitle,
  action,
  small = false,
  align = 'start',
  className = '',
}: SectionHeadProps) {
  return (
    <div
      className={`ds-section-head ${align === 'center' ? 'ds-section-head--center' : ''} ${className}`.trim()}
    >
      <div className="ds-section-copy">
        {eyebrow ? <p className="ds-section-eyebrow">{eyebrow}</p> : null}
        <h2 id={id} className={`section-title ${small ? 'section-title--sm' : ''}`.trim()}>
          {title}
        </h2>
        {subtitle ? (
          typeof subtitle === 'string' ? (
            <RichText value={subtitle} className="ds-section-lead" />
          ) : (
            <p className="ds-section-lead">{subtitle}</p>
          )
        ) : null}
      </div>
      {action ? <div className="ds-section-action">{action}</div> : null}
    </div>
  );
}
