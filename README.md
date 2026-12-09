# BuilderGarlic · 김동구 포트폴리오

출판·교육·미디어·AX 프로젝트와 개발 기록을 연결하는 반응형 개인 웹사이트입니다. 첫 화면은 프로젝트가 차례로 등장하는 **작품 런웨이**로 구성하고, 상세 이력은 분야별 프로젝트와 경력 타임라인에서 살펴볼 수 있습니다.

- **사이트:** https://buildergarlic.github.io/buildergarlic-portfolio/
- **저장소:** https://github.com/buildergarlic/buildergarlic-portfolio
- **학습 설명:** [코드와 연결한 핵심 개념](docs/LEARNING.md)
- **기술:** HTML5, CSS3, Vanilla JavaScript, GitHub REST API

사이트는 React, Vue, jQuery, Bootstrap, Tailwind CSS 등 외부 실행 라이브러리와 빌드 도구를 사용하지 않습니다. HTML의 인라인 이벤트와 인라인 스타일 없이 외부 CSS·JavaScript 파일을 연결합니다. Playwright는 개발용 자동검사에서만 사용하며 사이트에 로드하지 않습니다.

## 과제 준수 사항

**점검일: 2026-12-09.** 아래 판정은 사이트 소스와 기록된 검사 결과를 기준으로 합니다. 사이트 실행 코드의 개발 환경·코드 스타일 제약은 충족합니다. 검사 도구까지 포함한 외부 라이브러리 금지 해석과 최신 정식 Chrome의 버전 증빙은 아래에 별도로 명시합니다.

