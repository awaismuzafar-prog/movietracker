/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        xx: { min: "300px", max: "640px" },
      },
      colors: {
        "custom-background": "#D9D9D9",
        "text-color": "#636363",
        ink: "#0B0F19",
        surface: "#121828",
        card: "#171F33",
        brand: "#E50914",
        gold: "#F5C518",
      },
      fontFamily: {
        roboto: ["Roboto"],
      },
    },
  },
  plugins: [],
};
