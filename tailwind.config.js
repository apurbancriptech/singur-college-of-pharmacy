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
          DEFAULT: '#102A43',
          light: '#1E3A5F',
          dark: '#0A1C2E',
          50: '#F0F4F8',
          100: '#D9E2EC',
        },
        emerald: {
          DEFAULT: '#0F766E',
          light: '#14B8A6',
          dark: '#0D5C56',
          50: '#F0FDFA',
          100: '#CCFBF1',
        },
        gold: {
          DEFAULT: '#D4A853',
          light: '#E3C07B',
          dark: '#B88B35',
          50: '#FBF7EE',
          100: '#F5EBD6',
        },
        surface: '#F8FAFC',
        ink: {
          DEFAULT: '#172B4D',
          muted: '#64748B',
        },
        line: '#E2E8F0',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', '"Manrope"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(16, 42, 67, 0.06), 0 8px 24px rgba(16, 42, 67, 0.04)',
        'card-hover': '0 10px 30px rgba(16, 42, 67, 0.10), 0 2px 8px rgba(16, 42, 67, 0.05)',
        'nav': '0 4px 20px rgba(16, 42, 67, 0.08)',
      },
    },
  },
  plugins: [],
};
