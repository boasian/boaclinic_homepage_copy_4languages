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
  const music = new Audio(new URL('../audio/silent-night.mp3', document.currentScript.src).href);
  music.preload = 'auto';
  music.loop = true;
  const credit = document.createElement('div');
  credit.style.cssText = 'font-size:13px;line-height:1.5;margin-top:6px';
  credit.innerHTML = '<a style="color:inherit;text-decoration:underline" href="https://commons.wikimedia.org/wiki/File:Hairy_Larry_Silent_Night_The_Gift.ogg" target="_blank" rel="noopener">Silent Night — Hairy Larry</a> · <a style="color:inherit;text-decoration:underline" href="https://creativecommons.org/licenses/by/2.5/" target="_blank" rel="noopener">CC BY 2.5</a> · OGG → MP3';
  (document.getElementById('footer_description_wrap') || document.body).append(credit);
  music.volume = 0.26;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.style.cssText = 'position:fixed;bottom:calc(20px + env(safe-area-inset-bottom));left:16px;z-index:2147483646;min-height:44px;padding:0 16px;border-radius:24px;background:#113b54e6;color:white;border:1px solid #ffffff66;font:600 14px sans-serif;cursor:pointer';
  const labels = ({
    ko:['캐롤 켜기','캐롤 끄기'], en:['Play music','Mute music'],
    ja:['音楽を再生','音楽を停止'], zh:['播放音乐','关闭音乐'], ru:['Включить музыку','Выключить музыку']
  })[location.pathname.split('/')[1]] || ['캐롤 켜기','캐롤 끄기'];
  const pref = 'boa-carol-2026-muted';
  let muted = false;
  try { muted = localStorage.getItem(pref) === 'yes'; } catch {}
  function label() {
    toggle.textContent = '♫  ' + labels[+!music.paused];
  }
  function play() {
    if (!muted && Date.now() < end && !document.hidden && music.paused) {
      music.play().catch(label);
    }
  }
  function resume(event) {
    if (event.target !== toggle && !event.repeat && !event.ctrlKey && !event.metaKey) play();
  }
  function visibility() {
    if (document.hidden) { music.autoplay = false; music.pause(); }
    else play();
  }
  toggle.onclick = () => {
    muted = !music.paused;
    try { localStorage.setItem(pref, muted ? 'yes' : 'no'); } catch {}
    music.autoplay = false;
    if (muted) music.pause();
    else play();
    label();
  };
  music.onplaying = music.onpause = label;
  document.body.append(toggle);
  // Honor an explicit mute on subsequent visits.
  music.autoplay = !muted && !document.hidden;
  music.addEventListener('playing', () => { music.autoplay = false; }, {once:true});
  label();
  for (const type of ['pointerdown', 'pointerup', 'touchend', 'click']) {
    window.addEventListener(type, resume, true);
  }
  document.addEventListener('keydown', resume, true);
  document.addEventListener('visibilitychange', visibility);
  window.addEventListener('pageshow', play);
  play();
  function stopMusic() {
    muted = true;
    music.autoplay = false;
    music.pause();
    credit.remove();
    toggle.remove();
    for (const type of ['pointerdown', 'pointerup', 'touchend', 'click']) {
      window.removeEventListener(type, resume, true);
    }
    document.removeEventListener('keydown', resume, true);
    document.removeEventListener('visibilitychange', visibility);
    window.removeEventListener('pageshow', play);
  }
  function expire() {
    if (Date.now() < end) return;
    clearTimeout(timer);
    stopMusic();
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
