// ============================================================
// 라우터 — 주소마다 다른 화면 (3부 1교시)
// 해시 모드(createWebHashHistory)를 쓰는 이유:
//   GitHub Pages 같은 정적 호스팅은 /books/3 요청을 서버가 모른다.
//   #/books/3 형태면 서버는 늘 index.html만 주면 되므로 설정이 필요 없다.
// ============================================================
import { createRouter, createWebHashHistory } from 'vue-router'
import BookListPage from '../pages/BookListPage.vue'
import BookDetailPage from '../pages/BookDetailPage.vue'
import FavoritesPage from '../pages/FavoritesPage.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'list', component: BookListPage },
    // :id 는 동적 세그먼트 — /books/3 이면 route.params.id === '3'
    { path: '/books/:id', name: 'detail', component: BookDetailPage },
    { path: '/favorites', name: 'favorites', component: FavoritesPage },
    // 없는 주소는 목록으로
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  // 페이지를 이동하면 맨 위로
  scrollBehavior() {
    return { top: 0 }
  },
})
