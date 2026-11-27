/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#14243A',
          950: '#0B1420',
          900: '#0F1A2A',
          800: '#14243A',
          700: '#1B314E',
          600: '#233F63',
          500: '#2D4E7B',
          400: '#3D6396',
        },
        charcoal: {
          DEFAULT: '#252B33',
          950: '#14181D',
          900: '#1C2128',
          800: '#252B33',
          700: '#343C47',
          600: '#485260',
          500: '#616E7F',
          400: '#818E9F',
          300: '#A6B2C1',
          200: '#CBD3DC',
          100: '#E4E8EE',
          50: '#F2F4F7',
        },
        accent: {
          DEFAULT: '#4776A8',
          hover: '#39618B',
          dark: '#2A496B',
          light: '#EAF1F8',
          subtle: '#D7E4F1',
        },
        surface: {
          DEFAULT: '#F5F6F8',
          pure: '#FFFFFF',
          card: '#FFFFFF',
          muted: '#EEF1F5',
          border: '#E5E8ED',
          borderSubtle: '#EDEFF2',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Manrope', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(20, 36, 58, 0.04)',
        'card': '0 2px 4px 0 rgba(20, 36, 58, 0.04), 0 1px 2px -1px rgba(20, 36, 58, 0.03)',
        'card-hover': '0 12px 24px -4px rgba(20, 36, 58, 0.08), 0 4px 8px -2px rgba(20, 36, 58, 0.03)',
        'elevated': '0 20px 32px -8px rgba(20, 36, 58, 0.08), 0 8px 16px -4px rgba(20, 36, 58, 0.03)',
      }
    },
  },
  plugins: [],
}
