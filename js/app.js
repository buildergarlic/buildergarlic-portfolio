/*
 * BuilderGarlic 포트폴리오 — 외부 라이브러리 없는 JavaScript
 * 핵심 흐름: 사용자 이벤트 → state 변경 → render 함수 → DOM 업데이트
 * 예: 언어 버튼 클릭 → bindFilter의 onSelect → state.language 변경 → renderRepos()로 버튼·개수·카드 갱신
 */

// 1. DOM 선택 도우미와 외부 데이터의 HTML 문자 처리
const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[character]));

const GITHUB_USER = 'buildergarlic';
const GITHUB_PROFILE = `https://github.com/${GITHUB_USER}`;
// 공개 프로젝트 스냅샷: API가 느리거나 차단되어도 즉시 표시합니다.
const PROJECT_SNAPSHOT = [
  ["sangmung_ani_project",null,0,"상멍이 애니메이션 영상 모음"],
  ["swa-rocket-project",null,0,null],
  ["my-quiz-game",null,0,null],
  ["policy-effect-analytics-agent","Python",0,null],
  ["suseoro","Python",2,"학교도서관 사서를 위한 수서 자동화 프로그램"],
  ["ginuni","TypeScript",2,"화면해설 작가를 위한 타임스탬프가 찍힌 대본 자동 생성 프로그램"],
  ["synopsis-to-scenario","Python",0,"시놉시스 → 장편 영화 시나리오 전환 멀티 에이전트 워크플로우 엔진 (Claude Code)"],
  ["opendataloader-pdf","Java",0,"PDF Parser for AI-ready data. Automate PDF accessibility. Open-source."],
  ["stock_invest_game","JavaScript",0,null],
  ["nadia-shoe-game","TypeScript",0,null],
  ["devtime","TypeScript",0,"개발 시간 추적 앱"],
  ["whisper.cpp","C++",0,"Port of OpenAI's Whisper model in C/C++"],
  ["WebCrawler","Python",0,"Web crawlers using Python"],
  ["movie_app_2019","JavaScript",0,"React JS Fundamentals Course (2019 Update!)"],
  ["lec_board-app","JavaScript",0,"리액트를 이용한 게시판 제작 프로젝트"],
  ["lecture_javascript","HTML",0,null],
].map(([name, language, stargazers_count, description]) => ({
  name, language, stargazers_count, description, html_url: GITHUB_PROFILE + '/' + name
}));

// 실습 및 제출 저장소는 이름이 바뀌어도 제외합니다.
const EXCLUDED_IDS = new Set([1489896150, 1451139772, 1449651630, 1286878620]);
const isPublicProject = repo => repo && Number.isSafeInteger(repo.id) && repo.id > 0 &&
  typeof repo.name === 'string' && repo.name.trim() && !repo.private &&
  (!repo.visibility || repo.visibility === 'public') && !EXCLUDED_IDS.has(repo.id) &&
  !/codyssey|코디세이/i.test([repo.name, repo.description, ...(repo.topics || [])].join(' '));
const API_TIMEOUT_MS = 12000;
const THEME_STORAGE_KEY = 'buildergarlic-portfolio:theme';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');

// 2. 포트폴리오 데이터: [기간, 제목, 설명], [분류, 기간, 제목, 설명]
// 2026년 12월 강사 이력서와 이전 경력 자료를 바탕으로 정리했습니다.
const career = [
  ['2008–2019', '도서출판 빛', '편집디자인 및 단행본 30여 종 제작'],
  ['2022–2023', '진해마을라디오', '라디오 작은도서관·라디오 시네마 연출 및 작가'],
  ['2023–2024', '창원충무도시재생지원센터', '마을잡지 및 결과보고서 편집디자인'],
  ['2024–현재', '오후7시북스 · 경남시청자미디어센터', '출판 및 미디어교육 활동'],
  ['2025–현재', '숲속책마실작은도서관', '관장 및 독서·미디어 프로그램 기획'],
  ['2026–현재', 'AX4U · 새미래행복교육', '기업 AX 컨설팅 및 AI·SW 교육'],
  ['2027 예정', '경남테크노파크', 'AI 에이전트 업무자동화 교육 2회, 총 28시간 예정']
];

