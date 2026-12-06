const { join } = require('path');
const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    join(__dirname, '{src,pages,components,app}/**/*!(*.stories|*.spec).{ts,tsx,html}'),
    join(__dirname, '../../packages/shared/**/*!(*.stories|*.spec).{ts,tsx,html}'),
    join(__dirname, '../../libs/**/*.{ts,tsx,html}'),
  ],
  theme: {
    extend: {
      scrollbar: {
        hide: {
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        },
      },
      colors: {
        primaryText: 'var(--primary-text-color)',
        secondaryText: 'var(--secondary-text-color)',
        tertiaryText: 'var(--tertiary-text-color)',
        primaryColor: 'var(--primary-color)',
        secondaryColor: 'var(--secondary-color)',
        tertiaryColor: 'var(--tertiary-color)',
        themeColor: 'var(--theme-color)',
        themeText: 'var(--theme-text)',
        accent: 'var(--accent-color)',
      },
      fontFamily: {
        site: 'var(--font-family)',
      },
    },
  },
};
