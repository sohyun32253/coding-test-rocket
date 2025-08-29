/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pri_navy: '#2B557E',
        black: '#2F2F2F',
        red: '#C23030',
        green: '#18868C',
      },
    },
  },
  plugins: [],
}