const works = [
  ['출판', '2008–2019', '단행본 제작', '도서출판 빛에서 편집디자인 및 제작'],
  ['미디어', '2022–2023', '진해마을라디오', '라디오 작은도서관·라디오 시네마 연출 및 작가'],
  ['출판', '2023–2024', '마을잡지 찐해지네', '지역 기록과 편집디자인'],
  ['미디어', '2023', '순간 화원', '경남영화아카데미 수료작 연출부 스크립터'],
  ['교육', '2023–2024', '웅천중학교 영상 제작', '마을배움터 및 자유학기 교육'],
  ['출판', '2024–2025', '학생 그림책 출판', '특수학교 학생 그림책 및 지구대탈출 편집·출판'],
  ['미디어', '2025', '화면해설 작가 양성', '심화 과정 보조강사 27시간'],
  ['미디어', '2025', '도전! 나도 리포터', 'tbn 시민기자 양성교육 보조강사'],
  ['교육', '2026.03', '전국 기적의도서관 직원 교육', '직원 20명 대상 3시간'],
  ['교육', '2026.05', '교원 직무연수', 'AI를 활용한 글쓰기와 출판하기'],
  ['교육', '2026.08–09', '김해기적의도서관', '관계자 역량강화 및 가족 AI 그림책 교육'],
  ['AX', '2026.10–11', '영남육가공', '업무자동화·바이브코딩 17세션'],
  ['교육', '2026', '경남SW미래채움', '초등 AI·SW 찾아가는 수업'],
  ['교육', '2026.10', '월드비전', '중학생 진로·AI 특강'],
  ['교육', '2026.11', '김해 이작초등학교', '그림책 및 디지털 플립북 제작'],
  ['창업', '2026', '고비비 IP', '경남콘텐츠코리아랩 아이디어 공모 과제 선정'],
  ['창업', '2026', '동네인쇄픽업', 'AI 시안과 지역 인쇄소를 연결하는 사업 기획'],
  ['창업', '2026.12', '경남콘텐츠페어', '상멍이 캐릭터 굿즈 및 그림책 전시 기획 · 참가 확정 자료 기준']
];

// 3. 상태를 한곳에서 관리해 선택 표시, 카드 수, 목록이 같은 데이터를 기준으로 갱신되게 합니다.
// 상태별 갱신 범위: theme → renderTheme(), menuOpen → renderMenu(), work → renderWorks(), language 또는 repos → renderRepos()
// 같은 필터를 다시 누르면 갱신을 건너뛰고, 새 목록이 도착하면 언어가 같아도 카드를 다시 그립니다.
const state = {
  theme: systemTheme.matches ? 'dark' : 'light',
  followsSystemTheme: true,
  menuOpen: false,
  work: '전체',
  language: '전체',
  repos: PROJECT_SNAPSHOT,
  form: {}
};

// 초기 로드: 시스템 테마로 시작하되 저장된 선택이 light 또는 dark일 때만 시스템 추적을 끕니다.
try {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    state.theme = savedTheme;
    state.followsSystemTheme = false;
  }
} catch {
  // 저장된 설정을 읽을 수 없으면 위에서 정한 시스템 테마를 사용합니다.
}

// 4. 테마: click → theme 변경 → data-theme와 버튼 설명 변경
const renderTheme = () => {
  const isDark = state.theme === 'dark';
  document.documentElement.dataset.theme = state.theme;
  $('#theme').setAttribute('aria-pressed', String(isDark));
  $('#theme').setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

// 자동 전환: 직접 고른 테마가 없을 때만 시스템 변경을 반영하고, 자동 감지 값은 저장하지 않습니다.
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
renderTheme();

// 5. 모바일 메뉴: 상태와 aria-expanded를 함께 갱신합니다.
const menu = $('#menu');
const links = $('#links');
const renderMenu = () => {
  links.classList.toggle('active', state.menuOpen);
  menu.setAttribute('aria-expanded', String(state.menuOpen));
  menu.setAttribute('aria-label', state.menuOpen ? '메뉴 닫기' : '메뉴 열기');
};
const closeMenu = () => {
  state.menuOpen = false;
  renderMenu();
};

menu.addEventListener('click', () => {
  state.menuOpen = !state.menuOpen;
  renderMenu();
});
$$('#links a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && state.menuOpen) {
    closeMenu();
    menu.focus();
  }
});
matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);
renderMenu();

