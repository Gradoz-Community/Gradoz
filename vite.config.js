import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    origin: 'http://localhost:3000' 
  },
  build: {
    // Definimos que la compilación limpie la carpeta antes de crear los nuevos archivos
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        login: resolve(__dirname, 'login.html'),
        signup: resolve(__dirname, 'signup.html'),
        forgot: resolve(__dirname, 'forgot-password.html'),
        home: resolve(__dirname, 'home.html'),
        explore: resolve(__dirname, 'explore.html'),
        community: resolve(__dirname, 'community.html'),
        dashboard: resolve(__dirname, 'dashboard.html'),
        create: resolve(__dirname, 'create-community.html'),
        profile: resolve(__dirname, 'profile.html'),
        notifications: resolve(__dirname, 'notifications.html'),
      },
    },
  },
})