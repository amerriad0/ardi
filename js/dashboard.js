const D = ARDI_DATA, $ = id => document.getElementById(id);
const SVGNS = 'http://www.w3.org/2000/svg';

/* ===== المستخدم ===== */
const ses = ARDI_AUTH.session();
if (ses) { $('uName').textContent = ses.role; $('uInit').textContent = ses.user[0].toUpperCase(); }
$('logout').onclick = () => ARDI_AUTH.logout();

/* ===== أرقام اللوحة من السجل ===== */
D.totals.sales = D.transactions.length;
D.suspicious = D.transactions.filter(t => t.status === 'suspicious').length;
D.normal = D.transactions.length - D.suspicious;
D.totals.leaks = D.leaks.length;
D.totals.watchedOwners = D.owners.filter(o => o.watched).length;
const KPI = {sales: D.totals.sales, sus: D.suspicious, leak: D.totals.leaks, watch: D.totals.watchedOwners, users: D.users.length};
document.querySelectorAll('[data-k]').forEach(el => { el.dataset.n = KPI[el.dataset.k]; });
const aiBadge = document.querySelector('.badge.ai');
if (aiBadge) aiBadge.textContent = D.aiAlerts.length;
const leakBadge = document.querySelector('#menu a[data-view="leaks"] .badge');
if (leakBadge) leakBadge.textContent = D.leaks.length;