// 6. 스크롤: 60px부터 헤더 배경, 300px부터 맨 위 버튼을 표시합니다.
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
scrollUI();

// 7. 배열 구조분해 + map + 템플릿 리터럴로 경력을 HTML로 변환합니다.
$('#timeline').innerHTML = career.map(([period, title, description]) => `
  <article class="timeline-item">
    <span>${escapeHTML(period)}</span>
    <strong>${escapeHTML(title)}</strong>
    <p>${escapeHTML(description)}</p>
  </article>
`).join('');

// 교체되는 버튼 대신 고정된 #workFilters(작업 분야)와 #repoFilters(저장소 언어)에 클릭을 위임합니다.
// 렌더 함수 밖에서 필터 그룹마다 한 번만 등록해 리스너 중복 실행을 막습니다.
const bindFilter = (container, onSelect) => {
  container.addEventListener('click', event => {
    // 버튼 안쪽을 눌러도 해당 그룹의 버튼만 찾고, 버튼 사이의 빈 공간은 무시합니다.
    const button = event.target.closest('button');
    if (button && container.contains(button)) onSelect(button.value);
  });
};

const renderFilters = (container, values, selected) => {
  const restoreFocus = container.contains(document.activeElement);
  container.replaceChildren();

  values.forEach(value => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = value;
    button.setAttribute('aria-pressed', String(value === selected));
    button.value = value;
    container.append(button);

    // 재렌더링으로 기존 버튼이 제거되어도 키보드 초점을 유지합니다.
    if (restoreFocus && value === selected) {
      button.focus({ preventScroll: true });
    }
  });
};

// 8. 분야 필터: click → work 변경 → filter로 추림 → map으로 카드 생성
const renderWorks = () => {
  const visibleWorks = works.filter(([category]) => (
    state.work === '전체' || category === state.work
  ));

  $('#works').innerHTML = visibleWorks.map(([category, period, title, description]) => `
    <article>
      <p class="eyebrow">${escapeHTML(category)} / ${escapeHTML(period)}</p>
      <h3>${escapeHTML(title)}</h3>
      <p>${escapeHTML(description)}</p>
    </article>
  `).join('');

  renderFilters(
    $('#workFilters'),
    ['전체', ...new Set(works.map(([category]) => category))],
    state.work
  );
};
bindFilter($('#workFilters'), value => {
  if (state.work === value) return;
  state.work = value;
  renderWorks();
});
renderWorks();

