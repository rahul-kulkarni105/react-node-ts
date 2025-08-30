import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => {
  return {
    plugins: [react()],
    
    // Path resolution
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@components': path.resolve(__dirname, './src/components'),
        '@pages': path.resolve(__dirname, './src/pages'),
        '@hooks': path.resolve(__dirname, './src/hooks'),
        '@utils': path.resolve(__dirname, './src/utils'),
        '@store': path.resolve(__dirname, './src/store'),
        '@types': path.resolve(__dirname, './src/types'),
        '@styles': path.resolve(__dirname, './src/styles'),
      },
    },
    
    // Build optimization
    build: {
      target: 'es2015',
      outDir: 'dist',
      sourcemap: mode !== 'production',
      minify: mode === 'production' ? 'esbuild' : false,
      
      // Code splitting for optimal bundle size
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
            router: ['react-router-dom'],
            query: ['@tanstack/react-query'],
            state: ['zustand'],
            ui: ['styled-components'],
          },
        },
      },
      
      // Chunk size warnings
      chunkSizeWarningLimit: 1000,
    },
    
    // Dev server
    server: {
      port: 5173,
      host: true,
      open: false,
    },
    
    // Preview server
    preview: {
      port: 4173,
      host: true,
    },
    
    // Environment variables
    envDir: './',
    envPrefix: 'VITE_',
    
    // CSS
    css: {
      devSourcemap: true,
    },
    
    // Optimizations
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-router-dom',
        '@tanstack/react-query',
        'zustand',
        'styled-components',
        'axios'
      ],
    },
    
    // Prevent some files from being cached by Vite
    define: {
      __DEV__: mode !== 'production',
    },
  }
})
