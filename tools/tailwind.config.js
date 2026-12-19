/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['../index.html', '../app.js', '../i18n.js', '../404.html'],
  theme: {
    extend: {
      colors: {
        pur: {
          50: '#f6f2fb',
          100: '#efe8f7',
          200: '#d8c3f2',
          300: '#b898e0',
          400: '#9468c8',
          500: '#6d3fb0',
          600: '#58309a',
          700: '#46267c',
          800: '#2f1a55',
          900: '#1c0f33',
          950: '#120a22',
          980: '#0b0616'
        },
        paper: '#f4f1ea',
        ivory: '#faf8fc'
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'Inter', 'sans-serif'],
        display: ['Cairo', 'Inter', 'sans-serif'],
        latin: ['Inter', 'sans-serif']
      }
    }
  }
};
