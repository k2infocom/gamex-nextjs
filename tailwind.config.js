/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        chakra: ["var(--font-chakra)"],
        roboto: ["var(--font-roboto)"],
      },
    },
  },
  plugins: [],
};
