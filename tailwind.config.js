/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#090909',
          900: '#111113',
          850: '#161619',
        },
        crimson: {
          DEFAULT: '#B91C32',
          hover: '#9E172A',
          highlight: '#EF3340',
        },
        ink: {
          primary: '#F5F5F5',
          secondary: '#929292',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        cinema: '0 12px 40px -16px rgba(0, 0, 0, 0.75)',
        'crimson-soft': '0 10px 30px -12px rgba(185, 28, 50, 0.25)',
      },
    },
  },
  plugins: [],
};
