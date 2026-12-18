import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        plaster: '#F6F3EE',
        sheet: '#FFFFFF',
        birch: '#EDE6DC',
        'border-timber': '#DDD3C6',
        forge: '#1E2124',
        'forge-soft': '#2A2F35',
        walnut: '#8C5327',
        'walnut-hover': '#70401C',
        'walnut-deep': '#5E3415',
        'walnut-soft': '#F5EAE1',
        'ink-main': '#1E1B18',
        'ink-muted': '#5C544D',
        'open-green': '#157347',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'sans-serif'],
        sans: ['"DM Sans Variable"', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
