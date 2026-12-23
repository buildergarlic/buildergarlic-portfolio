/* Development-only browser QA. Playwright is never loaded by index.html. */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const http = require('node:http');

const ROOT = path.resolve(__dirname, '..');
const BASE_URL = 'http://127.0.0.1:8765/';
const API = 'https://api.github.com/users/buildergarlic/repos**';
const FORM = 'https://formspree.io/f/*';
const fixture = [
  { id: 1332710961, name: 'reading-shelf', description: '읽은 책을 정리하는 도구', language: 'Python', html_url: 'https://github.com/buildergarlic/reading-shelf', stargazers_count: 2 },
  { id: 2500000001, name: 'portfolio', description: 'Vanilla JavaScript portfolio', language: 'JavaScript', html_url: 'https://github.com/buildergarlic/portfolio', stargazers_count: 1 },
  { id: 1338764197, name: 'notes', description: null, language: null, html_url: 'https://github.com/buildergarlic/notes', stargazers_count: 0 },
  { id: -1, name: 'invalid-placeholder' },
  { id: 2500000002, name: 'private-test', private: true },
  { id: 2500000003, name: 'new-codyssey-test' },
  { id: 2500000004, name: 'test', topics: ['codyssey'] },
  { id: 2500000005, name: 'training', description: '코디세이' },
  ...[1489896150, 1451139772, 1449651630, 1286878620].map(id => ({ id, name: 'renamed-' + id }))
];
const results = [];
const runtimeErrors = [];
let browser;
let server;

// The same process serves the site, avoiding cross-session localhost isolation.
const startServer = async () => {
  const siteRoot = ROOT;
  const mimeTypes = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png' };
  server = http.createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, BASE_URL).pathname);
      const target = path.resolve(siteRoot, '.' + (pathname === '/' ? '/index.html' : pathname));
      if (!target.startsWith(siteRoot + path.sep)) { response.writeHead(403); response.end(); return; }
      const contents = await fs.readFile(target);
      response.writeHead(200, { 'Content-Type': mimeTypes[path.extname(target)] || 'application/octet-stream' });
      response.end(contents);
    } catch { response.writeHead(404); response.end(); }
  });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(8765, '127.0.0.1', resolve); });
};

const test = async (name, operation) => {
  const started = Date.now();
  try {
    const details = await operation();
    results.push({ name, status: 'PASS', milliseconds: Date.now() - started, details: details || null });
  } catch (error) {
    results.push({ name, status: 'FAIL', milliseconds: Date.now() - started, error: error.message });
  }
  process.stdout.write(`${results.at(-1).status} ${name}\n`);
};

const boot = async ({ width = 1440, height = 960, motion = 'reduce', colorScheme = 'light', responder } = {}) => {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion, colorScheme });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  page.on('pageerror', error => runtimeErrors.push({ url: page.url(), message: error.message }));
  await page.route(API, responder || (route => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(fixture) })));
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  return { context, page };
};

const waitForRepos = async page => {
  await page.waitForFunction(() => document.querySelector('#repos').getAttribute('aria-busy') === 'false');
};

const checkResponsive = async width => {
  const { context, page } = await boot({ width, height: width === 1440 ? 960 : 900 });
  try {
    await waitForRepos(page);
    const dimensions = await page.evaluate(() => ({
      viewport: innerWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth
    }));
    assert.ok(dimensions.document <= dimensions.viewport + 1, `document overflow: ${JSON.stringify(dimensions)}`);
    assert.ok(dimensions.body <= dimensions.viewport + 1, `body overflow: ${JSON.stringify(dimensions)}`);
    assert.equal(await page.locator('h1').count(), 1);
    for (const id of ['hero', 'about', 'skills', 'projects', 'contact']) {
      assert.equal(await page.locator(`#${id}`).count(), 1, `Required section #${id} missing`);
    }
    return dimensions;
  } finally {
    await context.close();
  }
};

