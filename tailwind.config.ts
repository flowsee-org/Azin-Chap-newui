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
    },
  },
  plugins: [],
};

export default config;
