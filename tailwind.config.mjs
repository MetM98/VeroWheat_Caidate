/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        wheat: {
          50: '#fefcf7',
          100: '#fdf9ef',
          200: '#f9f0d6',
          300: '#f4e3b3',
          400: '#eccd7a',
          500: '#c5a059', // Primary Gold
          600: '#b48a47',
          700: '#966d3a',
          800: '#7c5934',
          900: '#664a2e',
        },
        charcoal: '#1a1a1a',
        olive: '#556b2f',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
