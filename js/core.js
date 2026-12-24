/* 骨架：分類、工具登記、欄位、存檔。工具檔只呼叫 T({...})。
   文件型工具：fields＋render(state) 回傳 HTML；互動型工具：mount(root, state)。 */
const CATS = [
  { id: 'talk', name: '晤談室', say: '和學生一起用' },
  { id: 'case', name: '個案', say: '紀錄、概念化、家系圖' },
  { id: 'crisis', name: '危機', say: '通報、評估、安全計畫' },
  { id: 'out', name: '聯絡', say: '家長、導師、會議' },
  { id: 'admin', name: '行政', say: '排程、統計、去識別化' }
];
const TOOLS = [];
function T(d) { if (TOOLS.some(t => t.id === d.id)) throw new Error('工具 id 重複：' + d.id); TOOLS.push(d); }

const H = {
  esc: s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  lines: s => String(s ?? '').split(/\r?\n/).map(x => x.trim()).filter(Boolean),
  clamp: (x, a, b) => Math.min(b, Math.max(a, x)),
  el(tag, at = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(at || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else if (k === 'html') n.innerHTML = v; else n.setAttribute(k, v === true ? '' : v);
    }
    n.append(...kids.flat().filter(x => x != null && x !== false)); return n;
  },
  save(name, blob) { const a = H.el('a', { href: URL.createObjectURL(blob), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); },
  toast(s) { toast.textContent = s; toast.classList.add('on'); clearTimeout(H._t); H._t = setTimeout(() => toast.classList.remove('on'), 2400); },
  async copy(s) {
    try { await navigator.clipboard.writeText(s); } catch { const a = H.el('textarea', {}, s); document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); }
    H.toast('已複製');
  },
  today: () => H.ymd(new Date()),
  ymd: d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
  /* 2026-12-24 → 115 年 12 月 24 日（四） */
  roc(s) { if (!s) return '＿＿年＿＿月＿＿日'; const [y, m, d] = s.split('-').map(Number); return `${y - 1911} 年 ${m} 月 ${d} 日（${'日一二三四五六'[new Date(y, m - 1, d).getDay()]}）`; },
  v: (s, n = 6) => String(s ?? '').trim() ? H.esc(s) : '＿'.repeat(n),
  /* 有字就印字，沒字就留書寫線 */
  para: (s, n = 3) => H.lines(s).length ? H.lines(s).map(x => `<p>${H.esc(x)}</p>`).join('') : '<div class="wl"></div>'.repeat(n),
  sec: (t, s, n) => `<h2>${H.esc(t)}</h2>${H.para(s, n)}`,
  tbl: (head, rows, cls = '') => `<table class="${cls}">${head ? `<tr>${head.map(x => `<th>${x}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`,
  info: rows => `<table class="info">${rows.map(r => `<tr>${r.map((x, i) => i % 2 ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</table>`,
  title: (t, sub) => `<h1>${H.esc(t)}</h1>${sub ? `<p class="sub">${H.esc(sub)}</p>` : ''}`
};

/* 所有內容只放在記憶體；關掉網頁就消失，除非老師自己存成加密檔 */
const DATA = {}; let dirty = false;
const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem('cdesk-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('cdesk-' + k, JSON.stringify(v)); } catch {} } };
const ME = LS.get('me', { school: '', teacher: '' });
function stateOf(t) {
  if (!DATA[t.id]) { const s = DATA[t.id] = t.init ? t.init() : {}; for (const f of t.fields || []) if (f.k && !(f.k in s)) s[f.k] = structuredClone(typeof f.v === 'function' ? f.v() : f.v ?? (f.t === 'rows' || f.t === 'multi' ? [] : f.t === 'chk' ? false : f.t === 'sel' ? (Array.isArray(f.opts[0]) ? f.opts[0][0] : f.opts[0]) : '')); }
  return DATA[t.id];
}
H.touch = () => { dirty = true; };
addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });

/* ---- 加密存檔：PBKDF2 → AES-GCM ---- */
const VAULT = {
  async key(pw, salt) { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); },
  async pack(pw, obj) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await this.key(pw, salt), new TextEncoder().encode(JSON.stringify(obj))));
    return new Blob([new TextEncoder().encode('CDESK1'), salt, iv, c]);
  },
  async open(pw, buf) {
    const u = new Uint8Array(buf); if (new TextDecoder().decode(u.slice(0, 6)) !== 'CDESK1') throw new Error('kind');
    const p = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(22, 34) }, await this.key(pw, u.slice(6, 22)), u.slice(34));
    return JSON.parse(new TextDecoder().decode(p));
  }
};

/* ---- 欄位 ---- */
H.control = function (f, s, on) {
  const { el } = H, id = 'f-' + f.k, set = x => { s[f.k] = x; H.touch(); on(); };
  if (f.t === 'head') return el('h3', { class: 'fh' }, f.label);
  if (f.t === 'multi') return el('fieldset', { class: 'f multi' }, el('legend', {}, f.label), el('div', { class: 'chips' }, f.opts.map(o => { const [v, lab] = Array.isArray(o) ? o : [o, o]; const b = el('button', { type: 'button', class: 'chip', 'aria-pressed': s[f.k].includes(v) ? 'true' : 'false', onclick() { const has = s[f.k].includes(v); b.setAttribute('aria-pressed', String(!has)); set(has ? s[f.k].filter(x => x !== v) : [...s[f.k], v]); } }, lab); return b; })));
  if (f.t === 'rows') {
    const box = el('div', { class: 'rows' });
    const draw = () => {
      box.replaceChildren(...s[f.k].map((r, i) => el('div', { class: 'row' }, f.cols.map(c => {
        const n = c.opts ? el('select', { 'aria-label': c.label }, c.opts.map(o => el('option', {}, o))) : el('input', { type: c.t === 'num' ? 'number' : c.t || 'text', placeholder: c.label, 'aria-label': c.label, min: c.t === 'num' ? 0 : null });
        n.value = r[c.k] ?? ''; n.addEventListener('input', () => { r[c.k] = c.t === 'num' ? Math.max(0, parseFloat(n.value) || 0) : n.value; H.touch(); on(); }); return n;
      }), el('button', { type: 'button', class: 'x', 'aria-label': '刪除這列', onclick() { s[f.k].splice(i, 1); draw(); H.touch(); on(); } }, '×'))),
        el('button', { type: 'button', class: 'btn add', onclick() { s[f.k].push(Object.fromEntries(f.cols.map(c => [c.k, c.v ? c.v() : c.opts ? c.opts[0] : c.t === 'num' ? 1 : '']))); draw(); H.touch(); on(); } }, '＋ ' + (f.add || '加一列')));
    };
    draw(); return el('div', { class: 'f' }, el('span', { class: 'lab' }, f.label), box);
  }
  let i;
  if (f.t === 'area') i = el('textarea', { id, rows: f.rows || 3, placeholder: f.ph });
  else if (f.t === 'sel') i = el('select', { id }, f.opts.map(o => { const [v, l] = Array.isArray(o) ? o : [o, o]; return el('option', { value: v }, l); }));
  else i = el('input', { id, type: { chk: 'checkbox', num: 'number', date: 'date', time: 'time', dt: 'datetime-local' }[f.t] || 'text', min: f.min, max: f.max, placeholder: f.ph });
  if (f.t === 'chk') i.checked = !!s[f.k]; else i.value = s[f.k];
  i.addEventListener('input', () => { let x = f.t === 'chk' ? i.checked : i.value; if (f.t === 'num') { x = parseFloat(x); if (!isFinite(x)) return; x = H.clamp(x, f.min ?? 0, f.max ?? 1e6); } set(x); });
  return el('div', { class: 'f' + (f.t === 'chk' ? ' chk' : '') }, el('label', { for: id }, f.label), i, f.hint ? el('small', {}, f.hint) : null);
};