const runCoreChecks = async () => {
  await test('external styles.css supplies layout and profile styles without inline CSS', async () => {
    const { context, page } = await boot();
    try {
      assert.equal(await page.locator('link[href="styles.css"]').evaluate(link => Boolean(link.sheet)), true);
      assert.equal(await page.locator('style, script:not([src])').count(), 0);
      assert.equal(await page.locator('.navigation').evaluate(el => getComputedStyle(el).display), 'flex');
      assert.equal(await page.locator('#repos').evaluate(el => getComputedStyle(el).display), 'grid');
      assert.equal(await page.locator('.profile-secret').evaluate(el => getComputedStyle(el).position), 'absolute');
    } finally { await context.close(); }
  });

  await test('landmarks and keyboard skip link lead to the main content', async () => {
    const { context, page } = await boot();
    try {
      assert.equal(await page.getByRole('banner').count(), 1);
      assert.equal(await page.getByRole('navigation', { name: '주 메뉴' }).count(), 1);
      assert.equal(await page.getByRole('contentinfo').count(), 1);
      const main = page.getByRole('main');
      assert.equal(await main.getByRole('region', { name: /코드로 남기는 실험/ }).count(), 1);
      await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      await page.waitForURL(BASE_URL + '#main-content');
      assert.equal(await main.evaluate(el => document.activeElement === el), true);
    } finally { await context.close(); }
  });

  for (const width of [360, 768, 1440]) {
    await test(`responsive ${width}px: no horizontal overflow`, () => checkResponsive(width));
  }

  await test('mobile menu: open, close, Escape, and anchor navigation', async () => {
    const { context, page } = await boot({ width: 360, height: 800 });
    try {
      assert.equal(await page.locator('#menu').isVisible(), true);
      assert.equal(await page.locator('#menu').getAttribute('aria-expanded'), 'false');
      await page.locator('#menu').click();
      assert.equal(await page.locator('#menu').getAttribute('aria-expanded'), 'true');
      assert.equal(await page.locator('#links a').first().isVisible(), true);
      await page.locator('#menu').click();
      assert.equal(await page.locator('#menu').getAttribute('aria-expanded'), 'false');
      await page.locator('#menu').click();
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#menu').getAttribute('aria-expanded'), 'false');
      assert.equal(await page.locator('#menu').evaluate(element => document.activeElement === element), true);
      await page.locator('#menu').click();
      await page.locator('#links a[href="#about"]').click();
      assert.equal(await page.locator('#menu').getAttribute('aria-expanded'), 'false');
      await page.waitForFunction(() => location.hash === '#about');
    } finally {
      await context.close();
    }
  });

  await test('theme: button, localStorage, and reload persistence', async () => {
    const { context, page } = await boot();
    try {
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
      await page.locator('#theme').click();
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
      assert.equal(await page.locator('#theme').getAttribute('aria-pressed'), 'true');
      assert.equal(await page.evaluate(() => localStorage.getItem('buildergarlic-portfolio:theme')), 'dark');
      await page.reload({ waitUntil: 'domcontentloaded' });
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
      await page.locator('#theme').click();
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    } finally {
      await context.close();
    }
  });

  await test('theme: initial system dark mode', async () => {
    const { context, page } = await boot({ colorScheme: 'dark' });
    try {
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    } finally {
      await context.close();
    }
  });

  await test('theme: live system changes stop overriding a manual choice, even after reload', async () => {
    const { context, page } = await boot({ colorScheme: 'light' });
    const changeSystemTheme = async colorScheme => {
      // Wait for the media query event, not just the emulation command.
      await page.evaluate(() => {
        window.schemeChanged = false;
        matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
          window.schemeChanged = true;
        }, { once: true });
      });
      await page.emulateMedia({ colorScheme });
      await page.waitForFunction(() => window.schemeChanged);
    };
    try {
      await changeSystemTheme('dark');
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
      assert.equal(await page.locator('#theme').getAttribute('aria-pressed'), 'true');
      assert.equal(await page.evaluate(() => localStorage.getItem('buildergarlic-portfolio:theme')), null);
      await changeSystemTheme('light');
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
      await page.locator('#theme').click();
      for (const reload of [false, true]) {
        if (reload) await page.reload({ waitUntil: 'domcontentloaded' });
        await changeSystemTheme('dark');
        await changeSystemTheme('light');
        assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
        assert.equal(await page.locator('#theme').getAttribute('aria-pressed'), 'true');
      }
    } finally { await context.close(); }
  });

  await test('scroll: header at 60px, top button at 300px, return to top', async () => {
    const { context, page } = await boot();
    try {
      // 초기 화면과 프로젝트 목록이 모두 자리 잡은 뒤 실제 스크롤 이벤트를 검사한다.
      await waitForRepos(page);
      await page.waitForLoadState('load');
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        window.scrollTo({ top: 61, behavior: 'instant' });
      });
      await page.waitForFunction(() => document.querySelector('header').classList.contains('scrolled'));
      assert.equal(await page.locator('#top').isVisible(), false);
      await page.evaluate(() => window.scrollTo({ top: 301, behavior: 'instant' }));
      await page.waitForFunction(() => document.querySelector('#top').hidden === false);
      assert.equal(await page.locator('#top').isVisible(), true);
      await page.locator('#top').click();
      await page.waitForFunction(() => scrollY < 1 && document.querySelector('#top').hidden && !document.querySelector('header').classList.contains('scrolled'));
      assert.equal(await page.locator('header').evaluate(element => element.classList.contains('scrolled')), false);
    } finally {
      await context.close();
    }
  });

  await test('portfolio filter and keyboard focus survive rerender', async () => {
    const { context, page } = await boot();
    try {
      assert.equal(await page.locator('#works article').count(), 18);
      await page.locator('#workFilters button').filter({ hasText: /^AX$/ }).click();
      assert.equal(await page.locator('#works article').count(), 1);
      assert.match(await page.locator('#works').innerText(), /영남육가공/);
      assert.equal(await page.locator('#workFilters button[aria-pressed="true"]').evaluate(element => document.activeElement === element), true);
      await page.locator('#workFilters button').filter({ hasText: /^전체$/ }).click();
      assert.equal(await page.locator('#works article').count(), 18);
    } finally {
      await context.close();
    }
  });

  await test('Hero types the heading once while keeping its accessible name', async () => {
    const { context, page } = await boot({ motion: 'no-preference' });
    try {
      const title = page.locator('#hero-title');
      const full = '내 업무에 AI 날개를 달아 드립니다.';
      const partial = (await title.innerText()).replace(/\s+/g, ' ');
      assert.ok(partial.length > 0 && partial.length < full.length && full.startsWith(partial));
      assert.equal(await page.getByRole('heading', { level: 1, name: full }).count(), 1);
      await page.waitForFunction(text => document.querySelector('#hero-title').innerText.replace(/\s+/g, ' ') === text, full);
      assert.equal(await title.locator('br').count(), 2);
    } finally { await context.close(); }
  });

  await test('Hero shows the full heading immediately with reduced motion', async () => {
    const { context, page } = await boot({ motion: 'reduce' });
    try {
      assert.equal((await page.locator('#hero-title').innerText()).replace(/\s+/g, ' '), '내 업무에 AI 날개를 달아 드립니다.');
    } finally { await context.close(); }
  });

  await test('contact form blocks invalid input and sends one valid submission to Formspree', async () => {
    const { context, page } = await boot();
    const requests = [];
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    await page.route(FORM, async route => {
      requests.push(route.request());
      await gate;
      await route.fulfill({ json: { ok: true } });
    });
    try {
      const form = page.locator('.contact-form');
      const endpoint = await form.getAttribute('action');
      assert.match(endpoint, /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i);
      assert.equal(await form.getAttribute('method'), 'post');
      assert.match(await page.locator('.form-submit').innerText(), /문의 보내기/);
      const initialURL = page.url();
      await page.locator('form button[type="submit"]').click();
      for (const id of ['name', 'email', 'message']) {
        assert.equal(await page.locator(`#${id}`).getAttribute('aria-invalid'), 'true');
        assert.match(await page.locator(`#${id}-error`).innerText(), /필수/);
      }
      await page.locator('#name').fill('테스트 방문자');
      await page.locator('#email').fill('not-an-email');
      await page.locator('#message').fill('입력 검증을 위한 테스트 메시지입니다.');
      await page.locator('form button[type="submit"]').click();
      assert.match(await page.locator('#email-error').innerText(), /이메일/);
      assert.equal(requests.length, 0);
      await page.locator('#email').fill('visitor@example.com');
      const sent = page.waitForRequest(FORM, { timeout: 3000 });
      await page.locator('form button[type="submit"]').click();
      const request = await sent;
      assert.equal(request.url(), endpoint);
      assert.equal(request.method(), 'POST');
      assert.deepEqual(request.postDataJSON(), {
        name: '테스트 방문자', email: 'visitor@example.com', message: '입력 검증을 위한 테스트 메시지입니다.'
      });
      assert.equal(await page.locator('.form-submit').isDisabled(), true);
      await page.locator('form').evaluate(form => form.requestSubmit());
      release();
      await page.waitForFunction(() => !document.querySelector('.form-submit').disabled);
      assert.equal(requests.length, 1);
      assert.match(await page.locator('#formStatus').innerText(), /접수되었습니다/);
      assert.equal(await page.locator('#message').inputValue(), '');
      assert.equal(page.url(), initialURL);
    } finally {
      release();
      await context.close();
    }
  });

  await test('Formspree failure keeps the message for retry and never claims success', async () => {
    const { context, page } = await boot();
    try {
      await page.route(FORM, route => route.fulfill({ status: 429, json: { error: 'rate limited' } }));
      assert.match(await page.locator('form').getAttribute('action'), /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i);
      await page.locator('#name').fill('테스트');
      await page.locator('#email').fill('test@example.com');
      await page.locator('#message').fill('보존할 문의 내용');
      await page.locator('.form-submit').click();
      await page.waitForFunction(() => !document.querySelector('.form-submit').disabled);
      assert.match(await page.locator('#formStatus').innerText(), /잠시 후/);
      assert.equal(await page.locator('#message').inputValue(), '보존할 문의 내용');
    } finally { await context.close(); }
  });
};

