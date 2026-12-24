/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C6A15B',
          light: '#DBC088',
          dark: '#A47F3D',
          muted: '#E8DAC0',
        },
        ivory: {
          DEFAULT: '#F8F5EF',
          warm: '#F2ECE0',
        },
        charcoal: {
          DEFAULT: '#252525',
          deep: '#191919',
          soft: '#333333',
        },
        ink: '#333333',
        sand: '#EDE6D8',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -20px rgba(37, 37, 37, 0.14)',
        card: '0 10px 30px -15px rgba(37, 37, 37, 0.1)',
        gold: '0 10px 28px -10px rgba(198, 161, 91, 0.42)',
      },
    },
  },
  plugins: [],
};
