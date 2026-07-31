// ============================================================
// 앱 진입점 — Vue 앱을 만들고 라우터·Pinia를 붙인 뒤 화면에 건다.
// 3부 1교시(Router)·2교시(Pinia)에서 배운 조립 순서 그대로다.
// ============================================================
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router/index.js'
import './style.css'

const app = createApp(App)
app.use(createPinia())   // 전역 상태 (찜 목록)
app.use(router)          // 주소 → 화면 연결
app.mount('#app')
