import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  server: {
    host: true, // w kontenerze; na zewnątrz port jest tylko na 127.0.0.1 (compose.yaml)
    port: 5173,
    strictPort: true,
    // zmiany plików z Windowsa nie dają zdarzeń w kontenerze
    watch: { usePolling: true },
  },
})
