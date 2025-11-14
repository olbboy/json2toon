import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import wasm from 'vite-plugin-wasm'
import topLevelAwait from 'vite-plugin-top-level-await'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss(), wasm(), topLevelAwait()],
  server: {
    port: 5173,
    host: true,
    strictPort: true, // Fail if port is occupied
    open: false, // Prevent auto-opening multiple tabs
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  optimizeDeps: {
    exclude: ['tiktoken', '@lenml/tokenizer-claude']
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'tokenizer': ['gpt-tokenizer', '@lenml/tokenizer-claude'],
          'toon': ['@toon-format/toon']
        }
      }
    }
  }
})