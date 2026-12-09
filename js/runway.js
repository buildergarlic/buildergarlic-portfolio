/*
 * 작품 런웨이: 버튼 / 키보드 / 스와이프 → 선택 상태 → 책 위치와 설명 렌더링.
 * Three.js 없이 CSS perspective와 transform만 사용합니다.
 * 자동 재생은 방문자가 직접 켜며, reduced-motion 환경에서는 기본 정지합니다.
 */
(() => {
  const select = selector => document.querySelector(selector);
  const runway = select('.runway');
  if (!runway) return;

  const collection = [
    { theme: 'ax', edition: '01', year: '2026', cover: 'AX<br>FOR<br>YOU.', subtitle: '일의 다음 장을 열다', mark: '↗', spine: 'AX4U · AI TRANSFORMATION', category: 'AX · EDUCATION', title: 'AI를 현장의 언어로.', description: 'AX4U — 기업의 일하는 방식을 바꾸는 교육과 도구.' },
    { theme: 'publishing', edition: '02', year: '2024—', cover: '오후<br>7시의<br>이야기.', subtitle: '책 한 권의 가능성', mark: '7', spine: '오후7시북스 · PUBLISHING', category: 'PUBLISHING · STORYTELLING', title: '이야기가 책이 되는 시간.', description: '오후7시북스 — 기획과 편집, 학생 그림책부터 실물 출판까지.' },
    { theme: 'radio', edition: '03', year: '2022—23', cover: '마을의<br>목소리를<br>켜다.', subtitle: '진해마을라디오', mark: '∿∿', spine: '진해마을라디오 · LOCAL VOICES', category: 'MEDIA · LOCAL CULTURE', title: '지역의 이야기에 귀 기울이다.', description: '라디오 작은도서관 · 라디오 시네마 — 연출과 작가로 남긴 기록.' },
    { theme: 'education', edition: '04', year: '2026', cover: 'LEARN.<br>MAKE.<br>SHARE.', subtitle: '작은 교실, 새로운 도구', mark: '✳', spine: 'AI · SW EDUCATION', category: 'AI · SW EDUCATION', title: '배운 것이 나의 것이 되도록.', description: '학교와 도서관에서 만나는 AI·SW, 미디어와 그림책 교육.' },
    { theme: 'print', edition: '05', year: '2026', cover: '동네에서<br>만들고,<br>만나다.', subtitle: '동네인쇄픽업 · 사업 기획', mark: '↳', spine: '동네인쇄픽업 · LOCAL BUSINESS', category: 'LOCAL · ENTREPRENEURSHIP', title: '동네의 문제를 새로운 방식으로.', description: 'AI 시안과 지역 인쇄소를 연결하는 동네인쇄픽업 사업 기획.' },
    { theme: 'code', edition: '06', year: '2026', cover: 'MAKE<br>IT<br>WORK.', subtitle: '코드로 배우는 실험실', mark: '</>', spine: 'BUILDERGARLIC · OPEN LAB', category: 'CODE · EXPERIMENT', title: '생각을 작동하는 코드로.', description: 'Python 퀴즈와 미니 NPU 시뮬레이터 — 실행하며 쌓아가는 개발 기록.' }
  ];

  const runwayState = { index: 0, playing: false };
  let intervalId = null;
  let pointerStart = null;
  let suppressNextClick = false;
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const bookContainer = select('#runway-books');
  const pagination = select('#runway-pagination');

  // HTML은 이 파일에 직접 작성한 신뢰 가능한 표지 데이터만 사용합니다.
  bookContainer.innerHTML = collection.map(({theme, edition, year, cover, subtitle, mark, spine}, index) => `
    <button class="runway-book cover-${theme}" type="button" data-index="${index}" aria-label="${spine} 프로젝트 보기">
      <span class="book-body" aria-hidden="true">
        <span class="book-spine">${spine}</span><span class="book-pages"></span><span class="book-top"></span>
        <span class="book-front"><span class="book-edition"><span>BUILDERGARLIC</span><span>VOL. ${edition}</span></span><span class="book-title">${cover}</span><span class="book-subtitle">${subtitle}</span><span class="book-mark">${mark === '</>' ? '&lt;/&gt;' : mark}</span><span class="book-footer"><span>SELECTED WORK</span><span>${year}</span></span></span>
      </span>
    </button>
  `).join('');

  const categoryLabels = ['AX', 'BOOKS', 'MEDIA', 'LEARN', 'LOCAL', 'CODE'];
  const archiveCategories = ['AX', '출판', '미디어', '교육', '창업', null];
  collection.forEach(({spine}, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.textContent = categoryLabels[index];
    dot.setAttribute('aria-label', `${index + 1}번 ${spine} 선택`);
    dot.addEventListener('click', () => choose(index, true));
    pagination.append(dot);
  });

  const books = [...bookContainer.querySelectorAll('.runway-book')];
  const dots = [...pagination.querySelectorAll('button')];

  const renderRunway = () => {
    const { index, playing } = runwayState;
    const current = collection[index];
    books.forEach((book, bookIndex) => {
      const slot = (bookIndex - index + collection.length) % collection.length;
      book.dataset.slot = String(slot);
      book.tabIndex = slot === 0 ? 0 : -1;
      book.setAttribute('aria-pressed', String(slot === 0));
      book.setAttribute('aria-hidden', 'false');
    });
    dots.forEach((dot, dotIndex) => dot.setAttribute('aria-pressed', String(dotIndex === index)));
    select('#runway-number').textContent = `${String(index + 1).padStart(2, '0')} / ${String(collection.length).padStart(2, '0')}`;
    select('#runway-category').textContent = current.category;
    select('#runway-title').textContent = current.title;
    select('#runway-description').textContent = current.description;
    select('#runway-link').href = current.theme === 'code' ? '#projects' : '#work';
    select('#runway-play').textContent = playing ? 'Ⅱ' : '▷';
    select('#runway-play').setAttribute('aria-label', playing ? '자동 재생 일시 정지' : '자동 재생 시작');
    select('#runway-play').setAttribute('aria-pressed', String(playing));
  };

  const stopPlayback = () => {
    clearInterval(intervalId);
    intervalId = null;
    runwayState.playing = false;
    renderRunway();
  };

  function choose(index, userInitiated = false) {
    if (userInitiated) stopPlayback();
    runwayState.index = (index + collection.length) % collection.length;
    renderRunway();
  }

  books.forEach((book, index) => book.addEventListener('click', () => choose(index, true)));
  select('#runway-link').addEventListener('click', () => {
    const category = archiveCategories[runwayState.index];
    if (category) {
      [...document.querySelectorAll('#workFilters button')].find(button => button.textContent === category)?.click();
    }
  });
  select('#runway-prev').addEventListener('click', () => choose(runwayState.index - 1, true));
  select('#runway-next').addEventListener('click', () => choose(runwayState.index + 1, true));
  select('#runway-play').addEventListener('click', () => {
    if (runwayState.playing) {
      stopPlayback();
      return;
    }
    runwayState.playing = true;
    intervalId = setInterval(() => choose(runwayState.index + 1), 4500);
    renderRunway();
  });

  runway.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      choose(runwayState.index + (event.key === 'ArrowRight' ? 1 : -1), true);
    }
  });

  const stage = select('#runway-stage');
  stage.addEventListener('pointerdown', event => {
    suppressNextClick = false;
    pointerStart = { x: event.clientX, y: event.clientY };
  });
  stage.addEventListener('pointerup', event => {
    if (!pointerStart) return;
    const distanceX = event.clientX - pointerStart.x;
    const distanceY = event.clientY - pointerStart.y;
    if (Math.abs(distanceX) > 45 && Math.abs(distanceX) > Math.abs(distanceY)) {
      suppressNextClick = true;
      choose(runwayState.index + (distanceX < 0 ? 1 : -1), true);
    }
    pointerStart = null;
  });
  stage.addEventListener('pointercancel', () => { pointerStart = null; });
  // 스와이프 직후 브라우저가 보내는 click이 방금 선택을 덮어쓰지 않게 합니다.
  stage.addEventListener('click', event => {
    if (suppressNextClick) {
      event.preventDefault();
      event.stopPropagation();
      suppressNextClick = false;
    }
  }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopPlayback(); });
  motionPreference.addEventListener('change', () => { if (motionPreference.matches) stopPlayback(); });
  renderRunway();
})();
