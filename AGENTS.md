# Azin Chap Alborz — agent notes

- **Persian UI microcopy:** follow `.claude/skills/persian-ui-copy/SKILL.md`.
  Register for this B2B site is formal-but-human (formal verb forms) — keep it
  consistent across every screen (buttons, form labels/placeholders,
  validation and error messages, empty/loading/success states, confirmations).
- **Persian typography:** see `docs/persian-typography.md` — font choice and
  loading, sizes/line-heights, `letter-spacing: 0` for Persian, digits
  (Persian digits on screen, Latin in values, `dir="ltr"` controls), ZWNJ
  handling, and `text-start` over `text-right/left`.
- One text family per product: IRANSansX (self-hosted, `public/fonts/`).
  Confirm the client's IRANSans license coverage before shipping changes to
  font loading. Nastaliq wordmark next to the logo uses Noto Nastaliq Urdu
  (`.brand-nastaliq-word` in `src/styles/globals.css`).
