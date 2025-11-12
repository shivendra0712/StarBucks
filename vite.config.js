import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(),],
  content: ["./src/**/*.{js,jsx,ts,tsx,html}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Nunito Sans"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        wide2: '0.12em'
      }
    },
  },

})