const runAPIChecks = async () => {
  await test('Snapshot is usable while the API loads', async () => {
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    const { context, page } = await boot({ responder: async route => {
      await gate;
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(fixture) });
    } });
    try {
      assert.equal(await page.locator('#repos article').count(), 16);
      assert.equal(await page.locator('#repos').getAttribute('aria-busy'), 'true');
      assert.match(await page.locator('#repoNotice').innerText(), /로딩 중/);
      release();
      await waitForRepos(page);
      assert.equal(await page.locator('#repos article').count(), 3);
    } finally {
      release();
      await context.close();
    }
  });

  await test('API success and language filter', async () => {
    const { context, page } = await boot();
    try {
      await waitForRepos(page);
      assert.equal(await page.locator('#repos article').count(), 3);
      await page.locator('#repoFilters button').filter({ hasText: /^Python$/ }).click();
      assert.equal(await page.locator('#repos article').count(), 1);
      assert.match(await page.locator('#repos').innerText(), /reading-shelf/);
      assert.equal(await page.locator('#status').innerText(), '1개 프로젝트');
      assert.equal(await page.locator('#repoFilters button[aria-pressed="true"]').evaluate(element => document.activeElement === element), true);
    } finally {
      await context.close();
    }
  });

  await test('reselecting the active filter does not replace existing cards', async () => {
    const { context, page } = await boot();
    try {
      await waitForRepos(page);
      for (const [filters, cards] of [['#workFilters', '#works'], ['#repoFilters', '#repos']]) {
        const card = await page.locator(cards + ' article').first().elementHandle();
        await page.locator(filters + ' button[aria-pressed="true"]').click();
        assert.equal(await card.evaluate(el => el.isConnected), true, filters);
      }
    } finally { await context.close(); }
  });

  await test('API empty response displays the empty state', async () => {
    const { context, page } = await boot({ responder: route => route.fulfill({ status: 200, contentType: 'application/json', body: '[]' }) });
    try {
      await waitForRepos(page);
      assert.match(await page.locator('#status').innerText(), /표시할 프로젝트가 없습니다/);
      assert.equal(await page.locator('#repos article').count(), 0);
    } finally {
      await context.close();
    }
  });

  for (const status of [403, 429, 500, 'offline', 'invalid payload']) {
    await test('Snapshot and filters survive ' + status, async () => {
      const { context, page } = await boot({ responder: route => status === 'offline'
        ? route.abort('failed') : route.fulfill({ status: status === 'invalid payload' ? 200 : status, json: {} }) });
      try {
        await waitForRepos(page);
        assert.deepEqual(await page.locator('#repos h3').allTextContents(), ["sangmung_ani_project","swa-rocket-project","my-quiz-game","policy-effect-analytics-agent","suseoro","ginuni","synopsis-to-scenario","opendataloader-pdf","stock_invest_game","nadia-shoe-game","devtime","whisper.cpp","WebCrawler","movie_app_2019","lec_board-app","lecture_javascript"]);
        assert.equal(await page.locator('#status').innerText(), '16개 프로젝트');
        assert.equal(await page.locator('#repoNotice').isVisible(), true);
        assert.match(await page.locator('#repoNotice').innerText(), /프로젝트를 불러올 수 없습니다/);
        await page.locator('#repoFilters button').filter({ hasText: /^Python$/ }).click();
        assert.equal(await page.locator('#repos article').count(), 4);
        assert.match(await page.locator('#repoNotice').innerText(), /저장된 목록/);
        assert.equal(await page.locator('#retryRepos').isVisible(), true);
      } finally { await context.close(); }
    });
  }

  await test('Retry clears the error and preserves the selected language', async () => {
    let requests = 0;
    const { context, page } = await boot({ responder: route => ++requests === 1
      ? route.fulfill({ status: 500 }) : route.fulfill({ json: fixture }) });
    try {
      await waitForRepos(page);
      await page.locator('#repoFilters button').filter({ hasText: /^Python$/ }).click();
      await page.locator('#retryRepos').click();
      await waitForRepos(page);
      assert.equal(requests, 2);
      assert.equal(await page.locator('#repoNotice').textContent(), '');
      assert.equal(await page.locator('#retryRepos').isVisible(), false);
      assert.deepEqual(await page.locator('#repos h3').allTextContents(), ['reading-shelf']);
    } finally { await context.close(); }
  });

  await test('Load all pages, deduplicate and exclude training projects', async () => {
    const first = Array.from({ length: 100 }, (_, i) => ({ id: i + 1, name: 'item-' + i }));
    const { context, page } = await boot({ responder: route => {
      const number = new URL(route.request().url()).searchParams.get('page');
      return route.fulfill({ json: number === '1' ? first : [...fixture, first[0]] });
    } });
    try {
      await waitForRepos(page);
      assert.equal(await page.locator('#repos article').count(), 103);
    } finally { await context.close(); }
  });

  await test('API malformed URL and HTML-looking content do not break or inject cards', async () => {
    const data = [
      { id: 1070916752, name: '<img src=x onerror=alert(1)>', description: '<script>window.injected=true</script>', language: 'JavaScript', html_url: 'not a URL' },
      { id: 1442967978, name: 'unsafe-link', description: 'URL protocol check', language: null, html_url: 'javascript:alert(1)' },
      null,
      {}
    ];
    const { context, page } = await boot({ responder: route => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(data) }) });
    try {
      await waitForRepos(page);
      assert.equal(await page.locator('#repos article').count(), 2);
      assert.equal(await page.locator('#repos img, #repos script').count(), 0);
      assert.equal(await page.locator('#repos article a').first().getAttribute('href'), 'https://github.com/buildergarlic');
      assert.equal(await page.locator('#repos article a').last().getAttribute('href'), 'https://github.com/buildergarlic');
    } finally {
      await context.close();
    }
  });
};

