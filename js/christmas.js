(() => {
  // Christmas 2026, Korea Standard Time
  const end = Date.parse('2026-12-26T00:00:00+09:00');
  const start = Date.parse('2026-12-02T00:00:00+09:00');
  if (Date.now() < start || Date.now() >= end) return;

  const logo = document.querySelector('#header_logo');
  if (!logo) return;
  const hat = document.createElement('span');
  hat.setAttribute('aria-hidden', 'true');
  hat.style.cssText = 'position:absolute;left:-8.5%;top:-61%;width:27%;pointer-events:none;transform:rotate(-12deg)';
  hat.innerHTML = `<svg viewBox="0 0 64 48" style="display:block;width:100%;filter:drop-shadow(0 1px 1px #27374740)">
    <path fill="#d92239" d="M12 37Q12 24 6 24Q14 -3 36 6Q48 11 59 37Z"/>
    <path fill="#a9142b" d="M7 24Q12 14 22 13Q14 19 17 35L12 37Z"/>
    <path fill="#fa5260" d="M22 10Q39 4 47 24Q34 12 22 10"/>
    <g fill="#fffaf5" stroke="#e8deda"><rect x="8" y="32" width="54" height="13" rx="6"/><circle cx="8" cy="25" r="7"/></g>
  </svg>`;
  const oldPosition = logo.style.position;
  if (getComputedStyle(logo).position === 'static') logo.style.position = 'relative';
  logo.append(hat);

  const snow = document.createElement('div');
  snow.setAttribute('aria-hidden', 'true');
  snow.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:980';
  document.body.append(snow);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 786px)');
  function render() {
    snow.replaceChildren();
    if (motion.matches) return;
    const count = mobile.matches ? 22 : 68;
    for (let i = 0; i < count; i++) {
      const flake = document.createElement('i');
      const depth = Math.random();
      const size = 4 + depth * (mobile.matches ? 6 : 10);
      const drift = Math.random() * 70 - 35;
      const duration = 19000 - depth * 9000 + Math.random() * 5000;
      flake.style.cssText = `position:absolute;top:-18px;left:${Math.random()*100}%;width:${size}px;height:${size}px;border-radius:50%;background:white;opacity:${0.38+depth*0.5};box-shadow:0 0 3px #a4cde599`;
      snow.append(flake);
      flake.animate([0,1,2,3,4].map(k => ({
        transform: `translate(${drift*k/4 + (k%2 ? 16 : -8)}px,calc(${25*k}vh + ${9*k}px))`
      })), {duration, delay:-Math.random()*duration, iterations:Infinity});
    }
  }
  function expire() {
    if (Date.now() < end) return;
    clearTimeout(timer);
    hat.remove();
    logo.style.position = oldPosition;
    snow.remove();
    motion.removeEventListener('change', render);
    mobile.removeEventListener('change', render);
    window.removeEventListener('pageshow', expire);
    document.removeEventListener('visibilitychange', expire);
  }
  const timer = setTimeout(expire, end - Date.now());
  window.addEventListener('pageshow', expire);
  document.addEventListener('visibilitychange', expire);
  motion.addEventListener('change', render);
  mobile.addEventListener('change', render);
  render();
})();
