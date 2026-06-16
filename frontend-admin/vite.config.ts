import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import fs from 'fs'

// Custom plugin to copy manifest and icons
const copyManifest = () => {
  return {
    name: 'copy-manifest',
    writeBundle() {
      // Copy manifest
      fs.copyFileSync('src/manifest.json', 'dist/manifest.json')
      // Ensure icons directory exists in dist if you have one
      // fs.cpSync('public', 'dist', { recursive: true })
    }
  }
}

export default defineConfig({
  plugins: [vue(), copyManifest()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  build: {
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'index.html'),
        content: resolve(__dirname, 'src/content/index.ts'),
        background: resolve(__dirname, 'src/background/index.ts')
      },
      output: {
        entryFileNames: (chunkInfo) => {
          return '[name].js';
        },
        assetFileNames: (assetInfo) => {
          return 'assets/[name].[ext]';
        }
      }
    },
    outDir: 'dist',
    emptyOutDir: true
  }
})
