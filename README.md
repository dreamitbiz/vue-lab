# 미니 도서관 — Vue.js 완전 입문 실전 프로젝트 완성 예시

[Vue.js 완전 입문](https://vue.dreamitbiz.com) 3부(실전)에서 만드는 **미니 도서관 앱**의 완성 소스입니다.
과정에서 배운 것들이 실제 앱에서 어떻게 조립되는지 보여 주는 학습용 예시입니다.

- **미리보기(라이브 데모)**: https://vue.dreamitbiz.com/demo/
- **학습사이트**: https://vue.dreamitbiz.com

## 무엇이 들어 있나 (과정 ↔ 코드 연결)

| 과정 | 이 프로젝트에서 |
|---|---|
| 1부 반응성·템플릿 | `ref`·`computed` 검색 필터, `v-for` 목록, `v-model` 검색창, `v-if` 로딩/에러/빈 결과 분기 |
| 2부 컴포넌트 | `BookCard.vue` (props로 받기, 이벤트 수식어 `.prevent`), 컴포저블 `useBooks.js` |
| 3부 라우터 | `vue-router` 해시 모드, 동적 세그먼트 `/books/:id`, `RouterLink` 활성 표시 |
| 3부 상태관리 | Pinia Setup 스토어 `favorites.js` — 찜 토글 + `watch`로 localStorage 저장 |
| 3부 서버 통신 | `fetch`로 `books.json` 로드, 로딩·에러 상태 처리, 간단한 모듈 캐시 |

> 도서 데이터(`public/books.json`)는 **학습용 가상 데이터**입니다. 실존 도서가 아닙니다.

## 실행하는 법

```bash
# 1) 받기
git clone https://github.com/dreamitbiz/vue-lab.git
cd vue-lab

# 2) 의존성 설치 (Node.js LTS 필요)
npm install

# 3) 개발 서버 — 터미널에 뜨는 localhost 주소를 브라우저로
npm run dev

# 4) 배포용 빌드 → dist/ 폴더가 생긴다
npm run build
```

설치 없이 브라우저에서 바로 열어 보려면 **StackBlitz**를 쓰세요:
https://stackblitz.com/github/dreamitbiz/vue-lab

## 실습 게임 완성본 7종 (games/)

과정에서 단계별로 만드는 실습 게임의 **완성본**입니다.
각 게임은 단일 HTML 파일(Vue 3 CDN + Composition API)로 완결되어 있어 **브라우저로 파일을 바로 열면 동작합니다(설치 불필요)**. 상세 주석이 곧 해설입니다.

| 파일 | 게임 | 핵심 학습 |
|---|---|---|
| `games/gugudan.html` | 구구단 | ref · v-model · @submit.prevent |
| `games/word-relay.html` | 끝말잇기 | 컴포넌트 · props · 독립 상태 |
| `games/number-baseball.html` | 숫자야구 | 배열 상태 · v-for · 판정 알고리즘 |
| `games/reaction-check.html` | 반응속도 체크 | 상태 머신 · setTimeout · computed |
| `games/rock-paper-scissors.html` | 가위바위보 | setInterval · 생명주기 훅 · computed 전적 |
| `games/lotto.html` | 로또 번호 뽑기 | 셔플 · 순차 연출 · 자식 컴포넌트 |
| `games/tictactoe.html` | 틱택토 | 2차원 배열 · 승리 판정 · Vue 3 반응성 |

- **목록 페이지**: `games/index.html`
- **라이브**: https://vue.dreamitbiz.com/demo/games/

## 폴더 구조

```
vue-lab/
├─ index.html                  # 진입 HTML — #app 하나뿐
├─ vite.config.js              # base './' — 어느 경로에 올려도 동작
├─ public/
│  └─ books.json               # 도서 데이터 (가상, fetch 실습용)
└─ src/
   ├─ main.js                  # 앱 생성 + Pinia·Router 장착
   ├─ App.vue                  # 공통 뼈대 (헤더·RouterView·푸터)
   ├─ style.css                # 전역 스타일 (Vue 그린 테마)
   ├─ router/index.js          # 주소 → 페이지 매핑표 (해시 모드)
   ├─ stores/favorites.js      # 찜 전역 상태 (Pinia + localStorage)
   ├─ composables/useBooks.js  # fetch + 로딩·에러 (재사용 로직)
   ├─ components/BookCard.vue  # 도서 카드 (props + 찜 버튼)
   └─ pages/
      ├─ BookListPage.vue      # 목록 — 검색·분류 필터
      ├─ BookDetailPage.vue    # 상세 — /books/:id
      └─ FavoritesPage.vue     # 찜 목록
```

## 스스로 확장해 보기 (도전 과제)

1. **정렬 추가** — 출간연도순·제목순 정렬 셀렉트를 툴바에 붙여 보세요 (`computed` 하나면 됩니다)
2. **다크 모드** — `useDark` 컴포저블을 만들어 헤더에 토글을 달아 보세요 (2부 7교시 패턴)
3. **읽음 표시** — 찜과 별개로 "읽었어요" 상태를 새 Pinia 스토어로 만들어 보세요
4. **페이지 전환 효과** — `<Transition>` 으로 페이지가 부드럽게 바뀌게 해 보세요

---

© 2026 이애본 (Aebon, Ph.D) · DreamIT Biz — 학습 목적 사용은 자유이며, 무단 상업적 이용을 금합니다.
