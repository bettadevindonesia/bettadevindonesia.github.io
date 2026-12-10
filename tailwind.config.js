/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./_layouts/**/*.html",
    "./_includes/**/*.html",
    "./_data/**/*.yml",
    "./_posts/**/*.md",
    "./_projects/**/*.md",
    "./_education/**/*.md",
    "./pages/**/*.{html,md}",
    "./index.html",
    "./404.html"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#08B8D2",
          secondary: "#079DBB",
          deep: "#087F98"
        },
        midnight: "#102A35",
        ink: "#172B35",
        ice: "#E8F8FB",
        mist: "#F4F9FA",
        muted: "#607781",
        line: "#DCE7EA",
        success: "#16845B",
        warning: "#B7791F",
        danger: "#D44747"
      },
      fontFamily: {
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["\"JetBrains Mono\"", "ui-monospace", "monospace"]
      },
      maxWidth: {
        site: "1200px",
        wide: "1320px"
      },
      borderRadius: {
        sm2: "6px",
        md2: "10px",
        lg2: "16px",
        xl2: "24px"
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16,42,53,.06), 0 8px 24px rgba(16,42,53,.06)",
        lift: "0 2px 4px rgba(16,42,53,.08), 0 16px 40px rgba(16,42,53,.12)"
      }
    }
  },
  plugins: []
};
