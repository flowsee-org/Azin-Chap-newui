import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--bg-surface)',
        foreground: 'var(--text-primary)',
        primary: 'rgb(var(--accent-rgb) / <alpha-value>)',
        'muted-foreground': 'var(--text-muted)',
        border: 'var(--border-subtle)',
        destructive: 'rgb(var(--accent-rgb) / <alpha-value>)',
      },
      fontFamily: {
        fa: ['"IRANSansX"', 'sans-serif'],
        en: ['"IRANSansX"', 'sans-serif'],
        mono: ['"IRANSansX"', 'sans-serif'],
      },
      // Niaar-matched industrial sharpness: flatten the standard radius scale to
      // 2px. `rounded-full`/`rounded-none` keep their defaults for circles/squares.
      borderRadius: {
        DEFAULT: '2px',
        md: '2px',
        lg: '2px',
        xl: '2px',
        '2xl': '2px',
        '3xl': '2px',
      },
    },
  },
  plugins: [],
};

export default config;
