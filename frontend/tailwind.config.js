/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f2f8ff',
          100: '#dcebff',
          300: '#8fb7ff',
          500: '#1f58ff',
          700: '#1746cc'
        },
        accent: {
          50: '#fff6f0',
          300: '#ffc28a',
          500: '#ff7f0e'
        },
        neutral: {
          50: '#f8fafc',
          100: '#f1f5f9',
          300: '#cbd5e1',
          700: '#334155'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'Segoe UI Variable', 'Tahoma', 'system-ui', '-apple-system', 'Roboto']
      }
    }
  },
  plugins: []
}