/* ===== عدّادات متحركة ===== */
document.querySelectorAll('[data-n]').forEach(el => {
  const t = +el.dataset.n, s = performance.now();
  (function f(n){ const p = Math.min((n - s) / 1400, 1); el.textContent = Math.round(t * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(s);
});

/* ===== أعلى المحافظات + بحث ===== */
const rows = $('rows'), max = D.govs[0][1];
D.govs.forEach(([n, v]) => rows.insertAdjacentHTML('beforeend',
  `<div class="r" data-name="${n}"><span>${n}</span><div class="track"><div data-w="${v / max * 100}"></div></div><b>${v}</b></div>`));
setTimeout(() => rows.querySelectorAll('.track div').forEach(d => d.style.width = d.dataset.w + '%'), 400);
$('q').addEventListener('input', e => {
  const v = e.target.value.trim();
  const view = currentView();
  if (view === 'dashboard') {
    rows.querySelectorAll('.r').forEach(r => r.classList.toggle('hide', v && !r.dataset.name.includes(v)));
  } else if (view === 'ai') renderAlerts(v);
  else if (window.ARDI_VIEWS) ARDI_VIEWS.filter(view, v);
});

/* ===== الدونات ===== */
const donut = $('donut'), C = 2 * Math.PI * 33, tot = D.suspicious + D.normal;
$('mid').innerHTML = `${Math.round(D.normal / tot * 100)}%<small>غير محددة</small>`;
$('legend').innerHTML = `<div><i style="background:var(--accent2)"></i>معاملات محددة للمراجعة (${D.suspicious})</div><div><i style="background:var(--accent)"></i>عمليات غير محددة للمراجعة (${D.normal})</div>`;
let off = 0;
[[D.normal, 'var(--accent)', 'غير محددة للمراجعة'], [D.suspicious, 'var(--accent2)', 'محددة للمراجعة']].forEach(([v, c, l]) => {
  const len = v / tot * C, ci = document.createElementNS(SVGNS, 'circle');
  ['cx', 'cy'].forEach(a => ci.setAttribute(a, 50)); ci.setAttribute('r', 33);
  ci.style.stroke = c; ci.style.strokeDasharray = `0 ${C}`; ci.style.strokeDashoffset = -off;
  donut.appendChild(ci);
  setTimeout(() => ci.style.strokeDasharray = `${len} ${C - len}`, 300);
  ci.addEventListener('mouseenter', () => $('mid').innerHTML = `${Math.round(v / tot * 100)}%<small>${l}</small>`);
  off += len;
});

/* ===== الشارت ===== */
const W = 620, H = 250, pl = 40, pr = 14, pt = 34, pb = 30, ymax = 40, n = D.months.length;
const X = i => pl + i * (W - pl - pr) / (n - 1), Y = v => pt + (1 - v / ymax) * (H - pt - pb);
const smooth = a => { let d = `M${X(0)},${Y(a[0])}`; for (let i = 1; i < a.length; i++) { const m = (X(i - 1) + X(i)) / 2; d += ` C${m},${Y(a[i - 1])} ${m},${Y(a[i])} ${X(i)},${Y(a[i])}`; } return d; };
let g = '';
[0, 10, 20, 30, 40].forEach(v => g += `<line x1="${pl}" x2="${W - pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-dasharray="4 5"/><text x="${pl - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`);
D.months.forEach((m, i) => g += `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${m}</text>`);
const iS = D.sales.indexOf(Math.max(...D.sales)), iU = D.sus.indexOf(Math.max(...D.sus));
const tag = (i, v, txt, col) => `<g><rect x="${X(i) - 46}" y="${Y(v) - 32}" width="92" height="20" rx="6" fill="${col}"/><path d="M${X(i) - 5},${Y(v) - 12} l5,6 l5,-6z" fill="${col}"/><text x="${X(i)}" y="${Y(v) - 18}" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:700">${txt}</text></g>`;
$('chart').insertAdjacentHTML('afterbegin', `
<svg viewBox="0 0 ${W} ${H}"><defs>
<linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a7a28" stop-opacity=".4"/><stop offset="1" stop-color="#4a7a28" stop-opacity="0"/></linearGradient>
<linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9773f" stop-opacity=".35"/><stop offset="1" stop-color="#d9773f" stop-opacity="0"/></linearGradient></defs>${g}
<path d="${smooth(D.sales)} L${X(n - 1)},${Y(0)} L${X(0)},${Y(0)}Z" fill="url(#g1)"/>
<path d="${smooth(D.sus)} L${X(n - 1)},${Y(0)} L${X(0)},${Y(0)}Z" fill="url(#g2)"/>
<path class="draw" d="${smooth(D.sales)}" fill="none" stroke="var(--sales)" stroke-width="3.5" stroke-linecap="round"/>
<path class="draw" d="${smooth(D.sus)}" fill="none" stroke="var(--susp)" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="${X(iS)}" cy="${Y(D.sales[iS])}" r="6" fill="var(--sales)" stroke="#fff" stroke-width="2"/>
<circle cx="${X(iU)}" cy="${Y(D.sus[iU])}" r="6" fill="var(--susp)" stroke="#fff" stroke-width="2"/>
${tag(iS, D.sales[iS], 'أعلى نشاط', '#3d6421')}${tag(iU, D.sus[iU], 'أعلى مراجعة', '#d9773f')}
<line id="cur" y1="${pt}" y2="${H - pb}" stroke="var(--accent)" stroke-dasharray="3 4" opacity="0"/>
<rect id="hit" width="${W}" height="${H}" fill="transparent"/></svg>`);
const svg = document.querySelector('#chart svg'), tip = $('tip'), cur = $('cur');
$('hit').addEventListener('mousemove', e => {
  const r = svg.getBoundingClientRect(), sx = (e.clientX - r.left) / r.width * W;
  let i = Math.round((sx - pl) / ((W - pl - pr) / (n - 1))); i = Math.max(0, Math.min(n - 1, i));
  cur.setAttribute('x1', X(i)); cur.setAttribute('x2', X(i)); cur.style.opacity = 1;
  tip.style.opacity = 1; tip.style.left = (X(i) / W * r.width) + 'px'; tip.style.top = (Y(Math.max(D.sales[i], D.sus[i])) / H * r.height) + 'px';
  tip.innerHTML = `<b>${D.months[i]}</b><br>المعاملات: ${D.sales[i]}<br>محددة للمراجعة: ${D.sus[i]}`;
});
$('hit').addEventListener('mouseleave', () => { tip.style.opacity = 0; cur.style.opacity = 0; });

/* ===== تنبيهات AI ===== */
const lv = {critical: 'حرجة', high: 'عالية', mid: 'متوسطة', low: 'منخفضة'};
function renderAlerts(q) {
  const list = D.aiAlerts.filter(a => !q || (a.title + a.place).includes(q));
  $('alerts').innerHTML = list.length ? list.map(a => `
<div class="alert ${a.level}">
  <div class="score" style="--p:${a.score}"><span>${a.score}/100</span></div>
  <div><h4>${a.title}</h4><p>📍 ${a.place} · ${a.dimension} · أولوية مراجعة ${lv[a.level]} · ${a.time}</p></div>
  <button type="button" data-inv="${a.inv}">فتح تحقيق</button>
</div>`).join('') : '<div class="empty"><b>لا توجد تنبيهات مطابقة</b></div>';
}
renderAlerts('');
$('alerts').addEventListener('click', e => {
  const btn = e.target.closest('button[data-inv]');
  if (btn && window.ARDI_VIEWS) ARDI_VIEWS.openInv(btn.dataset.inv);
});

/* ===== التنقل بين الأقسام ===== */
const PH = {
  dashboard: 'ابحث عن محافظة...',
  ai: 'ابحث في التنبيهات...',
  invest: 'ابحث في ملفات التحقيق...',
  parcels: 'ابحث عن قطعة أو مالك...',
  owners: 'ابحث عن مالك...',
  transactions: 'ابحث في المعاملات...',
  leaks: 'ابحث في الحالات المحددة للمراجعة...',
  reports: 'ابحث داخل التقرير...',
  custom: 'ابحث في المؤشرات...',
  users: 'ابحث عن مستخدم...',
  sources: 'ابحث في المصادر...',
  models: 'ابحث في النماذج...',
  audit: 'ابحث في السجل...',
  settings: 'بحث...'
};
function currentView() {
  const shown = document.querySelector('.view.show');
  return shown ? shown.id.slice(2) : 'dashboard';
}
function show(view, el) {
  const pane = $('v-' + view);
  if (!pane) return;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('show'));
  pane.classList.add('show');
  document.querySelectorAll('#menu a').forEach(x => x.classList.remove('active'));
  if (el) el.classList.add('active');
  const home = view === 'dashboard';
  if (home) $('title').innerHTML = 'مرحباً بك في <em>أرضي</em> 👋';
  else $('title').textContent = (el && el.dataset.title) || '';
  document.title = home ? 'ARDI | لوحة التحكم' : 'ARDI | ' + ((el && el.dataset.title) || '');
  $('q').value = '';
  $('q').placeholder = PH[view] || 'بحث...';
  $('q').parentElement.style.visibility = view === 'settings' ? 'hidden' : 'visible';
  if (view !== 'dashboard') rows.querySelectorAll('.r').forEach(r => r.classList.remove('hide'));
  if (view === 'ai') renderAlerts('');
  if (window.ARDI_VIEWS) ARDI_VIEWS.onShow(view);
  if (location.hash.slice(1) !== view) history.replaceState(null, '', '#' + view);
  window.scrollTo(0, 0);
}
document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  show(a.dataset.view, a);
}));

