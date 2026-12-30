/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#123C32',
          50: '#EEF5F2',
          100: '#D4E6DF',
          200: '#A9CEC0',
          300: '#76B09C',
          400: '#498E77',
          500: '#2A6E58',
          600: '#1D5544',
          700: '#164538',
          800: '#123C32',
          900: '#0C2821',
          950: '#071814',
        },
        limeaccent: {
          DEFAULT: '#C5F277',
          300: '#D7F89E',
          400: '#C5F277',
          500: '#B0E355',
          600: '#92C737',
        },
        sand: {
          DEFAULT: '#F8F9F5',
          warm: '#E9E5D8',
          soft: '#F1EFE7',
          border: '#DFDBD0',
        },
        charcoal: {
          DEFAULT: '#202522',
          muted: '#525B56',
          light: '#747E78',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(18, 60, 50, 0.08)',
        'elevated': '0 24px 60px -15px rgba(18, 60, 50, 0.16)',
        'glass': '0 8px 32px rgba(7, 24, 20, 0.22)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        'grain': "radial-gradient(rgba(18,60,50,0.03) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
}
