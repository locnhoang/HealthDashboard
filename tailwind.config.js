/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nutri-a': '#00A152',
        'nutri-b': '#85C441',
        'nutri-c': '#F9D71C',
        'nutri-d': '#FF8C00',
        'nutri-e': '#E53E3E',
        'nova-1': '#00A152',
        'nova-2': '#85C441',
        'nova-3': '#FF8C00',
        'nova-4': '#E53E3E',
      }
    },
  },
  plugins: [],
}
