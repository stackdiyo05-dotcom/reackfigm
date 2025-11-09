import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    open: true,           // Loyihani avtomatik brauzerda ochadi
    browser: 'chrome',    // Aynan Chrome’da ochilishini so‘raydi
  },
})
