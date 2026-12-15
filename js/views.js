/* ===== شاشات العمل: تحقيق، بيانات، تحليل، إدارة ===== */
(function () {
  const D = ARDI_DATA;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = n => Number(n).toLocaleString('en-US') + ' د.أ';
  const INVEST = {open:['مفتوح','info'], review:['قيد المراجعة','warn'], closed:['مغلق','ok']};
  const TX = {normal:['غير محددة للمراجعة','ok'], suspicious:['محددة للمراجعة','bad'], review:['قيد التدقيق','warn']};
  const LEAK = {investigation:['قيد المراجعة','warn'], prosecution:['محالة للمراجعة القانونية','info'], court:['بانتظار مراجعة مختصة','info'], ruled:['مراجعة مكتملة','bad'], closed:['مغلقة','ok']};
  const USER = {active:['نشط','ok'], suspended:['موقوف','bad']};
  const SRC = {ok:['متاح في المحاكاة','ok'], warn:['متقطع في المحاكاة','warn'], bad:['غير متاح في المحاكاة','bad']};
  const MODEL = {active:['مفعّل للعرض','ok'], beta:['مقترح','warn'], off:['متوقف للعرض','bad']};
  const WIDGETS = [
    {id:'kpis', name:'مؤشرات النظرة العامة', wide:true},
    {id:'dist', name:'توزيع المعاملات', wide:false},
    {id:'govs', name:'أعلى المحافظات', wide:false},
    {id:'trend', name:'اتجاه المعاملات المحددة للمراجعة', wide:true},
    {id:'alerts', name:'أحدث تنبيهات AI', wide:false},
    {id:'leaks', name:'الحالات المحددة للمراجعة حسب الحالة', wide:false}
  ];
  const VIEW_OF = {invest:'invest', parcel:'parcels', owner:'owners', tx:'transactions', leak:'leaks', user:'users', source:'sources', model:'models'};

  let q = '';
  let drawn = null;
  let toastTimer = 0;
  let reportRows = [];
  let reportHead = [];
  let reportTitle = '';
  let boardOrder = WIDGETS.map(w => w.id);
  let boardOn = Object.fromEntries(WIDGETS.map(w => [w.id, true]));

  const pill = (map, key) => {
    const row = map[key] || [key, 'info'];
    return `<span class="pill ${row[1]}">${esc(row[0])}</span>`;
  };
  const hit = (...parts) => !q || parts.join(' ').toLowerCase().includes(q.toLowerCase());
  const riskPill = score => score == null ? '<span class="pill info">غير محسوبة</span>' : score >= 90 ? '<span class="pill bad">حرجة</span>' : score >= 80 ? '<span class="pill bad">عالية</span>' : score >= 70 ? '<span class="pill warn">متوسطة</span>' : '<span class="pill ok">منخفضة</span>';
  const riskKey = score => score == null ? 'none' : score >= 90 ? 'critical' : score >= 80 ? 'high' : score >= 70 ? 'mid' : 'low';

  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }
  function log(action, target) {
    D.audit.unshift({id:'A-' + Date.now(), time:'الآن', user:'admin', action, target});
    if ($('v-audit').classList.contains('show')) renderAudit();
  }
  function stats(items) {
    return items.map(([n, label, icon, warn]) => `
      <div class="stat${warn ? ' warn' : ''}"><div class="ic"><svg viewBox="0 0 24 24"><use href="#${icon}"/></svg></div>
      <div><b>${esc(n)}</b><span>${esc(label)}</span></div></div>`).join('');
  }
  function table(heads, body) {
    if (!body) return `<div class="empty"><b>لا توجد نتائج</b>جرّب عبارة أقصر أو أعد ضبط التصفية.<div style="margin-top:12px"><button type="button" class="btn ghost sm" data-act="reset">إعادة ضبط</button></div></div>`;
    return `<div class="table-card"><table class="data"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`;
  }
  function meta(n, what) {
    return `<div class="meta">${n} ${what}${q ? ' · البحث: ' + esc(q) : ''} · اضغط الصف للتفاصيل</div>`;
  }

  function sel(id) { return $(id) ? $(id).value : ''; }
  function inPeriod(iso) {
    const p = sel('repPeriod');
    if (!iso || !p || p === 'half') return true;
    if (p === 'month') return iso >= '2026-04-01';
    if (p === 'quarter') return iso >= '2026-01-01';
    if (p === 'year') return iso >= '2026-01-01' && iso < '2027-01-01';
    return true;
  }

  function renderInvest() {
    const st = sel('investStatus'), rk = sel('investRisk');
    const rows = D.investigations.filter(i =>
      (!st || i.status === st) && (!rk || riskKey(i.score) === rk) &&
      hit(i.id, i.title, i.gov, i.tx, ...(i.parties || [])));
    $('investStats').innerHTML = stats([
      [D.investigations.filter(i => i.status === 'open').length, 'ملفات مفتوحة', 'i-invest'],
      [D.investigations.filter(i => i.status === 'review').length, 'قيد المراجعة', 'i-audit'],
      [D.investigations.filter(i => i.status === 'closed').length, 'مغلقة', 'i-tx'],
      [D.investigations.filter(i => i.score >= 80).length, 'أولوية عالية أو حرجة', 'i-leak', true]
    ]);
    $('investList').innerHTML = meta(rows.length, 'ملف') + table(
      ['الملف','القضية','المحافظة','درجة الشذوذ','الحالة','فُتح في'],
      rows.map(i => `<tr data-open="invest" data-id="${esc(i.id)}">
        <td><b>${esc(i.id)}</b></td><td>${esc(i.title)}</td><td>${esc(i.gov)}</td>
        <td>${i.score == null ? "—" : i.score + "/100"} ${riskPill(i.score)}</td><td>${pill(INVEST, i.status)}</td><td>${esc(i.opened)}</td></tr>`).join(''));
  }

  function renderParcels() {
    const g = sel('parcelGov');
    const rows = D.parcels.filter(p => (!g || p.gov === g) && hit(p.id, p.gov, p.loc, p.basin, p.plot, p.owner, p.use));
    const area = D.parcels.reduce((s, p) => s + p.area, 0);
    $('parcelStats').innerHTML = stats([
      [D.parcels.length, 'قطع في سجل المراجعة', 'i-land'],
      [area.toFixed(1), 'مجموع المساحة (دونم)', 'i-report'],
      [D.parcels.filter(p => p.watched).length, 'قطع مدرجة للمراجعة', 'i-leak', true],
      [D.totals.parcels.toLocaleString('en-US'), 'إجمالي قيود السجل', 'i-db']
    ]);
    $('parcelList').innerHTML = meta(rows.length, 'قطعة') + table(
      ['القطعة','الموقع','الحوض','المساحة','المالك','قائمة المراجعة'],
      rows.map(p => `<tr data-open="parcel" data-id="${esc(p.id)}">
        <td><b>${esc(p.id)}</b></td><td>${esc(p.gov)} · ${esc(p.loc)}</td><td>${esc(p.basin)} · ${esc(p.plot)}</td>
        <td>${p.area} دونم</td><td>${esc(p.owner)}</td><td>${p.watched ? pill({1:['مدرج للمراجعة','warn']}, 1) : pill({1:['غير محددة للمراجعة','ok']}, 1)}</td></tr>`).join(''));
  }

  function renderOwners() {
    const w = sel('ownerWatch');
    const rows = D.owners.filter(o => (w === '' || (w === 'yes' ? o.watched : !o.watched)) && hit(o.name, o.nid, o.city, o.id));
    $('ownerStats').innerHTML = stats([
      [D.owners.length, 'ملفات معروضة', 'i-owner'],
      [D.owners.filter(o => o.watched).length, 'منها مدرج للمراجعة', 'i-leak', true],
      [D.owners.filter(o => !o.watched).length, 'ملفات غير مدرجة للمراجعة', 'i-ai'],
      [D.owners.reduce((n,o)=>n+o.tx,0), 'ارتباطات أطراف بالمعاملات', 'i-usermgr']
    ]);
    $('ownerList').innerHTML = meta(rows.length, 'مالك') + table(
      ['المالك','رقم الهوية','المدينة','القطع','المعاملات','إدراج للمراجعة','الحالة'],
      rows.map(o => `<tr data-open="owner" data-id="${esc(o.id)}">
        <td><div class="who"><span class="av">${esc(o.name.trim()[0])}</span><b>${esc(o.name)}</b></div></td>
        <td>${esc(o.nid)}</td><td>${esc(o.city)}</td><td>${o.parcels}</td><td>${o.tx}</td>
        <td>${o.watched ? "مرتبط" : "—"}</td><td>${o.watched ? '<span class="pill warn">مدرج للمراجعة</span>' : '<span class="pill ok">غير محدد للمراجعة</span>'}</td></tr>`).join(''));
  }

  function renderTx() {
    const ty = sel('txType'), st = sel('txStatus');
    const rows = D.transactions.filter(t => (!ty || t.type === ty) && (!st || t.status === st) && hit(t.id, t.gov, t.seller, t.buyer, t.parcel, t.type));
    $('txStats').innerHTML = stats([
      [D.transactions.length, 'في سجل المراجعة', 'i-tx'],
      [D.transactions.filter(t => t.status === 'suspicious').length, 'محددة للمراجعة', 'i-leak', true],
      [D.transactions.filter(t => t.status === 'review').length, 'قيد التدقيق', 'i-audit'],
      [D.transactions.filter(t=>t.type==='بيع').length, 'معاملات البيع المعروضة', 'i-land']
    ]);
    $('txList').innerHTML = meta(rows.length, 'معاملة') + table(
      ['المعاملة','النوع','المحافظة','البائع','المشتري','المبلغ','الحالة'],
      rows.map(t => `<tr data-open="tx" data-id="${esc(t.id)}">
        <td><b>${esc(t.id)}</b></td><td>${esc(t.type)}</td><td>${esc(t.gov)}</td>
        <td>${esc(t.seller)}</td><td>${esc(t.buyer)}</td><td>${money(t.amount)}</td><td>${pill(TX, t.status)}</td></tr>`).join(''));
  }

  function renderLeaks() {
    const st = sel('leakStatus');
    const rows = D.leaks.filter(l => (!st || l.status === st) && hit(l.id, l.title, l.gov, l.loc, l.owner));
    $('leakStats').innerHTML = stats([
      [D.leaks.length, 'قضايا مسجّلة', 'i-leak', true],
      [D.leaks.filter(l => l.status === 'investigation').length, 'قيد المراجعة', 'i-invest'],
      [D.leaks.filter(l => l.status === 'prosecution' || l.status === 'court').length, 'محالة لمراجعة مختصة', 'i-audit'],
      [D.leaks.filter(l => l.status === 'closed' || l.status === 'ruled').length, 'مكتملة أو مغلقة', 'i-tx']
    ]);
    $('leakList').innerHTML = meta(rows.length, 'قضية') + table(
      ['القضية','الوصف','الموقع','المساحة','حالة المتابعة','التاريخ'],
      rows.map(l => `<tr data-open="leak" data-id="${esc(l.id)}">
        <td><b>${esc(l.id)}</b></td><td>${esc(l.title)}</td><td>${esc(l.gov)} · ${esc(l.loc)}</td>
        <td>${l.area} دونم</td><td>${pill(LEAK, l.status)}</td><td>${esc(l.date)}</td></tr>`).join(''));
  }

  function renderReports() {
    const gov = sel('repGov'), type = sel('repType') || 'sales';
    const periodLabel = $('repPeriod') ? $('repPeriod').selectedOptions[0].textContent : '';
    const typeLabel = $('repType') ? $('repType').selectedOptions[0].textContent : '';
    let rows = [], heads = [], title = '';
    if (type === 'leaks') {
      rows = D.leaks.filter(l => (!gov || l.gov === gov) && inPeriod(l.iso) && hit(l.title, l.gov, l.owner, l.id));
      heads = ['القضية','العنوان','المحافظة','المساحة','الحالة','التاريخ'];
      title = 'الحالات المحددة للمراجعة';
      reportRows = rows.map(l => [l.id, l.title, l.gov, l.area + ' دونم', LEAK[l.status][0], l.date]);
    } else if (type === 'watch') {
      rows = D.owners.filter(o => o.watched && (!gov || o.city === gov) && hit(o.name, o.city, o.nid));
      heads = ['المالك','المدينة','القطع','المعاملات','إدراج للمراجعة'];
      title = 'الأطراف مدرجة للمراجعة';
      reportRows = rows.map(o => [o.name, o.city, o.parcels, o.tx, o.watched ? 'مرتبط' : '—']);
    } else {
      rows = D.transactions.filter(t => (!gov || t.gov === gov) && (type === 'sales' || t.status === 'suspicious') && inPeriod(t.iso) && hit(t.id, t.seller, t.buyer, t.gov));
      heads = ['المعاملة','النوع','المحافظة','الأطراف','المبلغ','التاريخ','الحالة'];
      title = type === 'sus' ? 'المعاملات المحددة للمراجعة' : 'المعاملات الكلية';
      reportRows = rows.map(t => [t.id, t.type, t.gov, t.seller + ' ← ' + t.buyer, money(t.amount), t.date, TX[t.status][0]]);
    }
    reportHead = heads;
    reportTitle = `${title} · ${periodLabel}${gov ? ' · ' + gov : ' · كل المحافظات'}`;
    const body = rows.map((r, i) => `<tr><td>${reportRows[i].map(esc).join('</td><td>')}</td></tr>`).join('');
    const note = type === 'watch' ? '<div class="meta">قائمة المراجعة حالة حالية، لذلك فلتر الفترة لا يغيّرها.</div>' : '';
    $('repOut').innerHTML = `<div class="box" style="margin:0"><div class="th"><h3>${esc(reportTitle)}</h3><span>${rows.length} صف · ${esc(typeLabel)}</span></div>${note}${table(heads, body)}</div>`;
  }

  function widgetHtml(id) {
    if (id === 'kpis') {
      return `<div class="stats">${stats([
        [D.totals.sales, 'المعاملات الكلية', 'i-land'],
        [D.totals.suspicious, 'معاملات محددة للمراجعة', 'i-leak', true],
        [D.totals.leaks, 'ملفات مراجعة', 'i-tx'],
        [D.totals.watchedOwners, 'مدرج للمراجعة', 'i-owner', true]
      ])}</div>`;
    }
    if (id === 'dist') {
      const tot = D.suspicious + D.normal, a = Math.round(D.normal / tot * 100), b = 100 - a;
      return `<div class="mini-row"><span>غير محددة للمراجعة</span><div class="track"><div style="width:${a}%"></div></div><b>${D.normal}</b></div>
        <div class="mini-row"><span>محددة للمراجعة</span><div class="track"><div style="width:${b}%;background:var(--susp)"></div></div><b>${D.suspicious}</b></div>
        <p class="meta" style="margin-top:8px">${a}% من المعاملات ظاهرة كعمليات غير محددة للمراجعة.</p>`;
    }
    if (id === 'govs') {
      const max = D.govs[0][1];
      return D.govs.map(([n, v]) => `<div class="mini-row"><span>${esc(n)}</span><div class="track"><div style="width:${Math.round(v / max * 100)}%"></div></div><b>${v}</b></div>`).join('');
    }
    if (id === 'trend') {
      const ymax = 40;
      return `<div class="mbars">${D.months.map((m, i) => `<div class="col"><div class="cols">
        <i style="height:${Math.round(D.sales[i] / ymax * 100)}%"></i>
        <i class="s" style="height:${Math.round(D.sus[i] / ymax * 100)}%"></i></div><em>${esc(m)}</em></div>`).join('')}</div>
        <div class="chart-legend" style="margin-top:8px"><span><i style="background:var(--sales)"></i>المعاملات</span><span><i style="background:var(--susp)"></i>مراجعة</span></div>`;
    }
    if (id === 'alerts') {
      return D.aiAlerts.slice(0, 3).map(a => `<div class="doc"><div><b>${esc(a.title)}</b><div class="meta" style="margin:2px 0 0">${esc(a.place)} · ${a.score}/100</div></div>${riskPill(a.score)}</div>`).join('');
    }
    const counts = {};
    D.leaks.forEach(l => { counts[l.status] = (counts[l.status] || 0) + 1; });
    return Object.keys(LEAK).map(k => `<div class="mini-row"><span>${LEAK[k][0]}</span><div class="track"><div style="width:${(counts[k] || 0) / D.leaks.length * 100}%"></div></div><b>${counts[k] || 0}</b></div>`).join('');
  }

  function renderCustom() {
    $('pick').innerHTML = boardOrder.map(id => {
      const w = WIDGETS.find(x => x.id === id);
      const hide = q && !w.name.includes(q) ? ' hide' : '';
      return `<div class="pick-row${hide}">
        <label><input type="checkbox" data-act="board" data-id="${id}" ${boardOn[id] ? 'checked' : ''}>${esc(w.name)}</label>
        <button type="button" class="btn ghost sm" data-act="move" data-id="${id}" data-dir="up" aria-label="لأعلى">↑</button>
        <button type="button" class="btn ghost sm" data-act="move" data-id="${id}" data-dir="down" aria-label="لأسفل">↓</button>
      </div>`;
    }).join('');
    const on = boardOrder.filter(id => boardOn[id]);
    $('board').innerHTML = on.length ? on.map(id => {
      const w = WIDGETS.find(x => x.id === id);
      return `<div class="box ${w.wide ? 'w-wide' : ''}" style="margin:0"><h3>${esc(w.name)}</h3>${widgetHtml(id)}</div>`;
    }).join('') : '<div class="empty w-wide"><b>اللوحة فارغة</b>فعّل مؤشراً واحداً على الأقل من القائمة.</div>';
  }

  function saveBoard() {
    try { localStorage.setItem('ardi-board', JSON.stringify({order: boardOrder, on: boardOn})); } catch (e) {}
  }
  function loadBoard() {
    try {
      const raw = JSON.parse(localStorage.getItem('ardi-board') || 'null');
      if (!raw || !Array.isArray(raw.order)) return;
      const known = new Set(WIDGETS.map(w => w.id));
      const order = raw.order.filter(id => known.has(id));
      WIDGETS.forEach(w => { if (!order.includes(w.id)) order.push(w.id); });
      boardOrder = order;
      boardOn = {...boardOn, ...raw.on};
    } catch (e) {}
  }

  function renderUsers() {
    const role = sel('userRole');
    const rows = D.users.filter(u => (!role || u.role === role) && hit(u.name, u.user, u.email, u.role));
    $('userStats').innerHTML = stats([
      [D.users.length, 'حسابات الجهات المختصة', 'i-usermgr'],
      [D.users.filter(u => u.status === 'active').length, 'نشطة', 'i-owner'],
      [D.users.filter(u => u.status === 'suspended').length, 'موقوفة', 'i-leak', true],
      [new Set(D.users.map(u => u.role)).size, 'أدوار مستخدمة', 'i-set']
    ]);
    $('userList').innerHTML = meta(rows.length, 'مستخدم') + table(
      ['الاسم','اسم الدخول','الدور','الحالة','آخر نشاط',''],
      rows.map(u => `<tr data-open="user" data-id="${esc(u.id)}">
        <td><div class="who"><span class="av">${esc(u.name.trim()[0])}</span><b>${esc(u.name)}</b></div></td>
        <td>${esc(u.user)}</td><td>${esc(u.role)}</td><td>${pill(USER, u.status)}</td><td>${esc(u.last)}</td>
        <td><button type="button" class="btn ghost sm" data-act="user-status" data-id="${esc(u.id)}">${u.status === 'active' ? 'إيقاف' : 'تفعيل'}</button></td></tr>`).join(''));
  }

  function renderSources() {
    const rows = D.sources.filter(s => hit(s.name, s.type, s.records));
    $('sourceStats').innerHTML = stats([
      [D.sources.filter(s => s.status === 'ok').length, 'مصادر متصلة', 'i-db'],
      [D.sources.filter(s => s.status === 'warn').length, 'استجابة متقطعة', 'i-audit'],
      [D.sources.filter(s => s.status === 'bad').length, 'مصدر متعطل', 'i-leak', true],
      [D.sources.length, 'إجمالي المصادر', 'i-set']
    ]);
    $('sourceList').innerHTML = `<div class="cards">${rows.map(s => `
      <article class="cardx" data-open="source" data-id="${esc(s.id)}">
        <div class="top"><h4>${esc(s.name)}</h4>${pill(SRC, s.status)}</div>
        <p>${esc(s.type)} · ${esc(s.records)}<br>آخر مزامنة: ${esc(s.synced)}</p>
        <div class="bar ${s.busy ? 'busy' : ''}"><span style="width:${s.status === 'ok' ? 100 : s.status === 'warn' ? 55 : 12}%"></span></div>
        <div class="acts"><button type="button" class="btn sm" data-act="sync" data-id="${esc(s.id)}" ${s.busy ? 'disabled' : ''}>${s.busy ? 'جارٍ المزامنة…' : 'مزامنة الآن'}</button></div>
      </article>`).join('') || '<div class="empty"><b>لا توجد مصادر مطابقة</b></div>'}</div>`;
  }

  function renderModels() {
    const rows = D.models.filter(m => hit(m.name, m.ver, m.desc));
    const active = D.models.filter(m => m.status === 'active');
    const avg = '—';
    $('modelStats').innerHTML = stats([
      [active.length, 'نماذج مفعّلة للعرض', 'i-model'],
      [avg + (avg === '—' ? '' : '%'), 'نتائج التقييم (غير متاحة)' , 'i-ai'],
      [D.models.filter(m => m.status === 'beta').length, 'نماذج مقترحة', 'i-audit'],
      [D.models.filter(m => m.status === 'off').length, 'متوقفة', 'i-set']
    ]);
    $('modelList').innerHTML = `<div class="cards">${rows.map(m => `
      <article class="cardx" data-open="model" data-id="${esc(m.id)}">
        <div class="top"><h4>${esc(m.name)}</h4>${pill(MODEL, m.status)}</div>
        <p>${esc(m.ver)} · التقييم: لم يبدأ · ${esc(m.samples)}<br>${esc(m.desc)}</p>
        <div class="bar ${m.busy ? 'busy' : ''}"><span style="width:0%"></span></div>
        <div class="acts">
          <button type="button" class="btn sm" data-act="retrain" data-id="${esc(m.id)}" ${m.busy ? 'disabled' : ''}>${m.busy ? 'يعيد التدريب…' : 'التدريب لاحقاً'}</button>
          <button type="button" class="btn ghost sm" data-act="model-on" data-id="${esc(m.id)}">${m.status === 'active' ? 'إيقاف' : 'تفعيل'}</button>
        </div>
      </article>`).join('') || '<div class="empty"><b>لا توجد نماذج مطابقة</b></div>'}</div>`;
  }

  function syncAuditTypes() {
    const types = [...new Set(D.audit.map(a => a.action))];
    const cur = $('auditType').value;
    const have = [...$('auditType').options].slice(1).map(o => o.value);
    if (have.join('|') === types.join('|')) return;
    $('auditType').innerHTML = '<option value="">كل الإجراءات</option>' + types.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
    if ([...$('auditType').options].some(o => o.value === cur)) $('auditType').value = cur;
    if ($('auditType')._ddlRefresh) $('auditType')._ddlRefresh();
  }
  function renderAudit() {
    syncAuditTypes();
    const ty = sel('auditType');
    const rows = D.audit.filter(a => (!ty || a.action === ty) && hit(a.user, a.action, a.target, a.time, a.id));
    $('auditStats').innerHTML = stats([
      [D.audit.length, 'أحداث في السجل', 'i-audit'],
      [D.audit.filter(a => a.time === 'الآن' || a.time.startsWith('11 أبريل')).length, 'أحداث ظاهرة اليوم', 'i-report'],
      [new Set(D.audit.map(a => a.user)).size, 'جهات ظهرت في السجل', 'i-owner'],
      ['مقفل', 'لا تعديل ولا حذف', 'i-usermgr']
    ]);
    $('auditList').innerHTML = meta(rows.length, 'حدث') + table(
      ['الوقت','المستخدم','الإجراء','الهدف'],
      rows.map(a => `<tr><td>${esc(a.time)}</td><td>${esc(a.user)}</td><td>${esc(a.action)}</td><td>${esc(a.target)}</td></tr>`).join(''));
  }

  const renderers = {
    invest: renderInvest, parcels: renderParcels, owners: renderOwners, transactions: renderTx,
    leaks: renderLeaks, reports: renderReports, custom: renderCustom, users: renderUsers,
    sources: renderSources, models: renderModels, audit: renderAudit
  };

  function ownerByName(name) { return D.owners.find(o => o.name === name); }
  function parcelOf(id) { return D.parcels.find(p => p.id === id); }

  // Illustrative dimensions inferred from the existing demo note, not model attribution.
  function anomalyDetails(t) {
    const note = t.note || '';
    const review = t.status === 'suspicious' || t.status === 'review';
    const dims = [
      ['المالي', /السعر أقل|الفرق عن التقدير/],
      ['الزمني', /خلال|بأيام|بثلاثة أيام/],
      ['الجغرافي', /مجاورة/],
      ['المرتبط بالملكية', /تغيّرت الملكية/],
      ['السلوكي', /تكررت أطراف|أكثر من عقد|شبكة|رابع معاملة/],
      ['الإداري', /لا تطابق|بانتظار مطابقة/]
    ];
    const inv = D.investigations.find(i => i.tx === t.id && Number.isFinite(i.score));
    const alert = inv && D.aiAlerts.find(a => a.inv === inv.id && Number.isFinite(a.score));
    const score = alert ? alert.score : null;
    return `<div class="h-sec">درجة الشذوذ وأولوية المراجعة</div>
      <div class="doc"><span>${score == null ? 'درجة الشذوذ غير محسوبة' : 'درجة التنبيه المرتبط (توضيحية)'}</span><b>${score == null ? '—' : esc(score) + '/100'}</b></div>
      ${score == null ? '' : `<div class="doc"><span>أولوية التنبيه المرتبط (توضيحية)</span>${riskPill(score)}</div>`}
      <div class="h-sec">أبعاد الشذوذ الستة</div>
      <p class="meta">تصنيف توضيحي لسبب المراجعة المكتوب، وليس ناتج تحليل نموذج مدرّب.</p>
      <div class="docs">${dims.map(([label, pattern]) => `<div class="doc"><span>${esc(label)}</span><span class="pill ${review && pattern.test(note) ? 'warn' : 'info'}">${review && pattern.test(note) ? 'مرتبط بالملاحظة' : 'غير مقيّم'}</span></div>`).join('')}</div>
      <p class="meta">عدم تقييم بُعد لا يعني سلامة المعاملة. القرار النهائي للمراجعة البشرية المختصة.</p>`;
  }

  function draw(kind, id) {
    const body = $('dBody');
    let title = '', html = '';
    if (kind === 'invest') {
      const i = D.investigations.find(x => x.id === id); if (!i) return;
      title = i.id;
      const col = i.score >= 90 ? '#b92e2e' : i.score >= 80 ? '#d9553a' : i.score >= 70 ? '#e0a43a' : 'var(--accent)';
      html = `<div class="head-score"><div class="score" style="--p:${i.score ?? 0};--c:${col}"><span>${i.score == null ? "—" : i.score + "/100"}</span></div><div><b>${esc(i.title)}</b><div class="meta" style="margin:4px 0 0">${esc(i.gov)} · ${pill(INVEST, i.status)}</div></div></div>
        <div class="kv"><span>فُتح في</span><b>${esc(i.opened)}</b><span>المعاملة</span><b><button type="button" class="jump" data-act="jump" data-kind="tx" data-id="${esc(i.tx)}">${esc(i.tx)}</button></b></div>
        <div class="h-sec">الأطراف</div><div class="chips">${i.parties.map(p => {
          const o = ownerByName(p);
          return o ? `<button type="button" class="chip jump" data-act="jump" data-kind="owner" data-id="${esc(o.id)}">${esc(p)}</button>` : `<span class="chip">${esc(p)}</span>`;
        }).join('')}</div>
        <div class="h-sec">المستندات</div><div class="docs">${i.docs.map((d, n) => `<div class="doc"><span>${esc(d.name)}</span><button type="button" class="btn ghost sm" data-act="toggle-doc" data-id="${esc(i.id)}" data-doc="${n}">${d.ok ? 'مكتمل' : 'تعليم كمكتمل'}</button></div>`).join('')}</div>
        <div class="h-sec">تغيير الحالة</div>
        <select id="invState">${Object.keys(INVEST).map(k => `<option value="${k}"${k === i.status ? ' selected' : ''}>${INVEST[k][0]}</option>`).join('')}</select>
        <div class="acts"><button type="button" class="btn sm" data-act="set-inv" data-id="${esc(i.id)}">حفظ الحالة</button></div>
        <div class="h-sec">ملاحظة تحقيق</div>
        <textarea id="invNote" placeholder="أضف ما تم التحقق منه…"></textarea>
        <div class="acts"><button type="button" class="btn sm" data-act="save-note" data-id="${esc(i.id)}">إضافة للسجل</button></div>
        <div class="h-sec">مسار الملف</div><div class="tl">${i.timeline.map(e => `<div class="ev">${esc(e.e)}<small>${esc(e.t)}</small></div>`).join('')}</div>`;
    } else if (kind === 'parcel') {
      const p = parcelOf(id); if (!p) return;
      const owner = ownerByName(p.owner);
      title = p.id;
      html = `<div class="kv"><span>الموقع</span><b>${esc(p.gov)} · ${esc(p.loc)}</b><span>الحوض</span><b>${esc(p.basin)} · ${esc(p.plot)}</b><span>المساحة</span><b>${p.area} دونم</b><span>الاستعمال</span><b>${esc(p.use)}</b><span>المالك</span><b>${owner ? `<button type="button" class="jump" data-act="jump" data-kind="owner" data-id="${esc(owner.id)}">${esc(p.owner)}</button>` : esc(p.owner)}</b><span>قائمة المراجعة</span><b>${p.watched ? 'مدرج للمراجعة' : 'لا'}</b></div>
        <div class="h-sec">تاريخ الملكية</div><div class="tl">${p.history.map(h => `<div class="ev">${esc(h.owner)} — ${esc(h.note)}<small>${esc(h.date)}</small></div>`).join('')}</div>
        <div class="h-sec">معاملات القطعة</div>${txLinks(D.transactions.filter(t => t.parcel === p.id))}`;
    } else if (kind === 'owner') {
      const o = D.owners.find(x => x.id === id); if (!o) return;
      title = o.name;
      const pcs = D.parcels.filter(p => p.owner === o.name);
      const txs = D.transactions.filter(t => t.buyer === o.name || t.seller === o.name);
      html = `<div class="kv"><span>الهوية</span><b>${esc(o.nid)}</b><span>المدينة</span><b>${esc(o.city)}</b><span>الهاتف</span><b>${esc(o.phone)}</b><span>إدراج للمراجعة</span><b>${o.watched ? "مرتبط" : "—"}</b><span>الحالة</span><b>${o.watched ? 'مدرج للمراجعة' : 'غير محدد للمراجعة'}</b></div>
        <div class="acts"><button type="button" class="btn sm ${o.watched ? 'soft' : ''}" data-act="watch" data-id="${esc(o.id)}">${o.watched ? 'إزالة من قائمة المراجعة' : 'إضافة لقائمة المراجعة'}</button></div>
        <div class="h-sec">القطع</div><div class="chips">${pcs.length ? pcs.map(p => `<button type="button" class="chip jump" data-act="jump" data-kind="parcel" data-id="${esc(p.id)}">${esc(p.id)} · ${esc(p.loc)}</button>`).join('') : '<span class="meta">لا قطع مرتبطة بالاسم في سجل المراجعة.</span>'}</div>
        <div class="h-sec">المعاملات</div>${txLinks(txs)}`;
    } else if (kind === 'tx') {
      const t = D.transactions.find(x => x.id === id); if (!t) return;
      title = t.id;
      const p = parcelOf(t.parcel);
      html = `<div class="kv"><span>النوع</span><b>${esc(t.type)}</b><span>التاريخ</span><b>${esc(t.date)}</b><span>المحافظة</span><b>${esc(t.gov)}</b><span>المبلغ</span><b>${money(t.amount)}</b><span>الحالة</span><b>${pill(TX, t.status)}</b><span>القطعة</span><b>${p ? `<button type="button" class="jump" data-act="jump" data-kind="parcel" data-id="${esc(p.id)}">${esc(t.parcel)}</button>` : esc(t.parcel)}</b><span>البائع</span><b>${party(t.seller)}</b><span>المشتري</span><b>${party(t.buyer)}</b></div>
        <div class="h-sec">ملاحظة المعاملة</div>
        <p style="margin-top:10px;line-height:1.7">${esc(t.note)}</p>
        ${anomalyDetails(t)}
        <div class="acts"><button type="button" class="btn sm" data-act="tx-inv" data-id="${esc(t.id)}">فتح تحقيق</button></div>`;
    } else if (kind === 'leak') {
      const l = D.leaks.find(x => x.id === id); if (!l) return;
      title = l.id;
      html = `<div class="kv"><span>العنوان</span><b>${esc(l.title)}</b><span>الموقع</span><b>${esc(l.gov)} · ${esc(l.loc)}</b><span>المساحة</span><b>${l.area} دونم</b><span>التاريخ</span><b>${esc(l.date)}</b><span>الحالة</span><b>${pill(LEAK, l.status)}</b><span>الطرف</span><b>${party(l.owner)}</b></div>
        <div class="h-sec">الموقف القانوني</div><p style="line-height:1.8">${esc(l.legal)}</p>
        <div class="h-sec">تحديث الحالة</div>
        <select id="leakState">${Object.keys(LEAK).map(k => `<option value="${k}"${k === l.status ? ' selected' : ''}>${LEAK[k][0]}</option>`).join('')}</select>
        <div class="acts"><button type="button" class="btn sm" data-act="set-leak" data-id="${esc(l.id)}">حفظ الحالة</button></div>`;
    } else if (kind === 'user') {
      const u = D.users.find(x => x.id === id); if (!u) return;
      title = u.name;
      const perms = (D.roles[u.role] || []).map(p => `<span class="chip">${esc(p)}</span>`).join('');
      html = `<div class="kv"><span>الدخول</span><b>${esc(u.user)}</b><span>البريد</span><b>${esc(u.email)}</b><span>آخر نشاط</span><b>${esc(u.last)}</b><span>الحالة</span><b>${pill(USER, u.status)}</b></div>
        <div class="h-sec">الدور والصلاحيات</div>
        <select id="roleSel" ${u.self ? 'disabled' : ''}>${Object.keys(D.roles).map(r => `<option ${r === u.role ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select>
        <div class="chips" style="margin-top:10px">${perms}</div>
        <div class="acts">
          ${u.self ? '' : `<button type="button" class="btn sm" data-act="set-role" data-id="${esc(u.id)}">حفظ الدور</button>`}
          <button type="button" class="btn sm ${u.status === 'active' ? 'bad' : ''}" data-act="user-status" data-id="${esc(u.id)}" ${u.self ? 'disabled' : ''}>${u.status === 'active' ? 'إيقاف الحساب' : 'تفعيل الحساب'}</button>
        </div>
        ${u.self ? '<p class="meta">حساب الجلسة الحالية يبقى نشطاً حتى لا يُقفل النظام على نفسه.</p>' : ''}`;
    } else if (kind === 'source') {
      const s = D.sources.find(x => x.id === id); if (!s) return;
      title = s.name;
      html = `<div class="kv"><span>النوع</span><b>${esc(s.type)}</b><span>الحالة</span><b>${pill(SRC, s.status)}</b><span>آخر مزامنة</span><b>${esc(s.synced)}</b><span>الحجم</span><b>${esc(s.records)}</b></div>
        <p style="line-height:1.8;margin-top:8px">المزامنة من هذه الشاشة محاكاة فقط؛ الربط الحقيقي يتطلب تصريحاً وخادماً وواجهة بيانات.</p>
        <div class="acts"><button type="button" class="btn sm" data-act="sync" data-id="${esc(s.id)}" ${s.busy ? 'disabled' : ''}>محاكاة المزامنة</button></div>`;
    } else if (kind === 'model') {
      const m = D.models.find(x => x.id === id); if (!m) return;
      title = m.name;
      html = `<div class="kv"><span>النسخة</span><b>${esc(m.ver)}</b><span>نتائج التقييم</span><b>غير متاح</b><span>الحالة</span><b>${pill(MODEL, m.status)}</b><span>آخر تدريب</span><b>${esc(m.trained)}</b><span>العينة</span><b>${esc(m.samples)}</b></div>
        <p style="line-height:1.8;margin-top:8px">${esc(m.desc)}</p>
        <div class="bar ${m.busy ? 'busy' : ''}"><span style="width:0%"></span></div>
        <div class="acts">
          <button type="button" class="btn sm" data-act="retrain" data-id="${esc(m.id)}" ${m.busy ? 'disabled' : ''}>التدريب لاحقاً</button>
          <button type="button" class="btn ghost sm" data-act="model-on" data-id="${esc(m.id)}">${m.status === 'active' ? 'إيقاف' : 'تفعيل'}</button>
        </div>`;
    } else return;
    drawn = {kind, id};
    $('dTitle').textContent = title;
    body.innerHTML = html;
    dressSelects(body);
    $('drawer').classList.add('open');
    $('scrim').classList.add('open');
    $('drawer').setAttribute('aria-hidden', 'false');
  }

  function party(name) {
    const o = ownerByName(name);
    return o ? `<button type="button" class="jump" data-act="jump" data-kind="owner" data-id="${esc(o.id)}">${esc(name)}</button>` : esc(name);
  }
  function txLinks(list) {
    if (!list.length) return '<p class="meta">لا معاملات مرتبطة في سجل المراجعة.</p>';
    return `<div class="docs">${list.map(t => `<div class="doc"><button type="button" class="jump" data-act="jump" data-kind="tx" data-id="${esc(t.id)}">${esc(t.id)} · ${esc(t.type)} · ${money(t.amount)}</button>${pill(TX, t.status)}</div>`).join('')}</div>`;
  }
  function closeDraw() {
    drawn = null;
    $('drawer').classList.remove('open');
    $('scrim').classList.remove('open');
    $('drawer').setAttribute('aria-hidden', 'true');
  }
  function openModal() {
    $('userForm').reset();
    $('userErr').textContent = '';
    $('roleHint').textContent = D.roles[$('newRole').value].join(' · ');
    $('modal').classList.add('show');
    $('newName').focus();
  }
  function closeModal() { $('modal').classList.remove('show'); }

  function redraw() { if (drawn) draw(drawn.kind, drawn.id); }

  function setInv(id) {
    const i = D.investigations.find(x => x.id === id);
    const v = $('invState').value;
    if (i.status === v) return toast('الحالة كما هي');
    i.status = v;
    i.timeline.unshift({t:'الآن', e:'تغيّرت الحالة إلى ' + INVEST[v][0]});
    log('تحديث حالة تحقيق', id);
    toast('تم تحديث ' + id);
    renderInvest();
    draw('invest', id);
  }
  function saveNote(id) {
    const i = D.investigations.find(x => x.id === id);
    const text = $('invNote').value.trim();
    if (!text) return toast('اكتب الملاحظة أولاً');
    i.timeline.unshift({t:'الآن', e:text});
    log('ملاحظة تحقيق', id);
    toast('أُضيفت الملاحظة إلى مسار الملف');
    draw('invest', id);
  }
  function toggleDoc(id, n) {
    const i = D.investigations.find(x => x.id === id);
    i.docs[n].ok = !i.docs[n].ok;
    log('تحديث مستند', i.id + ' · ' + i.docs[n].name);
    toast(i.docs[n].ok ? 'تم تعليم المستند كمكتمل' : 'أُعيد المستند إلى ناقص');
    draw('invest', id);
  }
  function fromTx(id) {
    const tx = D.transactions.find(t => t.id === id);
    let inv = D.investigations.find(i => i.tx === id);
    if (!inv) {
      inv = {
        id: 'INV-' + (520 + D.investigations.length),
        title: 'تحقيق معاملة ' + id,
        gov: tx.gov, score: null, status: 'open', opened: 'اليوم', tx: id,
        parties: [tx.seller, tx.buyer],
        docs: [{name:'عقد المعاملة', ok:true}, {name:'سند الملكية', ok:false}],
        timeline: [{t:'الآن', e:'فُتح التحقيق يدوياً من سجل المعاملات'}]
      };
      D.investigations.unshift(inv);
      log('فتح تحقيق', id);
      toast('تم فتح ملف ' + inv.id);
      renderInvest();
    } else toast('هذا التحقيق موجود: ' + inv.id);
    openInv(inv.id);
  }
  function toggleWatch(id) {
    const o = D.owners.find(x => x.id === id);
    o.watched = !o.watched;
    D.totals.watchedOwners = D.owners.filter(x=>x.watched).length;
    const watchKpi = document.querySelector('[data-k="watch"]'); if(watchKpi) watchKpi.textContent = D.totals.watchedOwners;
    log(o.watched ? 'إضافة لقائمة المراجعة' : 'إزالة من قائمة المراجعة', o.name);
    toast(o.watched ? 'أُضيف ' + o.name + ' إلى قائمة المراجعة' : 'أُزيل من قائمة المراجعة: ' + o.name);
    renderOwners();
    draw('owner', id);
  }
  function activeAdmins(except) {
    return D.users.filter(u => u.role === 'مدير النظام' && u.status === 'active' && u.id !== except).length;
  }
  function toggleUser(id) {
    const u = D.users.find(x => x.id === id);
    if (u.self) return toast('لا يمكن إيقاف حسابك الحالي');
    if (u.status === 'active' && u.role === 'مدير النظام' && activeAdmins(u.id) === 0) return toast('لازم يبقى مدير نظام واحد نشط');
    u.status = u.status === 'active' ? 'suspended' : 'active';
    u.last = 'الآن';
    log(u.status === 'suspended' ? 'إيقاف حساب' : 'تفعيل حساب', u.user);
    toast(u.status === 'suspended' ? 'تم إيقاف ' + u.name : 'تم تفعيل ' + u.name);
    renderUsers();
    if (drawn && drawn.kind === 'user' && drawn.id === id) draw('user', id);
  }
  function setRole(id) {
    const u = D.users.find(x => x.id === id);
    const role = $('roleSel').value;
    if (u.role === 'مدير النظام' && role !== 'مدير النظام' && activeAdmins(u.id) === 0) return toast('لازم يبقى مدير نظام واحد نشط');
    u.role = role;
    log('تغيير دور', u.user + ' ← ' + role);
    toast('صار دور ' + u.name + ' : ' + role);
    renderUsers();
    draw('user', id);
  }
  function setLeak(id) {
    const l = D.leaks.find(x => x.id === id);
    const v = $('leakState').value;
    if (l.status === v) return toast('الحالة كما هي');
    l.status = v;
    l.legal = 'حُدّثت الحالة إلى «' + LEAK[v][0] + '» من شاشة القضايا.';
    log('تحديث ملف مراجعة', id);
    toast('تم تحديث ' + id);
    renderLeaks();
    draw('leak', id);
  }
  function syncSource(id) {
    const s = D.sources.find(x => x.id === id);
    if (s.busy) return;
    s.busy = true;
    renderSources();
    redraw();
    setTimeout(() => {
      s.busy = false;
      if (s.status === 'bad') {
        toast('محاكاة تعذّر الربط بـ ' + s.name);
        log('فشل مزامنة', s.name);
      } else {
        s.status = 'ok';
        s.synced = 'الآن';
        toast('محاكاة مزامنة ' + s.name);
        log('محاكاة مزامنة مصدر', s.name);
      }
      renderSources();
      redraw();
    }, 1100);
  }
  function retrain(id) {
    toast('التدريب الفعلي مؤجل لمرحلة التنفيذ؛ لا توجد نتائج تقييم بعد.');
  }
  function activateModel(id) {
    const m = D.models.find(x => x.id === id);
    if (m.status === 'active') {
      if (D.models.filter(x => x.status === 'active' && x.id !== id).length === 0) return toast('لازم يبقى نموذج واحد نشط على الأقل');
      m.status = 'off';
      log('إيقاف نموذج', m.name);
      toast('تم إيقاف ' + m.name);
    } else {
      m.status = 'active';
      log('تفعيل نموذج', m.name);
      toast('تم تفعيل ' + m.name);
    }
    renderModels();
    redraw();
  }
  function moveWidget(id, dir) {
    const i = boardOrder.indexOf(id);
    const j = dir === 'up' ? i - 1 : i + 1;
    if (j < 0 || j >= boardOrder.length) return;
    const tmp = boardOrder[i];
    boardOrder[i] = boardOrder[j];
    boardOrder[j] = tmp;
    saveBoard();
    renderCustom();
  }
  function jump(kind, id) {
    closeDraw();
    const view = VIEW_OF[kind];
    const a = document.querySelector(`#menu a[data-view="${view}"]`);
    if (a && !$('v-' + view).classList.contains('show')) a.click();
    draw(kind, id);
  }
  function openInv(id) {
    const a = document.querySelector('#menu a[data-view="invest"]');
    if (!$('v-invest').classList.contains('show')) a.click();
    draw('invest', id);
  }
  function resetFilters() {
    q = '';
    const input = $('q');
    if (input) input.value = '';
    document.querySelectorAll('.view.show .toolbar select').forEach(s => { s.value = ''; if (s._ddlRefresh) s._ddlRefresh(); });
    const view = document.querySelector('.view.show').id.slice(2);
    if (renderers[view]) renderers[view]();
  }
  function exportCsv() {
    renderReports();
    if (!reportRows.length) return toast('لا توجد صفوف لتصديرها');
    const lines = [["نموذج تصميمي — بيانات توضيحية فقط"], reportHead, ...reportRows].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\uFEFF' + lines], {type:'text/csv;charset=utf-8'}));
    a.download = 'ardi-report.csv';
    a.click();
    log('تصدير Excel', reportTitle);
    toast('تم تنزيل ملف Excel');
  }
  function exportPdf() {
    renderReports();
    if (!reportRows.length) return toast('لا توجد صفوف للطباعة');
    const w = window.open('', '_blank');
    if (!w) return toast('اسمح بالنوافذ المنبثقة لتصدير PDF');
    const head = reportHead.map(h => `<th>${esc(h)}</th>`).join('');
    const body = reportRows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
    w.document.write(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(reportTitle)}</title>
      <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&display=swap" rel="stylesheet">
      <style>body{font-family:Tajawal,Tahoma,sans-serif;color:#1c3b31;padding:28px}h1{font-size:22px;margin:0 0 6px}p{color:#6e7d70;margin:0 0 16px}table{width:100%;border-collapse:collapse}th,td{border:1px solid #e2e8d8;padding:8px 10px;text-align:right;font-size:13px}th{background:#eef2e6}</style>
      </head><body><h1>أرضي · ${esc(reportTitle)}</h1><p>نموذج تصميمي — بيانات توضيحية فقط · ${reportRows.length} صف. من نافذة الطباعة اختر «حفظ كـ PDF».</p><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></body></html>`);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 350);
    log('تصدير PDF', reportTitle);
  }

  function loadSettings() {
    let s = {};
    try { s = JSON.parse(localStorage.getItem('ardi-settings') || '{}'); } catch (e) {}
    if (s.name) $('setName').value = s.name;
    if (s.timeout) $('setTimeout').value = s.timeout;
    if (s.lock) $('setLock').value = s.lock;
    $('set2fa').checked = !!s.twofa;
    $('setNai').checked = s.notifyAi !== false;
    $('setNleak').checked = s.notifyLeak !== false;
    $('setNrep').checked = s.notifyRep !== false;
    applySettings(currentSettings());
  }
  function currentSettings() {
    return {
      name: $('setName').value.trim() || 'نظام مراقبة معاملات الأراضي',
      timeout: Math.min(240, Math.max(15, +$('setTimeout').value || 45)),
      lock: Math.min(10, Math.max(3, +$('setLock').value || 5)),
      twofa: $('set2fa').checked,
      notifyAi: $('setNai').checked,
      notifyLeak: $('setNleak').checked,
      notifyRep: $('setNrep').checked
    };
  }
  function applySettings(s) {
    $('brandTag').textContent = s.name;
    $('bell').classList.toggle('quiet', !s.notifyAi);
  }
  function saveSettings() {
    const s = currentSettings();
    $('setName').value = s.name;
    $('setTimeout').value = s.timeout;
    $('setLock').value = s.lock;
    try { localStorage.setItem('ardi-settings', JSON.stringify(s)); } catch (e) {}
    applySettings(s);
    log('حفظ الإعدادات', s.name);
    toast('تم حفظ الإعدادات');
  }

  function fillGov(id) {
    const set = new Set();
    D.parcels.forEach(p => set.add(p.gov));
    D.transactions.forEach(t => set.add(t.gov));
    D.leaks.forEach(l => set.add(l.gov));
    D.owners.forEach(o => set.add(o.city));
    $(id).innerHTML = '<option value="">كل المحافظات</option>' + [...set].map(g => `<option>${esc(g)}</option>`).join('');
  }

  function onClick(e) {
    if (e.target.closest('#notes')) return;
    const act = e.target.closest('[data-act]');
    if (act) {
      const id = act.dataset.id;
      const name = act.dataset.act;
      if (name === 'reset') return resetFilters();
      if (name === 'set-inv') return setInv(id);
      if (name === 'save-note') return saveNote(id);
      if (name === 'toggle-doc') return toggleDoc(id, +act.dataset.doc);
      if (name === 'tx-inv') return fromTx(id);
      if (name === 'watch') return toggleWatch(id);
      if (name === 'user-status') return toggleUser(id);
      if (name === 'set-role') return setRole(id);
      if (name === 'set-leak') return setLeak(id);
      if (name === 'sync') return syncSource(id);
      if (name === 'retrain') return retrain(id);
      if (name === 'model-on') return activateModel(id);
      if (name === 'move') return moveWidget(id, act.dataset.dir);
      if (name === 'jump') return jump(act.dataset.kind, id);
      if (name === 'open-user') return openModal();
      if (name === 'close-drawer') return closeDraw();
      if (name === 'close-modal') return closeModal();
      if (name === 'save-settings') return saveSettings();
      if (name === 'csv') return exportCsv();
      if (name === 'pdf') return exportPdf();
      if (name === 'report') return renderReports();
      return;
    }
    if (e.target.closest('a,button,input,select,textarea,label')) return;
    const row = e.target.closest('[data-open]');
    if (row) draw(row.dataset.open, row.dataset.id);
  }

  function bind() {
    document.body.addEventListener('click', onClick);
    $('scrim').addEventListener('click', closeDraw);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeDdl(); closeDraw(); closeModal(); }
    });
    ['investStatus','investRisk','parcelGov','ownerWatch','txType','txStatus','leakStatus','userRole','auditType','repGov','repType','repPeriod'].forEach(id => {
      $(id).addEventListener('change', () => {
        const map = {investStatus:'invest', investRisk:'invest', parcelGov:'parcels', ownerWatch:'owners', txType:'transactions', txStatus:'transactions', leakStatus:'leaks', userRole:'users', auditType:'audit', repGov:'reports', repType:'reports', repPeriod:'reports'};
        renderers[map[id]]();
      });
    });
    $('pick').addEventListener('change', e => {
      const box = e.target.closest('[data-act="board"]');
      if (!box) return;
      boardOn[box.dataset.id] = box.checked;
      saveBoard();
      renderCustom();
      toast(box.checked ? 'أُضيف المؤشر إلى اللوحة' : 'أُزيل المؤشر من اللوحة');
    });
    $('newRole').addEventListener('change', () => {
      $('roleHint').textContent = (D.roles[$('newRole').value] || []).join(' · ');
    });
    $('userForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('newName').value.trim();
      const user = $('newUser').value.trim();
      const email = $('newMail').value.trim();
      const role = $('newRole').value;
      if (name.length < 3) return $('userErr').textContent = 'الاسم لازم يكون 3 أحرف على الأقل';
      if (!/^[a-zA-Z0-9._-]{3,20}$/.test(user)) return $('userErr').textContent = 'اسم الدخول بالإنجليزية، من 3 إلى 20 حرفاً';
      if (D.users.some(u => u.user.toLowerCase() === user.toLowerCase())) return $('userErr').textContent = 'اسم الدخول مستخدم';
      if (email && !email.includes('@')) return $('userErr').textContent = 'البريد غير مكتمل';
      D.users.push({id:'U-' + Date.now(), name, user, role, email: email || '—', status:'active', last:'الآن'});
      log('إضافة مستخدم', user);
      closeModal();
      renderUsers();
      toast('تمت إضافة ' + name);
    });
    $('modal').addEventListener('click', e => { if (e.target === $('modal')) closeModal(); });
  }

  function closeDdl() {
    document.querySelectorAll('.ddl.open').forEach(el => el.classList.remove('open'));
    document.querySelectorAll('.ddl-menu').forEach(el => { el.hidden = true; });
  }
  function dressSelects(root) {
    (root || document).querySelectorAll('select').forEach(sel => {
      if (sel.closest('.ddl')) return;
      const wrap = document.createElement('div');
      wrap.className = 'ddl';
      sel.parentNode.insertBefore(wrap, sel);
      wrap.appendChild(sel);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ddl-btn';
      btn.innerHTML = '<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
      const label = btn.querySelector('span');
      const menu = document.createElement('div');
      menu.className = 'ddl-menu';
      menu.hidden = true;
      menu.addEventListener('wheel', e => {
        const max = menu.scrollHeight - menu.clientHeight;
        const stuck = max <= 0 || (e.deltaY < 0 && menu.scrollTop <= 0) || (e.deltaY > 0 && menu.scrollTop >= max - 1);
        if (stuck) e.preventDefault();
      }, {passive:false});
      wrap.append(btn, menu);
      function render() {
        const opt = sel.selectedOptions[0];
        label.textContent = opt ? opt.textContent : '';
        btn.disabled = sel.disabled;
        menu.replaceChildren();
        [...sel.options].forEach((o, i) => {
          const item = document.createElement('button');
          item.type = 'button';
          item.className = 'ddl-opt' + (o.selected ? ' on' : '');
          item.textContent = o.textContent;
          if (o.selected) {
            const mark = document.createElement('i');
            mark.textContent = '✓';
            item.append(mark);
          }
          item.addEventListener('click', e => {
            e.stopPropagation();
            sel.selectedIndex = i;
            render();
            closeDdl();
            sel.dispatchEvent(new Event('change', {bubbles:true}));
          });
          menu.append(item);
        });
      }
      function place() {
        const r = btn.getBoundingClientRect();
        const space = window.innerHeight - r.bottom;
        menu.style.width = Math.max(r.width, 180) + 'px';
        menu.style.left = Math.max(8, Math.min(r.left, window.innerWidth - Math.max(r.width, 180) - 8)) + 'px';
        if (space < 200 && r.top > space) {
          menu.style.top = 'auto';
          menu.style.bottom = (window.innerHeight - r.top + 6) + 'px';
        } else {
          menu.style.bottom = 'auto';
          menu.style.top = (r.bottom + 6) + 'px';
        }
      }
      btn.addEventListener('click', e => {
        e.stopPropagation();
        if (btn.disabled) return;
        const willOpen = menu.hidden;
        closeDdl();
        if (!willOpen) return;
        render();
        menu.hidden = false;
        wrap.classList.add('open');
        place();
        const on = menu.querySelector('.on');
        if (on) on.scrollIntoView({block:'nearest'});
      });
      sel._ddlRefresh = render;
      new MutationObserver(render).observe(sel, {childList:true});
      render();
    });
  }

  function mount() {
    fillGov('parcelGov');
    fillGov('repGov');
    loadBoard();
    loadSettings();
    Object.values(renderers).forEach(fn => fn());
    bind();
    dressSelects(document);
    document.addEventListener('click', e => { if (!e.target.closest('.ddl')) closeDdl(); });
  }

  window.ARDI_VIEWS = {
    mount,
    onShow(view) {
      closeDraw();
      q = '';
      if (renderers[view]) renderers[view]();
    },
    filter(view, text) {
      q = text.trim();
      if (renderers[view]) renderers[view]();
    },
    openInv
  };

  mount();
})();
