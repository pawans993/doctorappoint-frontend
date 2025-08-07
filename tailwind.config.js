/** @type {import('tailwindcss').Config} */
export default{
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      extend:{
        colors: {
        'primary': "#5f6FFF"
      },
      gridTemplateColumns: {
        'auto': 'repeat(auto-fill, minmax(200px, 1fr))' // ✅ Fixed
      }
      },
    }, // you can add custom styles here
  },
  plugins: [],
}

