/* يوسّط حبر كل كلمة جوا الزر أو الشارة حسب حروفها، مش حسب صندوق السطر */
(function () {
  const SEL = 'button, .pill, .chip, .menu-scroll a, .secure, .soon span, .users .up, .lock, .go';
  const ctx = document.createElement('canvas').getContext('2d');
  const baseCache = new Map();
  let locking = false;
  let frame = 0;

  function baseline(size, weight, family) {
    const key = weight + '|' + size + '|' + family;
    if (baseCache.has(key)) return baseCache.get(key);
    const wrap = document.createElement('span');
    wrap.style.cssText = 'position:fixed;left:-9999px;top:0;visibility:hidden;font-weight:' + weight + ';font-size:' + size + 'px;line-height:' + size + 'px;font-family:' + family;
    const mark = document.createElement('span');
    mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    wrap.append('م', mark);
    document.body.appendChild(wrap);
    const b = mark.getBoundingClientRect().top - wrap.getBoundingClientRect().top;
    wrap.remove();
    baseCache.set(key, b);
    return b;
  }

  function nudge(text, cs) {
    const size = parseFloat(cs.fontSize);
    const weight = cs.fontWeight;
    const family = cs.fontFamily;
    ctx.direction = 'ltr';
    ctx.font = weight + ' ' + size + 'px ' + family;
    const m = ctx.measureText(text);
    const b = baseline(size, weight, family);
    const mid = b + (m.actualBoundingBoxDescent - m.actualBoundingBoxAscent) / 2;
    const dy = size / 2 - mid;
    const dx = (m.width - m.actualBoundingBoxRight + m.actualBoundingBoxLeft) / 2;
    return {dx: dx, dy: dy};
  }

  function hostOf(el) {
    if (el.matches('.ddl-btn')) {
      const s = el.querySelector(':scope > span');
      if (s) s.classList.add('ink');
      return s;
    }
    const loose = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
    let ink = [...el.children].find(c => c.classList && c.classList.contains('ink'));
    if (!loose.length) return ink || null;
    const text = loose.map(n => n.textContent).join('');
    if (!ink) {
      ink = document.createElement('span');
      ink.className = 'ink';
      loose[0].replaceWith(ink);
      loose.slice(1).forEach(n => n.remove());
    } else {
      loose.forEach(n => n.remove());
    }
    if (ink.textContent !== text) ink.textContent = text;
    return ink;
  }

  function fit(el) {
    if (el.matches('.jump') && !el.matches('.chip, .btn, .pill')) return;
    const host = hostOf(el);
    if (!host) return;
    const label = host.textContent.replace(/\s+/g, ' ').trim();
    if (!label) return;
    const n = nudge(label, getComputedStyle(host));
    const key = label + '|' + n.dx.toFixed(2) + '|' + n.dy.toFixed(2);
    if (host.dataset.oc !== key) {
      host.dataset.oc = key;
      host.style.transform = 'translate(' + n.dx.toFixed(2) + 'px,' + n.dy.toFixed(2) + 'px)';
    }
    const mark = el.matches('.ddl-opt') ? el.querySelector(':scope > i') : null;
    if (mark) {
      const s = nudge((mark.textContent || '✓').trim(), getComputedStyle(mark));
      const mk = s.dy.toFixed(2);
      if (mark.dataset.oc !== mk) {
        mark.dataset.oc = mk;
        mark.style.transform = 'translateY(calc(-50% + ' + mk + 'px))';
      }
    }
  }

  function pass() {
    locking = true;
    try {
      document.querySelectorAll(SEL).forEach(fit);
    } finally {
      locking = false;
    }
  }

  function schedule() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(pass);
  }

  function boot() {
    schedule();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    new MutationObserver(() => { if (!locking) schedule(); }).observe(document.body, {childList: true, subtree: true, characterData: true});
  }

  if (document.body) boot();
  else document.addEventListener('DOMContentLoaded', boot);
})();
