import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "lxp-blue": "#0056D2",
        "lxp-blue-hover": "#004AAD",
        "lxp-navy": "#1F1F6B",
        "lxp-teal": "#00BFB3",
        "lxp-text": "#1F1F1F",
        "lxp-secondary": "#595959",
        "lxp-muted": "#767676",
        "lxp-border": "#E0E0E0",
        "lxp-bg-alt": "#F9FAFB",
        "lxp-card": "#FFFFFF",
        "lxp-tag": "#F0F4FF",
        "lxp-star": "#F5A623",
      },
      fontFamily: {
        sans: ["var(--font-source-sans)", "Source Sans 3", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 8px rgba(0,0,0,0.08)",
        "card-hover": "0 4px 16px rgba(0,0,0,0.14)",
        nav: "0 2px 4px rgba(0,0,0,0.08)",
      },
      borderRadius: {
        lxp: "4px",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
