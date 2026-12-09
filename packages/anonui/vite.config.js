import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

const srcDir = path.resolve(__dirname, 'src')
const entries = Object.fromEntries(
  fs.readdirSync(srcDir)
    .filter((f) => f.endsWith('.jsx'))
    .map((f) => [f.replace(/\.jsx$/, ''), path.resolve(srcDir, f)])
)

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: true,
    lib: {
      entry: entries,
      formats: ['es'],
    },
    rollupOptions: {
      external: (id) => [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'motion/react',
        'lucide-react',
      ].includes(id) || id.startsWith('motion/') || id.startsWith('lucide-react/'),
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
      },
    },
  },
})
