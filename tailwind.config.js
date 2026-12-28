/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        crema: '#F7F4EF',
        arena: '#EAE4DA',
        carbon: '#181716',
        piedra: '#6E6A63',
        borgona: '#5E2129',
        bronce: '#A68A64',
        borde: '#D8D1C7',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        editorial: '62ch',
      },
    },
  },
  plugins: [],
};