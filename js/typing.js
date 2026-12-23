// Hero 타이핑 효과: 원래 제목을 한 번만 타이핑하고 줄바꿈까지 그대로 복원합니다.
(() => {
  const title = document.querySelector('#hero-title');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!title || motion.matches) return;

  const original = [...title.childNodes];
  const text = title.innerText;
  const letters = Array.from(text);
  const typed = document.createTextNode('');
  const rest = document.createElement('span');
  rest.className = 'typing-rest';

  // 화면 낭독기는 처음부터 전체 제목을 읽고, 남은 글자도 자리를 차지해 아래 내용이 밀리지 않습니다.
  title.setAttribute('aria-label', text.replaceAll('\n', ' '));
  title.replaceChildren(typed, rest);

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
})();
