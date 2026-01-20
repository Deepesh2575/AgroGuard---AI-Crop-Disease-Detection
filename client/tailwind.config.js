/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'], // The reference uses a geometric sans
        display: ['Montserrat', 'sans-serif'],
      },
      colors: {
        // Fasal Mitra Colors (Fresh Startup Green)
        fasal: {
          primary: "#00B25C", // The bright main green
          dark: "#008a46",
          light: "#E8F5E9", // Very light green background
          text: "#1F2937",
        }
      },
      backgroundImage: {
        // Placeholder for the 'Hands holding plant' image
        'plant-hands': "url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2813&auto=format&fit=crop')",
      }
    },
  },
  plugins: [],
}
