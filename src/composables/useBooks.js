// ============================================================
// 도서 데이터 컴포저블 — fetch + 로딩·에러 상태 (3부 3교시)
// "상태 + 로직"을 use 함수로 묶으면 어느 페이지에서든 재사용된다
// (2부 7교시에서 배운 컴포저블 패턴).
// 목록·상세·찜 세 페이지가 전부 이 함수 하나로 데이터를 얻는다.
// ============================================================
import { ref } from 'vue'

// 모듈 스코프에 두면 페이지를 오가도 한 번만 내려받는다 (간단한 캐시)
const books = ref([])
const loading = ref(false)
const error = ref(null)
let fetched = false

export function useBooks() {
  async function fetchBooks() {
    if (fetched) return          // 이미 받아 왔으면 다시 요청하지 않는다
    loading.value = true
    error.value = null
    try {
      // base './' 빌드라 어느 경로에 올려도 상대 경로로 찾아간다
      const res = await fetch(`${import.meta.env.BASE_URL}books.json`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      books.value = await res.json()
      fetched = true
    } catch (e) {
      error.value = '도서 목록을 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  return { books, loading, error, fetchBooks }
}
