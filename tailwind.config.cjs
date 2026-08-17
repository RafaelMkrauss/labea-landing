/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        labea: {
          sky: "#6ea9bc",
          skyDeep: "#5f9db1",
          cream: "#f6fbfc",
          mist: "#eaf3f6",
          ink: "#264653",
          sand: "#fdfefe",
        },
      },
      boxShadow: {
        soft: "0 18px 40px -24px rgba(38, 70, 83, 0.4)",
        card: "0 14px 28px -18px rgba(38, 70, 83, 0.28)",
      },
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.5) 0, rgba(255,255,255,0) 28%), radial-gradient(circle at 80% 10%, rgba(255,255,255,0.28) 0, rgba(255,255,255,0) 22%)",
      },
    },
  },
  plugins: [],
};
