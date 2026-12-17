import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue2'

export default defineConfig({
  // Las imágenes de las plantillas (css/i/...) viven en public/ y se piden por URL,
  // como con vue-cli: no se convierten en imports.
  plugins: [vue({ template: { transformAssetUrls: false } })],
  // Rutas relativas en producción, como hacía publicPath: '' en vue.config.js
  base: './',
  resolve: {
    extensions: ['.mjs', '.js', '.json', '.vue'],
  },
  build: {
    rollupOptions: {
      output: {
        // Mismos nombres, sin hash, que generaba vue-cli con filenameHashing: false
        entryFileNames: 'js/app.js',
        chunkFileNames: 'js/[name].js',
        assetFileNames: ({ names }) =>
          names.some((name) => name.endsWith('.css')) ? 'css/app.css' : 'img/[name][extname]',
      },
    },
  },
})