소스 점검 기준: [연락처와 소셜 링크 변경까지 반영된 커밋 8746623](https://github.com/buildergarlic/buildergarlic-portfolio/commit/8746623d6e51f52c7a6192d9174bbc141c935d81). 자동검사의 실행 시점과 범위는 아래 검증 결과 및 연결된 Actions 기록을 따릅니다.

### 개발 환경과 코드 스타일

| 요구사항 | 판정 | 구현 근거 |
| --- | --- | --- |
| 순수 HTML·CSS·JavaScript 사용 | 충족 | `index.html`, `css/style.css`, `js/app.js`, `js/runway.js`로 구현. 사이트 실행에 패키지 설치나 빌드가 필요하지 않음 |
| React·Vue·jQuery·Bootstrap·Tailwind CSS 등 사용 금지 | 사이트 실행 코드 충족 | 해당 프레임워크·라이브러리를 로드하지 않음. 런웨이의 입체 책도 CSS로 표현 |
| 웹 폰트 사용 허용 | 허용 범위 내 사용 | Google Fonts의 Bodoni Moda·Noto Serif KR 사용 |
| `var` 대신 `const`·`let` 사용 | 충족 | 사이트 JavaScript 두 파일에 `var` 선언 없음 |
| HTML의 `onclick` 등 인라인 이벤트 금지 | 충족 | `click`·`submit`·`scroll`·`input` 등을 `addEventListener()`로 연결 |
| 인라인 `style="..."` 금지 | 충족 | HTML 및 동적 HTML 템플릿에 인라인 스타일 없음. 외부 CSS, 클래스, `data-*` 속성으로 화면 표현 |
| 외부 파일 연결·역할 분리 | 충족 | CSS·JS·이미지 폴더 분리, JavaScript 두 파일 모두 `defer`로 연결 |
| 시맨틱 구조·이미지 설명·폼 레이블 | 충족 | `header`·`nav`·`main`·`section`·`article`·`footer`, 이미지 `alt`, 폼의 `label for`와 입력 `id` 연결 |
| 반응형·Flexbox·Grid·테마 변수 | 충족 | 모바일 기본 스타일, 768·1024px 분기, 탐색 영역 Flexbox, 프로젝트 카드 `auto-fit`·`minmax` Grid, `:root`·`[data-theme="dark"]` 변수 |

코드의 `$`·`$$`는 각각 `querySelector()`·`querySelectorAll()`을 감싼 직접 작성한 함수이며 jQuery가 아닙니다. CSS의 `var(--bg)`는 CSS 사용자 정의 속성을 읽는 문법으로, 사용을 금지한 JavaScript의 `var` 선언과 다릅니다.

### 학습 목표와 구현의 연결

| 스스로 설명해야 할 내용 | 코드에서 확인할 부분 |
| --- | --- |
| 시맨틱 태그를 선택한 이유와 구조 설계 | 페이지 머리말·탐색·본문·독립 프로젝트·꼬리말의 역할에 따라 태그를 선택하고, 각 주제를 `section`으로 구분 |
| Flexbox와 Grid의 차이 및 선택 기준 | 메뉴처럼 한 방향으로 정렬하는 영역은 Flexbox, 프로젝트 카드처럼 행과 열을 구성하는 영역은 Grid |
| DOM 선택과 이벤트 연결 | `$`·`$$`로 요소 선택 → `addEventListener()`로 사용자 행동 연결 → 렌더링 함수에서 DOM 갱신 |
| 화살표 함수·구조분해·템플릿 리터럴·배열 메서드 | 프로젝트 객체·배열의 값 추출, `map()`으로 카드 HTML 생성, `filter()`로 분야·언어 선택, `forEach()`로 이벤트 연결 |
| `fetch`·`async/await`와 비동기 상태 | `loadRepos()`의 요청과 `try/catch`, `renderRepos()`의 로딩·성공·오류·빈 목록 표시 |
| 이벤트 → 상태 변경 → 화면 업데이트 | 테마·메뉴·작품 필터·API·폼·런웨이의 상태와 렌더링. 아래 [상태 흐름 표](#이벤트--상태--화면) 및 [학습 설명](docs/LEARNING.md) 참조 |

과제의 핵심 목표에 맞춰 상태 변경과 DOM 갱신을 함수로 드러냈습니다. 다만 완성된 코드나 자동검사 통과만으로 학습자의 이해를 입증할 수는 없습니다. 학습자가 각 기능의 이벤트·상태·렌더링을 직접 설명하고 수정할 수 있는지 별도로 확인해야 합니다.

### 제출물과 검증 범위

| 항목 | 상태와 확인 범위 |
| --- | --- |
| GitHub 저장소·GitHub Pages URL | 이 문서 상단에 실제 저장소와 배포 주소 기재 |
| 데스크톱·모바일·다크 모드 스크린샷 | `docs/images/`에 포함하고 아래에 표시. 모의 API 응답을 사용하는 Chromium 검사 환경에서 촬영 |
| 인터랙션·폼·API 상태 검사 | 기록된 결과는 **24 PASS / 0 FAIL = 기능 검사 21개 + 화면 캡처 3개**. [전체 검사 기록](docs/verification.json) 참조 |
| API 호출 제한 오류 처리 | 모의 `403`·`429` 응답에서 오류 UI·재시도 동작 확인. 실제 공개 저장소 조회는 Pages에서 별도로 확인 |
| 최신 Chrome 정상 동작 | Chromium 자동검사와 배포 페이지의 Chrome 조작을 확인했으나, **최신 정식 Google Chrome의 정확한 버전 기록은 없음**. 최신 버전 전체 검증 완료로 주장하지 않음 |
| 실제 문의 메일 전송 | 선택 보너스 기능으로 미구현. 폼은 유효성 검사 데모이며 실제 문의는 Contact의 이메일 링크 사용 |

**검사 도구에 관한 조건:** `.github/workflows/portfolio-checks.yml`과 `tests/portfolio-qa.cjs`는 외부 패키지인 `playwright@1.62.1`을 개발용 검사에 사용합니다. 웹페이지에는 로드되지 않으며 사이트 실행 의존성도 아닙니다. “외부 라이브러리 금지”가 사이트 구현을 뜻하면 해당 제약을 충족하지만, 제출 저장소의 검사 도구까지 금지하는 기준이라면 현재 저장소가 그 기준을 완전히 충족한다고 볼 수 없습니다. 그 경우 검사 도구와 워크플로를 제출 저장소 밖으로 분리해야 합니다.

## 화면

### 데스크톱

![데스크톱에서 본 작품 런웨이와 포트폴리오](docs/images/desktop.png)

### 모바일

![모바일에서 본 반응형 포트폴리오](docs/images/mobile.png)

### 다크 모드

![다크 모드로 전환한 포트폴리오](docs/images/dark.png)

## 주요 기능

| 영역 | 동작 |
| --- | --- |
| Hero | 6개 프로젝트를 입체적인 책 형태로 탐색하는 작품 런웨이 |
| About | 자기소개와 프로필 심볼 |
| Career | 출판·미디어·교육·AX 활동을 기간별로 정리 |
| Selected Work | 분야별 버튼으로 18개 포트폴리오 필터링 |
| Skills | 교육·출판·미디어·개발 역량 |
| GitHub Projects | 실제 공개 저장소 조회, 언어별 필터, 로딩·오류·빈 목록 안내 |
| Contact | 이름·이메일·메시지 검증, 입력란별 오류와 검증 완료 안내 |
| 공통 UI | 모바일 메뉴, 테마 유지, 부드러운 이동, 맨 위 버튼, 스크롤 애니메이션 |

런웨이는 이전·다음, 번호·표지 선택, 좌우 화살표 키, 수평 스와이프를 지원합니다. 자동 재생은 처음에 정지되어 있고 재생 버튼을 누르면 4.5초마다 작품을 바꿉니다. 직접 선택하거나 탭을 벗어나면 재생이 정지됩니다. 모션 감소 설정을 고려하고, 상세 이력은 아래의 일반 문서 흐름에서도 읽을 수 있습니다.

**문의 폼은 유효성 검사 데모입니다.** 실제 이메일을 전송하지 않으며 입력 내용을 서버나 로컬스토리지에 저장하지 않습니다.

## 실행 방법

1. 저장소를 내려받고 VS Code에서 프로젝트 폴더를 엽니다.
2. VS Code의 **Live Server** 확장을 설치합니다.
3. `index.html`에서 **Open with Live Server**를 선택합니다.

Python이 설치되어 있다면 프로젝트 루트에서 다음 방법도 사용할 수 있습니다.

```bash
python -m http.server 8000
```

브라우저에서 `http://localhost:8000`에 접속합니다. 패키지 설치나 빌드는 필요 없습니다.

## 파일 구성

| 경로 | 역할 |
| --- | --- |
| `index.html` | 시맨틱 구조, 섹션, 메뉴, 폼, 런웨이 마크업 |
| `css/style.css` | 색상·폰트·간격 변수, 레이아웃, 반응형, 테마와 모션 |
| `js/app.js` | 경력·작품 데이터, 테마·메뉴·필터·API·폼 상태와 렌더링 |
| `js/runway.js` | 작품 런웨이의 선택 상태와 조작 |
| `images/` | 프로필 등 로컬 이미지 |
| `docs/images/` | 실제 화면 캡처 |
| `docs/LEARNING.md` | 과제의 핵심 개념과 설명 연습 |
| `tests/portfolio-qa.cjs` | 개발용 브라우저 검사와 스크린샷 생성 |
| `.github/workflows/portfolio-checks.yml` | GitHub Actions에서 자동검사 실행 |

## 이벤트 → 상태 → 화면

| 사용자 행동 | 변경되는 값 | 화면 반영 |
| --- | --- | --- |
| 테마 버튼 클릭 | `state.theme` | `renderTheme()` → `data-theme` 및 버튼 접근성 설명 |
| 분야 버튼 클릭 | `state.work` | `renderWorks()` → 해당 분야 카드 |
| GitHub 조회·재시도 | `state.status`, `state.repos`, `state.error` | `renderRepos()` → 로딩·카드·오류·빈 목록 |
| 이메일 입력·폼 제출 | `state.form` | `validate()` → 필드 오류, `aria-invalid`, 검증 결과 |
| 모바일 메뉴 클릭 | `state.menuOpen` | `renderMenu()` → `active` 클래스, `aria-expanded` |
| 런웨이 작품 선택 | `runwayState.index` | `renderRunway()` → 입체 표지·제목·설명·선택 표시 |

상태를 변경한 뒤 렌더링 함수가 DOM을 갱신하는 흐름을 명시적으로 구현했습니다. [학습 문서](docs/LEARNING.md)에 실제 함수와 문법을 설명합니다.

## 동작 기준과 API

| 항목 | 설정 |
| --- | --- |
| 반응형 기준 | 모바일 기본, `768px` 태블릿, `1024px` 데스크톱 |
| 헤더 스타일 변경 | 세로 스크롤 `60px` 이상 |
| 맨 위 버튼 표시 | 세로 스크롤 `300px` 이상 |
| Intersection Observer | 제목이 보이는 비율 `threshold: 0.2`, 한 번 실행 |
| 테마 저장 키 | `buildergarlic-portfolio:theme` |
| 최초 테마 | 저장된 정상 설정 우선, 없으면 시스템 `prefers-color-scheme` |
| API 시간 제한 | `12초`, `AbortController`로 요청 중단 후 오류 안내 |
| 저장소 조회 | 최근 수정 순, 한 번에 최대 `100개` |

요청 주소는 `https://api.github.com/users/buildergarlic/repos?per_page=100&sort=updated`입니다. 인증 토큰 없이 공개 저장소만 조회합니다. 페이지네이션은 구현하지 않아 저장소가 100개를 넘으면 이후 항목은 표시하지 않습니다.

`fetch()` 응답의 `response.ok`를 검사하여 HTTP `403`·`429` 등도 오류 화면으로 처리합니다. 네트워크 실패, 응답 시간 초과, 잘못된 데이터 형식에도 재시도 버튼을 표시합니다. 유효한 응답이 빈 배열이면 “표시할 프로젝트가 없습니다”를 표시합니다.

인증 없는 GitHub REST API의 기본 호출 한도는 요청 IP 기준 시간당 60회입니다([공식 안내](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)). 이 사이트는 초기 진입과 수동 재시도 때 요청하며 자동 반복 조회를 하지 않습니다. 다만 API 응답 캐시, 재시도 대기 시간, 한도 초기화까지의 카운트다운은 구현하지 않았으므로 호출 제한 자체를 예방한다고 보장하지 않습니다. 짧은 시간에 새로고침이나 재시도를 반복하면 오류 UI가 표시될 수 있습니다.

외부 문자열은 HTML 특수문자를 처리하고, 저장소 링크는 GitHub의 HTTPS 주소만 사용합니다. 저장소의 언어가 없으면 “기타”로 분류합니다.

## GitHub Pages

배포 설정은 **Settings → Pages → Deploy from a branch → main → /(root)** 입니다. 루트의 `index.html`을 제공하며 이미지·CSS·JS는 상대경로로 연결합니다. `main`에 수정 사항을 반영하면 GitHub Pages가 해당 내용을 배포합니다.

### 자동검사 재현

GitHub Actions의 **Portfolio browser checks**는 `main`에 반영될 때 또는 수동 실행으로 Chromium 검사를 수행합니다. 화면 폭 `360px`·`768px`·`1440px`, 메뉴·테마·스크롤·필터·폼·런웨이 조작, 모의 GitHub API의 로딩·성공·오류·빈 상태를 검사하고 데스크톱·모바일·다크 모드 스크린샷과 결과 보고서를 생성합니다.

Node.js 20 환경에서 프로젝트 루트에서 실행합니다. 검사 스크립트가 로컬 서버도 실행합니다.

```bash
npm install --no-save --no-package-lock --ignore-scripts playwright@1.62.1
npx playwright install chromium
node tests/portfolio-qa.cjs
```

검사 결과는 `qa/results.json`, 스크린샷은 `docs/images/`에 생성됩니다. 스크린샷은 모의 API 응답을 사용하는 검사 환경의 Hero 화면입니다. 배포된 사이트는 실제 GitHub API를 호출하며, 실제 응답 확인은 배포 검증에서 별도로 수행합니다. Actions의 `portfolio-qa` 아티팩트에서도 결과를 내려받을 수 있습니다.

### 검증 결과

2026-12-09 검증: **24 PASS / 0 FAIL**(기능 검사 21개 + 화면 캡처 3개), 브라우저 예외 0건. [GitHub Actions 결과](https://github.com/buildergarlic/buildergarlic-portfolio/actions/runs/48309941975), [전체 검사 기록](docs/verification.json)을 확인할 수 있습니다.

360·768·1440px의 가로 넘침, 메뉴, 테마 유지, 스크롤, 필터, 폼 검증, GitHub 로딩·성공·빈 응답·403·429·네트워크 오류·재시도, 런웨이 버튼·키보드·스와이프·자동재생·모션 감소 검사를 통과했습니다. 캡처는 1440×1000(데스크톱·다크), 390×844(모바일) 크기의 Chromium 화면입니다.

API 상태별 자동검사는 모의 응답을 사용합니다. 별도로 실제 Pages 사이트에서 공개 저장소 **20개**의 로딩과 최신 런웨이 조작, 테마 유지, 폼 검증을 확인했습니다. 공개 저장소 개수는 이후 변경될 수 있습니다.

## 콘텐츠와 디자인 근거

경력 정보는 `강사이력서_김동구_202612_최신본.md`, 이전 이력서 및 기관별 강의·경력 증빙 내용을 바탕으로 정리했습니다. 최신 문서와 과거 문서의 기관명·기간이 다른 항목은 일부 일반화했습니다. 2027년 활동은 예정으로 표시하며, 행사 참가 확정 자료를 완료 실적으로 바꾸지 않았습니다.

디자인 참고: [사용자가 지정한 Threads 게시물](https://www.threads.com/@turtle_buff/post/DgbPnk3CaLV/media), [Danny Walter의 런웨이 쇼핑몰 원문](https://x.com/AjeboDanny/status/2127735564656840924).

제공된 스크린샷의 흰 무대, 중앙 상단 세리프 로고, 왼쪽 소개와 선택 정보, 오른쪽 뒤로 작아지는 대상의 공간 구성을 책·프로젝트 전시로 응용했습니다. 저장된 게시글 본문과 스크린샷을 확인했으며 원본 영상을 재생한 것은 아닙니다. 원본 에셋이나 폰트를 그대로 복제하지 않았고, 런웨이의 책 그래픽은 실제 출간 도서 표지가 아닌 프로젝트 소개 그래픽입니다. 프로필은 이니셜 심볼입니다.
