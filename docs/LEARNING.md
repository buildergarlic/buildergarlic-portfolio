# 코드로 이해하는 포트폴리오

이 사이트의 핵심은 **사용자가 행동하면 상태가 바뀌고, 그 상태를 읽어 화면을 갱신한다**는 흐름입니다. 여기서 DOM은 브라우저가 HTML을 읽어 만든 요소 구조이고, 상태는 화면에 영향을 주는 현재 값입니다.

## 1. HTML: 요소의 역할을 표현하기

[`index.html`](../index.html)은 페이지의 역할에 따라 태그를 선택합니다.

| 태그 | 이 사이트에서의 역할 |
| --- | --- |
| `header`, `nav` | 상단 브랜드와 섹션 이동 메뉴 |
| `main` | 페이지의 주요 콘텐츠 |
| `section` | Hero·About·Skills·Projects·Contact 등 주제별 묶음 |
| `article` | 독립적으로 읽을 수 있는 프로젝트·경력 항목 |
| `footer` | 저작권과 외부 링크 |

`div`도 배치를 위한 묶음에 사용하지만, 의미가 있는 영역에는 그 역할에 맞는 태그를 씁니다. 문의 폼의 `label for="email"`과 `input id="email"`은 이름으로 연결됩니다. 이미지는 내용을 설명하는 `alt`를 갖고, 버튼의 `aria-expanded`·`aria-pressed`는 현재 상태를 전달합니다.

## 2. CSS: Flexbox와 Grid 선택하기

[`css/style.css`](../css/style.css)의 내비게이션처럼 한 방향으로 요소를 정렬할 때는 **Flexbox**, 프로젝트 카드처럼 행과 열을 함께 구성할 때는 **Grid**를 사용합니다.

```css
/* 화면 폭에 맞춰 들어갈 수 있는 만큼 카드 열을 만듭니다. */
grid-template-columns: repeat(auto-fit, minmax(min(100%, 255px), 1fr));
```

이는 `.cards`의 실제 배치 규칙입니다. `auto-fit`은 들어갈 열을 계산하고, `minmax()`는 열의 최소·최대 폭을 정합니다. 모바일 스타일을 기본으로 작성한 뒤 `768px`, `1024px` 이상에서 배치를 확장합니다.

색상·간격·폰트는 CSS 변수로 묶습니다. 테마 버튼이 HTML의 `data-theme`를 바꾸면 `[data-theme="dark"]`의 변수 값이 적용됩니다. JavaScript가 모든 요소의 색을 하나씩 변경할 필요가 없습니다.

## 3. DOM 선택과 이벤트 연결하기

[`js/app.js`](../js/app.js)의 `$`와 `$$`는 짧은 선택 도우미입니다.

```javascript
const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

$('#theme').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  renderTheme();
});
```

`querySelector()`는 첫 번째 일치 요소를, `querySelectorAll()`은 모든 일치 요소를 찾습니다. `addEventListener()`는 지금 함수를 실행하는 대신 해당 이벤트가 발생했을 때 실행할 함수를 등록합니다. HTML에 `onclick`을 넣지 않고 동작을 JavaScript에 모았습니다.

위 코드는 흐름을 압축한 예시입니다. 실제 클릭 처리에는 `localStorage` 저장과 저장 실패 처리도 포함됩니다. `defer`로 연결한 스크립트는 HTML 파싱이 끝난 뒤 실행하므로 화면 요소를 선택할 수 있습니다.

## 4. ES6+ 문법과 배열 메서드

| 문법 | 실제 사용 위치 | 필요한 이유 |
| --- | --- | --- |
| 화살표 함수 | `renderTheme`, `renderWorks`, 이벤트 콜백 | 함수와 콜백을 간결하게 정의 |
| 템플릿 리터럴 | `renderWorks()`, `renderRepos()` | 문자열 안에 데이터 값을 삽입 |
| 배열 구조분해 | `([category, period, title, description])` | 배열의 위치별 값을 이름으로 사용 |
| 객체 구조분해 | `const { status, error, repos, language } = state` | 필요한 객체 속성만 꺼내 사용 |
| `map()` | 저장소와 작품 → HTML 문자열 | 각 항목을 새로운 값으로 변환 |
| `filter()` | 작품 분야, GitHub 언어 | 조건을 만족하는 항목만 남김 |
| `forEach()` | 필드·메뉴 링크의 이벤트 등록 | 배열·목록을 순서대로 처리 |

`map()`과 `filter()`는 새 배열을 반환합니다. `forEach()`는 각 항목의 처리가 목적입니다. 카드 문자열 배열은 `.join('')`으로 연결한 다음 `innerHTML`에 반영합니다. 외부 데이터는 `escapeHTML()`로 특수문자를 처리하고, 단순 문구에는 `textContent`를 사용합니다.

## 5. fetch와 비동기 상태 처리

`loadRepos()`는 GitHub 데이터 요청을 담당하고 `renderRepos()`는 현재 상태에 맞는 화면을 담당합니다.

