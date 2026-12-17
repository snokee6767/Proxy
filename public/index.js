```javascript
document.addEventListener('DOMContentLoaded', () => {
  function updateClock() {
    const n = new Date(), h = n.getHours(), ap = h >= 12 ? 'PM' : 'AM', hr = h % 12 || 12;
    document.getElementById('clock-time').textContent = hr + ':' + String(n.getMinutes()).padStart(2, '0');
    document.getElementById('clock-ampm').textContent = ap;
    document.getElementById('clock-date').textContent = n.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  }
  updateClock();
  setInterval(updateClock, 1000);

  const BIOMES = {
    winter: { name: 'snowsearch', icon: '❄', bg: '#040711', accent: '#38bdf8', soft: 'rgba(56,189,248,0.28)', l1: 'rgba(56,189,248,0.28)', l2: 'rgba(99,102,241,0.24)', l3: 'rgba(14,165,233,0.20)', p: 'snow' },
    spring: { name: 'bloomsearch', icon: '🌸', bg: '#050c0a', accent: '#f472b6', soft: 'rgba(244,114,182,0.28)', l1: 'rgba(244,114,182,0.26)', l2: 'rgba(52,211,153,0.22)', l3: 'rgba(251,207,232,0.18)', p: 'flowers' },
    summer: { name: 'sunsearch', icon: '☀️', bg: '#0e0903', accent: '#fbbf24', soft: 'rgba(251,191,36,0.32)', l1: 'rgba(251,191,36,0.30)', l2: 'rgba(249,115,22,0.24)', l3: 'rgba(253,224,71,0.20)', p: 'summer' },
    autumn: { name: 'leafsearch', icon: '🍂', bg: '#0c0503', accent: '#fb923c', soft: 'rgba(251,146,60,0.28)', l1: 'rgba(234,88,12,0.28)', l2: 'rgba(220,38,38,0.22)', l3: 'rgba(245,158,11,0.20)', p: 'leaves' }
  };

  let currentBiome = localStorage.getItem('ss_biome') || 'winter';
  function setBiome(k) {
    const b = BIOMES[k] || BIOMES.winter;
    currentBiome = k;
    localStorage.setItem('ss_biome', k);
    const r = document.documentElement.style;
    r.setProperty('--bg', b.bg); r.setProperty('--accent', b.accent); r.setProperty('--soft', b.soft);
    r.setProperty('--l1', b.l1); r.setProperty('--l2', b.l2); r.setProperty('--l3', b.l3);
    document.title = b.name;
    document.getElementById('brand-title').textContent = b.name;
    document.getElementById('brand-icon').textContent = b.icon;
    document.getElementById('dock-home').textContent = b.icon + ' Home';
    document.querySelectorAll('.biome-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.biome === k));
  }
  setBiome(currentBiome);

  document.querySelectorAll('.biome-btn').forEach(btn => {
    btn.addEventListener('click', () => setBiome(btn.dataset.biome));
  });

  // Animated Canvas: Moving Snow, Blooming Flowers, Glowing Summer Sun, Falling Autumn Leaves
  const canvas = document.getElementById('particles'), ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth, h = canvas.height = window.innerHeight, tick = 0;
  window.addEventListener('resize', () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });
  const pts = Array.from({ length: 85 }, (_, i) => ({
    x: Math.random() * w, y: Math.random() * h,
    r: Math.random() * 3.5 + 2, v: Math.random() * 1.1 + 0.45,
    a: Math.random() * 6.28, spin: (Math.random() - 0.5) * 0.04, c: i % 3
  }));

  function drawBiomeCanvas() {
    tick += 0.015;
    ctx.clearRect(0, 0, w, h);
    const mode = BIOMES[currentBiome].p;

    // Draw Radiant Sun in Summer Mode
    if (mode === 'summer') {
      const sx = w * 0.82, sy = h * 0.18, pulse = 1 + Math.sin(tick * 2) * 0.05;
      const halo = ctx.createRadialGradient(sx, sy, 10, sx, sy, 230 * pulse);
      halo.addColorStop(0, 'rgba(254, 240, 138, 0.9)');
      halo.addColorStop(0.25, 'rgba(251, 191, 36, 0.42)');
      halo.addColorStop(0.6, 'rgba(245, 158, 11, 0.12)');
      halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(sx, sy, 230 * pulse, 0, 6.28); ctx.fill();

      ctx.save(); ctx.translate(sx, sy); ctx.rotate(tick * 0.25);
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        ctx.fillStyle = 'rgba(253, 224, 71, 0.14)';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-14, 260); ctx.lineTo(14, 260); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(sx, sy, 42, 0, 6.28); ctx.fill();
    }

    for (const p of pts) {
      p.a += p.spin;
      if (mode === 'snow') {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.65, 0, 6.28); ctx.fill();
        p.y += p.v; p.x += Math.sin(tick + p.y * 0.01) * 0.65;
      } else if (mode === 'flowers') {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        const petalColor = p.c === 0 ? 'rgba(244, 114, 182, 0.85)' : (p.c === 1 ? 'rgba(251, 207, 232, 0.85)' : 'rgba(232, 121, 249, 0.8)');
        ctx.fillStyle = petalColor;
        for (let k = 0; k < 5; k++) {
          ctx.rotate((Math.PI * 2) / 5);
          ctx.beginPath(); ctx.ellipse(0, p.r * 1.1, p.r * 0.55, p.r * 1.05, 0, 0, 6.28); ctx.fill();
        }
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(0, 0, p.r * 0.45, 0, 6.28); ctx.fill();
        ctx.restore();
        p.y += p.v * 0.85; p.x += Math.sin(tick + p.a) * 0.9 + 0.35;
      } else if (mode === 'summer') {
        const glow = 0.35 + Math.sin(tick * 2 + p.a * 4) * 0.35;
        ctx.fillStyle = 'rgba(253, 224, 71, ' + Math.max(0.1, glow) + ')';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.75, 0, 6.28); ctx.fill();
        p.y -= p.v * 0.55; p.x += Math.cos(tick + p.a) * 0.6;
      } else if (mode === 'leaves') {
        const leafCols = ['rgba(249, 115, 22, 0.88)', 'rgba(220, 38, 38, 0.85)', 'rgba(234, 179, 8, 0.88)'];
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a * 1.8);
        ctx.fillStyle = leafCols[p.c];
        ctx.beginPath();
        ctx.moveTo(0, -p.r * 1.8);
        ctx.quadraticCurveTo(p.r * 1.6, 0, 0, p.r * 1.8);
        ctx.quadraticCurveTo(-p.r * 1.6, 0, 0, -p.r * 1.8);
        ctx.fill();
        ctx.restore();
        p.y += p.v * 0.95; p.x += Math.sin(tick + p.y * 0.015) * 1.25;
      }
      if (p.y > h + 15) { p.y = -15; p.x = Math.random() * w; }
      if (p.y < -15) { p.y = h + 15; p.x = Math.random() * w; }
      if (p.x > w + 15) p.x = -15;
      if (p.x < -15) p.x = w + 15;
    }
    requestAnimationFrame(drawBiomeCanvas);
  }
  drawBiomeCanvas();

  const ENGINES = [
    { name: 'DuckDuckGo', url: 'https://duckduckgo.com' },
    { name: 'Google', url: 'https://google.com' },
    { name: 'Brave', url: 'https://brave.com' }
  ];
  let engineIdx = 0;
  document.getElementById('engine-btn').addEventListener('click', () => {
    engineIdx = (engineIdx + 1) % ENGINES.length;
    document.getElementById('engine-btn').textContent = ENGINES[engineIdx].name;
  });

  const DEFAULT_SITES = [
    { label: 'tiktok.com', url: 'https://tiktok.com', d: 'tiktok.com', b: 1 },
    { label: 'youtube.com', url: 'https://youtube.com', d: 'youtube.com', b: 1 },
    { label: 'discord.com', url: 'https://discord.com', d: 'discord.com', b: 1 },
    { label: 'GitHub', url: 'https://github.com', d: 'github.com', b: 1 },
    { label: 'Wikipedia', url: 'https://wikipedia.org', d: 'wikipedia.org', b: 1 }
  ];

  function renderShortcuts() {
    const row = document.getElementById('shortcuts-row');
    row.innerHTML = '';
    let custom = [];
    try { custom = JSON.parse(localStorage.getItem('ss_sites') || '[]'); } catch (e) {}
    DEFAULT_SITES.concat(custom).forEach((s, i) => {
      const chip = document.createElement('div');
      chip.className = 'chip liquid-glass';
      const domain = s.d || s.url.replace('https://', '').replace('http://', '').split('/')[0];
      const img = document.createElement('img');
      img.src = 'https://google.com' + domain + '&sz=32';
      const sp = document.createElement('span');
      sp.textContent = s.label;
      chip.appendChild(img); chip.appendChild(sp);
      chip.addEventListener('click', () => launchUrl(s.url));
      if (!s.b) {
        const del = document.createElement('span');
        del.className = 'del-x'; del.textContent = '✕';
        del.addEventListener('click', (e) => {
          e.stopPropagation();
          custom.splice(i - DEFAULT_SITES.length, 1);
          localStorage.setItem('ss_sites', JSON.stringify(custom));
          renderShortcuts();
        });
        chip.appendChild(del);
      }
      row.appendChild(chip);
    });
  }
  renderShortcuts();

  document.getElementById('add-open-btn').addEventListener('click', () => { document.getElementById('add-modal').style.display = 'flex'; });
  document.getElementById('add-cancel-btn').addEventListener('click', () => { document.getElementById('add-modal').style.display = 'none'; });
  document.getElementById('add-save-btn').addEventListener('click', () => {
    const label = document.getElementById('new-name').value.trim();
    let url = document.getElementById('new-url').value.trim();
    if (!label || !url) return;
    if (!url.startsWith('http://') && !url.startsWith('https://')) url = 'https://' + url;
    let custom = [];
    try { custom = JSON.parse(localStorage.getItem('ss_sites') || '[]'); } catch (e) {}
    custom.push({ label, url });
    localStorage.setItem('ss_sites', JSON.stringify(custom));
    document.getElementById('new-name').value = '';
    document.getElementById('new-url').value = '';
    document.getElementById('add-modal').style.display = 'none';
    renderShortcuts();
  });

  function resolveQuery(q) {
    q = q.trim();
    if (q.startsWith('http://') || q.startsWith('https://')) return q;
    if (q.includes('.') && !q.includes(' ')) return 'https://' + q;
    return ENGINES[engineIdx].url + encodeURIComponent(q);
  }

  let bareConn = null;
  async function launchUrl(raw) {
    if (!raw || !raw.trim()) return;
    const target = resolveQuery(raw);
    const errBox = document.getElementById('uv-error');
    errBox.textContent = 'Connecting...';
    try {
      if (typeof registerSW === 'function') await registerSW();
if (!bareConn && window.BareMux && window.BareMux.BareMuxConnection) {
bareConn = new window.BareMux.BareMuxConnection('/baremux/worker.js');
const wispUrl = (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/wisp/';
if (await bareConn.getTransport() !== '/epoxy/index.mjs') {
await bareConn.setTransport('/epoxy/index.mjs', [{ wisp: wispUrl }]);
}
}
const prefix = (window.__uv$config && window.__uv$config.prefix) ? window.__uv$config.prefix : '/uv/service/';
const encoder = (window.__uv$config && window.__uv$config.encodeUrl) ? window.__uv$config.encodeUrl : encodeURIComponent;
document.getElementById('home-ui').style.display = 'none';
document.getElementById('clock-wrap').style.display = 'none';
document.getElementById('top-right').style.display = 'none';
document.getElementById('proxy-wrap').style.display = 'block';
document.getElementById('dock').style.display = 'flex';
document.getElementById('dock-url').value = target;
document.getElementById('uv-frame').src = prefix + encoder(target);
errBox.textContent = '';
} catch (err) {
errBox.textContent = 'Error: ' + (err && err.message ? err.message : String(err));
}
}
function goHome() {
document.getElementById('proxy-wrap').style.display = 'none';
document.getElementById('dock').style.display = 'none';
document.getElementById('uv-frame').src = 'about:blank';
document.getElementById('home-ui').style.display = 'flex';
document.getElementById('clock-wrap').style.display = 'block';
document.getElementById('top-right').style.display = 'flex';
}
document.getElementById('uv-form').addEventListener('submit', (e) => { e.preventDefault(); launchUrl(document.getElementById('uv-address').value); });
document.getElementById('dock-home').addEventListener('click', goHome);
document.getElementById('dock-back').addEventListener('click', () => document.getElementById('uv-frame').contentWindow.history.back());
document.getElementById('dock-go').addEventListener('click', () => launchUrl(document.getElementById('dock-url').value));
document.getElementById('dock-url').addEventListener('keydown', (e) => { if (e.key === 'Enter') launchUrl(e.target.value); });
let gameTimer, snake, dir, food, score;
document.getElementById('arcade-open-btn').addEventListener('click', () => {
document.getElementById('arcade-modal').style.display = 'flex';
const c = document.getElementById('game-canvas'), g = c.getContext('2d');
snake = [{ x: 9, y: 9 }]; dir = { x: 1, y: 0 }; food = { x: 14, y: 14 }; score = 0;
document.getElementById('game-score').textContent = 'Score: 0';
clearInterval(gameTimer);
gameTimer = setInterval(() => {
const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
if (head.x < 0 || head.x >= 19 || head.y < 0 || head.y >= 19 || snake.some(s => s.x === head.x && s.y === head.y)) {
snake = [{ x: 9, y: 9 }]; dir = { x: 1, y: 0 }; score = 0;
document.getElementById('game-score').textContent = 'Score: 0'; return;
}
snake.unshift(head);
if (head.x === food.x && head.y === food.y) {
score += 10; document.getElementById('game-score').textContent = 'Score: ' + score;
food = { x: Math.floor(Math.random() * 19), y: Math.floor(Math.random() * 19) };
} else snake.pop();
g.fillStyle = '#050814'; g.fillRect(0, 0, 380, 380);
g.fillStyle = '#f43f5e'; g.fillRect(food.x * 20 + 2, food.y * 20 + 2, 16, 16);
snake.forEach((s, i) => { g.fillStyle = i === 0 ? '#fff' : BIOMES[currentBiome].accent; g.fillRect(s.x * 20 + 1, s.y * 20 + 1, 18, 18); });
}, 115);
});
document.getElementById('arcade-close-btn').addEventListener('click', () => { document.getElementById('arcade-modal').style.display = 'none'; clearInterval(gameTimer); });
window.addEventListener('keydown', (e) => {
if ((e.key === 'ArrowUp' || e.key === 'w') && dir && dir.y === 0) dir = { x: 0, y: -1 };
if ((e.key === 'ArrowDown' || e.key === 's') && dir && dir.y === 0) dir = { x: 0, y: 1 };
if ((e.key === 'ArrowLeft' || e.key === 'a') && dir && dir.x === 0) dir = { x: -1, y: 0 };
if ((e.key === 'ArrowRight' || e.key === 'd') && dir && dir.x === 0) dir = { x: 1, y: 0 };
});
});
