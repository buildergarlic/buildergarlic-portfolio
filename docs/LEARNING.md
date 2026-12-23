# 포트폴리오 관리

작품 정보와 외부 링크는 `js/app.js`에서 수정합니다. 소개와 연락처는 `index.html`, 색상과 배치는 [styles.css](../styles.css)에 있습니다. 책 표지의 움직임은 `js/runway.js`가 담당합니다.

공개 저장소 목록은 `js/app.js`의 `PROJECT_SNAPSHOT`으로 즉시 표시한 뒤 GitHub에서 갱신합니다. API 제한이나 네트워크 오류가 발생하면 기존 카드와 필터를 유지하고 오류 안내와 재시도 버튼을 표시합니다. 공개 범위가 바뀌면 스냅샷도 갱신하세요. 실습용 저장소는 `EXCLUDED_IDS`와 이름·설명·토픽으로 제외합니다.

변경 전후를 비교할 때는 `docs/images/`의 데스크톱, 모바일, 다크 모드 화면을 참고하세요.

## Formspree 수신처 설정

1. [포트폴리오 문의 폼 만들기](https://formspree.io/claim?name=Portfolio+Contact&project=BuilderGarlic&field.name=text,required&field.email=email,required&field.message=text,required&action.email=buildergarlic%40gmail.com)에서 로그인하고 수신 이메일을 인증합니다. 이미 만든 폼이 있으면 대시보드에서 해당 폼을 엽니다.
2. [index.html](../index.html)의 `form.contact-form`에서 `action`을 발급받은 `https://formspree.io/f/…` 주소로 변경합니다. 비밀번호나 비공개 API 키는 넣지 않습니다.
3. ‘문의 보내기’로 테스트한 뒤 Formspree 제출 내역과 수신함을 모두 확인합니다. 접수 메시지는 서버가 요청을 수락했다는 뜻이지, 이메일 도착을 보장하지는 않습니다.

[js/app.js](../js/app.js)는 Formspree에 이름·이메일·메시지를 POST로 보냅니다. 요청 중에는 중복 제출을 차단하고, 서버에서 접수를 확인한 경우에만 입력값을 지웁니다. 요청 제한, 통신 오류, 시간 초과 시 입력값을 유지합니다. [브라우저 테스트](../tests/portfolio-qa.cjs)는 실제 메일을 발송하지 않고 응답을 모의합니다.
