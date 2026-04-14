/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#050A14',
          secondary: '#0A1628',
          card: '#0F1E35',
        },
        accent: {
          blue: '#1E6FD9',
          red: '#C62828',
          teal: '#00B4D8',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#8EAAC8',
        },
        severity: {
          critical: '#E53935',
          warning: '#F39C12',
          success: '#2ECC71',
          normal: '#1E6FD9',
        },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(30, 111, 217, 0.35)',
        'glow-red': '0 0 40px rgba(229, 57, 53, 0.35)',
        'glow-teal': '0 0 40px rgba(0, 180, 216, 0.35)',
        card: '0 20px 60px -20px rgba(0, 0, 0, 0.6)',
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(30,111,217,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(30,111,217,0.08) 1px, transparent 1px)',
        'radial-hero':
          'radial-gradient(1200px 600px at 50% 0%, rgba(30,111,217,0.25), transparent 70%)',
        'radial-teal':
          'radial-gradient(800px 400px at 80% 100%, rgba(0,180,216,0.2), transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulseSlow 2.4s ease-in-out infinite',
        'pulse-critical': 'pulseCritical 1.4s ease-in-out infinite',
        'gradient-x': 'gradientX 6s ease infinite',
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        pulseSlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        pulseCritical: {
          '0%, 100%': {
            boxShadow: '0 0 0 0 rgba(229, 57, 53, 0.6)',
          },
          '50%': {
            boxShadow: '0 0 0 18px rgba(229, 57, 53, 0)',
          },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
};
