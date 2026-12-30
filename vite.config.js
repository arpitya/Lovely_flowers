// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import { viteSingleFile } from 'vite-plugin-singlefile'

// // `npm run build:single` produces one self-contained HTML file (fonts inlined)
// export default defineConfig(({ mode }) => ({
//   plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
//   base: '/Love_words_Flower/',
//   build: { assetsInlineLimit: mode === 'single' ? 100_000_000 : 4096, chunkSizeWarningLimit: 2000 },
// }))
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/love_words_flowers/',
})
