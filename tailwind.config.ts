import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        fa: ["var(--font-vazirmatn)", "sans-serif"],
        en: ["var(--font-jakarta)", "sans-serif"]
      },
      colors: {
        brand: {
          primary: "var(--accent)",
          primaryHover: "var(--accent-hover)",
          bg: "var(--bg-main)",
          surface: "var(--bg-surface)",
          ash: "var(--bg-ash)",
          ink: "var(--text-primary)",
          muted: "var(--text-muted)",
          footer: "var(--bg-footer)"
        }
      }
    }
  },
  plugins: []
};

export default config;
