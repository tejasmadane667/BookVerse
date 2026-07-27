export default { 
  content: ["./index.html", "./src/**/*.{js,jsx}"], 
  theme: { 
    extend: { 
      colors: {
        cream: '#F2F2D8',
        maroon: '#37090B',
      },
      fontFamily: { 
        sans: ['Inter','ui-sans-serif','system-ui'] 
      } 
    } 
  }, 
  plugins: [] 
}