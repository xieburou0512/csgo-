import type { Config } from "tailwindcss";
const { heroui } = require("@heroui/theme");
const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/components/Pagination.js",
    "./node_modules/@heroui/theme/dist/components/Table.js",
    "./node_modules/@heroui/theme/dist/components/Select.js",
    "./node_modules/@heroui/theme/dist/components/Modal.js",
  ],
  safelist: [
    // 确保一些常用的类不被清除
    "bg-gradient-tech",
    "text-gradient-tech",
    "hover-scale",
    "fade-in",
    "slide-up",
    "pulse-slow",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "var(--primary)",
        "primary-dark": "var(--primary-dark)",
        secondary: "var(--secondary)",
        accent: "var(--accent)",
        "gray-light": "var(--gray-light)",
        gray: "var(--gray)",
        "gray-dark": "var(--gray-dark)",
        money: "var(--money)",
      },
      animation: {
        "fade-in": "fadeIn 1s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "pulse-slow": "pulse 3s infinite",
        shimmer: "shimmer 2s linear infinite",
        "text-shimmer": "text-shimmer 3s linear infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        float: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
          "100%": { transform: "translateY(0px)" },
        },
        shimmer: {
          "0%": {
            transform: "translateX(-100%) rotate(-45deg)",
          },
          "100%": {
            transform: "translateX(100%) rotate(-45deg)",
          },
        },
        "text-shimmer": {
          "0%": {
            backgroundPosition: "200% 0",
          },
          "100%": {
            backgroundPosition: "-200% 0",
          },
        },
      },
      backgroundImage: {
        "shimmer-gradient":
          "linear-gradient(to right, white 0%, white 40%, #5deffd 50%, white 60%, white 100%)",
        "shimmer-gradient2":
          "linear-gradient(to right, white 0%, white 40%, #f1efbd 50%, white 60%, white 100%)",
        "shimmer-gradient3":
          "linear-gradient(to right, white 0%, white 40%, #FF8E8E 50%, white 60%, white 100%)",
        "shimmer-gradient4":
          "linear-gradient(to right, white 0%, white 40%, #bafee0 50%, white 60%, white 100%)",
        "gradient-yellow":
          "linear-gradient(90deg, #F8E80D 53.37%, #F45E13 100%);",
        "gradient-yellow2": "linear-gradient(90deg, #F5A623 0%, #D94A1E 100%);",
        "gradient-main":
          "linear-gradient(180deg, #FFD726 36.06%, #DB5F11 100%);",
      },
      backgroundSize: {
        "200%": "200%",
      },
      fontFamily: {
        "hero-text": ["hero-text"],
        stencil: ["STENCIL"],
      },
      boxShadow: {
        "yellow-shadow": "0px 4px 4px 0px #FF6200, 0px 4px 4px 0px #FFD400;",
        "yellow-shadow2": "4px 0px 4px 0px #FFA100, 4px 0px 4px 0px #FF1500;",
      },
    },
  },
  plugins: [
    heroui({
      defaultTheme: "dark",
    }),
  ],
};
export default config;