const runRunwayChecks = async () => {
  await test('runway: next, previous, wraparound, pagination, and arrow keys', async () => {
    const { context, page } = await boot();
    const selectedIndex = () => page.locator('.runway-book[aria-pressed="true"]').getAttribute('data-index');
    try {
      const bookCount = await page.locator('.runway-book').count();
      assert.ok(bookCount >= 2, 'At least two runway projects are required');
      assert.equal(await selectedIndex(), '0');
      const originalTitle = await page.locator('#runway-title').innerText();
      await page.locator('#runway-next').click();
      assert.equal(await selectedIndex(), '1');
      assert.notEqual(await page.locator('#runway-title').innerText(), originalTitle);
      await page.locator('#runway-prev').click();
      assert.equal(await selectedIndex(), '0');
      await page.locator('#runway-prev').click();
      assert.equal(await selectedIndex(), String(bookCount - 1));
      await page.locator('.runway').focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(await selectedIndex(), '0');
      await page.keyboard.press('ArrowLeft');
      assert.equal(await selectedIndex(), String(bookCount - 1));
      const selection = Math.min(3, bookCount - 1);
      await page.locator('#runway-pagination button').nth(selection).click();
      assert.equal(await selectedIndex(), String(selection));
      assert.match(await page.locator('#runway-number').innerText(), new RegExp(String(selection + 1).padStart(2, '0')));
    } finally {
      await context.close();
    }
  });

  await test('runway: autoplay is opt-in, advances after 4.5s, and manual input stops it', async () => {
    const { context, page } = await boot({ motion: 'no-preference' });
    try {
      assert.equal(await page.locator('#runway-play').getAttribute('aria-pressed'), 'false');
      await page.locator('#runway-play').click();
      assert.equal(await page.locator('#runway-play').getAttribute('aria-pressed'), 'true');
      await page.waitForFunction(() => document.querySelector('.runway-book[aria-pressed="true"]').dataset.index === '1', null, { timeout: 6500 });
      await page.locator('#runway-next').click();
      assert.equal(await page.locator('#runway-play').getAttribute('aria-pressed'), 'false');
    } finally {
      await context.close();
    }
  });

  await test('runway: reduced motion removes transitions and keeps manual navigation', async () => {
    const { context, page } = await boot({ motion: 'reduce' });
    try {
      assert.equal(await page.locator('#runway-play').getAttribute('aria-pressed'), 'false');
      const duration = await page.locator('.runway-book').first().evaluate(element => getComputedStyle(element).transitionDuration);
      assert.ok(duration.split(',').every(value => parseFloat(value) === 0), `transitionDuration=${duration}`);
      await page.locator('.runway').focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.locator('.runway-book[aria-pressed="true"]').getAttribute('data-index'), '1');
    } finally {
      await context.close();
    }
  });

  await test('runway: horizontal swipe changes the active project', async () => {
    const { context, page } = await boot({ width: 390, height: 844 });
    try {
      const stage = page.locator('#runway-stage');
      await stage.scrollIntoViewIfNeeded();
      const box = await stage.boundingBox();
      const y = box.y + box.height - 20;
      await page.mouse.move(box.x + box.width * 0.75, y);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width * 0.25, y, { steps: 8 });
      await page.mouse.up();
      assert.equal(await page.locator('.runway-book[aria-pressed="true"]').getAttribute('data-index'), '1');
    } finally {
      await context.close();
    }
  });

  await test('runway: desktop pagination does not overlap caption text in any slide', async () => {
    const { context, page } = await boot();
    try {
      const collisions = [];
      const count = await page.locator('#runway-pagination button').count();
      for (let index = 0; index < count; index++) {
        await page.locator('#runway-pagination button').nth(index).click();
        const overlap = await page.evaluate(() => {
          const dots = document.querySelector('#runway-pagination').getBoundingClientRect();
          return ['#runway-number', '#runway-category', '#runway-title', '#runway-description'].filter(selector => {
            const range = document.createRange();
            const element = document.querySelector(selector);
            if (!element) return false;
            range.selectNodeContents(element);
            return [...range.getClientRects()].some(text => Math.min(dots.right, text.right) - Math.max(dots.left, text.left) > 1 && Math.min(dots.bottom, text.bottom) - Math.max(dots.top, text.top) > 1);
          });
        });
        if (overlap.length) collisions.push({ index, overlap });
      }
      assert.deepEqual(collisions, []);
    } finally {
      await context.close();
    }
  });
};