const menuEl = $('menu'), menuUp = $('menuUp'), menuDown = $('menuDown');
function syncMenuArrows(){
  const max = menuEl.scrollHeight - menuEl.clientHeight;
  menuUp.disabled = menuEl.scrollTop <= 1;
  menuDown.disabled = menuEl.scrollTop >= max - 1;
}
function stepMenu(dir){ menuEl.scrollBy({top: dir * 96, behavior: 'smooth'}); }
menuUp.onclick = () => stepMenu(-1);
menuDown.onclick = () => stepMenu(1);
menuEl.addEventListener('scroll', syncMenuArrows);
window.addEventListener('resize', syncMenuArrows);
syncMenuArrows();

const appEl = document.querySelector('.app');
const sideBtn = $('sideToggle');
let sideTimer;
function setSide(off){
  appEl.classList.add('side-moving');
  appEl.classList.toggle('side-off', off);
  document.querySelector('.sidebar').inert = off;
  sideBtn.setAttribute('aria-expanded', off ? 'false' : 'true');
  sideBtn.setAttribute('aria-label', off ? 'إظهار القائمة' : 'إخفاء القائمة');
  sideBtn.title = off ? 'إظهار القائمة' : 'إخفاء القائمة';
  try { localStorage.setItem('ardi-side', off ? 'off' : 'on'); } catch (e) {}
  clearTimeout(sideTimer);
  sideTimer = setTimeout(() => { appEl.classList.remove('side-moving'); syncMenuArrows(); }, 340);
}
if (localStorage.getItem('ardi-side') === 'off') setSide(true);
sideBtn.onclick = () => setSide(!appEl.classList.contains('side-off'));

/* ===== الثيم والإشعارات ===== */
if (localStorage.getItem('ardi-theme') === 'dark') document.body.classList.add('dark');
$('theme').onclick = () => { document.body.classList.toggle('dark'); try { localStorage.setItem('ardi-theme', document.body.classList.contains('dark') ? 'dark' : 'light'); } catch (e) {} };
$('bell').onclick = e => { e.stopPropagation(); $('notes').classList.toggle('show'); };
document.addEventListener('click', () => $('notes').classList.remove('show'));
document.querySelectorAll('#notes [data-go]').forEach(d => d.onclick = () => {
  const a = document.querySelector(`#menu a[data-view="${d.dataset.go}"]`);
  if (a) show(d.dataset.go, a);
});
const start = location.hash.slice(1);
if (start && start !== 'dashboard') {
  const link = document.querySelector(`#menu a[data-view="${start}"]`);
  if (link) show(start, link);
}
