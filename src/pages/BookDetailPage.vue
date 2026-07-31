<script setup>
// ============================================================
// 상세 페이지 — 동적 세그먼트(:id)로 책 한 권 보여주기 (3부 1교시)
// URL의 id는 문자열이므로 Number()로 바꿔 비교한다.
// ============================================================
import { computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useBooks } from '../composables/useBooks.js'
import { useFavoritesStore } from '../stores/favorites.js'

const route = useRoute()
const { books, loading, error, fetchBooks } = useBooks()
const favorites = useFavoritesStore()

const book = computed(() =>
  books.value.find((b) => b.id === Number(route.params.id)),
)

// 같은 분류의 다른 책 — 상세에서 다음 책으로 이어지게
const related = computed(() => {
  if (!book.value) return []
  return books.value
    .filter((b) => b.category === book.value.category && b.id !== book.value.id)
    .slice(0, 3)
})

onMounted(fetchBooks)
</script>

<template>
  <section>
    <p v-if="loading" class="state">📚 불러오는 중…</p>
    <p v-else-if="error" class="state error">{{ error }}</p>
    <p v-else-if="!book" class="state">
      해당 책을 찾을 수 없습니다. <RouterLink to="/">목록으로 돌아가기</RouterLink>
    </p>

    <template v-else>
      <RouterLink to="/" class="back">← 목록으로</RouterLink>

      <div class="detail">
        <div class="detail-cover" aria-hidden="true">{{ book.emoji }}</div>
        <div class="detail-body">
          <span class="category">{{ book.category }}</span>
          <h1>{{ book.title }}</h1>
          <p class="meta">{{ book.author }} 지음 · {{ book.year }} · {{ book.pages }}쪽</p>
          <p class="desc">{{ book.description }}</p>
          <button
            class="fav-toggle"
            :class="{ on: favorites.has(book.id) }"
            @click="favorites.toggle(book.id)"
          >
            {{ favorites.has(book.id) ? '♥ 찜한 책' : '♡ 찜하기' }}
          </button>
        </div>
      </div>

      <div v-if="related.length" class="related">
        <h2>같은 분류의 다른 책</h2>
        <ul>
          <li v-for="r in related" :key="r.id">
            <RouterLink :to="`/books/${r.id}`">{{ r.emoji }} {{ r.title }}</RouterLink>
            <span>{{ r.author }}</span>
          </li>
        </ul>
      </div>
    </template>
  </section>
</template>
