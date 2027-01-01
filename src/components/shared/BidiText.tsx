import React from 'react';

/**
 * Persian copy often carries a Latin term in parentheses, e.g.
 * «لفاف چهارلایه فویل آلومینیوم (High-Barrier Foil)». Left to the bidi
 * algorithm, the parentheses and hyphens of such a run flip or jump to the
 * wrong end when the line wraps on mobile. Each Latin run (with its own
 * parentheses) is isolated in a `<bdi dir="ltr">`; short runs are also kept on
 * one line so a term like «High-Barrier Foil» never splits mid-term.
 *
 * Plain Latin strings (the English version) are returned untouched.
 */
const ARABIC_SCRIPT = /[\u0600-\u06FF]/;
const LATIN_RUN =
  /\(?[A-Za-zΔμ][A-Za-z0-9.%+&'’]*(?:[ \t]*[/\-–&+][ \t]*[A-Za-z0-9][A-Za-z0-9.%+&'’]*|[ \t]+[A-Za-z0-9][A-Za-z0-9.%+&'’]*|-[A-Za-z0-9][A-Za-z0-9.%+&'’]*)*\)?/g;

const NOWRAP_MAX = 26;

export function BidiText({ text }: { text?: string | null }) {
  const value = typeof text === 'string' ? text : '';
  if (!value || !ARABIC_SCRIPT.test(value)) return <>{value}</>;

  const parts: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of value.matchAll(LATIN_RUN)) {
    let run = match[0];
    let start = match.index ?? 0;
    // Keep an unbalanced parenthesis outside the isolated run.
    if (run.startsWith('(') && !run.endsWith(')')) {
      run = run.slice(1);
      start += 1;
    } else if (run.endsWith(')') && !run.startsWith('(')) {
      run = run.slice(0, -1);
    }
    if (!run) continue;
    if (start > last) parts.push(value.slice(last, start));
    parts.push(
      <bdi
        key={key++}
        dir="ltr"
        style={run.length <= NOWRAP_MAX ? { whiteSpace: 'nowrap' } : undefined}
      >
        {run}
      </bdi>,
    );
    last = start + run.length;
  }
  if (last < value.length) parts.push(value.slice(last));
  return <>{parts}</>;
}
