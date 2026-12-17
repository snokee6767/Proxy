function updateClock() {
  const n = new Date(), h = n.getHours(), ap = h >= 12 ? 'PM' : 'AM', hr = h % 12 || 12;
  document.getElementById('clock-time').textContent = hr + ':' + String(n.getMinutes()).padStart(2, '0');
  document.getElementById('clock-ampm').textContent = ap;
  document.getElementById('clock-date').textContent = n.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}
updateClock();
setInterval(updateClock, 1000);

const BIOMES = {
  winter: { name: 'snowsearch', icon: '❄', bg: '#050814', accent: '#38bdf8', soft: 'rgba(56,189,248,0.25)', l1: 'rgba(56,189,248,0.26)', l2: 'rgba(99,102,241,0.22)', l3: 'rgba(14,165,233,0.18)', p: 'snow' },
  spring: { name: 'bloomsearch', icon: '🌸', bg: '#060d0b', accent: '#f472b6', soft: 'rgba(244,114,182,0.25)', l1: 'rgba(244,114,182,0.24)', l2: 'rgba(52,211,153,0.20)', l3: 'rgba(251,207,232,0.16)', p: 'petals' },
  summer: { name: 'sunsearch', icon: '☀️', bg: '#0d0804', accent: '#fbbf24', soft: 'rgba(251,191,36,0.28)', l1: 'rgba(251,191,36,0.28)', l2: 'rgba(249,115,22,0.22)', l3: 'rgba(253,224,71,0.18)', p: 'fireflies' },
  autumn: { name: 'leafsearch', icon: '🍂', bg: '#0c0503', accent: '#fb923c', soft: 'rgba(251,146,60,0.26)', l1: 'rgba(234,88,12,0.26)', l2: 'rgba(220,38,38,0.20)', l3: 'rgba(245,158,11,0.18)', p: 'leaves' }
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

const canvas = document.getElementById('particles'), ctx = canvas.getContext('2d');
let w = canvas.width = window.innerWidth, h = canvas.height = window.innerHeight;
window.addEventListener('resize', () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });
const pts = Array.from({ length: 90 }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.2 + 0.9, v: Math.random() * 0.9 + 0.35, a: Math.random() * 6.28, c: i % 3 }));

function drawParticles() {
  ctx.clearRect(0, 0, w, h);
  const mode = BIOMES[currentBiome].p;
  for (const p of pts) {
    p.a += 0.015;
    if (mode === 'snow') {
      ctx.fillStyle = 'rgba(255,255,255,0.72)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill();
      p.y += p.v; p.x += Math.sin(p.a) * 0.3;
    } else if (mode === 'petals') {
      ctx.fillStyle = p.c === 0 ? 'rgba(244,114,182,0.75)' : 'rgba(251,207,232,0.75)';
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.7, p.r * 0.85, 0, 0, 6.28); ctx.fill(); ctx.restore();
      p.y += p.v * 0.8; p.x += Math.sin(p.a) * 0.9 + 0.25;
    } else if (mode === 'fireflies') {
      ctx.fillStyle = 'rgba(253,224,71,' + (0.35 + Math.sin(p.a * 2) * 0.35) + ')';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 1.3, 0, 6.28); ctx.fill();
      p.y -= p.v * 0.6; p.x += Math.cos(p.a) * 0.7;
    } else {
      const cols = ['rgba(249,115,22,0.8)', 'rgba(239,68,68,0.75)', 'rgba(234,179,8,0.78)'];
      ctx.fillStyle = cols[p.c]; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a * 1.4); ctx.fillRect(-p.r, -p.r * 0.6, p.r * 2.2, p.r * 1.2); ctx.restore();
      p.y += p.v * 0.9; p.x += Math.sin(p.a) * 1.1;
    }
    if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
    if (p.y < -12) { p.y = h + 10; p.x = Math.random() * w; }
    if (p.x > w + 10) p.x = -10;
    if (p.x < -10) p.x = w + 10;
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

const ENGINES = [
  { name: 'DuckDuckGo', url: 'https://duckduckgo.com' },
  { name: 'Google', url: 'https://google.com' },
  { name: 'Brave', url: 'https://brave.com' }
];
let engineIdx = 0;
function cycleEngine() {
  engineIdx = (engineIdx + 1) % ENGINES.length;
  document.getElementById('engine-btn').textContent = ENGINES[engineIdx].name;
}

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
    chip.className = 'chip';
    const domain = s.d || s.url.replace('https://', '').replace('http://', '').split('/')[0];
    const img = document.createElement('img');
    img.src = 'https://google.com' + domain + '&sz=32';
    const sp = document.createElement('span');
    sp.textContent = s.label;
    chip.appendChild(img); chip.appendChild(sp);
    chip.onclick = () => launchUrl(s.url);
    if (!s.b) {
      const del = document.createElement('span');
      del.className = 'del-x'; del.textContent = '✕';
      del.onclick = (e) => {
        e.stopPropagation();
        custom.splice(i - DEFAULT_SITES.length, 1);
        localStorage.setItem('ss_sites', JSON.stringify(custom));
        renderShortcuts();
      };
      chip.appendChild(del);
    }
    row.appendChild(chip);
  });
}
renderShortcuts();

function openAddModal() { document.getElementById('add-modal').style.display = 'flex'; }
function closeAddModal() { document.getElementById('add-modal').style.display = 'none'; }
function saveSite() {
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
  closeAddModal();
  renderShortcuts();
}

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

document.getElementById('uv-form').addEventListener('submit', e => {
  e.preventDefault();
  launchUrl(document.getElementById('uv-address').value);
});
document.getElementById('dock-url').addEventListener('keydown', e => {
  if (e.key === 'Enter') launchUrl(e.target.value);
});

let gameTimer, snake, dir, food, score;
function openArcade() {
  document.getElementById('arcade-modal').style.display = 'flex';
  const c = document.getElementById('game-canvas'), g = c.getContext('2d');
  snake = [{ x: 9, y: 9 }]; dir = { x: 1, y: 0 }; food = { x: 14, y: 14 }; score = 0;
  document.getElementById('game-score').textContent = 'Score: 0';
  clearInterval(gameTimer);
  gameTimer = setInterval(() => {
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (head.x < 0 || head.x >= 19 || head.y < 0 || head.y >= 19 || snake.some(s => s.x === head.x && s.y === head.y)) {
      snake = [{ x: 9, y: 9 }]; dir = { x: 1, y: 0 }; score = 0;
document.getElementById('game-score').textContent = 'Score: 0';
return;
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
}
function closeArcade() { document.getElementById('arcade-modal').style.display = 'none'; clearInterval(gameTimer); }
window.addEventListener('keydown', e => {
if ((e.key === 'ArrowUp' || e.key === 'w') && dir && dir.y === 0) dir = { x: 0, y: -1 };
if ((e.key === 'ArrowDown' || e.key === 's') && dir && dir.y === 0) dir = { x: 0, y: 1 };
if ((e.key === 'ArrowLeft' || e.key === 'a') && dir && dir.x === 0) dir = { x: -1, y: 0 };
if ((e.key === 'ArrowRight' || e.key === 'd') && dir && dir.x === 0) dir = { x: 1, y: 0 };
});
