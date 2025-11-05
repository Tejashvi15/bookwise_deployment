/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {

      colors: {
        'primary': '#0a0a0a',
        'secondary': '#1f1f1f',
        'accent': {
          DEFAULT: '#17165C', 
          hover: '#12114a',  
        },
        'gradient-start': '#252482', 
        'gradient-end': '#1d8ca1',   
      },
      
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'radial-gradient-blue': 'radial-gradient(ellipse at center, rgba(23, 22, 92, 0.15) 0%, transparent 70%)',
      },
      
      keyframes: {
        
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
       
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
      },
      // -------------------------------------------
    },
  },
  plugins: [],
};