1. `state.status = 'loading'`으로 바꾸고 로딩 문구를 표시합니다.
2. `await fetch(...)`로 응답을 기다립니다. 기다리는 동안 다른 UI 이벤트는 처리할 수 있습니다.
3. `response.ok`를 검사합니다. `fetch()`는 HTTP 403 응답만으로 자동으로 `catch`에 들어가지 않기 때문에 직접 오류를 던집니다.
4. `await response.json()`으로 데이터를 읽고 배열인지 확인합니다.
5. 성공하면 저장소를 `state.repos`에 넣고 `state.status = 'success'`로 바꿉니다.
6. 실패하면 `catch`에서 `state.error`를 정하고, `finally`에서 타이머 정리와 화면 갱신을 합니다.

오류 화면에는 재시도 버튼이 있고, 클릭하면 같은 `loadRepos()`를 다시 실행합니다. 성공한 응답이 빈 배열인 경우는 요청 실패와 다르므로 빈 목록 문구를 표시합니다. 12초 넘게 응답이 없으면 `AbortController`로 중단하여 무한 로딩을 피합니다.

## 6. 상태 → 렌더링 흐름 네 가지

| 흐름 | 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- | --- |
| 테마 | 테마 버튼 `click` | `state.theme` | `renderTheme()` → 문서의 `data-theme` |
| 작품 필터 | 분류 버튼 `click` | `state.work` | `renderWorks()` → `filter()`·`map()`·`innerHTML` |
| GitHub | 최초 실행·재시도 `click` | `state.status`, `state.repos`, `state.error` | `renderRepos()` → 상태 문구·카드·재시도 버튼 |
| 폼 | 입력 `input`, 제출 `submit` | `state.form[id]`에 오류 문구 | `validate()` → 필드 오류·`aria-invalid`, 제출 결과 문구 |

문의 폼은 `event.preventDefault()`로 브라우저의 기본 제출·페이지 이동을 막습니다. `fields.map(validate)`로 모든 필드를 검사하고 `.every(Boolean)`으로 전체 통과 여부를 확인합니다. 통과 문구는 **입력 검증 완료**이며, 이메일 전송 성공이라는 뜻이 아닙니다.

## 7. 런웨이와 움직임

[`js/runway.js`](../js/runway.js)는 `runwayState = { index: 0, playing: false }`에 선택한 작품과 재생 여부를 저장합니다. `choose()`가 선택을 바꾸면 `renderRunway()`가 표지의 위치, 제목, 설명과 선택 버튼 상태를 함께 갱신합니다. 입체감은 CSS `perspective`·`transform`으로 표현합니다.

이전·다음 버튼, 번호·표지 선택, 런웨이 영역의 좌우 화살표 키, 수평 45px를 넘는 스와이프는 같은 선택 흐름을 사용합니다. 자동 재생은 사용자가 시작해야 하며 4.5초마다 작품을 바꿉니다. 직접 선택, 탭 숨김, 모션 감소 설정으로 변경 시 `stopPlayback()`이 재생을 중단합니다.

모바일 메뉴는 `renderMenu()`가 `classList.toggle('active', state.menuOpen)`과 `aria-expanded`를 함께 바꿉니다. `scrollUI()`는 스크롤 60px에서 헤더 배경을, 300px에서 맨 위 버튼을 바꿉니다. `IntersectionObserver`는 제목이 20% 이상 보이면 `visible` 클래스를 추가하고 관찰을 끝냅니다.

`prefers-reduced-motion` 설정을 존중하면 움직임 때문에 내용 확인이 어려운 사용자도 같은 정보를 읽을 수 있습니다.

## 스스로 설명해 볼 질문 6개

1. **왜 전부 `div`로 만들지 않았나요?** `index.html`의 `nav`, `section`, `article`을 짚고 역할과 독립성 기준을 설명해 보세요.
2. **왜 메뉴에는 Flexbox, 카드에는 Grid를 썼나요?** `css/style.css`를 열어 한 방향 정렬과 행·열 배치의 차이를 설명해 보세요.
3. **버튼을 누르면 어떻게 테마가 바뀌나요?** `querySelector` → `addEventListener` → `state.theme` → `renderTheme()` → CSS 변수 순서로 설명해 보세요.
4. **`map`, `filter`, `forEach`를 서로 바꾸면 되나요?** `renderWorks()`, `renderRepos()`, `renderFilters()`에서 각각 새 배열·선택·순회의 목적을 찾아보세요. 구조분해로 꺼내는 값도 말해 보세요.
5. **GitHub API가 403을 반환하면 어떤 일이 일어나나요?** `loadRepos()`의 `response.ok`, `throw`, `catch`, `finally`, `renderRepos()`를 연결하고 빈 배열 응답과의 차이를 설명해 보세요.
6. **React를 쓰지 않고 상태와 화면을 어떻게 일치시켰나요?** 위 네 흐름 중 두 개를 골라 상태를 바꾸는 코드와 DOM을 바꾸는 코드를 구분해 보세요. 문의 폼이 실제로 전송되는지도 설명해 보세요.
