/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 16px 50px rgba(15, 23, 42, 0.08)",
        glow: "0 18px 60px rgba(20, 184, 166, 0.18)"
      },
      colors: {
        ink: "#172026",
        mist: "#f5f7fb",
        forge: "#0f766e",
        coral: "#f97363",
        amberline: "#f5b84b"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