// 잘못된 링크 한 개 때문에 전체 카드 목록이 실패하지 않게 합니다.
// GitHub HTTPS 주소만 허용하며, 그 밖의 값은 본인 프로필로 연결합니다.
const getSafeRepositoryURL = value => {
  try {
    const url = new URL(value);
    if (url.origin === 'https://github.com' && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    // URL이 누락되거나 잘못된 경우 아래 기본 주소를 반환합니다.
  }
  return GITHUB_PROFILE;
};

// 9. 필터 결과를 state에 따로 저장하지 않고 같은 배열에서 개수와 카드를 계산합니다.
const renderRepos = () => {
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

  // 저장소 하나를 카드 하나로 바꾸고 join으로 합쳐 목록을 한 번에 교체합니다.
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
};

bindFilter($('#repoFilters'), value => {
  if (state.language === value) return;
  state.language = value;
  renderRepos();
});

// 필터로 개수가 바뀌어도 로딩·오류 안내는 다음 요청 결과까지 유지합니다.
const repoNotice = $('#repoNotice');
const retryRepos = $('#retryRepos');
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

retryRepos.addEventListener('click', refreshRepos);
renderRepos();
refreshRepos();

// 10. 문의: 입력 검증 → Formspree 접수 확인 → 성공한 경우에만 초기화합니다.
const contactForm = $('.contact-form');
const sendButton = contactForm.querySelector('.form-submit');
const formStatus = $('#formStatus');
contactForm.noValidate = true;
const fields = ['name', 'email', 'message'];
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

fields.forEach(id => {
  $(`#${id}`).addEventListener('input', () => {
    validate(id);
    formStatus.textContent = '';
  });
});

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (sendButton.disabled) return;
  // map으로 모든 필드를 먼저 검사합니다. 첫 실패에서 검사를 중단하지 않습니다.
  const isValid = fields.map(validate).every(Boolean);
  formStatus.dataset.error = String(!isValid);
  if (!isValid) {
    formStatus.textContent = '입력 내용을 확인하세요.';
    const firstInvalidField = fields.find(id => state.form[id]);
    $(`#${firstInvalidField}`).focus();
    return;
  }

  const data = Object.fromEntries(fields.map(id => [id, $(`#${id}`).value.trim()]));
  sendButton.disabled = true;
  fields.forEach(id => { $(`#${id}`).readOnly = true; });
  formStatus.textContent = '문의를 보내는 중입니다…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_TIMEOUT_MS);
  try {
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
  } catch {
    formStatus.dataset.error = 'true';
    formStatus.textContent = '접수를 확인하지 못했습니다. 다시 시도하거나 이메일로 문의해 주세요.';
  } finally {
    clearTimeout(timeout);
    fields.forEach(id => { $(`#${id}`).readOnly = false; });
    sendButton.disabled = false;
  }
});

// 11. 화면에 들어온 제목에 한 번만 등장 효과를 적용하고 관찰을 끝냅니다.
// 모션 감소 설정이나 IntersectionObserver 미지원 시에도 내용은 그대로 보입니다.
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

// 12. 자주 묻는 질문: 질문마다 바로 보낼 수 있는 링크를 복사합니다.
// 그 주소로 들어오면 해당 질문을 펼치고 잠깐 강조합니다.
const faqSection = $('#faq');
if (faqSection) {
  const faqStatus = faqSection.querySelector('.faq-note');
  let highlightTimer = null;

  const faqUrl = anchor => `${location.origin}${location.pathname}#${anchor}`;

  const openFaqFromHash = () => {
    const id = decodeURIComponent(location.hash.replace(/^#/, ''));
    const item = id ? document.getElementById(id) : null;
    if (!item || !item.classList.contains('faq-item')) return;
    const details = item.querySelector('details');
    if (details) details.open = true;
    item.classList.add('is-highlighted');
    item.scrollIntoView({ block: 'center', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    window.clearTimeout(highlightTimer);
    highlightTimer = window.setTimeout(() => item.classList.remove('is-highlighted'), 2600);
  };

  // 클립보드가 거부되는 환경에서도 버튼 한 번으로 복사되도록 대체 경로를 둡니다.
  const copyFaqText = async text => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const field = document.createElement('textarea');
      field.className = 'faq-copy-field';
      field.value = text;
      field.setAttribute('readonly', '');
      document.body.append(field);
      field.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      field.remove();
      return copied;
    }
  };

  faqSection.querySelectorAll('.faq-copy').forEach(button => {
    button.addEventListener('click', async () => {
      const item = button.closest('.faq-item');
      const details = item && item.querySelector('details');
      if (details) details.open = true;
      const url = faqUrl(button.dataset.anchor);
      const copied = await copyFaqText(url);
      button.textContent = copied ? '복사됨!' : '주소를 복사하세요';
      button.classList.toggle('is-copied', copied);
      faqStatus.textContent = copied
        ? `링크를 복사했습니다: ${url}`
        : `복사가 막혔습니다. 주소창의 주소를 복사해 주세요: ${url}`;
      window.setTimeout(() => {
        button.textContent = '링크 복사';
        button.classList.remove('is-copied');
      }, 2200);
    });
  });

  window.addEventListener('hashchange', openFaqFromHash);
  openFaqFromHash();
}
