import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' — 어느 경로에 올려도 동작하는 상대 경로 빌드.
// 학습사이트의 /demo/ 하위에도, 개인 GitHub Pages에도 그대로 올릴 수 있다.
export default defineConfig({
  plugins: [vue()],
  base: './',
})
