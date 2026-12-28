# 김동구의 포트폴리오 · BuilderGarlic

[배포 사이트](https://buildergarlic.github.io/buildergarlic-portfolio/) · [GitHub 저장소](https://github.com/buildergarlic/buildergarlic-portfolio) · [프로젝트 필터 체험](https://buildergarlic.github.io/buildergarlic-portfolio/#projects) · [문의하기](https://buildergarlic.github.io/buildergarlic-portfolio/#contact)

출판·미디어·교육 현장에서 해 온 일과 개발 프로젝트를 한 페이지에 담았습니다. 첫 화면에서는 여섯 권의 책 표지를 넘겨 대표 작업을 살펴볼 수 있습니다. **작업 아카이브**에서는 분야를, **GitHub 프로젝트**에서는 프로그래밍 언어를 선택해 목록을 좁힐 수 있습니다.

**AI 사전평가 결과: 15개 중 15개 통과(PASS).** [실행 방법](#실행-방법) · [제출물](#제출물) · [쉬운 말로 읽는 15가지 질문](#쉬운-말로-읽는-15가지-질문) · [항목별 코드 리뷰 찾기](#미션-요구사항-찾아보기)

![데스크톱 첫 화면. 소개 문구와 상담 버튼 아래에 AX FOR YOU부터 코드 프로젝트까지 여섯 권의 책 표지가 놓여 있다.](./docs/images/desktop.png)

*데스크톱 · 너비 1280px. 첫 화면부터 책 표지 탐색 영역까지 이어서 캡처했습니다.*

| 페이지 영역 | 방문자가 할 수 있는 일 |
| --- | --- |
| [Hero](./index.html#L38) | 소개 문구를 읽고 상담으로 이동하거나 책 표지를 넘겨 대표 작업을 봅니다. |
| [About](./index.html#L108) · [Skills](./index.html#L127) | 프로필과 자기소개, 업무 분야별 역량과 사용 도구를 확인합니다. |
| [Projects](./index.html#L137) | GitHub 저장소를 언어별로 살펴보고 원본 저장소를 엽니다. |
| [Contact](./index.html#L166) · [Footer](./index.html#L201) | 문의를 보내거나 이메일·소셜 링크를 이용하고 페이지 상단으로 돌아갑니다. |

## 네이토 평가 항목에 대한 이해 - 쉬운 말로 읽는 15가지 질문

우리 같이 **작은 그림책 도서관**을 만들어 볼까요? 이 사이트가 도서관이고, 내가 만든 작품 하나가 그림책 한 권이에요. 책 이름과 짧은 소개를 적은 종이를 **카드**라고 불러요.

**PASS**는 “해냈어요!”라는 뜻이에요. **보완**은 “여기를 더 알기 쉽게 설명해 볼까요?”라는 조언이에요. 아래 질문은 받은 평가 순서대로 정리했어요. 링크를 누르면 실제 화면이나 코드를 볼 수 있어요.

### 1. 작은 책상에도 책이 다 보일까요?

넓은 책상에는 책을 나란히 놓아요. 작은 책상에서는 옆으로 삐져나가지 않게 한 권씩 아래로 놓아요. 휴대폰에서도 글과 버튼이 잘 보이도록 **화면 넓이에 맞춰 자리를 바꾸는 것**을 [반응형 화면](#화면-크기와-레이아웃)이라고 해요.

**해 보기:** [첫 화면](https://buildergarlic.github.io/buildergarlic-portfolio/)을 열고 창을 좁혀 보세요. 나란히 있던 ‘1:1 AI 과외 문의’와 ‘무엇을 해드리나요?’ 버튼이 위아래로 놓여요.

### 2. 내가 고른 종이 색을 기억할까요?

처음에는 휴대폰을 따라가요. 휴대폰이 밤 모드라면 책도 어두운 종이에 밝은 글씨로 보여요. 내가 “나는 하얀 종이가 좋아!” 하고 버튼을 누르면 그때부터는 **내가 고른 색**을 써요. 휴대폰이 다시 밤 모드가 되어도 내 책은 하얀색이에요. 이게 [테마 전환과 저장](#테마와-시스템-설정)이에요.

**해 보기:** 맨 위의 ◐ 버튼을 누르고 새로고침해 보세요. 같은 브라우저에 선택이 저장됐다면 방금 고른 화면이 다시 나와요.

### 3. 긴 책에서 원하는 쪽을 빨리 찾을 수 있을까요?

**☰는 목차**, **↑는 첫 장으로 돌아가는 버튼**이에요. 아래로 내려가면 맨 위 안내판에 배경이 생기고, 더 내려가면 ↑가 나타나요. 새로 만나는 제목은 아래에서 살짝 올라오며 보여요. 이렇게 화면을 위아래로 움직이는 걸 [스크롤](#메뉴와-스크롤)이라고 해요.

**해 보기:** ☰를 눌러 ‘함께 만들기’로 가 보세요. 거기서 ↑를 누르면 첫 화면으로 돌아와요.

### 4. 기다리는 중일까요, 책이 없는 걸까요?

새 책을 부탁했을 때 안내판에 아무 말도 없으면 무슨 일인지 모르겠죠? 그래서 [프로젝트 목록](#비동기-요청과-화면-상태)은 네 가지 소식을 알려 줘요.

| 도서관에서 들리는 말 | 사이트에서 보이는 것 |
| --- | --- |
| “지금 가지러 갔어요.” | [로딩](./docs/images/project-loading.png) · 저장해 둔 카드를 보며 기다려요. |
| “새 책을 가져왔어요!” | [성공](./docs/images/project-success.png) · 기다리라는 말이 사라지고 새 목록과 개수가 보여요. |
| “다 찾아봤는데 책이 한 권도 없어요.” | [빈 목록](./docs/images/project-empty.png) · 제대로 확인한 결과가 0개예요. |
| “문이 잠겨서 확인하지 못했어요.” | [오류](./docs/images/project-error.png) · 기존 카드는 남겨 두고 ‘재시도’ 버튼을 보여 줘요. |

**차이점:** “없어요”는 확인을 끝냈다는 뜻이고, “못 가져왔어요”는 있는지 아직 모른다는 뜻이에요.

### 5. 편지에 빠뜨린 게 있으면 알려 줄까요?

답장을 받으려면 내 이름과 주소, 하고 싶은 말이 필요해요. 주소를 쓰다 말면 그 칸 바로 밑에 “올바른 이메일을 입력하세요”라고 알려 줘요. 바르게 고치면 그 칸의 경고가 사라져요. 보내기 전에 이렇게 살펴보는 일이 [입력 검증](#문의-폼-검증과-전송)이에요.

**해 보기:** [문의 폼](https://buildergarlic.github.io/buildergarlic-portfolio/#contact)을 비워 둔 채 ‘문의 보내기’를 눌러 보세요. 빠진 세 칸을 알려 주고 편지는 보내지 않아요. 모두 채우고 누르면 실제로 전송돼요.

### 6. 그림책을 만들 때 누가 무슨 일을 할까요?

세 친구가 그림책을 만들어요. **HTML**은 “여기는 제목, 여기는 버튼” 하고 내용을 놓아요. **CSS**는 색을 칠하고 간격을 맞춰요. **JavaScript**는 버튼을 누르면 다음 그림이 나오게 해요.

이렇게 [일을 나누어 다른 파일에 담으면](#파일-구성과-시맨틱-html) 버튼 색만 바꾸고 싶을 때 책장을 넘기는 방법까지 고칠 필요가 없어요.

### 7. 눈을 감고도 목차와 본문을 찾을 수 있을까요?

상자마다 ‘목차’, ‘본문’, ‘책 한 권 소개’라고 이름표를 붙여요. 그러면 화면을 소리로 읽어 주는 프로그램도 어디가 어디인지 알려 줄 수 있어요. 이렇게 **무슨 일을 하는 곳인지 알려 주는 이름표**가 [시맨틱 태그](#시맨틱-태그를-선택한-이유)예요.

**해 보기:** 페이지를 처음 열고 키보드의 **Tab**을 누르면 ‘본문 바로가기’가 보여요. **Enter**를 누르면 메뉴를 하나씩 지나가지 않고 본문으로 건너뛰어요.

### 8. 책마다 같은 색을 쓰려면 어떻게 할까요?

색연필에 ‘글씨 색’과 ‘종이 색’이라는 이름표를 붙여요. 밤에는 ‘종이 색’을 어둡게, ‘글씨 색’을 밝게 바꿔요. 그 이름표를 쓰는 곳이 모두 함께 바뀌죠.

이런 이름표를 [CSS 변수](#테마와-시스템-설정)라고 해요. 색뿐 아니라 글씨 모양이나 종이 가장자리를 얼마나 비울지도 이름표로 정할 수 있어요.

### 9. 버튼을 한 번 눌렀는데 두 번 움직이면 어떡하죠?

도서관에 책을 고르는 자리가 두 곳 있어요. 한쪽에서는 ‘출판’이나 ‘교육’을, 다른 쪽에서는 ‘Python’이나 ‘JavaScript’를 골라요. **자리마다 선생님 한 명**이 우리가 무엇을 골랐는지 살펴봐요.

새 버튼이 생겨도 선생님을 더 부르지 않아요. 그 자리를 맡은 선생님이 한 번만 대답해요. 이렇게 버튼을 담은 상자가 대신 클릭을 받는 방법을 [이벤트 위임](#필터와-렌더링)이라고 해요.

### 10. 버튼을 누른 뒤 무슨 일이 일어날까요?

“동물책만 보여 줘!”라고 말하면 선생님은 메모에 ‘동물책’이라고 적고, 동물책만 꺼내 놓아요. 사이트도 세 단계로 움직여요.

| ① 내가 한 일 · 이벤트 | ② 컴퓨터가 기억한 것 · 상태 | ③ 눈에 보이는 변화 · 화면 갱신 |
| --- | --- | --- |
| ‘Python’을 눌러요. | ‘Python만 보기’라고 적어요. | Python 버튼에 색이 칠해지고 해당 카드와 개수만 보여요. |
| ‘전체’를 눌러요. | ‘모두 보기’로 바꿔요. | 다른 카드도 다시 보여요. |

**해 보기:** [프로젝트에서 버튼을 바꿔 보세요.](https://buildergarlic.github.io/buildergarlic-portfolio/#projects) Python은 컴퓨터에 일을 시킬 때 쓰는 말 중 하나예요. 여기서는 책에 붙인 종류별 이름표처럼 쓰여요.

### 11. 새 책이 오는 동안 다른 책을 읽어도 될까요?

물론이에요. 선생님이 다른 도서관에 새 책 목록을 부탁한 동안 우리는 먼저 있던 책을 읽을 수 있어요. 답이 오면 제대로 온 목록인지 살펴보고, 괜찮으면 새 목록으로 바꿔요.

사이트가 작품을 보관하는 곳인 **GitHub**에 목록을 부탁하는 창구를 **API**라고 해요. 답을 기다리면서 다른 일도 하는 방식을 [비동기 처리](#비동기-요청과-화면-상태)라고 해요. **4번은 내가 보는 안내판**, **11번은 그 뒤에서 선생님이 하는 일**이에요.

### 12. 책 세 권에서 동물책만 골라 볼까요?

책상에 **🐶 강아지 · 🚗 자동차 · 🐱 고양이** 책이 있어요.

1. **이름표 읽기:** 동물, 자동차, 동물이에요. 같은 이름표는 하나만 남겨 ‘동물’과 ‘자동차’ 버튼을 만들어요.
2. **골라내기:** ‘동물’을 누르면 강아지와 고양이 두 권이 남아요. 이게 `filter()`예요.
3. **카드 만들기:** 두 권의 제목과 소개를 한 장씩 적어요. 하나하나를 다른 모습으로 바꾸는 게 `map()`이에요.

자동차 책은 버린 게 아니에요. ‘전체’를 누르면 세 권이 다시 보여요. [실제 코드](#필터와-렌더링)에서는 책 종류 대신 개발 언어로 골라요.

### 13. 한 줄로 설까요, 바둑판 칸에 놓을까요?

**Flexbox**는 친구들이 손을 잡고 줄을 서는 방법이에요. 자리가 모자라면 다음 줄에 서도 돼요. **Grid**는 바둑판처럼 가로줄과 세로줄을 맞춰 놓는 방법이에요.

그래서 길이가 제각각인 [버튼은 줄을 세우고, 작품 카드는 칸을 맞춰요.](#flexbox와-grid의-선택-기준) 아래 줄의 카드도 위 카드와 같은 자리에서 시작하니 찾기 쉬워요.

### 14. 두 권을 골랐는데 왜 안내판에는 세 권이라고 쓰여 있을까요?

책을 꺼내는 친구와 개수를 적는 친구가 서로 다른 메모를 봤나 봐요. 둘이 **같은 메모**를 보고, 꺼낸 책을 세어 적으면 ‘두 권’과 ‘카드 두 장’이 꼭 맞아요. 사이트에서는 메모에 적힌 ‘지금 무엇을 골랐는지’ 같은 정보를 [상태](#필터와-렌더링)라고 불러요.

**10번은 일이 일어나는 순서**, **14번은 표시가 서로 맞도록 하는 방법**이에요. 새로 고른 게 없다면 책을 다시 꺼내지 않아요. 책을 바꿔도 옆에서 쓰던 편지는 그대로 두고요.

### 15. 왜 작은 책상부터 꾸밀까요?

큰 책상에 있는 걸 작은 책상에 전부 올리면 정작 펼쳐 볼 책이 안 보일 수 있어요. 그래서 **작은 책상에 필요한 것부터 놓고**, 자리가 더 생기면 옆에 안내판도 놓아요. 이 순서를 [모바일 퍼스트](#모바일-퍼스트를-선택한-이유)라고 해요.

**1번은 화면 크기에 맞게 보이는지**, **15번은 왜 작은 화면부터 만들었는지**를 묻는 거예요. 처음 열 때 할 일도 줄이려고 아래쪽에 있는 프로필 사진은 그쪽으로 가까이 갔을 때 불러오도록 했어요.

## 미션 요구사항 찾아보기

이 미션의 학습 목표는 프레임워크 없이 **사용자 이벤트 → 상태 변경 → DOM 업데이트**를 직접 구현하고 설명하는 것입니다. DOM은 브라우저가 제목, 버튼, 카드 같은 HTML 요소를 찾아서 바꿀 수 있도록 정리한 구조입니다.

아래 결과는 받은 AI 사전평가 기준입니다. 오른쪽 열에서는 각 항목에서 설명이 부족했던 부분을 실제 코드, 화면, 동작 조건과 연결했습니다.

| 번호 · 결과 | 평가 항목과 통과 근거 | 보완한 내용과 확인 방법 |
| --- | --- | --- |
| 1 · PASS | [반응형 화면](#화면-크기와-레이아웃) · 기기 너비에 맞춰 배치합니다. | [600px 이하](./styles.css#L430), [768px 이상](./styles.css#L258), [1024px 이상](./styles.css#L324) 등 각 미디어 쿼리 바로 위에 배치가 바뀌는 이유를 적었습니다. |
| 2 · PASS | [테마 전환과 저장](#테마와-시스템-설정) · 사용자가 고른 화면 색을 기억합니다. | 시스템 설정을 따르는 경우와 [저장값 복원](./js/app.js#L99) 또는 [수동 선택](./js/app.js#L125)으로 추적을 멈추는 경우를 구분했습니다. |
| 3 · PASS | [메뉴와 스크롤](#메뉴와-스크롤) · 위치와 조작에 따라 화면이 바뀝니다. | 상태표에서 메뉴, 60px의 헤더, 300px의 ↑ 버튼, 제목이 한 번만 나타나는 효과를 비교할 수 있습니다. |
| 4 · PASS | [API 화면 상태](#비동기-요청과-화면-상태) · 요청 결과를 알립니다. | [로딩](./docs/images/project-loading.png) → [성공](./docs/images/project-success.png) 전환과 [빈 목록](./docs/images/project-empty.png)·[오류](./docs/images/project-error.png)의 차이를 화면별로 정리했습니다. |
| 5 · PASS | [문의 폼 검증](#문의-폼-검증과-전송) · 칸마다 오류를 알려 줍니다. | 현재 칸의 오류가 사라지는 시점과 제출 안내가 지워지는 시점을 구분했습니다. |
| 6 · PASS | [파일별 역할](#파일-구성과-시맨틱-html) · HTML, CSS, JS를 분리했습니다. | 세 JS 파일이 각각 무엇을 바꾸는지, 표지에서 작업 목록으로 어떻게 연결되는지 설명했습니다. |
| 7 · PASS | [시맨틱 태그](#시맨틱-태그를-선택한-이유) · 영역에 맞는 태그를 사용합니다. | 여섯 태그의 역할을 키보드와 스크린 리더로 탐색할 때의 이점과 짝지었습니다. |
| 8 · PASS | [CSS 변수](#색상과-간격을-공유하는-방법) · 색상과 글꼴을 재사용합니다. | [공통 변수](./styles.css#L2)의 색·글꼴·여백을 실제 사용처와 연결했습니다. |
| 9 · PASS | [이벤트 위임](./js/app.js#L190) · 버튼을 교체해도 클릭 처리가 중복되지 않습니다. | 작업 분야는 `#workFilters`, 언어는 `#repoFilters` 안에서만 처리합니다. |
| 10 · PASS | [이벤트와 화면 갱신](#필터와-렌더링) · 선택과 화면이 함께 바뀝니다. | [언어 클릭 예시](./js/app.js#L3)에서 `bindFilter` → `state.language` → `renderRepos()` 순으로 따라갈 수 있습니다. |
| 11 · PASS | [비동기 요청](./js/app.js#L297) · GitHub 조회를 별도 함수로 처리합니다. | 요청 준비, 응답 검사, 전체 목록 교체, 실패 시 복구, 공통 정리를 주석으로 나눴습니다. |
| 12 · PASS | [배열 처리](./js/app.js#L261) · `map()`과 `filter()`를 사용합니다. | 실제 Python 선택 예시에서 언어 버튼 생성부터 카드가 화면에 놓일 때까지 따라갑니다. |
| 13 · PASS | [Flexbox와 Grid](#flexbox와-grid의-선택-기준) · 배치 목적에 맞춰 둘을 사용합니다. | 버튼은 한 줄씩 독립적으로 정렬하고, 카드는 여러 줄에 걸쳐 열 경계를 맞춥니다. |
| 14 · PASS | [상태 중앙 관리](#상태별-화면-갱신-규칙) · 선택 표시와 카드 수가 일치합니다. | 같은 필터를 다시 클릭하면 갱신을 건너뛰지만, 새 목록을 받으면 같은 언어라도 카드를 다시 그립니다. |
| 15 · PASS | [모바일 퍼스트](#모바일-퍼스트를-선택한-이유) · 작은 화면부터 설계합니다. | CSS가 첫 배치를 정하는 일과 [프로필 사진의 로딩을 늦추는 일](./index.html#L111)이 각각 초기 표시에 어떻게 기여하는지 나눴습니다. |

**보너스 과제** ① [프로젝트 언어 필터](#필터와-렌더링) ② [Hero 타이핑 효과](#hero-타이핑-효과) ③ [Formspree 실제 전송](#formspree-실제-전송) ④ [시스템 다크 모드 감지](#테마와-시스템-설정)

## 실행 방법

**[GitHub Pages에서 포트폴리오 실행하기](https://buildergarlic.github.io/buildergarlic-portfolio/)**

인터넷에 연결된 PC나 휴대폰에서 위 링크를 열면 바로 실행됩니다. 저장소를 내려받거나 별도 프로그램을 설치할 필요가 없습니다.

1. **데스크톱:** Chrome에서 배포 사이트를 열고 책 표지 아래의 화살표로 대표 작업을 넘겨 봅니다.
2. **모바일:** 휴대폰에서 같은 주소를 열거나 Chrome 개발자 도구의 기기 모드로 전환합니다. 오른쪽 위 메뉴 버튼(☰)을 눌러 보세요.
3. **다크 모드:** 상단의 테마 버튼(◐)으로 다크 모드를 선택한 뒤 새로고침해 선택이 유지되는지 확인합니다.

## 제출물

- **GitHub 저장소 URL:** <https://github.com/buildergarlic/buildergarlic-portfolio>
- **배포된 사이트 URL (GitHub Pages):** <https://buildergarlic.github.io/buildergarlic-portfolio/>

### 데스크톱·모바일·다크 모드 스크린샷

각 이미지를 누르면 원본 크기로 볼 수 있습니다.

| 데스크톱 | 모바일 | 다크 모드 |
| :---: | :---: | :---: |
| [<img src="./docs/images/desktop.png" width="220" alt="데스크톱에서 본 소개 문구와 여섯 권의 책 표지">](./docs/images/desktop.png) | [<img src="./docs/images/mobile.png" width="128" alt="모바일에서 한 열로 배치된 소개와 상담 버튼">](./docs/images/mobile.png) | [<img src="./docs/images/dark.png" width="340" alt="다크 모드에서 어두운 배경과 밝은 글자로 표시된 첫 화면">](./docs/images/dark.png) |

## 파일 구성과 시맨틱 HTML

사이트는 **HTML5, CSS, Vanilla JavaScript**로 동작합니다. React, Vue, jQuery, Bootstrap, Tailwind CSS를 사용하지 않습니다. Google Fonts는 웹 폰트만 제공하며 Playwright는 개발용 브라우저 검사에서만 사용합니다.

| 파일 | 담당하는 일 |
| --- | --- |
| [index.html](./index.html) | 제목, 메뉴, 본문 섹션, 문의 폼과 접근성 속성 |
| [styles.css](./styles.css) | 색상·글꼴·간격 변수, 반응형 배치, 테마와 전환 효과 |
| [js/app.js](./js/app.js) | 테마·메뉴·필터 상태를 관리하고 해당 영역을 갱신합니다. GitHub 목록을 가져오고, 문의 내용을 검증한 뒤 Formspree로 보냅니다. |
| [js/typing.js](./js/typing.js) | 첫 화면 제목만 담당합니다. [typeNext()](./js/typing.js#L18)가 한 글자씩 표시하고 마지막에 원래 줄바꿈을 복원합니다. |
| [js/runway.js](./js/runway.js) | [choose()](./js/runway.js#L80)가 클릭·방향키·스와이프로 고른 책의 번호를 바꾸고 [renderRunway()](./js/runway.js#L52)가 표지 위치, 설명과 이동 링크를 갱신합니다. |
| [images/](./images/) · [docs/images/](./docs/images/) | 사이트에서 읽는 이미지와 이 문서의 화면 캡처 |
| [tests/portfolio-qa.cjs](./tests/portfolio-qa.cjs) | 화면 크기, 사용자 조작, API 응답, 접근성 및 전송 흐름 검사 |

**두 파일이 협력하는 예:** 첫 화면에서 출판 분야의 책을 고르고 ‘작업 살펴보기’를 누르면 [runway.js](./js/runway.js#L87)가 아카이브의 ‘출판’ 버튼을 찾아 클릭합니다. 실제로 어떤 카드를 남길지는 [app.js의 분야 필터](./js/app.js#L239)가 결정합니다. 표지에서 시작하든 아카이브에서 직접 고르든 같은 코드가 목록을 만듭니다.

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

스크린 리더는 화면 내용을 음성 등으로 전달하는 프로그램입니다. 이 프로그램이 주요 영역으로 바로 이동할 수 있게 하는 표지를 **랜드마크**라고 합니다.

| 태그 | 페이지에서 맡은 역할 | 탐색에 도움이 되는 이유 |
| --- | --- | --- |
| [header](./index.html#L21) | 로고와 조작 버튼을 담는 사이트 머리말 | 본문 밖의 머리말을 배너 랜드마크로 찾을 수 있습니다. |
| [nav](./index.html#L22) | 여러 섹션으로 이동하는 링크 모음 | `aria-label="주 메뉴"`로 이름을 붙여 탐색 영역을 구별합니다. |
| [main](./index.html#L37) | 페이지의 핵심 내용을 한 곳에 배치 | ‘본문 바로가기’로 반복되는 메뉴를 건너뜁니다. |
| [section](./index.html#L137) | 소개·작업·프로젝트처럼 주제가 바뀌는 지점을 구분 | `aria-labelledby="projects-title"`이 보이는 제목을 가리켜 ‘코드로 남기는 실험.’이라는 이름으로 영역을 찾을 수 있습니다. |
| [article](./js/app.js#L279) | 저장소 한 개의 제목·설명·언어·별 개수·링크를 묶은 카드 | 제목 목록에서 저장소 이름으로 이동해 그 카드에 속한 내용을 이어서 읽을 수 있습니다. |
| [footer](./index.html#L201) | 저작권과 GitHub·상단 이동 링크를 담는 페이지 꼬리말 | 본문 밖의 공통 정보 랜드마크로 이동하면 모든 카드를 지나지 않고 하단 링크를 찾을 수 있습니다. |

첫 번째 링크인 [본문 바로가기](./index.html#L19)는 `href="#main-content"`를 가리킵니다. 대상인 `<main id="main-content" tabindex="-1">`은 링크로 이동할 때 초점을 받지만 일반 탭 순서에는 추가되지 않습니다. 페이지 맨 위에서 **Tab → Enter**를 눌러 메뉴를 건너뛸 수 있습니다. 프로필 이미지에는 대체 텍스트를, 입력란에는 `for`와 `id`로 연결한 레이블을 제공합니다.

## 화면 크기와 레이아웃

[뷰포트 설정](./index.html#L5)의 `width=device-width, initial-scale=1`로 기기 너비에서 시작합니다. 아래 두 화면은 같은 390px 너비에서 메뉴 버튼을 누르기 전과 후입니다.

| 모바일 첫 화면 | 메뉴를 연 화면 |
| :---: | :---: |
| <img src="./docs/images/mobile.png" width="320" alt="로고 아래에 탐색 버튼이 놓이고 상담과 안내 버튼이 한 열로 쌓인 모바일 화면"> | <img src="./docs/images/mobile-menu.png" width="320" alt="모바일 메뉴를 열어 소개, 작업 아카이브, GitHub, 함께 만들기 링크가 펼쳐진 화면"> |

### 모바일 퍼스트를 선택한 이유

- **작은 화면에 먼저 적응:** 제목과 버튼을 읽고 누를 수 있는 한 열을 출발점으로 삼습니다. 가로 공간이 충분해지면 나란히 비교할 내용만 두 열로 바꿉니다.
- **초기 표시 성능:** 작은 화면의 기본 배치는 CSS만으로 정해지므로 JS가 너비를 측정하고 화면을 재배치할 때까지 기다릴 필요가 없습니다. [화면 아래의 프로필 사진](./index.html#L111)은 `loading="lazy"`로 브라우저가 필요할 때까지 요청을 미룰 수 있습니다. 미디어 쿼리만으로 CSS 다운로드 용량이 줄어드는 것은 아닙니다.
- **단일 진입점:** 모바일과 데스크톱 모두 같은 `index.html`과 `styles.css`를 사용합니다. 소개 문구를 바꿀 때 기기별 파일을 따로 고칠 필요가 없습니다.

화면 배치가 달라지는 기준 너비를 **브레이크포인트**라고 합니다. 예를 들어 767px에서는 문의 안내가 폼 위에 있고, 768px부터는 왼쪽에 옵니다.

| 적용 조건 | 달라지는 부분과 이유 |
| --- | --- |
| [600px 이하](./styles.css#L431) | 긴 상담·안내 문구를 읽기 쉽도록 첫 화면의 두 버튼에 각각 한 줄을 줍니다. |
| [768px 이상](./styles.css#L259) | 탐색을 한 줄로 정리하고 문의 안내와 폼, [두 가지 활동 안내](./styles.css#L461)를 각각 나란히 놓습니다. [책 표지 높이](./styles.css#L439)와 [FAQ 복사 버튼 여백](./styles.css#L479)도 조절합니다. |
| [1024px 이상](./styles.css#L325) | 상단에 CONTACT 링크를 추가하고 [소개 옆에 인용문](./styles.css#L415)을 놓습니다. 메뉴 버튼은 계속 사용할 수 있습니다. |
| [모션 감소 설정](./styles.css#L401) | 너비와 관계없이 부드러운 스크롤과 전환 효과를 끄고 내용을 바로 표시합니다. |

예를 들어 [첫 화면의 상담·안내 버튼](./styles.css#L431)은 좁은 화면에서만 한 열로 쌓습니다. 메뉴와 문의 폼은 `min-width` 기준으로 확장하고, 작은 화면에서만 필요한 예외는 `max-width`로 한정합니다.

```css
@media (max-width:600px){
  .hero-actions{display:grid;grid-template-columns:1fr}
  .hero-actions .button{width:100%}
}
```

### Flexbox와 Grid의 선택 기준

**줄이 바뀌어도 위아래 칸의 경계를 맞춰야 할까요?** [필터 버튼](./styles.css#L179)은 ‘기타’와 ‘JavaScript’처럼 글자 수가 달라도 한 줄씩 순서대로 놓으면 됩니다. 그래서 한 방향(주축)을 기준으로 정렬하는 **1차원 Flexbox**를 씁니다. 반면 [프로젝트 카드](./styles.css#L184)는 제목 길이가 달라도 아래 줄과 시작선이 맞아야 비교하기 쉽습니다. 이때는 행과 열을 공유하는 **2차원 Grid**가 적합합니다.

```css
.filters { display: flex; align-items: center; flex-wrap: wrap; gap: .45rem; margin-bottom: 1.5rem; }
```

```css
.cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,255px),1fr)); gap: 1rem; }
```

`auto-fit`은 들어갈 수 있는 만큼 열을 만들고, `1fr`은 남는 공간을 나눕니다. `min(100%,255px)` 덕분에 카드 영역이 255px보다 좁으면 컨테이너 너비까지 줄어듭니다. 따라서 카드 수와 가용 너비에 따라 열 수가 달라지며, 특정 기기마다 열 수를 지정할 필요가 없습니다.

## 테마와 시스템 설정

![시스템 다크 모드에서 어두운 배경과 밝은 본문, 반전된 상담 버튼이 적용된 화면](./docs/images/dark.png)

**보너스 ④ · 시스템 다크 모드 감지.** 저장된 선택이 없으면 [시스템 설정](./js/app.js#L51)으로 시작합니다. 사용자가 직접 테마를 고르기 전에는 페이지를 새로고침하지 않아도 운영체제의 테마 변경을 반영합니다.

```js
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
```

[시스템 변경과 수동 전환](./js/app.js#L119)

```js
systemTheme.addEventListener('change', event => {
  if (!state.followsSystemTheme) return;
  state.theme = event.matches ? 'dark' : 'light';
  renderTheme();
});

// 수동 전환: 저장에 실패해도 현재 탭에서 사용자의 선택을 지키기 위해 먼저 시스템 추적을 끕니다.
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

**어느 설정이 우선할까요?** 사용자가 직접 고른 값이 있으면 그 값을 쓰고, 없으면 기기 설정을 따릅니다. `followsSystemTheme`은 다음에 기기 설정이 바뀌어도 따라갈지를 기억합니다.

| 시점 | 적용할 테마 | 이후 시스템 변경 |
| --- | --- | --- |
| 처음 열 때 저장값이 없거나 읽지 못함 | 기기의 현재 테마. 자동으로 감지한 값은 저장하지 않습니다. | 반영함 (`true`) |
| 다시 열 때 [저장된 값](./js/app.js#L100)이 `light` 또는 `dark`임 | 마지막에 직접 고른 테마 | 무시함 (`false`) |
| 사용자가 ◐를 누름 | 현재 색을 바꾸고 `localStorage`에 저장을 시도합니다. | 저장에 실패해도 현재 탭에서는 무시함 (`false`) |

[renderTheme()](./js/app.js#L111)가 문서의 `data-theme`과 버튼의 `aria-pressed`, 다음 동작을 알리는 이름을 함께 갱신합니다.

### 색상과 간격을 공유하는 방법

[CSS 변수](./styles.css#L2)는 여러 곳에서 함께 쓰는 값에 붙인 이름입니다. 이렇게 이름을 붙여 관리하는 색·글꼴·간격을 **디자인 토큰**이라고 합니다. 이 페이지에서는 테마를 바꾸면 색상이, 화면을 넓히면 여백이 달라집니다.

| 변수 | 사용처 | 영향을 받는 부분 |
| --- | --- | --- |
| `--bg` · `--ink` | [본문](./styles.css#L26) | 페이지 배경과 기본 글자색 |
| `--surface` · `--line` | [카드](./styles.css#L185)와 [스크롤한 헤더](./styles.css#L48) | 배경과 경계선을 같은 색 조합으로 유지 |
| `--accent` · `--accent-ink` | [문의 보내기 버튼](./styles.css#L243) | 강조용 바탕색과 그 위에 놓이는 글자색 |
| `--font` · `--serif` · `--mono` | 본문, [로고](./styles.css#L53)와 [인용문](./styles.css#L412), [분류 표시](./styles.css#L41) | 용도별로 같은 글꼴을 반복 사용 |
| `--gutter` | [본문의 바깥 여백](./styles.css#L38)과 [탐색 줄 안쪽 여백](./styles.css#L49) | 기본 1.25rem, 768px부터 2rem, 1024px부터 2.5rem |

아래 다크 모드 규칙은 기존 변수 중 색상과 그림자 등을 바꿉니다. 같은 화면을 다시 만들거나 글꼴과 여백을 다시 지정할 필요가 없습니다.

```css
[data-theme="dark"] {
  --bg: #161616; --ink: #f5f4ef; --muted: #b3b3ab;
  --surface: #20201f; --surface-alt: #242423; --line: #3d3d39;
  --stage: #161616; --stage-light: #252523;
  --shadow: 0 16px 32px rgb(0 0 0 / 12%); color-scheme: dark;
}
```

## 메뉴와 스크롤

[메뉴 클릭](./js/app.js#L151)은 열림 상태를 바꾸고, [renderMenu](./js/app.js#L141)는 그 값 하나로 화면과 접근성 속성을 함께 갱신합니다.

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

[스크롤 위치에 따른 동작](./js/app.js#L166)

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

| 조작 또는 조건 | 바뀌는 상태 | 화면에서 보이는 결과 |
| --- | --- | --- |
| ☰ 클릭 | `state.menuOpen` 반전 → `renderMenu()` | 메뉴가 열리거나 닫히고 `aria-expanded`도 함께 바뀝니다. |
| Esc 또는 메뉴 링크 선택 | `closeMenu()`로 열림 값을 `false`로 변경 | 메뉴가 닫힙니다. Esc로 닫으면 초점이 ☰로 돌아옵니다. |
| 60px 미만 | 헤더의 `scrolled` 클래스 제거 | 기본 헤더가 보이고 ↑는 숨겨집니다. |
| 60px 이상 300px 미만 | 헤더에 `scrolled` 추가 | 헤더의 배경색이 바뀌고 테두리와 그림자가 나타납니다. ↑는 아직 숨겨져 있습니다. |
| 300px 이상 | ↑의 `hidden`이 `false`로 변경 | 헤더 배경이 유지되고 ↑가 나타납니다. |
| ↑ 클릭 | `scrollTo()`로 페이지 맨 위로 이동 | 위로 돌아가면서 ↑가 사라지고 헤더가 원래 모습으로 돌아옵니다. |
| 본문 제목이 화면에 들어옴 | `visible` 클래스 추가 후 해당 제목 관찰 종료 | 제목이 0.6초 동안 18px 위로 올라오며 선명해집니다. |

**페이지 이동과 제목 애니메이션은 따로 동작합니다.** 섹션 링크와 ↑는 페이지의 위치를 바꿉니다. [scrollUI()](./js/app.js#L166)는 현재 위치를 읽어 헤더와 ↑의 표시만 갱신합니다. [Intersection Observer](./js/app.js#L421)는 첫 화면을 제외한 각 섹션의 제목을 관찰합니다. 제목이 화면에 들어오면 `visible`을 붙이고 관찰을 끝내므로 다시 올라와도 효과가 반복되지 않습니다.

기기의 [모션 감소 설정](./styles.css#L401)이 켜져 있으면 [부드러운 스크롤](./styles.css#L25)과 전환 효과를 끄고 제목을 바로 표시합니다.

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

`threshold: 0.2`는 제목이 보이는 비율이 20% 경계를 넘을 때 알림을 받도록 하는 설정입니다. 코드에서 효과를 시작하는 조건은 알림을 받은 제목이 화면과 겹치는지(`isIntersecting`)입니다. 투명도와 이동 거리는 [CSS 전환 규칙](./styles.css#L253)에서 정합니다. 관찰 기능이 없는 브라우저에서는 숨김 클래스를 붙이지 않아 제목을 그대로 읽을 수 있습니다.

</details>

## 비동기 요청과 화면 상태

[GitHub Projects](https://buildergarlic.github.io/buildergarlic-portfolio/#projects)는 빈 화면에서 응답을 기다리지 않습니다. 먼저 [저장해 둔 프로젝트 목록](./js/app.js#L21)을 그리고, 백그라운드에서 [공개 저장소 API](https://api.github.com/users/buildergarlic/repos)를 호출합니다. 이 목록은 브라우저가 최근 응답을 자동 저장한 캐시가 아니라 소스에 포함된 스냅샷입니다.

| 화면 예시 | 이 상태가 되는 조건 | 사용자가 보는 변화 |
| --- | --- | --- |
| [로딩](./docs/images/project-loading.png) | 첫 조회나 재시도를 시작하고 응답을 기다리는 중 | ‘최신 프로젝트 로딩 중…’이 나타납니다. 기존 카드와 필터는 쓸 수 있고 재시도 버튼은 숨깁니다. |
| [성공](./docs/images/project-success.png) | 모든 페이지를 읽었고 표시할 저장소가 있음 | 로딩 안내가 사라지고 언어 버튼, 개수, 카드가 함께 바뀝니다. 선택한 언어가 새 목록에 없을 때만 ‘전체’로 돌아갑니다. |
| [빈 목록](./docs/images/project-empty.png) | 조회는 성공했지만 빈 배열이거나 제외 조건을 적용한 뒤 남은 저장소가 없음 | 이전 카드를 비우고 ‘표시할 프로젝트가 없습니다’를 표시합니다. 재시도 버튼은 없습니다. |
| [오류](./docs/images/project-error.png) | HTTP 오류, 연결 실패, 12초 초과 또는 응답 형식 오류 | 저장된 카드와 선택을 유지한 채 실패 안내와 **재시도** 버튼을 표시합니다. |

**조회 성공 예시 · 16개에서 17개로.** 캡처 시점에는 저장된 카드가 16개였습니다. GitHub가 HTTP 200으로 응답하고 전체 목록을 읽은 뒤에는 17개가 표시됐습니다. 아래 화면은 ‘전체’ 선택 상태이며, 개수는 저장소가 바뀌면 달라질 수 있습니다.

![GitHub 조회 성공 후 전체 버튼과 17개 프로젝트 표시, 첫 줄의 Mozi, sangmung_ani_project, suseoro 카드](./docs/images/project-success.png)

**조회 실패 예시 · 기존 16개 유지.** 새 목록을 확인하지 못했기 때문에 0개로 바꾸지 않습니다.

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

[refreshRepos()](./js/app.js#L297)는 **응답이 왔는지**, **읽을 수 있는 목록인지**, **모든 페이지를 받았는지**를 차례로 확인합니다. HTTP 403이나 500도 응답이므로 `fetch()`만으로는 실패를 판단할 수 없습니다. 반면 HTTP 200과 빈 배열 `[]`은 정상 응답입니다.

1. **준비:** [조회 시작](./js/app.js#L298) 시 `aria-busy="true"`로 바꾸고 로딩을 알립니다. 12초 제한은 각 페이지가 아니라 전체 조회에 한 번 적용합니다.
2. **요청과 검사:** [try](./js/app.js#L305)에서 페이지당 최대 100개를 받습니다. `response.ok`가 거짓이거나 JSON을 읽을 수 없거나 배열이 아니면 실패로 처리합니다.
3. **목록 교체:** [isPublicProject()](./js/app.js#L44)로 비공개·실습용 항목 등을 제외하고 임시 `Map`에 저장소 ID별로 한 번만 담습니다. [모든 페이지가 성공한 뒤에만](./js/app.js#L321) `state.repos`를 교체합니다. 예를 들어 두 번째 페이지에서 요청이 실패해도 기존 목록이 첫 페이지의 일부 결과로 덮이지 않습니다.
4. **실패와 정리:** [catch](./js/app.js#L328)에서 오류 문구와 재시도 버튼을 표시합니다. [finally](./js/app.js#L332)에서는 결과에 관계없이 타이머를 해제하고 `aria-busy="false"`로 돌립니다. 오류 문구는 지우지 않습니다.

<details>
<summary>전체 코드로 보기: 요청부터 성공·실패·정리까지</summary>

```js
const refreshRepos = async () => {
  // 요청 시작: 기존 카드를 유지하고 전체 페이지 조회에 하나의 시간 제한을 적용합니다.
  retryRepos.hidden = true;
  $('#repos').setAttribute('aria-busy', 'true');
  repoNotice.textContent = '최신 프로젝트 로딩 중…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_TIMEOUT_MS);
  const projects = new Map();
  try {
    // 부분 응답은 임시 Map에만 모읍니다. 뒤쪽 페이지에서 실패해도 기존 목록을 잃지 않습니다.
    for (let page = 1; ; page++) {
      const response = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated&type=owner&page=${page}`,
        { signal: controller.signal, credentials: 'omit' }
      );
      // fetch는 403이나 500도 응답으로 돌려주므로 JSON을 읽기 전에 HTTP 성공 여부를 검사합니다.
      if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new TypeError('저장소 목록 형식 오류');
      for (const repo of data) {
        if (isPublicProject(repo)) projects.set(repo.id, repo);
      }
      if (data.length < 100) break;
    }
    // 성공: 빈 배열도 정상 결과입니다. 새 목록에 선택한 언어가 없으면 '전체'로 돌아갑니다.
    state.repos = [...projects.values()];
    if (!state.repos.some(repo => (repo.language || '기타') === state.language)) {
      state.language = '전체';
    }
    renderRepos();
    repoNotice.textContent = '';
  } catch {
    // 실패: 기존 필터와 카드를 그대로 두고 오류 안내와 재시도 버튼만 표시합니다.
    repoNotice.textContent = '최신 프로젝트를 불러올 수 없습니다. 저장된 목록을 표시합니다.';
    retryRepos.hidden = false;
  } finally {
    // 성공과 실패에 공통으로 필요한 정리만 수행해 오류 안내를 지우지 않습니다.
    clearTimeout(timeout);
    $('#repos').setAttribute('aria-busy', 'false');
  }
};
```

</details>

[처음 실행할 때와 재시도할 때](./js/app.js#L339)는 같은 조회 함수를 사용합니다. 페이지를 열면 먼저 `renderRepos()`로 저장된 카드를 보여 줍니다. 재시도할 때는 이 초기화 과정을 반복하지 않고 `refreshRepos()`만 다시 실행합니다.

```js
retryRepos.addEventListener('click', refreshRepos);
renderRepos();
refreshRepos();
```

[개수와 안내 문구](./index.html#L139)는 별개의 영역입니다. 필터를 바꾸면 카드와 `#status`의 개수를 갱신하고 `#repoNotice`의 로딩·오류 안내는 그대로 둡니다.

이 사이트는 인증 토큰 없이 GitHub API를 사용합니다. 요청 한도에 걸려 403 또는 429를 받았다면 연속으로 새로고침하지 말고, 저장된 목록을 살펴보다가 제한이 풀린 뒤 재시도하세요.

## 필터와 렌더링

**보너스 ① · 프로젝트 언어 필터.** 캡처 당시 실제 GitHub 응답에서 표시 대상은 17개였고, Python을 선택하자 `suseoro` 한 개가 남았습니다. 공개 저장소가 바뀌면 개수와 언어 목록도 달라집니다.

![Python 버튼이 선택되고 1개 프로젝트라는 문구와 suseoro 저장소 카드가 표시된 화면](./docs/images/project-filter.png)

### 1. 버튼이 교체돼도 클릭을 한 번만 처리하기

[DOM 선택 함수](./js/app.js#L8)의 `$`와 `$$`는 각각 `querySelector`와 `querySelectorAll`을 감싼 함수입니다. 테마나 메뉴처럼 교체되지 않는 버튼에는 직접 이벤트를 등록합니다. 반면 필터는 API 응답이나 사용자 선택에 따라 버튼이 바뀌므로 [부모 요소에 클릭 이벤트를 위임](./js/app.js#L192)합니다.

```js
const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
```

```js
const bindFilter = (container, onSelect) => {
  container.addEventListener('click', event => {
    // 버튼 안쪽을 눌러도 해당 그룹의 버튼만 찾고, 버튼 사이의 빈 공간은 무시합니다.
    const button = event.target.closest('button');
    if (button && container.contains(button)) onSelect(button.value);
  });
};
```

[작업 분야 상자](./index.html#L119)와 [개발 언어 상자](./index.html#L140)는 클릭을 따로 받습니다. `closest('button')`이 클릭한 곳에서 가장 가까운 버튼을 찾고 `container.contains(button)`이 그 버튼이 현재 상자 안에 있는지 확인합니다. 빈 곳을 클릭하면 아무 값도 전달하지 않습니다.

`bindFilter`는 초기화할 때 각 상자에 한 번씩만 연결합니다. [renderFilters()](./js/app.js#L200)는 버튼만 교체하고 이벤트를 다시 등록하지 않습니다. 필터 안에 초점이 있었다면 교체 후에도 선택한 버튼으로 초점을 돌려줍니다.

### 2. 선택값은 저장하고 결과는 계산하기

[상태 객체](./js/app.js#L89)에 원본 데이터와 사용자 선택을 모읍니다. 결과 배열과 카드 수까지 별도로 저장하면, 한쪽만 바뀌어 버튼은 Python인데 카드 수는 전체로 표시될 수 있습니다.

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

[언어 선택 처리](./js/app.js#L288)

```js
bindFilter($('#repoFilters'), value => {
  if (state.language === value) return;
  state.language = value;
  renderRepos();
});
```

**예: ‘전체’에서 ‘Python’으로 전환할 때** [bindFilter()](./js/app.js#L192)가 등록한 클릭 함수가 버튼의 값 `Python`을 `onSelect`에 넘깁니다. 위 코드에서 `state.language`가 바뀌고 `renderRepos()`가 선택 표시, 목록, 개수를 함께 갱신합니다. 이미 받은 데이터로 그리므로 서버에 다시 요청하지 않습니다.

#### 상태별 화면 갱신 규칙

**렌더링**은 기억한 값을 화면에 표시하는 일입니다. 어떤 값이 바뀌었는지에 따라 필요한 부분만 다시 그립니다.

| 바뀐 상태 | 호출하는 함수 | 다시 그리는 범위 |
| --- | --- | --- |
| `state.theme` | [renderTheme()](./js/app.js#L111) | 페이지의 테마 속성과 테마 버튼의 선택 표시·설명 |
| `state.menuOpen` | [renderMenu()](./js/app.js#L141) | 메뉴 열림 표시와 메뉴 버튼의 상태·설명 |
| `state.work` | [renderWorks()](./js/app.js#L220) | 작업 분야 버튼과 아카이브 카드 |
| `state.language` 또는 `state.repos` | [renderRepos()](./js/app.js#L261) | GitHub 언어 버튼, 개수 또는 빈 목록 안내, 저장소 카드 |

**같은 ‘Python’인데 다시 그릴 때와 그리지 않을 때**

- **버튼을 또 누르면** `state.language === value`이므로 바로 끝납니다. 표시할 데이터가 그대로라 카드도 교체하지 않습니다.
- **새 목록이 도착하면** 선택이 Python 그대로여도 저장소가 추가되거나 사라졌을 수 있습니다. 따라서 `renderRepos()`를 다시 호출합니다. Python 항목이 하나도 남지 않으면 먼저 ‘전체’로 바꿉니다.

이 사이트에서는 객체의 값만 바꾼다고 화면이 자동으로 바뀌지 않습니다. 어떤 렌더 함수를 언제 부를지 직접 정한다는 점을 React의 상태 기반 렌더링과 비교해 볼 수 있습니다.

### 3. 같은 결과 배열로 개수와 카드 그리기

[언어 목록과 필터 결과](./js/app.js#L261)

```js
const { repos, language } = state;
// 전체 목록에서 언어 버튼을 만들기 때문에 필터를 바꿔도 다른 언어를 다시 선택할 수 있습니다.
const languages = ['전체', ...new Set(repos.map(repo => repo.language || '기타'))];
renderFilters($('#repoFilters'), languages, language);

// 원본은 유지하고, 선택에 맞는 항목만 추려서 개수와 카드 생성에 함께 사용합니다.
const visibleRepos = repos.filter(repo => (
  language === '전체' || (repo.language || '기타') === language
));
$('#status').textContent = visibleRepos.length
  ? `${visibleRepos.length}개 프로젝트`
  : '표시할 프로젝트가 없습니다';
```

**캡처 당시 17개가 카드 한 장으로 바뀌는 과정**

1. **언어 버튼 만들기:** `repos.map()`으로 17개 저장소의 대표 언어를 읽습니다. 빈 값은 ‘기타’로 묶고 `Set`으로 중복을 제거합니다. 버튼은 전체 목록에서 만들기 때문에 Python만 골라도 다른 언어 버튼은 남습니다.
2. **표시 대상 고르기:** `repos.filter()`가 Python 저장소 한 개를 담은 새 배열을 반환합니다. 원본 17개는 그대로여서 ‘전체’를 누르면 다시 볼 수 있습니다.
3. **개수와 카드 만들기:** `visibleRepos.length`로 ‘1개 프로젝트’를 표시합니다. 아래의 `visibleRepos.map()`은 같은 배열에서 `suseoro`의 제목, 설명, 언어, 별 개수와 링크를 담은 `article` 한 개를 만듭니다.

[저장소 객체를 카드로 변환하는 부분](./js/app.js#L276)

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

객체 구조분해에서 `language: repositoryLanguage`로 이름을 바꿔 **카드의 언어**와 **사용자가 선택한 언어**를 구분합니다. 화살표 함수와 템플릿 리터럴로 만든 카드 문자열들을 `join('')`으로 연결한 뒤 한 번에 반영합니다. 외부 문자열은 [escapeHTML](./js/app.js#L10)로 처리하고, [저장소 링크](./js/app.js#L248)는 GitHub HTTPS 주소가 아니거나 사용자 정보가 포함된 경우 프로필 주소로 대체합니다.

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

`Array.from(text)`로 나눈 글자를 70ms 간격으로 하나씩 옮깁니다. 아직 표시하지 않은 글자는 [visibility: hidden](./styles.css#L422)으로 공간을 유지해 아래 소개 문구와 버튼이 밀리지 않습니다. 마지막에는 원래의 줄바꿈까지 복원합니다.

스크린 리더에는 타이핑 중에도 전체 제목을 `aria-label`로 제공합니다. `prefers-reduced-motion: reduce`가 켜져 있거나 JavaScript를 실행하지 못하면 원래 제목이 처음부터 보입니다.

## 문의 폼 검증과 전송

이름·이메일·문의 내용은 모두 필수입니다. [입력란과 오류 문구](./index.html#L187)는 `label`의 `for`와 입력란의 `id`, `aria-describedby`와 오류 문구의 `id`로 각각 연결했습니다.

![이름과 문의 내용은 비어 있고 이메일에는 name@가 입력되어 세 필드 아래에 각각 오류가 표시된 문의 폼](./docs/images/contact-validation.png)

*이름과 문의 내용을 비워 두고 이메일에 `name@`를 입력한 뒤 제출한 화면입니다. 이 단계에서는 네트워크 요청이 발생하지 않습니다.*

### 코드 리뷰: 입력 오류를 한 번에 보여 주는 이유

[validate](./js/app.js#L349)는 앞뒤 공백을 제거한 값과 이메일 형식을 검사합니다. 각 입력란의 `input` 이벤트는 [forEach로 한 번씩 연결](./js/app.js#L368)합니다.

**예: 이름과 문의 내용을 비워 두고 이메일을 `name@`로 제출한 뒤 고치면 어떻게 될까요?**

| 조작 | 각 입력란 아래의 오류 | 폼 아래의 전체 안내 |
| --- | --- | --- |
| ‘문의 보내기’ 클릭 | 세 칸을 모두 검사합니다. 이름과 문의 내용에는 필수 입력 오류, 이메일에는 형식 오류가 뜹니다. | ‘입력 내용을 확인하세요.’가 뜨고 첫 오류인 이름 칸으로 초점이 이동합니다. 전송하지 않습니다. |
| 이메일을 `name@example.com`으로 수정 | 이메일 오류만 사라지고 `aria-invalid`가 `false`로 바뀝니다. 다른 두 칸의 오류는 남습니다. | 다시 입력하는 순간 이전 제출 안내가 지워집니다. |
| 이름과 문의 내용도 입력 | 각 칸의 값이 유효해질 때 그 칸의 오류가 사라집니다. | 입력만으로는 접수되지 않습니다. 다시 제출하고 서버가 접수를 확인한 뒤에만 입력값을 비웁니다. |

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

[제출 처리](./js/app.js#L375)에서는 `event.preventDefault()`로 기본 페이지 이동을 막고 다음 검사를 실행합니다.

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

[전송 요청과 접수 확인](./js/app.js#L394)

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
- **실패 또는 시간 초과**: 작성한 내용을 지우지 않습니다. 429는 잠시 후 다시 보내도록 안내하고, 그 밖의 오류는 재시도나 이메일 문의를 안내합니다. [finally](./js/app.js#L412)에서 버튼과 입력란을 다시 활성화합니다.

<details>
<summary>접수 성공 화면과 실제 메일 수신 확인 방법</summary>

![Formspree의 성공 응답을 재현한 결과. 입력란이 비워지고 문의가 접수되었습니다라는 문구가 나타난다.](./docs/images/contact-success.png)

이 화면은 추가 이메일을 발송하지 않도록 성공 응답을 **모의**해 촬영했습니다. 서버 접수와 실제 메일 도착은 다릅니다. 배포본에서는 별도로 테스트 문의 한 건을 제출해 HTTP 200, Formspree 제출 내역, 수신함 도착까지 확인했습니다. 운영자는 [수신처 관리 안내](./docs/LEARNING.md#formspree-수신처-설정)에서 확인 절차를 볼 수 있습니다.

</details>

## 코드 리뷰 요약

| 검토한 상황 | 현재 구현의 장점 | 남는 한계와 관리 방법 |
| --- | --- | --- |
| GitHub 응답이 느리거나 중간 페이지가 실패할 때 | 일부 응답을 완성된 목록으로 보여 주지 않고, 기존 카드를 계속 탐색할 수 있습니다. | 스냅샷은 자동으로 최신화되지 않습니다. 저장소 공개 범위가 바뀌면 [저장된 목록](./js/app.js#L21)도 점검합니다. |
| 사용자가 언어 필터를 반복해서 누를 때 | 이벤트 위임과 동일 값 검사로 중복 처리를 줄이고, 현재 필터와 카드 수가 일치합니다. | 다른 언어를 고르면 버튼을 다시 만듭니다. 그래서 [초점 복원](./js/app.js#L200)과 [키보드 검사](./tests/portfolio-qa.cjs#L349)를 함께 유지합니다. |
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
