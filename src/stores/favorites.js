// ============================================================
// 찜 스토어 — 어디서든 꺼내 쓰는 전역 상태 (3부 2교시)
// Setup 방식 defineStore: ref가 state, computed가 getter,
// 함수가 action이 된다 — 컴포넌트에서 배운 문법 그대로.
// localStorage에 저장해 새로고침해도 찜이 남는다 (2부 7교시 컴포저블 원리).
// ============================================================
import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'vue-lab-favorites'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export const useFavoritesStore = defineStore('favorites', () => {
  // 찜한 책의 id 배열 — 시작할 때 저장분을 불러온다
  const ids = ref(load())

  const count = computed(() => ids.value.length)

  function has(bookId) {
    return ids.value.includes(bookId)
  }

  // 있으면 빼고 없으면 넣는 토글
  function toggle(bookId) {
    if (has(bookId)) {
      ids.value = ids.value.filter((id) => id !== bookId)
    } else {
      ids.value = [...ids.value, bookId]
    }
  }

  function clear() {
    ids.value = []
  }

  // ids가 바뀔 때마다 localStorage에 저장 — 저장 로직을 한 곳에 모은다
  watch(ids, (next) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  })

  return { ids, count, has, toggle, clear }
})