const runContentChecks = async () => {
  await test('first screen, two tracks, and FAQ anchors with copy feedback', async () => {
    const { context, page } = await boot();
    try {
      assert.match(await page.locator('#hero .hero-pitch').innerText(), /AI 날개/);
      assert.equal(await page.locator('#tracks .track').count(), 2);
      for (const id of ['faq-what', 'faq-tutoring', 'faq-outsourcing', 'faq-publishing', 'faq-builder']) {
        assert.equal(await page.locator(`#${id}`).count(), 1, `FAQ anchor #${id}`);
      }
      const button = page.locator('#faq-tutoring .faq-copy');
      await button.click();
      // 복사는 비동기로 끝나므로 버튼 문구가 바뀔 때까지 기다립니다.
      await page.waitForFunction(() => /복사됨|주소를 복사/.test(document.querySelector('#faq-tutoring .faq-copy').textContent));
      assert.match(await button.innerText(), /복사됨|주소를 복사/);
      assert.match(await page.locator('#faq .faq-note').innerText(), /faq-tutoring/);
      assert.equal(await page.locator('#faq-tutoring details').evaluate(element => element.open), true);
    } finally {
      await context.close();
    }
  });

  await test('FAQ link opens and highlights the question it points at', async () => {
    const { context, page } = await boot({ width: 390, height: 844 });
    try {
      await page.goto(BASE_URL + '#faq-outsourcing', { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.querySelector('#faq-outsourcing details').open === true);
      assert.equal(await page.locator('#faq-outsourcing').evaluate(element => element.classList.contains('is-highlighted')), true);
      assert.equal(await page.locator('#faq-what details').evaluate(element => element.open), false);
    } finally {
      await context.close();
    }
  });
};

const captureScreenshots = async () => {
  const destination = path.join(ROOT, 'docs/images');
  await fs.mkdir(destination, { recursive: true });
  for (const shot of [
    { name: 'desktop', width: 1440, height: 1000, colorScheme: 'light' },
    { name: 'mobile', width: 390, height: 844, colorScheme: 'light' },
    { name: 'dark', width: 1440, height: 1000, colorScheme: 'dark' }
  ]) {
    await test(`screenshot ${shot.name}`, async () => {
      const { context, page } = await boot(shot);
      try {
        await waitForRepos(page);
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: path.join(destination, `${shot.name}.png`), fullPage: false });
        return { path: `docs/images/${shot.name}.png`, viewport: `${shot.width}×${shot.height}`, dataSource: 'Deterministic GitHub API fixture for QA; the shipped page uses the real API.' };
      } finally {
        await context.close();
      }
    });
  }
};

