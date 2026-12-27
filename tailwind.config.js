/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { brand: { blue: "#1d4ed8", deep: "#0b2a5b", sky: "#38bdf8", ink: "#111827" } }, fontFamily: { sans: ["Tahoma","Arial","sans-serif"] } } },
  plugins: [],
};
