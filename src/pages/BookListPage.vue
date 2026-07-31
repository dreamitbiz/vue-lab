<script setup>
// ============================================================
// 목록 페이지 — 검색(v-model) + 분류 필터 + computed 필터링
// 1부에서 배운 반응성·computed가 실전에서 이렇게 쓰인다.
// ============================================================
import { ref, computed, onMounted } from 'vue'
import { useBooks } from '../composables/useBooks.js'
import BookCard from '../components/BookCard.vue'

const { books, loading, error, fetchBooks } = useBooks()

const keyword = ref('')
const category = ref('전체')

// 데이터에서 분류 목록을 뽑는다 — 책이 늘어도 칩이 자동으로 따라온다
const categories = computed(() => ['전체', ...new Set(books.value.map((b) => b.category))])

// 검색어·분류가 바뀔 때마다 저절로 다시 계산되는 파생 상태
const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return books.value.filter((b) => {
    const matchCategory = category.value === '전체' || b.category === category.value
    const matchKeyword =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.summary.toLowerCase().includes(q)
    return matchCategory && matchKeyword
  })
})

onMounted(fetchBooks)
</script>

<template>
  <section>
    <div class="page-head">
      <h1>모든 도서 <span v-if="!loading" class="count">{{ filtered.length }}권</span></h1>
      <p class="sub">가상의 도서 데이터로 만든 학습용 예시입니다 — 검색하고, 눌러 보고, 찜해 보세요.</p>
    </div>

    <div class="toolbar">
      <input
        v-model.trim="keyword"
        type="search"
        placeholder="제목·지은이·소개 검색"
        aria-label="도서 검색"
      />
      <div class="chips" role="group" aria-label="분류 필터">
        <button
          v-for="c in categories"
          :key="c"
          :class="{ on: category === c }"
          @click="category = c"
        >
          {{ c }}
        </button>
      </div>
    </div>

    <!-- 로딩 / 에러 / 빈 결과 / 목록 — v-if 분기 4단 (3부 3교시 패턴) -->
    <p v-if="loading" class="state">📚 도서 목록을 불러오는 중…</p>
    <p v-else-if="error" class="state error">{{ error }}</p>
    <p v-else-if="filtered.length === 0" class="state">
      ‘{{ keyword }}’ 에 맞는 책이 없습니다. 검색어를 바꿔 보세요.
    </p>
    <div v-else class="grid">
      <BookCard v-for="book in filtered" :key="book.id" :book="book" />
    </div>
  </section>
</template>
