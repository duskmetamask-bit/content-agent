/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#010102",
        surface: {
          1: "#0f1011",
          2: "#141516",
          3: "#18191a",
        },
        hairline: {
          DEFAULT: "#23252a",
          strong: "#34343a",
          tertiary: "#3e3e44",
        },
        accent: {
          DEFAULT: "#5e6ad2",
          hover: "#828fff",
          focus: "#5e69d1",
        },
        ink: {
          primary: "#f7f8f8",
          muted: "#d0d6e0",
          subtle: "#8a8f98",
        },
        semantic: {
          success: "#27a644",
          overlay: "#000000",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["Geist Mono", "Menlo", "Monaco", "Lucida Console", "monospace"],
      },
      fontSize: {
        "display-xl": ["80px", { lineHeight: "1.05", letterSpacing: "-3.0px", fontWeight: "600" }],
        "display-lg": ["56px", { lineHeight: "1.10", letterSpacing: "-1.8px", fontWeight: "600" }],
        "display-md": ["40px", { lineHeight: "1.15", letterSpacing: "-1.0px", fontWeight: "600" }],
        headline: ["28px", { lineHeight: "1.20", letterSpacing: "-0.6px", fontWeight: "600" }],
        "card-title": ["22px", { lineHeight: "1.25", letterSpacing: "-0.4px", fontWeight: "500" }],
        subhead: ["20px", { lineHeight: "1.40", letterSpacing: "-0.2px", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "1.50", letterSpacing: "-0.1px", fontWeight: "400" }],
        body: ["16px", { lineHeight: "1.50", letterSpacing: "-0.05px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "1.50", letterSpacing: "0px", fontWeight: "400" }],
        caption: ["12px", { lineHeight: "1.40", letterSpacing: "0px", fontWeight: "400" }],
        button: ["14px", { lineHeight: "1.20", letterSpacing: "0px", fontWeight: "500" }],
        eyebrow: ["13px", { lineHeight: "1.30", letterSpacing: "0.4px", fontWeight: "500" }],
      },
      spacing: {
        xxs: "4px",
        xs: "8px",
        sm: "12px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        xxl: "48px",
        section: "96px",
      },
      borderRadius: {
        xs: "4px",
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        xxl: "24px",
        pill: "9999px",
      },
      boxShadow: {
        small: "0px 1px 2px rgba(0,0,0,0.12), 0px 2px 2px rgba(0,0,0,0.04)",
        medium: "0px 2px 2px rgba(0,0,0,0.04), 0px 8px 8px -8px rgba(0,0,0,0.04)",
        large: "0px 2px 2px rgba(0,0,0,0.04), 0px 8px 16px -4px rgba(0,0,0,0.04)",
        focus: "0 0 0 4px rgba(94, 106, 210, 0.36)",
        lift: "0 4px 12px rgba(0,0,0,0.24)",
      },
      transitionTimingFunction: {
        swift: "cubic-bezier(.175, .885, .32, 1.1)",
        "ease-out": "cubic-bezier(0, .09, .4, 1)",
      },
      transitionDuration: {
        micro: "50ms",
        standard: "100ms",
        base: "150ms",
        overlay: "300ms",
      },
      keyframes: {
        "fade-slide-in": {
          from: { opacity: "0", transform: "translateX(16px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "grid-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
      animation: {
        "fade-slide-in": "fade-slide-in 200ms cubic-bezier(.16, 1, .3, 1)",
        "slide-up": "slide-up 200ms ease-out",
        "grid-dot": "grid-dot 1600ms steps(1, end) infinite",
        pulse: "pulse 2000ms ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
