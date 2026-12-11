/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#071830",
          900: "#0B2545",
          800: "#13315C",
          700: "#1D4E89",
          600: "#2762A6",
          100: "#E6EEF8",
          50: "#F2F6FB",
        },
        saffron: {
          700: "#B45309",
          600: "#D97706",
          500: "#E06D1B",
          100: "#FEF3C7",
          50: "#FFFBEB",
        },
        civic: {
          bg: "#F7F8FA",
          surface: "#FFFFFF",
          muted: "#EEF2F6",
          border: "#DCE3EC",
          text: "#111827",
          secondary: "#475569",
          green: "#15803D",
          greenBg: "#DCFCE7",
          indiaGreen: "#138808",
          indiaSaffron: "#FF9933",
        },
      },
      fontFamily: {
        sans: [
          '"Noto Sans"',
          '"Noto Sans Devanagari"',
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(11, 37, 69, 0.06), 0 1px 2px -1px rgba(11, 37, 69, 0.04)",
        elevated: "0 8px 24px -4px rgba(11, 37, 69, 0.08), 0 2px 6px -1px rgba(11, 37, 69, 0.04)",
      },
    },
  },
  plugins: [],
};
