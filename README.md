# 김동구의 포트폴리오 · BuilderGarlic

[배포 사이트](https://buildergarlic.github.io/buildergarlic-portfolio/) · [GitHub 저장소](https://github.com/buildergarlic/buildergarlic-portfolio) · [프로젝트 필터 체험](https://buildergarlic.github.io/buildergarlic-portfolio/#projects) · [문의하기](https://buildergarlic.github.io/buildergarlic-portfolio/#contact)

출판·미디어·교육 현장에서 해 온 일과 개발 프로젝트를 한 페이지에 담았습니다. 첫 화면에서는 여섯 권의 책 표지를 넘겨 대표 작업을 살펴볼 수 있습니다. **작업 아카이브**에서는 분야를, **GitHub 프로젝트**에서는 프로그래밍 언어를 선택해 목록을 좁힐 수 있습니다.

이 미션의 학습 목표는 프레임워크 없이 **사용자 이벤트 → 상태 변경 → DOM 업데이트**를 직접 구현하고 설명하는 것입니다. 예를 들어 Python 버튼을 한 번 누르면 선택 표시, 프로젝트 개수, 카드 목록이 함께 바뀝니다. 이 세 가지를 일치시키는 코드는 [필터와 렌더링](#필터와-렌더링)에서 확인할 수 있습니다.

![데스크톱 첫 화면. 소개 문구와 상담 버튼 아래에 AX FOR YOU부터 코드 프로젝트까지 여섯 권의 책 표지가 놓여 있다.](./docs/images/desktop.png)

*데스크톱 · 너비 1280px. 첫 화면부터 책 표지 탐색 영역까지 이어서 캡처했습니다.*

| 페이지 영역 | 방문자가 할 수 있는 일 |
| --- | --- |
| [Hero](./index.html#L38) | 소개 문구를 읽고 상담으로 이동하거나 책 표지를 넘겨 대표 작업을 봅니다. |
| [About](./index.html#L108) · [Skills](./index.html#L127) | 프로필과 자기소개, 업무 분야별 역량과 사용 도구를 확인합니다. |
| [Projects](./index.html#L137) | GitHub 저장소를 언어별로 살펴보고 원본 저장소를 엽니다. |
| [Contact](./index.html#L166) · [Footer](./index.html#L201) | 문의를 보내거나 이메일·소셜 링크를 이용하고 페이지 상단으로 돌아갑니다. |

## 미션 요구사항 찾아보기

사전평가의 15개 항목을 구현 위치별로 묶었습니다. 아래 번호는 평가 항목 번호이며, 보너스 과제는 별도로 표시했습니다.

| 평가 항목 | 구현 내용 | 코드 리뷰 |
| --- | --- | --- |
| 1 · 13 · 15 | 반응형 화면, Flexbox와 Grid 선택 기준, 모바일 퍼스트 설계 | [화면 크기와 레이아웃](#화면-크기와-레이아웃) |
| 2 · 8 | CSS 변수, 테마 전환과 저장 | [테마와 시스템 설정](#테마와-시스템-설정) |
| 3 | 메뉴 열기·닫기, 스크롤에 따른 헤더와 맨 위 버튼 | [메뉴와 스크롤](#메뉴와-스크롤) |
| 4 · 11 | GitHub API 요청, 로딩·성공·빈 목록·오류와 재시도 | [비동기 요청과 화면 상태](#비동기-요청과-화면-상태) |
| 5 | 필수 입력, 이메일 형식, 인라인 오류와 제출 제어 | [문의 폼 검증과 전송](#문의-폼-검증과-전송) |
| 6 · 7 | HTML·CSS·JS 분리, 시맨틱 구조와 접근성 | [파일 구성과 시맨틱 HTML](#파일-구성과-시맨틱-html) |
| 9 · 10 · 12 · 14 | 이벤트 위임, 상태 중앙 관리, 배열 변환과 부분 렌더링 | [필터와 렌더링](#필터와-렌더링) |

**보너스 과제** ① [프로젝트 언어 필터](#필터와-렌더링) ② [Hero 타이핑 효과](#hero-타이핑-효과) ③ [Formspree 실제 전송](#formspree-실제-전송) ④ [시스템 다크 모드 감지](#테마와-시스템-설정)

## 실행 방법

1. 저장소를 내려받고 VS Code에서 [index.html](./index.html)이 있는 최상위 폴더를 엽니다.
2. **Live Server** 확장을 설치한 뒤 `index.html`을 우클릭하고 **Open with Live Server**를 선택합니다.
3. Chrome에서 사이트를 열고 개발자 도구의 기기 모드로 화면 너비를 바꿔 봅니다. 최신 저장소 조회와 실제 문의 전송에는 인터넷 연결이 필요합니다.

사이트는 **HTML5, CSS, Vanilla JavaScript**로 동작합니다. 빌드나 패키지 설치가 필요 없고 React, Vue, jQuery, Bootstrap, Tailwind CSS를 사용하지 않습니다. Google Fonts는 웹 폰트만 제공하며 Playwright는 개발용 브라우저 검사에서만 사용합니다.

## 파일 구성과 시맨틱 HTML

| 파일 | 담당하는 일 |
| --- | --- |
| [index.html](./index.html) | 제목, 메뉴, 본문 섹션, 문의 폼과 접근성 속성 |
| [styles.css](./styles.css) | 색상·글꼴·간격 변수, 반응형 배치, 테마와 전환 효과 |
| [js/app.js](./js/app.js) | 상태 관리, DOM 이벤트, GitHub API, 필터, 검증과 Formspree 전송 |
| [js/typing.js](./js/typing.js) | 첫 화면 제목의 타이핑과 원본 제목 복원 |
| [js/runway.js](./js/runway.js) | 책 표지 선택, 이전·다음 이동, 키보드·스와이프와 자동 재생 |
| [images/](./images/) · [docs/images/](./docs/images/) | 사이트에서 읽는 이미지와 이 문서의 화면 캡처 |
| [tests/portfolio-qa.cjs](./tests/portfolio-qa.cjs) | 화면 크기, 사용자 조작, API 응답, 접근성 및 전송 흐름 검사 |

### 외부 파일 연결

아래 코드 블록은 현재 소스의 해당 부분을 발췌한 것입니다. 각 절의 소스 링크에서 앞뒤 코드를 함께 볼 수 있습니다.

[HTML의 파일 연결](./index.html#L13)

```html
<link rel="stylesheet" href="styles.css">
<script src="js/app.js?v=20261223.3" defer></script>
<script src="js/typing.js" defer></script>
<script src="js/runway.js?v=20261209.2" defer></script>
```

`defer`를 사용해 HTML을 읽는 동안 스크립트를 내려받고, 문서 파싱이 끝난 뒤 작성 순서대로 실행합니다. 그래서 첫 실행부터 메뉴와 폼을 찾을 수 있습니다. HTML에 `onclick`이나 인라인 스타일을 넣지 않고 JS는 이벤트와 상태를, CSS는 화면 표현을 담당합니다. 변수는 재할당 여부에 따라 `const`와 `let`으로 선언합니다.

### 시맨틱 태그를 선택한 이유

| 태그 | 이 페이지에서의 역할과 접근성 |
| --- | --- |
| [header · nav](./index.html#L21) | 머리말 안에서 탐색 영역을 따로 묶고 `aria-label="주 메뉴"`로 이름을 제공합니다. 스크린 리더는 주요 영역 목록에서 메뉴를 찾을 수 있습니다. |
| [main · section](./index.html#L37) | 소개, 작업, 역량, 프로젝트, 문의 등 주제가 다른 내용을 하나의 본문 안에서 나눕니다. 각 `section`은 `aria-labelledby`로 화면에 보이는 제목과 연결합니다. |
| [article](./js/app.js#L272) | 저장소 하나의 제목·설명·언어·별 개수·링크가 독립적으로 읽히도록 한 카드로 묶습니다. |
| [footer](./index.html#L201) | 저작권과 GitHub, 맨 위로 이동하는 링크를 본문과 구분합니다. |

첫 번째 링크인 [본문 바로가기](./index.html#L19)는 `href="#main-content"`를 가리킵니다. 대상인 `<main id="main-content" tabindex="-1">`은 링크로 이동할 때 초점을 받지만 일반 탭 순서에는 추가되지 않습니다. 페이지 맨 위에서 **Tab → Enter**를 눌러 메뉴를 건너뛸 수 있습니다. 프로필 이미지에는 대체 텍스트를, 입력란에는 `for`와 `id`로 연결한 레이블을 제공합니다.

## 화면 크기와 레이아웃

[뷰포트 설정](./index.html#L5)의 `width=device-width, initial-scale=1`로 기기 너비에서 시작합니다. 아래 두 화면은 같은 390px 너비에서 메뉴 버튼을 누르기 전과 후입니다.

| 모바일 첫 화면 | 메뉴를 연 화면 |
| :---: | :---: |
| <img src="./docs/images/mobile.png" width="320" alt="로고 아래에 탐색 버튼이 놓이고 상담과 안내 버튼이 한 열로 쌓인 모바일 화면"> | <img src="./docs/images/mobile-menu.png" width="320" alt="모바일 메뉴를 열어 소개, 작업 아카이브, GitHub, 함께 만들기 링크가 펼쳐진 화면"> |

### 모바일 퍼스트를 선택한 이유

- **작은 화면에 먼저 적응**합니다. 가로 공간이 부족한 상태에서 제목과 버튼을 먼저 읽고 누를 수 있게 합니다. 데스크톱의 두 열을 좁은 화면에 축소해서 넣지 않습니다.
- **초기 표시 성능**을 고려합니다. 화면 너비를 JS로 측정해 페이지를 다시 만들지 않고 CSS가 배치를 결정합니다. 아래쪽 프로필 이미지는 `loading="lazy"`로 로드를 늦춥니다. 미디어 쿼리 자체가 CSS 파일의 전송량을 줄이지는 않습니다.
- **진입점을 단순화**합니다. 기기별로 다른 HTML을 제공하지 않고 하나의 `index.html`과 공통 `styles.css`에서 달라지는 규칙만 추가합니다.

| 화면 너비 | 달라지는 부분 |
| --- | --- |
| 기본 · [600px 이하](./styles.css#L420) | 기본 본문은 한 열입니다. 좁은 화면에서 Hero의 두 행동 버튼은 각각 한 줄 전체를 사용합니다. |
| [768px 이상](./styles.css#L252) | 상단 탐색 줄바꿈을 해제하고, 문의 안내와 입력 폼을 두 열로 배치합니다. |
| [1024px 이상](./styles.css#L317) | 상단에 CONTACT 링크가 추가되고, [Hero 소개와 인용문](./styles.css#L405)이 나란히 놓입니다. 메뉴 버튼은 계속 사용할 수 있습니다. |

예를 들어 [첫 화면의 상담·안내 버튼](./styles.css#L420)은 좁은 화면에서만 한 열로 쌓습니다. 메뉴와 문의 폼은 `min-width` 기준으로 확장하고, 작은 화면에서만 필요한 예외는 `max-width`로 한정합니다.

```css
@media (max-width:600px){
  .hero-actions{display:grid;grid-template-columns:1fr}
  .hero-actions .button{width:100%}
}
```

### Flexbox와 Grid의 선택 기준

[필터 버튼](./styles.css#L173)은 글자 수가 달라도 주축을 따라 순서대로 놓이면 됩니다. **1차원 Flexbox**는 줄마다 독립적으로 정렬하므로 다음 줄 버튼의 경계까지 맞출 필요가 없습니다.

```css
.filters { display: flex; align-items: center; flex-wrap: wrap; gap: .45rem; margin-bottom: 1.5rem; }
```

반면 [프로젝트 카드](./styles.css#L178)는 여러 행의 시작선이 맞아야 비교하기 쉽습니다. **2차원 Grid**로 행과 열을 공유합니다.

```css
.cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,255px),1fr)); gap: 1rem; }
```

`auto-fit`은 들어갈 수 있는 만큼 열을 만들고, `1fr`은 남는 공간을 나눕니다. `min(100%,255px)` 덕분에 카드 영역이 255px보다 좁으면 컨테이너 너비까지 줄어듭니다. 따라서 카드 수와 가용 너비에 따라 열 수가 달라지며, 특정 기기마다 열 수를 지정할 필요가 없습니다.

## 테마와 시스템 설정

![시스템 다크 모드에서 어두운 배경과 밝은 본문, 반전된 상담 버튼이 적용된 화면](./docs/images/dark.png)

**보너스 ④ · 시스템 다크 모드 감지.** 저장된 선택이 없으면 [시스템 설정](./js/app.js#L50)으로 시작합니다. 사용자가 직접 테마를 고르기 전에는 페이지를 새로고침하지 않아도 운영체제의 테마 변경을 반영합니다.

```js
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
```

[시스템 변경과 수동 전환](./js/app.js#L117)

```js
systemTheme.addEventListener('change', event => {
  if (!state.followsSystemTheme) return;
  state.theme = event.matches ? 'dark' : 'light';
  renderTheme();
});

$('#theme').addEventListener('click', () => {
  state.followsSystemTheme = false;
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(THEME_STORAGE_KEY, state.theme);
  } catch {
    // 저장에 실패해도 현재 페이지의 테마는 변경합니다.
  }
  renderTheme();
});
```

- **처음 열 때**: [저장된 값](./js/app.js#L98)이 `light` 또는 `dark`이면 그 값을 우선합니다. 자동 감지한 값은 저장하지 않습니다.
- **버튼을 누를 때**: 시스템 추적을 멈추고 선택을 `localStorage`에 저장합니다. 저장소 접근이 막혀도 현재 탭에서는 전환됩니다.
- **화면을 그릴 때**: [renderTheme](./js/app.js#L109)가 루트의 `data-theme`, 버튼의 `aria-pressed`와 다음 동작을 알리는 이름을 함께 갱신합니다.

[CSS 변수](./styles.css#L2)는 테마마다 바뀌는 값과 컴포넌트의 역할을 분리합니다. 예를 들어 `body`는 `--bg`, `--ink`, `--font`를, 카드는 `--surface`와 `--line`을 사용합니다. 아래 규칙은 같은 컴포넌트를 복제하지 않고 색상과 그림자만 바꿉니다.

```css
[data-theme="dark"] {
  --bg: #161616; --ink: #f5f4ef; --muted: #b3b3ab;
  --surface: #20201f; --surface-alt: #242423; --line: #3d3d39;
  --stage: #161616; --stage-light: #252523;
  --shadow: 0 16px 32px rgb(0 0 0 / 12%); color-scheme: dark;
}
```

## 메뉴와 스크롤

[메뉴 클릭](./js/app.js#L148)은 열림 상태를 바꾸고, [renderMenu](./js/app.js#L138)는 그 값 하나로 화면과 접근성 속성을 함께 갱신합니다.

```js
menu.addEventListener('click', () => {
  state.menuOpen = !state.menuOpen;
  renderMenu();
});
```

```js
const renderMenu = () => {
  links.classList.toggle('active', state.menuOpen);
  menu.setAttribute('aria-expanded', String(state.menuOpen));
  menu.setAttribute('aria-label', state.menuOpen ? '메뉴 닫기' : '메뉴 열기');
};
```

`classList.toggle`에 두 번째 인수로 불리언을 넘기므로 같은 상태를 다시 그려도 메뉴가 반대로 바뀌지 않습니다. 링크를 누르거나 768px 경계를 넘으면 메뉴를 닫습니다. **Esc**로 닫을 때는 메뉴 버튼으로 초점을 돌려줍니다.

[스크롤 위치에 따른 동작](./js/app.js#L163)

```js
const scrollUI = () => {
  const position = window.scrollY;
  if (position >= 60) {
    $('header').classList.add('scrolled');
  } else {
    $('header').classList.remove('scrolled');
  }
  $('#top').hidden = position < 300;
};
window.addEventListener('scroll', scrollUI, { passive: true });
$('#top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
});
```

| 세로 스크롤 위치 | 헤더 | 맨 위 버튼 |
| --- | --- | --- |
| 0~59px | 기본 | 숨김 |
| 60~299px | 배경·테두리·그림자 적용 | 숨김 |
| 300px 이상 | 변경 상태 유지 | 표시 |

섹션 링크는 [CSS의 부드러운 스크롤](./styles.css#L20)을 사용합니다. [Intersection Observer](./js/app.js#L409)는 Hero를 제외한 섹션 제목을 관찰합니다. `threshold: 0.2`로 설정하고, 화면에 들어온 제목에 `visible`을 붙인 뒤 관찰을 중단해 효과를 한 번만 적용합니다. 모션 감소 설정에서는 제목을 바로 표시하고 맨 위 이동도 즉시 처리합니다.

<details>
<summary>스크롤마다 모든 제목의 위치를 계산하지 않는 방법</summary>

```js
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  $$('section:not(#hero) h2').forEach(heading => {
    heading.classList.add('reveal');
    observer.observe(heading);
  });
}
```

브라우저가 알려 준 항목만 처리합니다. 나타날 때의 투명도와 이동 거리는 [CSS 전환 규칙](./styles.css#L247)에서 정합니다. 브라우저가 관찰 기능을 지원하지 않으면 숨김 클래스를 붙이지 않으므로 본문은 그대로 읽을 수 있습니다.

</details>

## 비동기 요청과 화면 상태

[GitHub Projects](https://buildergarlic.github.io/buildergarlic-portfolio/#projects)는 빈 화면에서 응답을 기다리지 않습니다. 먼저 [저장해 둔 프로젝트 목록](./js/app.js#L20)을 그리고, 백그라운드에서 [공개 저장소 API](https://api.github.com/users/buildergarlic/repos)를 호출합니다. 이 목록은 브라우저가 최근 응답을 자동 저장한 캐시가 아니라 소스에 포함된 스냅샷입니다.

| 상황 | 화면에서 확인할 내용 | 처리 방식 |
| --- | --- | --- |
| 로딩 | ‘최신 프로젝트 로딩 중…’과 기존 카드 | `aria-busy="true"`로 표시하고 필터는 계속 사용할 수 있게 합니다. |
| 성공 | 최신 카드, 언어 버튼, 프로젝트 수 | 모든 페이지를 받은 다음 한 번에 교체합니다. |
| 빈 결과 | ‘표시할 프로젝트가 없습니다’ | 성공한 응답에 표시 대상이 없으면 카드만 비웁니다. 오류나 재시도 버튼은 표시하지 않습니다. |
| 실패 | ‘최신 프로젝트를 불러올 수 없습니다. 저장된 목록을 표시합니다.’와 **재시도** | HTTP 오류, 연결 실패, 시간 초과, 잘못된 응답에서 기존 카드와 선택을 유지합니다. |

![HTTP 500 오류를 재현한 프로젝트 화면. 저장된 16개 프로젝트와 필터를 그대로 두고 오류 안내 및 재시도 버튼을 표시한다.](./docs/images/project-error.png)

*HTTP 500 모의 응답. 필터로 목록을 좁혀도 오류 안내가 사라지지 않습니다. ‘재시도’는 페이지 전체를 새로고침하지 않고 같은 요청을 다시 시작합니다.*

<details>
<summary>로딩 중인 화면과 빈 목록 비교</summary>

**응답 대기 중** · 요청을 지연시켜 캡처했습니다. 오른쪽의 16개는 아직 새 응답이 아니라 스냅샷의 개수입니다.

![기존 필터와 16개 프로젝트 수 아래에 최신 프로젝트 로딩 중 안내가 표시된 화면](./docs/images/project-loading.png)

**응답 완료, 표시할 항목 없음** · HTTP 200과 빈 배열을 반환하도록 재현했습니다.

![전체 버튼과 표시할 프로젝트가 없습니다 안내만 남은 빈 목록](./docs/images/project-empty.png)

</details>

### 코드 리뷰: HTTP 오류와 빈 배열을 어떻게 구별할까?

[refreshRepos의 페이지별 요청](./js/app.js#L298)에서 `fetch`는 응답을 기다리고 `response.json()`은 응답 본문을 읽습니다. HTTP 403이나 500도 응답 자체는 도착하므로 `response.ok`를 확인해 직접 예외를 던집니다. 빈 배열은 형식이 올바른 응답이므로 오류로 처리하지 않습니다.

```js
for (let page = 1; ; page++) {
  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated&type=owner&page=${page}`,
    { signal: controller.signal, credentials: 'omit' }
  );
  if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new TypeError('저장소 목록 형식 오류');
  for (const repo of data) {
    if (isPublicProject(repo)) projects.set(repo.id, repo);
  }
  if (data.length < 100) break;
}
```

한 페이지에 최대 100개씩 최근 업데이트 순으로 읽습니다. [isPublicProject](./js/app.js#L43)로 비공개·실습용 저장소 등을 제외하고, `Map`의 키에 저장소 ID를 사용해 중복을 제거합니다. 두 번째 페이지에서 실패했을 때 첫 페이지만 최신 목록처럼 보이지 않도록, 반복문이 끝난 후에만 `state.repos`를 교체합니다.

[전체 조회의 완료와 예외 처리](./js/app.js#L312)

```js
  state.repos = [...projects.values()];
  if (!state.repos.some(repo => (repo.language || '기타') === state.language)) {
    state.language = '전체';
  }
  renderRepos();
  repoNotice.textContent = '';
} catch {
  repoNotice.textContent = '최신 프로젝트를 불러올 수 없습니다. 저장된 목록을 표시합니다.';
  retryRepos.hidden = false;
} finally {
  clearTimeout(timeout);
  $('#repos').setAttribute('aria-busy', 'false');
}
```

[12초 제한](./js/app.js#L294)은 페이지별이 아니라 한 번의 전체 조회에 적용됩니다. 성공과 실패 모두 `finally`에서 타이머를 해제하고 로딩 상태를 끝냅니다. [결과 개수와 안내 문구](./index.html#L139)를 각각 `#status`와 `#repoNotice`에 표시하므로 언어를 변경해도 오류 안내가 개수로 덮이지 않습니다.

이 사이트는 인증 토큰 없이 GitHub API를 사용합니다. 요청 한도에 걸려 403 또는 429를 받았다면 연속으로 새로고침하지 말고, 저장된 목록을 살펴보다가 제한이 풀린 뒤 재시도하세요.

## 필터와 렌더링

**보너스 ① · 프로젝트 언어 필터.** 캡처 당시 실제 GitHub 응답에서 표시 대상은 17개였고, Python을 선택하자 `suseoro` 한 개가 남았습니다. 공개 저장소가 바뀌면 개수와 언어 목록도 달라집니다.

![Python 버튼이 선택되고 1개 프로젝트라는 문구와 suseoro 저장소 카드가 표시된 화면](./docs/images/project-filter.png)

### 1. 버튼이 교체돼도 클릭을 한 번만 처리하기

[DOM 선택 함수](./js/app.js#L7)의 `$`와 `$$`는 각각 `querySelector`와 `querySelectorAll`을 감싼 함수입니다. 테마나 메뉴처럼 교체되지 않는 버튼에는 직접 이벤트를 등록합니다. 반면 필터는 API 응답이나 사용자 선택에 따라 버튼이 바뀌므로 [부모 요소에 클릭 이벤트를 위임](./js/app.js#L189)합니다.

```js
const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
```

```js
const bindFilter = (container, onSelect) => {
  container.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button && container.contains(button)) onSelect(button.value);
  });
};
```

`closest('button')`은 버튼 안쪽을 눌러도 해당 버튼을 찾습니다. 빈 공간을 누르면 선택 처리를 하지 않습니다. `bindFilter`는 초기화할 때 그룹마다 한 번씩 호출합니다. [renderFilters](./js/app.js#L196)는 버튼만 교체하고 리스너를 추가하지 않아 중복 등록을 막습니다. 교체 전 초점이 필터 안에 있었다면 선택한 새 버튼으로 초점을 복원합니다.

### 2. 선택값은 저장하고 결과는 계산하기

[상태 객체](./js/app.js#L87)에 원본 데이터와 사용자 선택을 모읍니다. 결과 배열과 카드 수까지 별도로 저장하면, 한쪽만 바뀌어 버튼은 Python인데 카드 수는 전체로 표시될 수 있습니다.

```js
const state = {
  theme: systemTheme.matches ? 'dark' : 'light',
  followsSystemTheme: true,
  menuOpen: false,
  work: '전체',
  language: '전체',
  repos: PROJECT_SNAPSHOT,
  form: {}
};
```

[언어 선택 처리](./js/app.js#L281)

```js
bindFilter($('#repoFilters'), value => {
  if (state.language === value) return;
  state.language = value;
  renderRepos();
});
```

이미 선택한 언어면 즉시 반환합니다. 다른 언어를 선택하면 `state.language`만 바꾸고 `renderRepos()`를 호출합니다. 서버에 다시 요청하지 않고 작업 아카이브와 문의 폼도 다시 그리지 않습니다. 반대로 [작업 분야 선택](./js/app.js#L235)은 `state.work`와 `renderWorks()`만 사용합니다.

이 흐름은 React의 상태 기반 렌더링을 이해하는 출발점이기도 합니다. 차이는 이 사이트에서는 객체 값을 바꾸는 것만으로 화면이 갱신되지 않아, 어떤 렌더 함수를 언제 호출할지 직접 정한다는 점입니다.

### 3. 같은 결과 배열로 개수와 카드 그리기

[언어 목록과 필터 결과](./js/app.js#L257)

```js
const { repos, language } = state;
const languages = ['전체', ...new Set(repos.map(repo => repo.language || '기타'))];
renderFilters($('#repoFilters'), languages, language);

const visibleRepos = repos.filter(repo => (
  language === '전체' || (repo.language || '기타') === language
));
$('#status').textContent = visibleRepos.length
  ? `${visibleRepos.length}개 프로젝트`
  : '표시할 프로젝트가 없습니다';
```

`map()`으로 대표 언어를 꺼내고 `Set`으로 중복을 제거합니다. 언어가 없으면 ‘기타’로 묶습니다. `filter()`가 새 배열을 반환하므로 ‘전체’를 선택할 때 원본 목록을 다시 사용할 수 있습니다. 선택 상태는 버튼의 `aria-pressed`로, 개수는 `textContent`로 갱신합니다.

[저장소 객체를 카드로 변환하는 부분](./js/app.js#L269)

```js
$('#repos').innerHTML = visibleRepos.map(({
  name, description, language: repositoryLanguage, html_url, stargazers_count
}) => `
  <article>
    <p class="eyebrow">${escapeHTML(repositoryLanguage || '기타')} · ★ ${escapeHTML(stargazers_count ?? 0)}</p>
    <h3>${escapeHTML(name)}</h3>
    <p>${escapeHTML(description || '설명 없음')}</p>
    <a href="${escapeHTML(getSafeRepositoryURL(html_url))}" target="_blank" rel="noopener noreferrer">저장소 ↗</a>
  </article>
`).join('');
```

객체 구조분해에서 `language: repositoryLanguage`로 이름을 바꿔 **카드의 언어**와 **사용자가 선택한 언어**를 구분합니다. 화살표 함수와 템플릿 리터럴로 만든 카드 문자열들을 `join('')`으로 연결한 뒤 한 번에 반영합니다. 외부 문자열은 [escapeHTML](./js/app.js#L9)로 처리하고, [저장소 링크](./js/app.js#L244)는 GitHub HTTPS 주소가 아니거나 사용자 정보가 포함된 경우 프로필 주소로 대체합니다.

## Hero 타이핑 효과

**보너스 ② · 한 글자씩 나타나는 제목.** 페이지를 열면 [HTML에 있는 원래 제목](./index.html#L42)을 읽어 한 번만 타이핑합니다. 아래는 타이핑을 시작한 지 약 0.7초가 지난 화면입니다.

<img src="./docs/images/hero-typing.png" width="480" alt="첫 화면 제목에서 ‘내 업무에 AI 날개’까지 입력되고 다음 글자 위치에 커서가 보인다.">

[타이핑 함수](./js/typing.js#L18)

```js
const typeNext = () => {
  if (motion.matches || letters.length <= 1) {
    title.replaceChildren(...original);
    title.removeAttribute('aria-label');
    return;
  }
  typed.appendData(letters.shift());
  rest.textContent = letters.join('');
  setTimeout(typeNext, 70);
};
typeNext();
```

`Array.from(text)`로 나눈 글자를 70ms 간격으로 하나씩 옮깁니다. 아직 표시하지 않은 글자는 [visibility: hidden](./styles.css#L412)으로 공간을 유지해 아래 소개 문구와 버튼이 밀리지 않습니다. 마지막에는 원래의 줄바꿈까지 복원합니다.

스크린 리더에는 타이핑 중에도 전체 제목을 `aria-label`로 제공합니다. `prefers-reduced-motion: reduce`가 켜져 있거나 JavaScript를 실행하지 못하면 원래 제목이 처음부터 보입니다.

## 문의 폼 검증과 전송

이름·이메일·문의 내용은 모두 필수입니다. [입력란과 오류 문구](./index.html#L187)는 `label`의 `for`와 입력란의 `id`, `aria-describedby`와 오류 문구의 `id`로 각각 연결했습니다.

![이름과 문의 내용은 비어 있고 이메일에는 name@가 입력되어 세 필드 아래에 각각 오류가 표시된 문의 폼](./docs/images/contact-validation.png)

*이름과 문의 내용을 비워 두고 이메일에 `name@`를 입력한 뒤 제출한 화면입니다. 이 단계에서는 네트워크 요청이 발생하지 않습니다.*

### 코드 리뷰: 입력 오류를 한 번에 보여 주는 이유

[validate](./js/app.js#L337)는 공백을 제거한 값과 이메일 형식을 검사합니다. 각 입력란의 `input` 이벤트는 [forEach로 한 번씩 연결](./js/app.js#L356)해서 수정한 필드만 다시 검사합니다.

```js
const validate = id => {
  const field = $(`#${id}`);
  const value = field.value.trim();
  let error = '';

  if (!value) {
    error = '필수 입력 항목입니다.';
  } else if (id === 'email' && (
    field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  )) {
    error = '올바른 이메일을 입력하세요.';
  }

  state.form[id] = error;
  $(`#${id}-error`).textContent = error;
  field.setAttribute('aria-invalid', String(Boolean(error)));
  return !error;
};
```

[제출 처리](./js/app.js#L363)에서는 `event.preventDefault()`로 기본 페이지 이동을 막고 다음 검사를 실행합니다.

```js
const isValid = fields.map(validate).every(Boolean);
formStatus.dataset.error = String(!isValid);
if (!isValid) {
  formStatus.textContent = '입력 내용을 확인하세요.';
  const firstInvalidField = fields.find(id => state.form[id]);
  $(`#${firstInvalidField}`).focus();
  return;
}
```

`fields.every(validate)`라면 첫 오류에서 멈춰 나머지 필드의 오류 메시지가 갱신되지 않습니다. `map(validate)`로 세 필드를 모두 검사한 뒤 `every(Boolean)`으로 전송 가능 여부를 판단합니다. 오류가 있으면 첫 번째 잘못된 필드에 초점을 두고 요청 전에 종료합니다.

### Formspree 실제 전송

**보너스 ③ · 이메일 수신.** [문의 폼](./index.html#L179)의 `action`은 Formspree의 공개 접수 주소입니다. 유효한 입력을 제출하면 메일 앱을 열지 않고 사이트에서 바로 POST 요청을 보냅니다.

```html
<form class="contact-form" action="https://formspree.io/f/mwlbwrwj" method="post" aria-describedby="form-note">
```

[전송 요청과 접수 확인](./js/app.js#L382)

```js
const response = await fetch(contactForm.action, {
  method: 'POST',
  headers: { Accept: 'application/json' },
  body: new URLSearchParams(data),
  signal: controller.signal
});
if (response.status === 429) {
  formStatus.dataset.error = 'true';
  formStatus.textContent = '요청이 많습니다. 잠시 후 다시 보내 주세요.';
  return;
}
if (!response.ok || !(await response.json()).ok) throw new Error('Formspree submission failed');
contactForm.reset();
formStatus.textContent = '문의가 접수되었습니다. 감사합니다.';
```

- **전송 중**: 제출 버튼을 비활성화하고 입력란을 읽기 전용으로 바꿔 중복 전송과 전송 도중의 수정을 막습니다.
- **접수 성공**: HTTP 응답과 JSON의 `ok`가 모두 참일 때만 폼을 비우고 접수 문구를 표시합니다.
- **실패 또는 시간 초과**: 작성한 내용을 지우지 않습니다. 429는 잠시 후 다시 보내도록 안내하고, 그 밖의 오류는 재시도나 이메일 문의를 안내합니다. [finally](./js/app.js#L400)에서 버튼과 입력란을 다시 활성화합니다.

<details>
<summary>접수 성공 화면과 실제 메일 수신 확인 방법</summary>

![Formspree의 성공 응답을 재현한 결과. 입력란이 비워지고 문의가 접수되었습니다라는 문구가 나타난다.](./docs/images/contact-success.png)

이 화면은 추가 이메일을 발송하지 않도록 성공 응답을 **모의**해 촬영했습니다. 서버 접수와 실제 메일 도착은 다릅니다. 배포본에서는 별도로 테스트 문의 한 건을 제출해 HTTP 200, Formspree 제출 내역, 수신함 도착까지 확인했습니다. 운영자는 [수신처 관리 안내](./docs/LEARNING.md#formspree-수신처-설정)에서 확인 절차를 볼 수 있습니다.

</details>

## 코드 리뷰 요약

| 검토한 상황 | 현재 구현의 장점 | 남는 한계와 관리 방법 |
| --- | --- | --- |
| GitHub 응답이 느리거나 중간 페이지가 실패할 때 | 일부 응답을 완성된 목록으로 보여 주지 않고, 기존 카드를 계속 탐색할 수 있습니다. | 스냅샷은 자동으로 최신화되지 않습니다. 저장소 공개 범위가 바뀌면 [저장된 목록](./js/app.js#L20)도 점검합니다. |
| 사용자가 언어 필터를 반복해서 누를 때 | 이벤트 위임과 동일 값 검사로 중복 처리를 줄이고, 현재 필터와 카드 수가 일치합니다. | 다른 언어를 고르면 버튼을 다시 만듭니다. 그래서 [초점 복원](./js/app.js#L196)과 [키보드 검사](./tests/portfolio-qa.cjs#L349)를 함께 유지합니다. |
| 문의 요청 직후 연결이 끊길 때 | 입력값을 보존하고 접수 여부를 확인하지 못했다는 안내를 표시합니다. | 서버가 접수했지만 응답만 유실될 수도 있습니다. 중복 문의를 피하기 위해 자동으로 재전송하지 않습니다. |

## 동작 확인과 테스트

[브라우저 자동 검사](./tests/portfolio-qa.cjs)는 GitHub와 Formspree 응답을 모의합니다. 실제 메일을 보내거나 GitHub 조회 한도를 소모하지 않고 성공·실패 상황을 반복해서 확인할 수 있습니다. 로컬 Chromium에서 **37개 검사(화면 캡처 3개 포함)**가 통과했습니다. [Formspree 연동 버전의 GitHub Actions 실행 기록](https://github.com/buildergarlic/buildergarlic-portfolio/actions/runs/51361237038)에서도 결과를 확인할 수 있습니다.

| 직접 해 볼 동작 | 확인할 결과 | 관련 검사 |
| --- | --- | --- |
| 360px → 768px → 1440px로 너비 변경 | 가로 스크롤 없이 배치가 바뀝니다. | [반응형](./tests/portfolio-qa.cjs#L119) |
| 메뉴 열기 → Esc → 스크롤 → 맨 위 버튼 | 초점이 돌아오고 헤더와 상단 이동 버튼이 위치에 맞게 바뀝니다. | [메뉴](./tests/portfolio-qa.cjs#L122) · [스크롤](./tests/portfolio-qa.cjs#L202) |
| 저장된 테마가 없는 창에서 OS 테마 전환 → 직접 선택 → 새로고침 | 직접 선택하기 전까지 OS를 따르고 그 뒤에는 저장한 선택을 유지합니다. | [테마](./tests/portfolio-qa.cjs#L171) |
| 프로젝트에서 언어 선택 → 같은 버튼 재선택 → 전체 | 개수와 카드가 일치하고 같은 버튼을 다시 눌러도 카드가 교체되지 않습니다. | [필터](./tests/portfolio-qa.cjs#L349) |
| 개발자 도구에서 GitHub API 요청 차단 → 새로고침 → 차단 해제 → 재시도 | 저장된 목록과 오류 안내가 보이다가 정상 응답 후 안내가 사라집니다. | [오류 복구](./tests/portfolio-qa.cjs#L405) |
| 빈 폼 제출 → 잘못된 이메일 입력 | 오류가 각 입력란에 표시됩니다. 실제 문의가 아니라면 유효한 값으로 제출하지 않습니다. | [검증과 전송](./tests/portfolio-qa.cjs#L261) |

<details>
<summary>개발용 자동 검사 실행 방법</summary>

[GitHub Actions 설정](./.github/workflows/portfolio-checks.yml)과 같은 Playwright 버전을 사용합니다. Node.js와 npm이 필요합니다. 검사 마지막에 데스크톱·모바일·다크 모드 캡처를 다시 저장하므로 문서용 이미지를 유지하려면 별도 작업 사본에서 실행하세요.

```bash
npm install --no-save --no-package-lock --ignore-scripts playwright@1.62.1
npx playwright install chromium
node tests/portfolio-qa.cjs
```

검사 도구가 로컬 서버를 시작하고 완료 후 종료합니다. 항목별 결과는 `qa/results.json`에 기록합니다.

</details>
