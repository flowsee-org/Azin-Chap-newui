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
      // Project-wide corner limit: no radius may exceed 8px.
      borderRadius: {
        DEFAULT: '4px',
        sm: '4px',
        md: '8px',
        lg: '8px',
        xl: '8px',
        '2xl': '8px',
        '3xl': '8px',
        full: '8px',
      },
    },
  },
  plugins: [],
};

export default config;
