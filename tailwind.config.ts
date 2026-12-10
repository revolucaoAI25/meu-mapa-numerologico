import type { Config } from 'tailwindcss';

// Paleta da Casa dos Números: Ameixa #30243B · Marfim #F8F2E6 · Ouro #D9B678 · Malva #E7DEEA · Uva #66586A
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ameixa: { DEFAULT: '#30243B', noite: '#1B1323', fundo: '#140E1A', claro: '#4A3A58' },
        marfim: { DEFAULT: '#F8F2E6', escuro: '#EFE5D2' },
        ouro: { DEFAULT: '#D9B678', claro: '#F2DDAE', escuro: '#B48F4E', brilho: '#FFE9B8' },
        malva: { DEFAULT: '#E7DEEA', escuro: '#CDBFD3' },
        uva: { DEFAULT: '#66586A', claro: '#8C7E91' },
        alerta: { DEFAULT: '#FF7A8A', vivo: '#FF4D63', escuro: '#8E1F35', fundo: '#2C0E17' },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      boxShadow: {
        ouro: '0 0 0 1px rgba(217,182,120,.45), 0 10px 40px -12px rgba(217,182,120,.45)',
        brilho: '0 0 28px rgba(242,221,174,.55)',
        cartao: '0 18px 50px -20px rgba(10,5,15,.8)',
        livro: '0 30px 60px -20px rgba(0,0,0,.75), 0 6px 16px rgba(0,0,0,.35)',
      },
      keyframes: {
        entra: { from: { opacity: '0', transform: 'translateY(18px)', filter: 'blur(6px)' }, to: { opacity: '1', transform: 'none', filter: 'none' } },
        surge: { from: { opacity: '0', transform: 'scale(.6)', filter: 'blur(10px)' }, to: { opacity: '1', transform: 'none', filter: 'none' } },
        gira: { to: { transform: 'rotate(360deg)' } },
        giraInv: { to: { transform: 'rotate(-360deg)' } },
        pulsa: { '0%,100%': { opacity: '.55', transform: 'scale(1)' }, '50%': { opacity: '1', transform: 'scale(1.06)' } },
        flutua: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        brilho: { '0%': { transform: 'translateX(-130%) skewX(-18deg)' }, '55%,100%': { transform: 'translateX(260%) skewX(-18deg)' } },
        acende: { '0%': { color: 'inherit', textShadow: 'none' }, '100%': { color: '#FFE9B8', textShadow: '0 0 18px rgba(255,233,184,.9)' } },
        pop: { '0%': { transform: 'scale(.3)', opacity: '0' }, '65%': { transform: 'scale(1.18)', opacity: '1' }, '100%': { transform: 'scale(1)' } },
        traco: { from: { strokeDashoffset: '1' }, to: { strokeDashoffset: '0' } },
      },
      animation: {
        entra: 'entra .7s cubic-bezier(.2,.7,.2,1) both',
        surge: 'surge .9s cubic-bezier(.2,.8,.2,1) both',
        gira: 'gira 60s linear infinite',
        giraLento: 'gira 140s linear infinite',
        giraInv: 'giraInv 90s linear infinite',
        pulsa: 'pulsa 3.2s ease-in-out infinite',
        flutua: 'flutua 6s ease-in-out infinite',
        pop: 'pop .5s cubic-bezier(.2,.9,.3,1.25) both',
      },
    },
  },
  plugins: [],
} satisfies Config;
