export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        chalk: '#EEF2EA',
        pitch: { DEFAULT: '#12372A', light: '#1D5A43', dark: '#0B241B' },
        heat: '#F26B38',
        cool: '#3B82C4',
        ok: '#3FA66B',
        ink: '#16211C',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
