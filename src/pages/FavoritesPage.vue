<script setup>
// ============================================================
// 찜 목록 페이지 — 스토어의 ids와 도서 데이터를 computed로 합친다.
// 다른 페이지에서 찜을 바꾸면 여기도 저절로 갱신된다 (전역 상태의 힘).
// ============================================================
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useBooks } from '../composables/useBooks.js'
import { useFavoritesStore } from '../stores/favorites.js'
import BookCard from '../components/BookCard.vue'

const { books, loading, fetchBooks } = useBooks()
const favorites = useFavoritesStore()

const favoriteBooks = computed(() =>
  books.value.filter((b) => favorites.has(b.id)),
)

onMounted(fetchBooks)
</script>

<template>
  <section>
    <div class="page-head">
      <h1>찜한 책 <span class="count">{{ favorites.count }}권</span></h1>
      <p class="sub">찜은 브라우저(localStorage)에 저장됩니다 — 새로고침해도 남아 있어요.</p>
    </div>

    <p v-if="loading" class="state">📚 불러오는 중…</p>
    <p v-else-if="favoriteBooks.length === 0" class="state">
      아직 찜한 책이 없습니다. <RouterLink to="/">목록에서 ♡ 를 눌러 보세요.</RouterLink>
    </p>
    <template v-else>
      <div class="grid">
        <BookCard v-for="book in favoriteBooks" :key="book.id" :book="book" />
      </div>
      <p class="clear-row">
        <button class="clear-btn" @click="favorites.clear()">찜 전체 비우기</button>
      </p>
    </template>
  </section>
</template>
