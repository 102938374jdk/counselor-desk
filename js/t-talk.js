/* 晤談室：和學生一起看螢幕用 */
{
  const { el } = H;
  const EMO = {
    開心: ['還不錯', '輕鬆', '期待', '有成就感', '感動', '超興奮'], 難過: ['悶悶的', '失望', '孤單', '委屈', '心碎', '絕望'],
    生氣: ['煩', '不爽', '不公平', '被冒犯', '火大', '氣炸了'], 害怕: ['怪怪的', '緊張', '擔心', '不安', '害怕', '嚇壞了'],
    羞愧: ['不好意思', '尷尬', '後悔', '自責', '丟臉', '想消失'], 疲累: ['沒勁', '無聊', '想睡', '被掏空', '麻木', '撐不住']
  };
  T({
    id: 'emo', cat: 'talk', name: '情緒詞卡', desc: '說不出來，就用點的', kw: '情緒 感受 卡片', init: () => ({ on: [] }),
    mount(r, s) {
      const out = el('div', { class: 'picked', 'aria-live': 'polite' });
      const show = () => out.replaceChildren(s.on.length ? el('p', { class: 'big' }, '我覺得 ' + s.on.join('、')) : el('p', {}, '由左到右，感覺越來越強。可以選好幾個。'), s.on.length ? el('button', { class: 'btn', onclick: () => H.copy(s.on.join('、')) }, '複製') : '');
      r.append(out, el('div', { class: 'emos' }, Object.entries(EMO).map(([k, a], i) => el('div', { class: 'emo', 'data-e': i }, el('b', {}, k), el('div', { class: 'chips' }, a.map(w => { const b = el('button', { class: 'chip', 'aria-pressed': String(s.on.includes(w)), onclick() { const h = s.on.includes(w); s.on = h ? s.on.filter(x => x !== w) : [...s.on, w]; b.setAttribute('aria-pressed', String(!h)); H.touch(); show(); } }, w); return b; })))))); show();
    }
  });
  const SC = { 心情: ['最糟的時候', '最好的時候'], 信心: ['完全沒把握', '一定做得到'], 困擾: ['快被壓垮', '完全不困擾'], 安全感: ['很不安全', '很安全'], 改變意願: ['完全不想', '現在就想'] };
  T({
    id: 'scale', cat: 'talk', name: '量尺問句', desc: '0 到 10，現在在哪裡', kw: '焦點解決 評量 SFBT 分數', init: () => ({ k: '心情', v: 5, log: [] }),
    mount(r, s, { again }) {
      const n = el('output', { class: 'num' }, s.v), ask = el('ul', { class: 'asks' });
      const qs = () => ask.replaceChildren(...[s.v > 0 ? `是什麼讓你在 ${s.v} 分，而不是 ${s.v - 1} 分？` : '這麼難的時候，你是怎麼撐到現在的？', s.v < 10 ? `如果到了 ${s.v + 1} 分，會有什麼不一樣？` : '怎麼做到的？想讓誰知道？', '誰會先發現你不一樣了？'].map(x => el('li', {}, x)));
      const i = el('input', { type: 'range', min: 0, max: 10, step: 1, 'aria-label': s.k + '分數', oninput() { s.v = +i.value; n.textContent = s.v; H.touch(); qs(); } }); i.value = s.v;
      r.append(el('div', { class: 'chips mid' }, Object.keys(SC).map(k => el('button', { class: 'chip', 'aria-pressed': String(k === s.k), onclick() { s.k = k; again(); } }, k))), n, i, el('div', { class: 'ends' }, el('span', {}, SC[s.k][0]), el('span', {}, SC[s.k][1])), ask,
        el('div', { class: 'bar mid' }, el('button', { class: 'btn main', onclick() { s.log.push([H.today(), s.k, s.v]); H.touch(); again(); } }, '記下這次')), s.log.length ? el('div', { html: H.tbl(['日期', '項目', '分數'], s.log.map(x => x.map(H.esc))) }) : ''); qs();
    }
  });
  const ASK = {
    暖身: ['今天來之前，你在做什麼？', '這週有哪個時刻，還算可以？', '如果用天氣形容今天，會是什麼？', '你希望今天結束時，有什麼不一樣？', '有誰知道你今天來這裡？'],
    探索: ['那時候，你心裡閃過什麼？', '這件事最讓你在意的是哪一部分？', '身體哪裡最先有感覺？', '這種情況通常什麼時候比較不會發生？', '如果好朋友遇到一樣的事，你會怎麼跟他說？'],
    資源: ['以前遇過類似的事嗎？你怎麼度過的？', '誰最懂你？他會怎麼形容你？', '你做什麼的時候會忘記時間？', '有什麼是你不想改變的？', '這麼難，你還願意來。是什麼讓你願意？'],
    行動: ['下次見面前，想試哪一件小事？', '什麼可能會讓它變難？到時候怎麼辦？', '需要我或老師幫什麼忙？', '做到了，你會怎麼獎勵自己？', '如果只前進一小步，那一步是什麼？'],
    結束: ['今天聊完，你想帶走哪一句？', '有沒有我漏問的？', '今天哪裡讓你不太舒服？', '現在的心情和剛進來時有什麼不同？', '等一下回教室，你想先做什麼？'],
    沉默時: ['不想說也沒關係，我們可以先坐一下。', '用點頭或搖頭也可以。', '要不要用畫的？', '是不想說，還是不知道怎麼說？', '你決定說多少，我們慢慢來。']
  };
  T({
    id: 'ask', cat: 'talk', name: '提問抽卡', desc: '卡住時，抽一句來問', kw: '晤談 技巧 問句 沉默', nowipe: true, init: () => ({ k: '暖身', n: 0 }),
    mount(r, s, { again }) {
      const c = el('p', { class: 'card', 'aria-live': 'polite' }, ASK[s.k][s.n]);
      r.append(el('div', { class: 'chips mid' }, Object.keys(ASK).map(k => el('button', { class: 'chip', 'aria-pressed': String(k === s.k), onclick() { s.k = k; s.n = 0; again(); } }, k))), c, el('div', { class: 'bar mid' }, el('button', { class: 'btn main', onclick() { s.n = (s.n + 1 + Math.floor(Math.random() * (ASK[s.k].length - 1))) % ASK[s.k].length; c.textContent = ASK[s.k][s.n]; } }, '換一張')));
    }
  });
  const BR = { '4-6 呼吸': [['吸氣', 4], ['吐氣', 6]], 方形呼吸: [['吸氣', 4], ['停', 4], ['吐氣', 4], ['停', 4]] };
  const GR = [['5', '看見的東西'], ['4', '摸得到的東西'], ['3', '聽見的聲音'], ['2', '聞到的味道'], ['1', '嚐到的味道']];
  T({
    id: 'calm', cat: 'talk', name: '先穩下來', desc: '呼吸和五感落地', kw: '呼吸 放鬆 落地 恐慌 焦慮 54321', nowipe: true, init: () => ({ k: '4-6 呼吸', g: 0 }),
    mount(r, s, { again }) {
      const tabs = el('div', { class: 'chips mid' }, [...Object.keys(BR), '五感落地'].map(k => el('button', { class: 'chip', 'aria-pressed': String(k === s.k), onclick() { s.k = k; s.g = 0; H.leave?.(); again(); } }, k)));
      if (s.k === '五感落地') { const [n, w] = GR[s.g]; r.append(tabs, el('p', { class: 'num' }, n), el('p', { class: 'big' }, `說出 ${n} 個你${w}`), el('div', { class: 'bar mid' }, el('button', { class: 'btn main', onclick() { s.g = (s.g + 1) % 5; again(); } }, s.g < 4 ? '下一個' : '再一次'))); return; }
      const ball = el('div', { class: 'ball' }), t = el('p', { class: 'big' }, '準備好就開始'); let tm;
      const stop = () => clearTimeout(tm); H.leave = stop;
      const run = i => { const [w, sec] = BR[s.k][i]; let left = sec; ball.style.transitionDuration = sec + 's'; if (w === '吸氣') ball.classList.add('in'); if (w === '吐氣') ball.classList.remove('in'); const tick = () => { t.textContent = `${w} ${left}`; tm = setTimeout(() => --left ? tick() : run((i + 1) % BR[s.k].length), 1000); }; tick(); };
      const b = el('button', { class: 'btn main', onclick() { stop(); if (b.textContent === '停') { b.textContent = '開始'; t.textContent = '做得很好'; ball.classList.remove('in'); } else { b.textContent = '停'; run(0); } } }, '開始');
      r.append(tabs, el('div', { class: 'ballbox' }, ball), t, el('div', { class: 'bar mid' }, b), el('p', { class: 'tip' }, '頭暈或不舒服就停，回到平常的呼吸。'));
    }
  });
  T({
    id: 'sort', cat: 'talk', name: '煩惱分一分', desc: '哪些我能做，哪些先放著', kw: '控制圈 壓力 分類', init: () => ({ a: [] }),
    mount(r, s) {
      const B = ['我能做的', '可以找人幫忙的', '現在先放著的'], g = el('div', { class: 'three' });
      const draw = () => g.replaceChildren(...B.map((n, i) => el('section', { class: 'bin' }, el('h2', {}, n), s.a.filter(x => x.b === i).map(x => el('div', { class: 'worry' }, el('span', {}, x.t), el('div', {}, B.map((m, j) => j === i ? '' : el('button', { class: 'mini', onclick() { x.b = j; H.touch(); draw(); } }, '→ ' + m)), el('button', { class: 'mini', 'aria-label': '刪除 ' + x.t, onclick() { s.a = s.a.filter(y => y !== x); H.touch(); draw(); } }, '×')))))));
      const i = el('input', { placeholder: '寫一件煩惱的事', 'aria-label': '煩惱', maxlength: 60 });
      r.append(el('form', { class: 'one', onsubmit(e) { e.preventDefault(); if (!i.value.trim()) return; s.a.push({ t: i.value.trim(), b: 2 }); i.value = ''; H.touch(); draw(); } }, i, el('button', { class: 'btn main' }, '放進來')), g); draw();
    }
  });
  T({
    id: 'timer', cat: 'talk', name: '晤談計時', desc: '安靜倒數，不會響鈴', kw: '時間 倒數 節', nowipe: true, init: () => ({ m: 40 }),
    mount(r, s, { again }) {
      let end = 0, iv; const n = el('p', { class: 'num' }), t = el('p', { class: 'big' }, ' '), p = el('progress', { max: 1, value: 0 });
      const show = ms => { const x = Math.max(0, Math.ceil(ms / 1000)); n.textContent = `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`; p.value = 1 - ms / (s.m * 6e4); t.textContent = !end ? ' ' : x === 0 ? '時間到了' : x <= 300 ? '可以開始收尾了' : ' '; };
      const stop = () => clearInterval(iv); H.leave = stop; show(s.m * 6e4);
      const b = el('button', { class: 'btn main', onclick() { stop(); if (end) return again(); end = Date.now() + s.m * 6e4; b.textContent = '重來'; iv = setInterval(() => { const l = end - Date.now(); show(l); if (l <= 0) stop(); }, 250); show(s.m * 6e4); } }, '開始');
      r.append(el('div', { class: 'chips mid' }, [20, 30, 40, 45, 50].map(m => el('button', { class: 'chip', 'aria-pressed': String(m === s.m), onclick() { stop(); s.m = m; again(); } }, m + ' 分'))), n, p, t, el('div', { class: 'bar mid' }, b));
    }
  });
}
