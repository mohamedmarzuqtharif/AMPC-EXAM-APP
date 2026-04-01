/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff8ff",
          100: "#dbeefe",
          200: "#bfe3fd",
          300: "#93d2fb",
          400: "#60b9f6",
          500: "#389be9",
          600: "#227ed0",
          700: "#1f64aa",
          800: "#20558c",
          900: "#1f4873"
        },
        exam: {
          slate: "#0f172a",
          panel: "#162137",
          ink: "#dfe9f7",
          accent: "#f59e0b",
          success: "#22c55e",
          danger: "#ef4444"
        }
      },
      boxShadow: {
        panel: "0 20px 45px rgba(15, 23, 42, 0.2)"
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at top, rgba(56, 155, 233, 0.16), transparent 40%), linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};
