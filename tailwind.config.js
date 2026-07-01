/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,mdx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F7F5',
        card: '#FFFFFF',
        ink: '#14181F',
        'ink-soft': '#4B5563',
        'ink-faint': '#8B92A0',
        line: '#E1E4E8',
        accent: {
          DEFAULT: '#00B89C',
          dark: '#00917D',
          soft: '#E3F7F2',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.ink'),
            '--tw-prose-headings': theme('colors.ink'),
            '--tw-prose-links': theme('colors.accent.dark'),
            '--tw-prose-bold': theme('colors.ink'),
            '--tw-prose-code': theme('colors.ink'),
            '--tw-prose-quotes': theme('colors.ink-soft'),
            '--tw-prose-hr': theme('colors.line'),
            maxWidth: 'none',
            a: { textUnderlineOffset: '3px', fontWeight: '500' },
            code: {
              fontFamily: '"IBM Plex Mono", monospace',
              backgroundColor: theme('colors.accent.soft'),
              padding: '0.15em 0.4em',
              borderRadius: '0.3em',
              fontWeight: '500',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
            pre: {
              backgroundColor: theme('colors.ink'),
              borderRadius: '0.6em',
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
