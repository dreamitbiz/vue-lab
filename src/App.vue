<script setup>
// ============================================================
// 루트 컴포넌트 — 모든 페이지의 공통 뼈대
// ------------------------------------------------------------
// 구성: 상단 헤더(로고 + 메뉴 + 찜 개수 배지) → <RouterView /> → 푸터
//
// - <RouterView /> 자리에 현재 주소에 맞는 페이지가 갈아 끼워진다.
//   (router/index.js 의 매핑표가 "어느 주소 → 어느 페이지"를 정한다)
// - 찜 개수 배지는 Pinia 스토어의 count(computed)를 그대로 읽는다.
//   어느 페이지에서 찜을 눌러도 헤더 숫자가 즉시 따라 바뀐다 —
//   전역 상태를 쓰는 이유가 이 한 줄에 담겨 있다.
// ============================================================
import { RouterLink, RouterView } from 'vue-router'
import { useFavoritesStore } from './stores/favorites.js'

// 스토어는 어느 컴포넌트에서든 use 함수 한 줄로 꺼내 쓴다
const favorites = useFavoritesStore()
</script>

<template>
  <header class="site-header">
    <div class="inner">
      <!-- 로고를 누르면 목록(홈)으로 -->
      <RouterLink to="/" class="logo">📗 미니 도서관</RouterLink>

      <nav>
        <!-- RouterLink는 현재 주소와 일치하면 자동으로
             .router-link-active 클래스가 붙는다 — CSS에서 강조 처리 -->
        <RouterLink to="/">전체 도서</RouterLink>
        <RouterLink to="/favorites">
          찜한 책
          <!-- 찜이 1권 이상일 때만 배지 표시 (v-if) -->
          <span v-if="favorites.count" class="badge">{{ favorites.count }}</span>
        </RouterLink>
      </nav>
    </div>
  </header>

  <!-- 현재 주소에 해당하는 페이지가 여기 렌더링된다 -->
  <main class="container">
    <RouterView />
  </main>

  <footer class="site-footer">
    <p>
      <strong>Vue.js 완전 입문</strong> 3부 실전 프로젝트 완성 예시 —
      Vue 3 · Vue Router · Pinia
    </p>
    <p>
      <a href="https://vue.dreamitbiz.com" target="_blank" rel="noopener noreferrer">학습사이트로 돌아가기 ↗</a>
      ·
      <a href="https://github.com/dreamitbiz/vue-lab" target="_blank" rel="noopener noreferrer">소스 보기 (GitHub) ↗</a>
    </p>
    <p class="copy">© 2026 이애본 (Ph.D Aebon) · DreamIT Biz — 도서 데이터는 학습용 가상 데이터입니다.</p>
  </footer>
</template>
