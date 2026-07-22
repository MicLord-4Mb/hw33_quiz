/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#f8f9ff',
          dim: '#cbdbf5',
          bright: '#f8f9ff',
          'container-lowest': '#ffffff',
          'container-low': '#eff4ff',
          container: '#e5eeff',
          'container-high': '#dce9ff',
          'container-highest': '#d3e4fe',
          tint: '#005ac2',
          variant: '#d3e4fe',
        },
        'on-surface': {
          DEFAULT: '#0b1c30',
          variant: '#424754',
        },
        inverse: {
          surface: '#213145',
          'on-surface': '#eaf1ff',
          primary: '#adc6ff',
        },
        outline: {
          DEFAULT: '#727785',
          variant: '#c2c6d6',
        },
        primary: {
          DEFAULT: '#0058be',
          container: '#2170e4',
          fixed: '#d8e2ff',
          'fixed-dim': '#adc6ff',
        },
        'on-primary': {
          DEFAULT: '#ffffff',
          container: '#fefcff',
          fixed: '#001a42',
          'fixed-variant': '#004395',
        },
        secondary: {
          DEFAULT: '#006c49',
          container: '#6cf8bb',
          fixed: '#6ffbbe',
          'fixed-dim': '#4edea3',
        },
        'on-secondary': {
          DEFAULT: '#ffffff',
          container: '#00714d',
          fixed: '#002113',
          'fixed-variant': '#005236',
        },
        tertiary: {
          DEFAULT: '#b61722',
          container: '#da3437',
          fixed: '#ffdad7',
          'fixed-dim': '#ffb3ad',
        },
        'on-tertiary': {
          DEFAULT: '#ffffff',
          container: '#fffbff',
          fixed: '#410004',
          'fixed-variant': '#930013',
        },
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
        },
        'on-error': {
          DEFAULT: '#ffffff',
          container: '#93000a',
        },
        background: {
          DEFAULT: '#f8f9ff',
        },
        'on-background': {
          DEFAULT: '#0b1c30',
        },
        // Gamified specific colors based on design notes
        success: {
          DEFAULT: '#10B981',
          light: '#d1fae5',
        },
        danger: {
          DEFAULT: '#EF4444',
          light: '#fee2e2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      spacing: {
        base: '8px',
        xs: '4px',
        sm: '12px',
        md: '24px',
        lg: '40px',
        xl: '64px',
        gutter: '20px',
        'margin-mobile': '16px',
        'margin-desktop': 'auto',
      },
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
        full: '9999px',
      },
      boxShadow: {
        card: '0px 4px 12px rgba(0, 0, 0, 0.05)',
        'card-active': '0px 10px 20px rgba(59, 130, 246, 0.15)',
        'card-pressed': '0px 2px 4px rgba(59, 130, 246, 0.15)',
      },
    },
  },
  plugins: [],
}
