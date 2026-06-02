// ── PASSWORD PROTECTION ──────────────────────────────
(function () {
  const PASS = 'lega';
  const SESSION_KEY = 'lega_auth';

  if (sessionStorage.getItem(SESSION_KEY) === '1') return;

  const overlay = document.createElement('div');
  overlay.id = 'pw-overlay';
  overlay.innerHTML = `
    <div class="pw-box">
      <div class="pw-logo">
        <span class="pw-logo-main">LEGA UKSED</span>
        <span class="pw-logo-sub">OÜ</span>
      </div>
      <p class="pw-hint">Sisestage parool / Введите пароль</p>
      <div class="pw-field-wrap">
        <input id="pw-input" type="password" placeholder="••••••" autocomplete="off" />
        <button id="pw-btn" onclick="checkPass()">→</button>
      </div>
      <p id="pw-error" class="pw-error"></p>
    </div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    #pw-overlay {
      position: fixed; inset: 0; z-index: 99999;
      background: linear-gradient(135deg, #0E0804 0%, #1A0E05 50%, #2C1A0C 100%);
      display: flex; align-items: center; justify-content: center;
    }
    .pw-box {
      display: flex; flex-direction: column; align-items: center;
      gap: 28px; padding: 60px 48px;
      border: 1px solid rgba(184,146,74,0.25);
      background: rgba(255,255,255,0.03);
      backdrop-filter: blur(8px);
      min-width: 340px;
      animation: pwFadeIn 0.6s ease forwards;
    }
    @keyframes pwFadeIn {
      from { opacity:0; transform: translateY(20px); }
      to   { opacity:1; transform: translateY(0); }
    }
    .pw-logo { display:flex; align-items:baseline; gap:7px; }
    .pw-logo-main {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 1.8rem; font-weight: 600;
      letter-spacing: 0.14em; color: #D4AE6E;
      text-transform: uppercase;
    }
    .pw-logo-sub {
      font-family: 'Jost', sans-serif;
      font-size: 0.75rem; font-weight: 400;
      letter-spacing: 0.22em; color: #B8924A;
      text-transform: uppercase;
    }
    .pw-hint {
      font-family: 'Jost', sans-serif;
      font-size: 0.75rem; letter-spacing: 0.18em;
      text-transform: uppercase; color: rgba(245,240,232,0.45);
    }
    .pw-field-wrap {
      display: flex; width: 100%;
      border: 1px solid rgba(184,146,74,0.35);
      transition: border-color 0.3s;
    }
    .pw-field-wrap:focus-within { border-color: #B8924A; }
    #pw-input {
      flex: 1; background: transparent; border: none; outline: none;
      padding: 14px 20px;
      font-family: 'Jost', sans-serif; font-size: 1rem;
      color: #F5F0E8; letter-spacing: 0.3em;
    }
    #pw-input::placeholder { color: rgba(245,240,232,0.25); letter-spacing: 0.15em; }
    #pw-btn {
      background: #B8924A; border: none; cursor: pointer;
      padding: 14px 22px; font-size: 1.2rem; color: #1A0E05;
      transition: background 0.3s;
    }
    #pw-btn:hover { background: #D4AE6E; }
    .pw-error {
      font-family: 'Jost', sans-serif;
      font-size: 0.75rem; letter-spacing: 0.1em;
      color: #c0604a; min-height: 18px;
      text-transform: uppercase;
    }
    .pw-shake { animation: shake 0.4s ease; }
    @keyframes shake {
      0%,100%{ transform:translateX(0); }
      20%    { transform:translateX(-8px); }
      40%    { transform:translateX(8px); }
      60%    { transform:translateX(-5px); }
      80%    { transform:translateX(5px); }
    }
    #pw-overlay.pw-hide {
      animation: pwFadeOut 0.5s ease forwards;
    }
    @keyframes pwFadeOut {
      to { opacity:0; transform:scale(1.03); pointer-events:none; }
    }
  `;

  document.head.appendChild(style);
  document.body.prepend(overlay);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkPass();
  });

  window.checkPass = function () {
    const val = document.getElementById('pw-input').value;
    if (val === PASS) {
      sessionStorage.setItem(SESSION_KEY, '1');
      overlay.classList.add('pw-hide');
      setTimeout(() => overlay.remove(), 500);
    } else {
      const box = document.querySelector('.pw-box');
      const err = document.getElementById('pw-error');
      err.textContent = 'Vale parool / Неверный пароль';
      box.classList.remove('pw-shake');
      void box.offsetWidth;
      box.classList.add('pw-shake');
      document.getElementById('pw-input').value = '';
    }
  };
})();

// ── HEADER SCROLL EFFECT ─────────────────────────────
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

// ── MOBILE MENU ──────────────────────────────────────
function toggleMenu() {
  const nav = document.getElementById('mainNav');
  nav.classList.toggle('open');
}

// ── SCROLL REVEAL ─────────────────────────────────────
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));
