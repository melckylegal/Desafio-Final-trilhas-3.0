const root = document.documentElement;
const veil = document.getElementById('veil');
const btn = document.getElementById('era');
const fx = document.getElementById('fx');
const glow = document.getElementById('glow');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const eras = {
  lover: { name: 'Lover', next: 'folklore' },
  folklore: { name: 'folklore', next: 'lover' }
};
let busy = false;
let auto;

// Partículas: corações e brilhos na era Lover, folhas na folklore
function particles(theme) {
  fx.innerHTML = '';
  if (calm) return;
  const lover = theme === 'lover';
  const hearts = ['#d6336c', '#ff8fb8', '#6fb1ff', '#c59bff', '#f5c542'];
  const leaves = ['#8a7f5e', '#a3a58a', '#6f7d70', '#b59a6a'];
  for (let i = 0; i < 26; i++) {
    const p = document.createElement('span');
    const dur = 9 + Math.random() * 10;
    const size = lover ? 14 + Math.random() * 22 : 12 + Math.random() * 14;
    p.className = lover ? 'p' : 'p leaf';
    if (lover) {
      p.textContent = Math.random() < 0.5 ? '♥' : '✦';
      p.style.color = hearts[i % hearts.length];
    } else {
      p.style.setProperty('--lc', leaves[i % leaves.length]);
    }
    p.style.left = Math.random() * 100 + 'vw';
    p.style.setProperty('--s', size + 'px');
    p.style.setProperty('--dx', (Math.random() - 0.5) * 160 + 'px');
    p.style.setProperty('--rot', Math.random() * 540 - 270 + 'deg');
    p.style.animationDuration = dur + 's';
    p.style.animationDelay = -Math.random() * dur + 's';
    fx.append(p);
  }
}

function apply(theme) {
  root.dataset.theme = theme;
  document.getElementById('eraName').textContent = eras[theme].name;
  document.getElementById('eraTitle').textContent = eras[theme].name;
  btn.setAttribute('aria-label', 'Trocar de era para ' + eras[eras[theme].next].name);
  particles(theme);
}

// Cortina circular: abre a partir de (x, y), troca o tema no meio e some
function switchTo(theme, x, y) {
  if (busy) return;
  busy = true;
  veil.className = 'reset';
  veil.dataset.to = theme;
  veil.style.setProperty('--x', x + 'px');
  veil.style.setProperty('--y', y + 'px');
  void veil.offsetWidth; // força o navegador a registrar o estado inicial
  veil.className = 'go';
  setTimeout(() => apply(theme), calm ? 0 : 850);
  setTimeout(() => veil.classList.add('out'), calm ? 0 : 950);
  setTimeout(() => {
    veil.className = 'reset';
    busy = false;
  }, calm ? 50 : 1800);
}

btn.addEventListener('click', () => {
  clearTimeout(auto); // quem troca na mão cancela a troca automática
  const r = btn.getBoundingClientRect();
  switchTo(eras[root.dataset.theme].next, r.left + r.width / 2, r.top + r.height / 2);
});

// Começa em Lover e, depois de 10 segundos, vira folklore
apply('lover');
auto = setTimeout(() => switchTo('folklore', innerWidth / 2, innerHeight / 2), 10000);

// Brilho e rastro que seguem o mouse
if (!calm) {
  let last = 0;
  addEventListener('pointermove', (e) => {
    glow.style.opacity = 0.18;
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    const now = performance.now();
    if (now - last < 55) return;
    last = now;
    const lover = root.dataset.theme === 'lover';
    const t = document.createElement('span');
    t.className = lover ? 'tr' : 'tr fly';
    if (lover) t.textContent = Math.random() < 0.5 ? '♥' : '✦';
    t.style.left = e.clientX + 'px';
    t.style.top = e.clientY + 'px';
    t.style.setProperty('--tx', (Math.random() - 0.5) * 50 + 'px');
    t.style.setProperty('--ty', (lover ? -1 : -0.4) * (30 + Math.random() * 40) + 'px');
    document.body.append(t);
    setTimeout(() => t.remove(), 900);
  });
}
