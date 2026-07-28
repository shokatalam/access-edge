import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // 👇 Set this to "/" if your site is at the root domain (e.g., https://accessedgegaragedoor.com/)
  //    If deploying to a subfolder (e.g., https://example.com/subfolder/), change to "/subfolder/"
  base: "/",

  build: {
    // Output folder name (default: "dist")
    outDir: "dist",

    // Generate sourcemaps only in development
    sourcemap: false,

    // Minify for production
    minify: "esbuild",

    // Rollup-specific options
    rollupOptions: {
      output: {
        // Chunk filenames with content hash for cache busting
        entryFileNames: "assets/[name]-[hash].js",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
      },
    },
  },

  // Server configuration (development only)
  server: {
    port: 3000,
    open: true,
  },
})
