/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FCF9F3',
        cream: '#F5EFE4',
        parchment: '#EDE4D3',
        olive: {
          DEFAULT: '#1F3629',
          deep: '#15261D',
          soft: '#2F4D3C',
          sage: '#6E7F71',
        },
        gold: {
          DEFAULT: '#C59E4A',
          light: '#DFC37E',
          dark: '#9B7830',
          pale: '#F3E8CE',
        },
      },
      fontFamily: {
        script: ['"Pinyon Script"', 'cursive'],
        display: ['"Cinzel"', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px -18px rgba(31, 54, 41, 0.14)',
        gold: '0 12px 35px -10px rgba(197, 158, 74, 0.35)',
      },
    },
  },
  plugins: [],
}
