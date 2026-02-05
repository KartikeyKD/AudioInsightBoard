/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        roboto: 'Roboto', // Adds a new `font-display` class
      },
      container: {
        center: true,
      },
      backgroundImage: {
        'header': "url('/img/bg-header.png')",
        'dream11-logo': "url('/img/dream11-logo.png')",
      }
    },
  },
  plugins: [],
}



