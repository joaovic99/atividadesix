/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        text: 'var(--color-text)',
        primary: 'var(--color-primary)',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.06)',
        md: '0 6px 18px rgba(0,0,0,0.12)',
      },
    },
    screens: {
      xs: {'max':'480px'},
      sm: {'min':'481px','max':'768px'},
      md: {'min':'769px','max':'1024px'},
      lg: {'min':'1025px'},
    }
  },
  plugins: [],
}
