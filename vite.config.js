import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import postcssPxToViewport from 'postcss-px-to-viewport-8-plugin'

export default defineConfig({
  plugins: [vue()],
  server: {
    host: '0.0.0.0'
  },
  css: {
    postcss: {
      plugins: [
        postcssPxToViewport({
          viewportWidth: 750,
          unitPrecision: 5,
          viewportUnit: 'vw',
          minPixelValue: 1,
          propList: ['*']
        })
      ]
    }
  }
})
