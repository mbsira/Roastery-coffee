/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // New palette from the image
        maroon:  "#561C24",   // darkest — headlines, dark backgrounds
        wine:    "#6D2932",   // mid maroon — cards, accents
        sand:    "#C7B7A3",   // warm neutral — borders, muted text
        cream:   "#E8D8C4",   // lightest — page background
        offwhite:"#F5EFE6",   // card background
        // Keep a near-white for text on dark
        light:   "#FAF6F1",
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans:  ["'DM Sans'", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        400: "400ms",
      },
    },
  },
  plugins: [],
};