(async () => {
  const started = new Date().toISOString();
  await fs.mkdir(path.join(ROOT, 'qa'), { recursive: true });
  try {
    await startServer();
    browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
    await runCoreChecks();
    await runAPIChecks();
    await runRunwayChecks();
    await runContentChecks();
    await captureScreenshots();
  } catch (error) {
    results.push({ name: 'QA runner', status: 'FAIL', error: error.stack });
  } finally {
    if (browser) await browser.close();
    if (server) await new Promise(resolve => server.close(resolve));
    if (runtimeErrors.length) results.push({ name: 'Uncaught browser exceptions', status: 'FAIL', errors: runtimeErrors });
    const report = { started, completed: new Date().toISOString(), baseURL: BASE_URL, environment: { browser: 'Chromium', playwright: require('playwright/package.json').version, api: 'Mocked responses for deterministic QA; production API is checked separately.' }, passed: results.filter(row => row.status === 'PASS').length, failed: results.filter(row => row.status === 'FAIL').length, runtimeErrors, results };
    await fs.writeFile(path.join(ROOT, 'qa/results.json'), JSON.stringify(report, null, 2));
    process.stdout.write(JSON.stringify({ passed: report.passed, failed: report.failed, report: path.join(ROOT, 'qa/results.json') }) + '\n');
    process.exitCode = report.failed ? 1 : 0;
  }
})();
