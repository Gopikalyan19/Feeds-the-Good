module.exports = {
  content: ['./src/template.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        page: '#EDF3F7', ink: '#1B2230', body: '#2B313B', muted: '#9AA3AE', line: '#DCE3EA',
        brand: '#2A8C5F', mint: '#A6E39A', mintDark: '#86D178', sky: '#ABDDF6',
      },
      fontFamily: {
        sans: ['Nunito', 'ui-rounded', '"Segoe UI"', 'system-ui', 'sans-serif'],
        serif: ['Fredoka', 'ui-rounded', '"Segoe UI"', 'system-ui', 'sans-serif'],
        hand: ['Fredoka', 'ui-rounded', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 50px 80px -40px rgba(120,155,185,.35)',
        menu: '0 18px 40px -12px rgba(27,34,48,.22)',
        cta: '0 18px 36px -12px rgba(110,190,95,.6)',
      },
    },
  },
};
