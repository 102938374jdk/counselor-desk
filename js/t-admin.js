/* 行政：排程、輪節、統計、小團體、去識別化、時數、自我照顧 */
{
  const { el, esc, v, sec, roc, title } = H, D = ['週一', '週二', '週三', '週四', '週五'];
  T({
    id: 'week', cat: 'admin', name: '晤談週表', desc: '點格子就能打字', kw: '排程 課表 行程', land: true, init: () => ({ c: {}, d: H.today() }),
    mount(r, s, { paper }) {
      const P = ['早自習', '1', '2', '3', '4', '午休', '5', '6', '7', '8'];
      const t = el('table', { class: 'week' }, el('tr', {}, el('th', {}, '節'), D.map(x => el('th', {}, x))), P.map((p, i) => el('tr', {}, el('th', {}, p), D.map((n, j) => { const k = i + '-' + j, c = el('td', { contenteditable: 'plaintext-only', role: 'textbox', 'aria-label': `${n} ${p}`, oninput() { s.c[k] = c.innerText; H.touch(); } }); c.textContent = s.c[k] || ''; return c; }))));
      paper.append(el('h1', {}, '晤談週表'), el('p', { class: 'sub' }, '請用個案代碼'), t); r.append(paper);
    }
  });
  T({
    id: 'turn', cat: 'admin', name: '輪流節次', desc: '每次換一節，不會一直缺同一科', kw: '輪節 排程 抽離 請假 課程',
    fields: [{ k: 'code', label: '個案代碼' }, { k: 'from', label: '從哪天開始', t: 'date', v: H.today }, { k: 'n', label: '共幾次', t: 'num', v: 8, min: 1, max: 40 }, { k: 'sl', label: '可用節次', t: 'rows', add: '加一節', cols: [{ k: 'd', label: '星期', opts: D }, { k: 'p', label: '第幾節' }, { k: 's', label: '科目' }], v: () => [{ d: '週一', p: '3', s: '社會' }, { d: '週三', p: '5', s: '綜合' }, { d: '週四', p: '2', s: '國文' }] }, { k: 'off', label: '不排的日期', t: 'area', rows: 2, ph: '一行一個，例如 2027-01-01' }],
    render(s) {
      if (!s.sl.length || !s.from) return title('晤談節次表') + '<p>先填開始日期和可用節次。</p>';
      const [y, m, d] = s.from.split('-').map(Number), off = H.lines(s.off).map(x => x.replace(/\//g, '-').replace(/-(\d)(?!\d)/g, '-0$1')), out = [], mon = new Date(y, m - 1, d - (new Date(y, m - 1, d).getDay() + 6) % 7); let i = 0;
      for (let w = 0; out.length < s.n && w < 120; w++) for (let k = 0; k < s.sl.length; k++) { const a = s.sl[(i + k) % s.sl.length], x = new Date(mon); x.setDate(mon.getDate() + w * 7 + D.indexOf(a.d)); const q = H.ymd(x); if (q < s.from || off.includes(q)) continue; out.push([out.length + 1, roc(q), `第 ${v(a.p, 2)} 節`, esc(a.s)]); i = (i + k + 1) % s.sl.length; break; }
      const c = {}; out.forEach(o => c[o[3] || '未填'] = (c[o[3] || '未填'] || 0) + 1);
      return title('晤談節次表', '個案代碼：' + (s.code || '＿＿＿＿')) + H.tbl(['次', '日期', '節次', '缺的科目'], out) + `<p>各科缺課：${Object.entries(c).map(([a, b]) => `${a} ${b} 節`).join('、')}</p><p class="src">每週一次。國定假日請自己填進「不排的日期」。</p>`;
    }
  });
  const KIND = ['個別輔導', '小團體', '家長諮詢', '教師諮詢', '入班', '個案會議', '家訪', '聯絡校外單位'], ISS = ['情緒', '人際', '家庭', '學習', '自我', '性別', '感情', '生涯', '網路', '自傷自殺', '創傷', '中輟', '其他'];
  T({
    id: 'stat', cat: 'admin', name: '服務統計', desc: '記一筆，自動算好月報', kw: '月報 成果 人次 報表 CSV', init: () => ({ a: [], m: H.today().slice(0, 7) }),
    mount(r, s, { paper, bar, again }) {
      const n = { d: H.today(), k: KIND[0], i: ISS[0], n: 1 }, form = el('form', { class: 'fields', onsubmit(e) { e.preventDefault(); if (!n.d) return H.toast('請選日期'); s.a.push({ ...n }); s.m = n.d.slice(0, 7); H.touch(); again(); H.toast('記好了'); } }, [{ k: 'd', label: '日期', t: 'date' }, { k: 'k', label: '做了什麼', t: 'sel', opts: KIND }, { k: 'i', label: '議題', t: 'sel', opts: ISS }, { k: 'n', label: '人次', t: 'num', min: 1 }].map(f => H.control(f, n, () => {})), el('button', { class: 'btn main' }, '記一筆'), H.control({ k: 'm', label: '看哪個月', t: 'sel', opts: [...new Set([s.m, ...s.a.map(x => x.d.slice(0, 7))])].sort() }, s, again),
        el('div', { class: 'rows' }, s.a.map((x, i) => [x, i]).filter(([x]) => x.d.startsWith(s.m)).slice(-8).reverse().map(([x, i]) => el('div', { class: 'worry' }, el('span', {}, `${x.d.slice(5)} ${x.k}・${x.i}・${x.n}`), el('button', { type: 'button', class: 'mini', 'aria-label': '刪除這筆', onclick() { s.a.splice(i, 1); H.touch(); again(); } }, '×')))));
      const a = s.a.filter(x => x.d.startsWith(s.m)), sum = (k, w) => a.filter(x => x[k] === w).reduce((t, x) => t + x.n, 0), all = a.reduce((t, x) => t + x.n, 0), [y, m] = s.m.split('-');
      const bars = (k, L) => { const mx = Math.max(1, ...L.map(w => sum(k, w))); return `<table class="bars">${L.map(w => { const c = sum(k, w); return `<tr><th>${w}</th><td><i style="width:${c / mx * 100}%"></i></td><td>${c}</td></tr>`; }).join('')}</table>`; };
      paper.innerHTML = title(`${y - 1911} 年 ${+m} 月輔導服務統計`, ME.school) + `<p>共 <b>${a.length}</b> 筆、<b>${all}</b> 人次</p><h2>服務類別</h2>${bars('k', KIND)}<h2>議題</h2>${bars('i', ISS)}<p class="src">類別可能和各縣市表件不同，填報前請對照。</p>`;
      r.classList.replace('stage', 'split'); r.append(form, paper);
      bar.append(el('button', { class: 'btn', onclick: () => H.save('輔導服務紀錄.csv', new Blob(['\ufeff日期,類別,議題,人次\r\n' + s.a.map(x => [x.d, x.k, x.i, x.n].join(',')).join('\r\n')], { type: 'text/csv' })) }, '存 Excel 用檔'));
    }
  });
  const GP = {
    人際: ['認識彼此、訂規則', '我的人際圈', '聽懂別人的話', '說出我的需要', '被拒絕的時候', '衝突怎麼收', '交朋友的一小步', '回顧與道別'], 情緒: ['認識彼此、訂規則', '我的情緒地圖', '身體先知道', '生氣的底下', '讓自己穩下來', '換個角度想', '我的急救包', '回顧與道別'],
    自我: ['認識彼此、訂規則', '別人眼中的我', '我的優勢', '不完美的我', '我在意什麼', '對自己說的話', '給未來的我', '回顧與道別'], 家庭變化: ['認識彼此、訂規則', '家的樣子有很多種', '我的心情都可以', '不是我的錯', '我可以找誰', '變和不變的事', '照顧自己', '回顧與道別'], 學習: ['認識彼此、訂規則', '我怎麼學最好', '時間去哪了', '拆成小步', '分心怎麼辦', '考前的緊張', '我的讀書計畫', '回顧與道別']
  };
  T({
    id: 'group', cat: 'admin', name: '小團體計畫', desc: '選主題，先給你八次架構', kw: '團體輔導 團諮 方案 單元',
    fields: [{ k: 'k', label: '主題', t: 'sel', opts: Object.keys(GP) }, { k: 'name', label: '團體名稱' }, { k: 'who', label: '對象', ph: '例如：七年級，6 到 8 人' }, { k: 'n', label: '幾次', t: 'sel', opts: ['8', '6'] }, { k: 'from', label: '第一次', t: 'date', v: H.today }, { k: 'when', label: '時段', ph: '週三第 5 節' }, { k: 'aim', label: '目標', t: 'area' }, { k: 'pick', label: '怎麼選成員', t: 'area', rows: 2 }, { k: 'eva', label: '怎麼看成效', t: 'area', rows: 2 }],
    render(s) { let u = GP[s.k]; if (s.n === '6') u = [...u.slice(0, 5), u[7]]; const [y, m, d] = (s.from || H.today()).split('-').map(Number); return title(s.name || s.k + '小團體計畫', ME.school) + H.info([['對象', v(s.who), '時段', v(s.when)], ['次數', `${s.n} 次`, '帶領者', v(ME.teacher)]]) + sec('目標', s.aim, 3) + sec('成員選擇', s.pick, 2) + '<h2>每次主題</h2>' + H.tbl(['次', '日期', '主題', '活動與材料'], u.map((x, i) => [i + 1, roc(H.ymd(new Date(y, m - 1, d + i * 7))), x, '<br><br>'])) + sec('成效', s.eva, 2) + '<p class="src">團體前先個別見面，說明保密的限制，並取得家長同意。</p>'; }
  });
  T({
    id: 'mask', cat: 'admin', name: '去識別化', desc: '貼上文字，把個資換成代碼', kw: '個資 匿名 隱私 督導 AI 代碼', warn: '電腦會漏。交出去前，請自己從頭讀一遍。', init: () => ({ t: '', n: '' }),
    mount(r, s) {
      const out = el('div', { class: 'paper', id: 'masked' }), info = el('p', { class: 'tip', 'aria-live': 'polite' }); let plain = '';
      const RX = [[/[A-Z][A-D1289]\d{8}/gi, '身分證字號'], [/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, '信箱'], [/(?:\+886[- ]?|0)9\d{2}[- ]?\d{3}[- ]?\d{3}/g, '手機'], [/\(?0\d{1,2}\)?[- ]?\d{3,4}[- ]?\d{4}/g, '電話'], [/(?:民國)?\d{2,4}[年/.-]\d{1,2}[月/.-]\d{1,2}日?(?=出?生)/g, '生日'], [/(?:(?:[臺台][北中南東]|新北|桃園|高雄|基隆|新竹|嘉義|苗栗|彰化|南投|雲林|屏東|宜蘭|花蓮|澎湖|金門|連江)[縣市])?(?:[\u4e00-\u9fa5]{1,3}[鄉鎮市區])?[\u4e00-\u9fa5]{1,6}[路街](?:[一二三四五六七八九十\d]+段)?(?:\d+巷)?(?:\d+弄)?\d+號(?:\d+樓)?/g, '地址'], [/[一二三四五六七八九\d]{1,2}年[一二三四五六七八九十甲乙丙丁\d]{1,3}班/g, '班級'], [/[\u4e00-\u9fa5]{2,6}(?:國小|國中|高中|高職)/g, '學校']];
      const draw = () => {
        const names = H.lines(s.n).map((x, i) => { const [a, b] = x.split(/[=＝]/).map(y => y.trim()); return [a, b || String.fromCharCode(65 + i % 26) + (i > 25 ? Math.floor(i / 26) : '')]; }).filter(x => x[0]).sort((a, b) => b[0].length - a[0].length), hit = []; let t = s.t.replace(/[\ue000-\uf8ff]/g, '');
        const put = w => { hit.push(w); return String.fromCharCode(0xe000 + hit.length - 1); };
        for (const [a, b] of names) t = t.split(a).reduce((p, q) => p + put(b) + q);
        for (const [x, w] of RX) t = t.replace(x, () => put(`〔${w}〕`));
        plain = t.replace(/[\ue000-\uf8ff]/g, c => hit[c.charCodeAt(0) - 0xe000]); out.innerHTML = s.t ? esc(t).replace(/[\ue000-\uf8ff]/g, c => `<mark>${esc(hit[c.charCodeAt(0) - 0xe000])}</mark>`).replace(/\n/g, '<br>') : '<p>結果會出現在這裡。</p>'; info.textContent = s.t ? `換掉 ${hit.length} 處` : '';
      };
      r.classList.replace('stage', 'split'); r.append(el('form', { class: 'fields', onsubmit: e => e.preventDefault() }, H.control({ k: 'n', label: '要換掉的名字', t: 'area', rows: 4, ph: '一行一個\n王小明=小安\n陳老師' }, s, draw), H.control({ k: 't', label: '原文', t: 'area', rows: 12, ph: '貼上晤談紀錄' }, s, draw), info, el('button', { type: 'button', class: 'btn main', onclick: () => plain && H.copy(plain) }, '複製結果')), out); draw();
    }
  });
  T({
    id: 'hours', cat: 'admin', name: '研習與編制', desc: '時數還差多少、該有幾位專輔', kw: '進修 18小時 員額 編制 學生輔導法',
    fields: [{ k: 'role', label: '身分', t: 'sel', opts: [['18', '輔導教師、專業輔導人員'], ['12', '輔導主任、組長'], ['3', '校長、一般教師'], ['36', '初任輔導教師（職前）']] }, { k: 'a', label: '研習', t: 'rows', add: '加一場', cols: [{ k: 'd', label: '日期', t: 'date', v: H.today }, { k: 'n', label: '名稱' }, { k: 'h', label: '時數', t: 'num' }] }, { k: 'lv', label: '學校階段', t: 'sel', opts: ['國小', '國中', '高中'] }, { k: 'c', label: '班級數', t: 'num', v: 24, min: 1, max: 300 }],
    render(s) { const got = s.a.reduce((t, x) => t + (+x.h || 0), 0), b = s.lv === '國小' ? 20 : 12, need = Math.max(1, Math.ceil(s.c / b)), left = Math.max(0, s.role - got); return title('研習時數') + `<p>已有 <b>${got}</b> 小時，規定 ${s.role} 小時${s.role === '36' ? '' : '（每學年）'}，${left ? `還差 <b>${left}</b> 小時。` : '<b>已達標。</b>'}</p>` + H.tbl(['日期', '名稱', '時數'], s.a.map(x => [x.d ? roc(x.d) : '', esc(x.n), x.h])) + `<h2>專任輔導教師編制</h2><p>${s.lv} ${s.c} 班，法定至少 <b>${need}</b> 位。</p><p class="src">依學生輔導法第 10、14 條與施行細則第 9 條（2026 年 12 月查證）。附設、特殊情形請問主管機關。</p>`; }
  });
  const CARE = ['這週有好好吃飯', '有睡飽的日子超過一半', '下班後沒有一直想個案', '有人可以說工作的事', '最近有督導或同儕討論', '做過一件和工作無關的開心事', '沒有把個案的事當成自己的錯', '敢說「今天先到這裡」'];
  T({
    id: 'care', cat: 'admin', name: '照顧自己', desc: '八件小事，勾做到的', kw: '自我照顧 耗竭 替代性創傷 壓力', init: () => ({ on: [] }),
    mount(r, s) {
      const o = el('p', { class: 'big', 'aria-live': 'polite' }), show = () => { const m = CARE.filter(x => !s.on.includes(x)); o.textContent = !s.on.length ? '先看看哪些做到了。' : m.length ? `下週只挑一件：${m[0]}` : '全都有。謝謝你也照顧了自己。'; };
      r.append(el('div', { class: 'checks' }, CARE.map(c => { const b = el('button', { class: 'chip', 'aria-pressed': String(s.on.includes(c)), onclick() { const h = s.on.includes(c); s.on = h ? s.on.filter(x => x !== c) : [...s.on, c]; b.setAttribute('aria-pressed', String(!h)); H.touch(); show(); } }, c); return b; })), o, el('p', { class: 'tip' }, '這不是量表。連續幾週都很累，請找督導、醫師，或打 1925。')); show();
    }
  });
}
