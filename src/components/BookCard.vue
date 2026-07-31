<script setup>
// ============================================================
// 도서 카드 — props로 받고(2부 3교시), 찜은 전역 스토어로 처리
// 카드 전체가 상세 페이지로 가는 링크이고,
// 하트 버튼만 이동을 막고(@click.prevent) 찜을 토글한다
// ============================================================
import { RouterLink } from 'vue-router'
import { useFavoritesStore } from '../stores/favorites.js'

const props = defineProps({
  book: { type: Object, required: true },
})

const favorites = useFavoritesStore()
</script>

<template>
  <RouterLink :to="`/books/${book.id}`" class="book-card">
    <div class="cover" aria-hidden="true">{{ book.emoji }}</div>
    <div class="body">
      <span class="category">{{ book.category }}</span>
      <h3>{{ book.title }}</h3>
      <p class="meta">{{ book.author }} · {{ book.year }}</p>
      <p class="summary">{{ book.summary }}</p>
    </div>
    <button
      class="fav-btn"
      :class="{ on: favorites.has(book.id) }"
      :aria-label="favorites.has(book.id) ? '찜 해제' : '찜하기'"
      @click.prevent="favorites.toggle(book.id)"
    >
      {{ favorites.has(book.id) ? '♥' : '♡' }}
    </button>
  </RouterLink>
</template>
