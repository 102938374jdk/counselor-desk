/* 個案：紀錄、概念化、家系圖、生態圖、計畫、結案 */
{
  const { el, esc, v, sec, info, roc, title } = H;
  const code = { k: 'code', label: '個案代碼', ph: '用代碼，不寫姓名' };
  /* 晤談紀錄：簡易版＝國中輔導訪談諮商紀錄表；完整版＝督導報告欄位。兩版共用同一份內容 */
  const box = (o, on) => o.map(x => `<span style="white-space:nowrap">${(Array.isArray(on) ? on.includes(x) : on === x) ? '■' : '□'}${x}</span>`).join('　');
  const O = {
    kind: ['初次問題瞭解', '後續追蹤輔導', '輔導後評估、結案'], sp: ['身心障礙手冊', '重大傷病卡', '無', '其他'], id: ['一般生', '原住民', '僑生', '新住民子女', '其他'], edu: ['特殊教育', '非學校型態教育', '其他'],
    main: ['人際困擾', '師生關係', '家庭困擾', '自我探索', '情緒困擾', '生活壓力', '創傷反應', '自我傷害', '性別議題', '脆弱家庭', '兒少保議題', '學習困擾', '生涯輔導', '偏差行為', '網路沉迷', '中輟拒學', '藥物濫用', '精神疾患'],
    src: ['導師轉介', '學務處轉介', '父母請求', '學生求助', '其他'], law: ['父親', '母親', '其他'], fam: ['與父母同住', '與父同住', '與母同住', '隔代教養', '新移民子女', '原住民家庭', '其他'], rel: ['和諧', '衝突', '疏離'], eco: ['富裕', '小康', '普通', '中低收入戶', '低收入戶', '其他']
  };
  const M = (k, label) => ({ k, label, t: 'multi', opts: O[k] }), A = (k, label, ph, rows = 3) => ({ k, label, ph, t: 'area', rows }), HD = label => ({ t: 'head', label });
  const CORE = [A('re', '一、晤談重點', '依議題分段。只寫誰說了什麼、做了什麼', 7), A('as', '二、評估與分析', '這次的觀察與推測，可寫「可能」「似乎」', 5), A('pl', '三、未來處遇方向', '兩三項，下次就能做的', 4)];
  const TOP = [{ k: 'code', label: '學生（建議用代碼）' }, { k: 'cls', label: '班級' }, { k: 'date', label: '日期', t: 'date' }, { k: 't1', label: '開始', t: 'time' }, { k: 't2', label: '結束', t: 'time' }, { k: 'n', label: '第幾次', t: 'num', min: 1 }, { k: 'where', label: '地點' }];
  const LIFE = [['l1', '個人狀況', '身心發展、情緒、行為、學習適應、個人特質'], ['l2', '家庭互動狀況', '管教方式、親子、手足、主要照顧者'], ['l3', '學校狀況', '同儕互動、師生關係、學習表現'], ['l4', '社會環境狀況', '校外交友、親友、社區'], ['l5', '正向優點', '只寫優勢和資源']];
  const REST = [['aw', '對自我內在狀態的覺察', '感受、聯想、反思'], ['co', '個案概念化', '先寫主訴議題，再寫分析'], ['qu', '困境與想討論的疑惑', '一到兩個具體問題'], ['su', '督導回應與督導後感想', '先寫上回校內督導，再寫這次督導回應']];
  const FULL = [HD('基本資料'), { k: 'sex', label: '性別', t: 'sel', opts: ['', '男', '女', '其他'] }, M('sp', '特殊身分'), M('id', '身份別'), M('edu', '其他教育資源'), M('main', '主訴問題'), M('src', '轉介來源'), A('why', '轉介原因', '', 2),
    HD('家庭概況'), M('law', '法定監護人'), M('fam', '家庭狀況'), { k: 'sib', label: '家中排行', ph: '例如：老大，弟 1 人' }, M('rel', '家庭關係'), M('eco', '家庭經濟狀況'), HD('個人、家庭、社會狀況'), ...LIFE.map(([k, l, p]) => A(k, l, p))];
  const TAIL = [HD('技巧與反思'), { k: 'sk', label: '使用的輔導技巧', t: 'rows', add: '加一個技巧', cols: [{ k: 's', label: '技巧', opts: ['開放式問句', '具體化', '同理', '讚美／賦能', '例外問句', '澄清', '量尺問句', '因應問句', '詮釋', '傾聽', '其他'] }, { k: 'cl', label: 'Cl 學生說' }, { k: 'co', label: 'Co 老師說' }] }, ...REST.map(([k, l, p]) => A(k, l, p, 4))];
  T({
    id: 'note', cat: 'case', name: '晤談紀錄', desc: '平常留簡易版，要督導時切完整版', kw: '個案紀錄 訪談 諮商 紀錄表 督導報告 簡易版 完整版',
    init: () => ({ ver: '簡易版', code: '', cls: '', date: H.today(), t1: '', t2: '', n: 1, where: '晤談室', kind: O.kind[0], sex: '', sib: '', sk: [], ...Object.fromEntries(['sp', 'id', 'edu', 'main', 'src', 'law', 'fam', 'rel', 'eco'].map(k => [k, []])), ...Object.fromEntries(['re', 'as', 'pl', 'why', ...LIFE.map(x => x[0]), ...REST.map(x => x[0])].map(k => [k, ''])) }),
    mount(r, s, { again, paper }) {
      const full = s.ver === '完整版', time = () => `${s.t1 || '＿＿'} 至 ${s.t2 || '＿＿'}`;
      const core = n => CORE.map((f, i) => sec(f.label, s[f.k], n[i])).join('');
      const short = () => title('輔導訪談諮商紀錄表', ME.school) + info([['學生', v(s.code), '班級', v(s.cls)], ['時間', `${roc(s.date)}<br>${time()}`, '地點', v(s.where)], ['晤談次數', `第 ${s.n} 次`, '輔導老師', v(ME.teacher)]]) + info([['訪談屬性', box(O.kind, s.kind)]]) + core([6, 4, 3]) + info([['輔導老師', '<br>', '主任', '<br>']]);
      const long = () => title('輔導紀錄（完整版）', ME.school) + info([['學生', v(s.code), '班級', v(s.cls)], ['性別', v(s.sex, 3), '輔導老師', v(ME.teacher)]]) + info([['特殊身分', box(O.sp, s.sp)], ['身份別', box(O.id, s.id)], ['教育資源', box(O.edu, s.edu)], ['主訴問題', box(O.main, s.main)], ['轉介來源', box(O.src, s.src)], ['轉介原因', v(s.why, 12)]])
        + '<h2>家系圖</h2>' + (DATA.geno ? G.svg(DATA.geno, null) : '<p>到「家系圖」畫好，會自動放進來。</p>')
        + '<h2>家庭概況</h2>' + info([['監護人', box(O.law, s.law)], ['家庭狀況', box(O.fam, s.fam)], ['家中排行', v(s.sib, 10)], ['家庭關係', box(O.rel, s.rel)], ['經濟狀況', box(O.eco, s.eco)]])
        + '<h2>個案個人、家庭、社會狀況</h2>' + LIFE.map(([k, l]) => `<h3>${l}</h3>${H.para(s[k], 2)}`).join('')
        + '<h2>輔導紀錄</h2>' + info([['日期', roc(s.date), '時間', time()], ['次數', `第 ${s.n} 次`, '屬性', esc(s.kind)]]) + core([6, 4, 3])
        + '<h2>使用的輔導技巧</h2>' + (s.sk.length ? s.sk.map(x => `<p><b>${esc(x.s)}</b><br>Cl：${v(x.cl, 10)}<br>Co：${v(x.co, 10)}</p>`).join('') : H.para('', 3)) + REST.map(([k, l]) => sec(l, s[k], 3)).join('');
      const draw = () => { paper.innerHTML = full ? long() : short(); };
      const tabs = el('div', { class: 'chips' }, ['簡易版', '完整版'].map(x => el('button', { type: 'button', class: 'chip', 'aria-pressed': String(x === s.ver), onclick() { s.ver = x; again(); } }, x)));
      r.classList.replace('stage', 'split');
      r.append(el('form', { class: 'fields', onsubmit: e => e.preventDefault() }, tabs, [...TOP, { k: 'kind', label: '訪談屬性', t: 'sel', opts: O.kind }, ...(full ? FULL : []), ...(full ? [HD('輔導紀錄')] : []), ...CORE, ...(full ? TAIL : [])].map(f => H.control(f, s, draw))), paper); draw();
    }
  });
  T({
    id: 'concept', cat: 'case', name: '個案概念化', desc: '用 5P 把線索排好', kw: '5P 概念化 假設 督導',
    fields: [code, ...[['p1', '主訴議題', '現在最困擾的是什麼'], ['p2', '遠因', '早期經驗、體質、家庭背景'], ['p3', '近因', '最近發生什麼，讓問題冒出來'], ['p4', '維持因素', '什麼讓問題一直在'], ['p5', '保護因素', '能力、興趣、支持的人'], ['h', '我的假設', '把上面串成兩三句話'], ['q', '還不知道的', '下次要確認什麼']].map(([k, label, ph]) => ({ k, label, ph, t: 'area' }))],
    ex: { code: 'A01（虛構）', p1: '連續三週週一不到校，說肚子痛。', p2: '國小轉學兩次，和朋友分開後都沒有再聯絡。', p3: '分組報告時被同學說「隨便啦」。', p4: '請假後可以不用面對分組，當下比較輕鬆，但回來更難加入。', p5: '會畫畫；和美術老師談得來；阿姨很關心。', h: '不到校可能是在避開被拒絕的感覺。請假有短期的好處，所以一直持續。', q: '肚子痛有沒有就醫？週末在家發生什麼事？' },
    render: s => title('個案概念化', '個案代碼：' + (s.code || '＿＿＿＿')) + sec('主訴議題', s.p1, 2) + H.tbl(null, [[`<b>遠因</b>${H.para(s.p2, 4)}`, `<b>近因</b>${H.para(s.p3, 4)}`], [`<b>維持因素</b>${H.para(s.p4, 4)}`, `<b>保護因素</b>${H.para(s.p5, 4)}`]], 'half') + sec('暫時的假設', s.h, 3) + sec('還要確認', s.q, 2)
  });

  /* ---- 家系圖 ---- */
  const REL = ['結婚', '同居', '分居', '離婚'], EMOT = ['親密', '衝突', '疏離', '斷絕'], R = 24, NS = 'http://www.w3.org/2000/svg';
  const G = {
    add(s, g, x, y, o = {}) { const p = { id: ++s.seq, g, x, y, name: '', age: '', dead: false, me: false, ...o }; while (s.p.some(z => Math.abs(z.x - p.x) < 64 && Math.abs(z.y - p.y) < 60)) p.x += 80; s.p.push(p); return p; },
    union(s, a, b, t = '結婚') { const u = { id: ++s.seq, a: a.id, b: b.id, t, k: [] }; s.u.push(u); return u; },
    line(x1, y1, x2, y2, t) {
      const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux, c = { 親密: '#2f7d5b', 衝突: '#c0392b', 疏離: '#7a7a7a', 斷絕: '#7a4a9c' }[t], a = R + 5, e = L - R - 5, at = (d, o) => `${(x1 + ux * d + nx * o).toFixed(1)} ${(y1 + uy * d + ny * o).toFixed(1)}`;
      if (e <= a) return '';
      let d; const m = (a + e) / 2;
      if (t === '親密') d = `M${at(a, -3)}L${at(e, -3)}M${at(a, 3)}L${at(e, 3)}`;
      else if (t === '衝突') { d = `M${at(a, 0)}`; let i = 1; for (let k = a + 7; k < e; k += 7) d += `L${at(k, i++ % 2 ? 6 : -6)}`; d += `L${at(e, 0)}`; }
      else if (t === '斷絕') d = `M${at(a, 0)}L${at(m - 4, 0)}M${at(m + 4, 0)}L${at(e, 0)}M${at(m - 4, -8)}L${at(m - 4, 8)}M${at(m + 4, -8)}L${at(m + 4, 8)}`;
      else d = `M${at(a, 0)}L${at(e, 0)}`;
      return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2"${t === '疏離' ? ' stroke-dasharray="3 6"' : ''}/>`;
    },
    svg(s, sel) {
      const P = Object.fromEntries(s.p.map(p => [p.id, p])); let o = '';
      for (const u of s.u) {
        const [a, b] = [P[u.a], P[u.b]].sort((x, y) => x.x - y.x), y = Math.max(a.y, b.y) + R + 22, mx = (a.x + b.x) / 2;
        o += `<path d="M${a.x} ${a.y + R}V${y}H${b.x}V${b.y + R}" fill="none" stroke="#333" stroke-width="2"${u.t === '同居' ? ' stroke-dasharray="7 5"' : ''}/>`;
        const n = u.t === '分居' ? 1 : u.t === '離婚' ? 2 : 0; for (let i = 0; i < n; i++) o += `<path d="M${mx - 26 + i * 8} ${y + 8}l10 -16" stroke="#333" stroke-width="2"/>`;
        const ks = u.k.map(i => P[i]).filter(Boolean);
        if (ks.length) { const top = Math.min(...ks.map(k => k.y)) - R - 20, xs = [mx, ...ks.map(k => k.x)]; o += `<path d="M${mx} ${y}V${top}M${Math.min(...xs)} ${top}H${Math.max(...xs)}${ks.map(k => `M${k.x} ${top}V${k.y - R}`).join('')}" fill="none" stroke="#333" stroke-width="2"/>`; }
      }
      for (const e of s.e) o += G.line(P[e.a].x, P[e.a].y, P[e.b].x, P[e.b].y, e.t);
      for (const p of s.p) {
        const on = p.id === sel, st = `fill="#fff" stroke="${on ? '#d2691e' : '#333'}" stroke-width="${on ? 4 : 2}"`, sh = (r, a) => p.g === '男' ? `<rect x="${-r}" y="${-r}" width="${r * 2}" height="${r * 2}" ${a}/>` : p.g === '女' ? `<circle r="${r}" ${a}/>` : `<path d="M0 ${-r}L${r} 0L0 ${r}L${-r} 0Z" ${a}/>`;
        o += `<g class="pp" data-id="${p.id}" transform="translate(${p.x} ${p.y})" tabindex="0" role="button" aria-label="${esc(p.name || p.g)}">${sh(R, st)}${p.me ? sh(R - 6, 'fill="none" stroke="#333" stroke-width="2"') : ''}${p.dead ? `<path d="M${-R} ${-R}L${R} ${R}M${R} ${-R}L${-R} ${R}" stroke="#333" stroke-width="1.5"/>` : ''}<text text-anchor="middle" y="5" font-size="13" fill="#222">${esc(p.age)}</text><text ${s.u.some(u => u.a === p.id || u.b === p.id) ? `x="${R + 7}" y="5"` : `text-anchor="middle" y="${R + 17}"`} font-size="13" fill="#222" stroke="#fff" stroke-width="4" paint-order="stroke">${esc(p.name)}</text></g>`;
      }
      const X = s.p.map(p => p.x), Y = s.p.map(p => p.y), x0 = Math.min(...X) - 70, y0 = Math.min(...Y) - 60, w = Math.max(560, Math.max(...X) + 70 - x0), h = Math.max(320, Math.max(...Y) + 80 - y0);
      return `<svg xmlns="${NS}" viewBox="${x0} ${y0} ${w} ${h}" style="aspect-ratio:${w}/${h}">${o}</svg>`;
    }
  };
  T({
    id: 'geno', cat: 'case', name: '家系圖', desc: '點一個人，加家人；可拖曳', kw: '家庭圖 genogram 三代 家庭',
    init() { const s = { p: [], u: [], e: [], seq: 0, sel: null }; const f = G.add(s, '男', 200, 80, { name: '父' }), m = G.add(s, '女', 360, 80, { name: '母' }), c = G.add(s, '不詳', 280, 220, { name: '個案', me: true }); G.union(s, f, m).k.push(c.id); s.sel = c.id; return s; },
    mount(r, s, { paper }) {
      const side = el('div', { class: 'fields' }), box = el('div', { class: 'gbox' }); let link = null, dr = null;
      paper.append(el('h1', {}, '家系圖'), box, el('p', { class: 'sub key' }, '□男　○女　◇不詳　雙框＝個案　×＝已歿　／分居　／／離婚　虛線＝同居', el('br'), '綠雙線親密　紅鋸齒衝突　灰點線疏離　紫斷線斷絕'));
      const P = id => s.p.find(p => p.id === id), done = () => { H.touch(); all(); };
      const draw = () => { box.innerHTML = G.svg(s, s.sel); };
      const mateOf = p => s.u.find(u => u.a === p.id || u.b === p.id), parOf = p => s.u.find(u => u.k.includes(p.id));
      const mate = p => { const a = p.g === '男' ? '女' : p.g === '女' ? '男' : '不詳', n = G.add(s, a, p.x + 130, p.y); return G.union(s, p, n); };
      function acts(p) {
        const B = (t, f) => el('button', { type: 'button', class: 'btn', onclick() { const n = f(); if (n) s.sel = n.id; done(); } }, t);
        return el('div', { class: 'chips' },
          !parOf(p) ? B('＋父母', () => { const a = G.add(s, '男', p.x - 60, p.y - 140, { name: '' }), b = G.add(s, '女', Math.max(p.x + 60, a.x + 100), p.y - 140); G.union(s, a, b).k.push(p.id); }) : '',
          B('＋伴侶', () => { mate(p); }),
          B('＋兒子', () => kid(p, '男')), B('＋女兒', () => kid(p, '女')),
          parOf(p) ? B('＋兄弟', () => sib(p, '男')) : '', parOf(p) ? B('＋姊妹', () => sib(p, '女')) : '',
          B('刪除', () => { if (s.p.length < 2) { H.toast('至少留一個人'); return; } s.p = s.p.filter(x => x !== p); s.u = s.u.filter(u => u.a !== p.id && u.b !== p.id); s.u.forEach(u => u.k = u.k.filter(i => i !== p.id)); s.e = s.e.filter(e => e.a !== p.id && e.b !== p.id); return s.p[0]; }));
      }
      const kid = (p, g) => { const u = mateOf(p) || mate(p), a = P(u.a), b = P(u.b), n = G.add(s, g, (a.x + b.x) / 2, Math.max(a.y, b.y) + 140); u.k.push(n.id); return n; };
      const sib = (p, g) => { const n = G.add(s, g, p.x + 80, p.y); parOf(p).k.push(n.id); return n; };
      function panel() {
        const p = P(s.sel); if (!p) { side.replaceChildren(el('p', {}, '點圖上的人來編輯。')); return; }
        const us = s.u.filter(u => u.a === p.id || u.b === p.id), es = s.e.filter(e => e.a === p.id || e.b === p.id), nm = i => P(i).name || P(i).g;
        side.replaceChildren(el('h3', { class: 'fh' }, '加家人'), acts(p), el('h3', { class: 'fh' }, '這個人'),
          ...[{ k: 'name', label: '稱呼', ph: '例如：外婆' }, { k: 'age', label: '年齡' }, { k: 'g', label: '性別', t: 'sel', opts: ['男', '女', '不詳'] }, { k: 'me', label: '是個案', t: 'chk' }, { k: 'dead', label: '已歿', t: 'chk' }].map(f => H.control(f, p, draw)),
          us.length ? el('h3', { class: 'fh' }, '婚姻') : '', ...us.map(u => H.control({ k: 't', label: '和 ' + nm(u.a === p.id ? u.b : u.a), t: 'sel', opts: REL }, u, draw)),
          el('h3', { class: 'fh' }, '關係線'), el('div', { class: 'chips' }, EMOT.map(t => el('button', { type: 'button', class: 'chip', 'aria-pressed': String(link === t), onclick() { link = link === t ? null : t; panel(); } }, t))), link ? el('p', { class: 'tip' }, `再點圖上另一個人，畫「${link}」線。`) : '',
          ...es.map(e => el('div', { class: 'worry' }, el('span', {}, `${e.t}：${nm(e.a === p.id ? e.b : e.a)}`), el('button', { type: 'button', class: 'mini', 'aria-label': '刪除關係線', onclick() { s.e = s.e.filter(x => x !== e); done(); } }, '×'))));
      }
      const all = () => { draw(); panel(); };
      function hit(id) { if (link && s.sel && id !== s.sel) { s.e = s.e.filter(e => !((e.a === s.sel && e.b === id) || (e.b === s.sel && e.a === id))); s.e.push({ a: s.sel, b: id, t: link }); link = null; H.touch(); } else s.sel = id; all(); }
      box.addEventListener('pointerdown', e => { const g = e.target.closest('.pp'); if (!g) return; e.preventDefault(); const p = P(+g.dataset.id), sv = box.firstChild, m = sv.getScreenCTM(); dr = { p, sx: e.clientX, sy: e.clientY, x: p.x, y: p.y, k: m.a, mv: false }; box.setPointerCapture(e.pointerId); });
      box.addEventListener('pointermove', e => { if (!dr) return; const dx = e.clientX - dr.sx, dy = e.clientY - dr.sy; if (!dr.mv && Math.hypot(dx, dy) < 5) return; dr.mv = true; const vb = box.firstChild.getAttribute('viewBox'), as = box.firstChild.getAttribute('style'); dr.p.x = Math.round((dr.x + dx / dr.k) / 10) * 10; dr.p.y = Math.round((dr.y + dy / dr.k) / 10) * 10; draw(); box.firstChild.setAttribute('viewBox', vb); box.firstChild.setAttribute('style', as); });
      const up = () => { if (!dr) return; const { mv, p } = dr; dr = null; if (mv) { H.touch(); draw(); } else hit(p.id); };
      box.addEventListener('pointerup', up); box.addEventListener('pointercancel', () => { dr = null; draw(); });
      box.addEventListener('keydown', e => { const g = e.target.closest('.pp'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); hit(+g.dataset.id); } });
      r.classList.replace('stage', 'split'); r.append(side, paper); all();
    }
  });
  T({
    id: 'eco', cat: 'case', name: '生態圖', desc: '個案身邊有誰、關係如何', kw: '系統 資源 支持 ecomap',
    fields: [{ k: 'me', label: '中間寫', v: '個案' }, { k: 'a', label: '身邊的人與單位', t: 'rows', add: '加一個', cols: [{ k: 'n', label: '名稱' }, { k: 't', label: '關係', opts: EMOT }], v: () => [{ n: '導師', t: '親密' }, { n: '母親', t: '衝突' }, { n: '同班同學', t: '疏離' }, { n: '社工', t: '親密' }] }],
    render(s) {
      const a = s.a.filter(x => x.n.trim()).slice(0, 14), W = 640, HH = 460, cx = W / 2, cy = HH / 2; let l = '', c = '';
      a.forEach((x, i) => { const t = -Math.PI / 2 + i * 2 * Math.PI / a.length, px = cx + 245 * Math.cos(t), py = cy + 175 * Math.sin(t), w = [...x.n].slice(0, 10), rows = w.length > 5 ? [w.slice(0, 5).join(''), w.slice(5).join('')] : [w.join('')]; l += G.line(cx, cy, px, py, x.t); c += `<ellipse cx="${px}" cy="${py}" rx="48" ry="29" fill="#fff" stroke="#333" stroke-width="2"/>${rows.map((q, j) => `<text x="${px}" y="${py + 5 + (j - (rows.length - 1) / 2) * 16}" text-anchor="middle" font-size="14" fill="#222">${esc(q)}</text>`).join('')}`; });
      return title('生態圖') + `<svg viewBox="0 0 ${W} ${HH}" style="aspect-ratio:${W}/${HH}">${l}<circle cx="${cx}" cy="${cy}" r="44" fill="#fff" stroke="#333" stroke-width="3"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#222">${esc([...s.me].slice(0, 5).join(''))}</text>${c}</svg><p class="sub key">綠雙線親密　紅鋸齒衝突　灰點線疏離　紫斷線斷絕</p>`;
    }
  });
  T({
    id: 'plan', cat: 'case', name: '輔導計畫', desc: '目標、做法、怎麼知道有效', kw: '目標 處遇 IEP 介入性輔導',
    fields: [code, { k: 'from', label: '開始', t: 'date', v: H.today }, { k: 'to', label: '檢視日期', t: 'date' }, { k: 'main', label: '主要議題', t: 'area', rows: 2 }, { k: 'g', label: '目標', t: 'rows', add: '加一個目標', cols: [{ k: 'g', label: '看得見的改變' }, { k: 'h', label: '做法' }, { k: 'w', label: '誰來做' }, { k: 'c', label: '怎麼知道有效' }], v: () => [{ g: '', h: '', w: '', c: '' }] }, { k: 'sys', label: '一起合作的人', t: 'area', ph: '導師、家長、社工……' }],
    ex: { code: 'A01（虛構）', main: '週一不到校，害怕分組。', g: [{ g: '週一到校，四週內至少三次', h: '每週一早上先到輔導室報到 10 分鐘', w: '專輔', c: '出缺席紀錄' }, { g: '分組時能說出一個想法', h: '晤談中練習開口的句子；導師安排固定組員', w: '專輔、導師', c: '導師觀察' }], sys: '導師：分組安排\n家長：週日晚上一起準備書包' },
    render: s => title('輔導計畫', '個案代碼：' + (s.code || '＿＿＿＿')) + info([['開始', roc(s.from), '檢視', roc(s.to)]]) + sec('主要議題', s.main, 2) + '<h2>目標與做法</h2>' + H.tbl(['看得見的改變', '做法', '誰來做', '怎麼知道有效'], (s.g.length ? s.g : [{}, {}]).map(x => [x.g, x.h, x.w, x.c].map(y => esc(y) || '<br><br>'))) + sec('一起合作的人', s.sys, 3)
  });
  T({
    id: 'close', cat: 'case', name: '結案與轉銜', desc: '一頁寫完歷程和建議', kw: '結案 轉銜 轉介 摘要',
    fields: [{ k: 'kind', label: '用途', t: 'sel', opts: ['結案摘要', '轉銜摘要', '轉介摘要'] }, code, { k: 'from', label: '開始', t: 'date' }, { k: 'to', label: '結束', t: 'date', v: H.today }, { k: 'n', label: '共幾次', t: 'num', v: 1, min: 0 }, { k: 'why', label: '原因', t: 'multi', opts: ['目標達成', '學生主動結束', '畢業或轉學', '轉由其他單位服務', '其他'] }, ...[['a', '開始時的狀況'], ['b', '做了什麼'], ['c', '現在的狀況'], ['d', '有用的方法'], ['e', '給接手者的建議'], ['f', '要留意的訊號']].map(([k, label]) => ({ k, label, t: 'area' }))],
    render: s => title(s.kind, '密件') + info([['個案代碼', v(s.code), '次數', `${s.n} 次`], ['開始', roc(s.from), '結束', roc(s.to)], ['原因', s.why.join('、') || '＿＿＿＿', '填寫人', v(ME.teacher)]]) + sec('開始時的狀況', s.a, 2) + sec('做了什麼', s.b, 3) + sec('現在的狀況', s.c, 2) + sec('有用的方法', s.d, 2) + sec('給接手者的建議', s.e, 2) + sec('要留意的訊號', s.f, 2)
  });
}
