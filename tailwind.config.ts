import type { Config } from 'tailwindcss'
import { withUt } from 'uploadthing/tw'

const config: Config = withUt({
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        'marron': '#8B4513',
        'marron-light': '#A0522D',
        'beige': '#F5F5DC',
        'beige-dark': '#E6D5B8',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        brown: {
          500: '#8B4513', // Marron clair
          700: '#654321', // Marron foncé
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        soft: '0px 10px 30px rgba(0, 0, 0, 0.1)',
        strong: '0px 15px 40px rgba(0, 0, 0, 0.2)',
        innerGlow: 'inset 0px 4px 6px rgba(255, 255, 255, 0.2)',
      },
      backdropBlur: {
        sm: '4px',
        md: '10px',
        lg: '20px',
      },
      transitionProperty: {
        width: 'width',
        spacing: 'margin, padding',
      },
      animation: {
        fadeIn: 'fadeIn 0.5s ease-in-out',
        slideUp: 'slideUp 0.6s ease-in-out',
        pulseSlow: 'pulse 3s infinite',
        glow: 'glow 1.5s ease-in-out infinite', // Ajout de l'animation glow
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        glow: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7, filter: 'brightness(1.5)' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}) satisfies Config

export default config