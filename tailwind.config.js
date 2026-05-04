module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  extend: {
    fontFamily: {
      sans: ["var(--font-montserrat)", "sans-serif"],
      mono: ["var(--font-geist-mono)", "monospace"],
    },
  },
};