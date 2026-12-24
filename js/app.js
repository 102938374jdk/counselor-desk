/* 主畫面、左側抽屜、工具頁 */
{
  const { el } = H, art = k => (window.ART && ART[k]) || '';
  const pic = (k, c) => el('span', { class: c, 'aria-hidden': 'true', html: art(k) });
  const drawer = document.getElementById('drawer'), pull = document.getElementById('pull'), shade = document.getElementById('shade'), app = document.getElementById('app'), dlg = document.getElementById('dlg');
  let openCat = null, last = null;

  /* ---- 抽屜 ---- */
  const list = el('nav', { class: 'dlist' });
  const q = el('input', { type: 'search', placeholder: '找工具', 'aria-label': '找工具', oninput: paint });
  drawer.append(
    el('div', { class: 'dtop' }, el('a', { class: 'brand', href: '#', onclick: () => slide(false) }, pic('logo', 'logo'), '專輔抽屜'), el('button', { class: 'x', 'aria-label': '收起抽屜', onclick: () => slide(false) }, '×')),
    q, list,
    el('div', { class: 'dfoot' }, el('button', { class: 'btn', onclick: saveDlg }, '存檔'), el('button', { class: 'btn', onclick: openDlg }, '開檔'), el('button', { class: 'btn', onclick: meDlg }, '學校資料')));
  function link(t) { return el('a', { class: 'tl', href: '#' + t.id, 'aria-current': last === t.id ? 'page' : null, onclick: () => slide(false) }, pic(t.id, 'ti'), t.name); }
  function paint() {
    const w = q.value.trim().toLowerCase();
    if (w) { const r = TOOLS.filter(t => (t.name + t.desc + (t.kw || '')).toLowerCase().includes(w)); list.replaceChildren(...(r.length ? r.map(link) : [el('p', { class: 'none' }, '找不到，換個詞試試')])); return; }
    list.replaceChildren(...CATS.map(c => {
      const on = openCat === c.id;
      return el('section', { class: 'dcat' + (on ? ' on' : ''), 'data-cat': c.id }, el('button', { class: 'dface', 'aria-expanded': String(on), onclick() { openCat = on ? null : c.id; paint(); list.querySelector(`[data-cat=${c.id}] .dface`).focus(); } }, pic('c-' + c.id, 'ci'), el('b', {}, c.name), el('i', { class: 'knob', 'aria-hidden': 'true' })), on ? el('div', { class: 'din' }, TOOLS.filter(t => t.cat === c.id).map(link)) : null);
    }));
  }
  function slide(on, cat) {
    if (cat) { openCat = cat; q.value = ''; }
    if (on) paint();
    drawer.style.transform = pull.style.transform = ''; document.body.classList.toggle('out', on);
    drawer.inert = !on; pull.setAttribute('aria-expanded', String(on));
    if (on) setTimeout(() => (cat ? list.querySelector('.on .tl') : q).focus({ preventScroll: true }), 60);
  }
  /* 把手可以點，也可以真的往右拉 */
  let d = null;
  pull.addEventListener('pointerdown', e => { d = { x: e.clientX, on: document.body.classList.contains('out'), m: 0 }; pull.setPointerCapture(e.pointerId); if (!d.on) paint(); });
  pull.addEventListener('pointermove', e => { if (!d) return; d.m = e.clientX - d.x; if (Math.abs(d.m) < 5) return; const w = drawer.offsetWidth, x = H.clamp((d.on ? w : 0) + d.m, 0, w); document.body.classList.add('drag'); drawer.style.transform = `translateX(${x - w}px)`; pull.style.transform = `translateX(${x}px)`; });
  const drop = () => { if (!d) return; const { m, on } = d; d = null; document.body.classList.remove('drag'); pull._drag = Math.abs(m) >= 5; if (pull._drag) slide(on ? m > -50 : m > 50); };
  pull.addEventListener('pointerup', drop); pull.addEventListener('pointercancel', drop);
  pull.addEventListener('click', () => { if (pull._drag) { pull._drag = false; return; } slide(!document.body.classList.contains('out')); });
  shade.addEventListener('click', () => slide(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('out')) { slide(false); pull.focus(); } });

  /* ---- 主畫面 ---- */
  function home() {
    document.title = '專輔抽屜';
    app.className = 'home';
    app.replaceChildren(
      el('header', { class: 'hero' }, pic('hero', 'scene'), el('div', { class: 'hello' }, el('h1', {}, '專輔抽屜'), el('p', {}, '今天要拉開哪一格？'))),
      el('div', { class: 'cab' }, CATS.map(c => el('button', { class: 'front', 'data-cat': c.id, onclick: () => slide(true, c.id) }, el('span', { class: 'tag' }, pic('c-' + c.id, 'ci'), el('b', {}, c.name), el('small', {}, c.say)), el('i', { class: 'knob', 'aria-hidden': 'true' })))),
      el('a', { class: 'sos', href: '#now' }, pic('now', 'ti'), '學生現在有危險'),
      el('p', { class: 'priv' }, '內容只留在這個視窗，關掉就清空。要留存請按抽屜裡的「存檔」。'));
  }

  /* ---- 工具頁 ---- */
  function page(t) {
    const s = stateOf(t); document.title = t.name + '｜專輔抽屜';
    app.className = 'tool'; app.dataset.cat = t.cat;
    const bar = el('div', { class: 'bar' }), body = el('div', { class: t.mount ? 'stage' : 'split' });
    const again = () => page(t);
    app.replaceChildren(el('a', { class: 'back', href: '#' }, '← 主畫面'), el('header', { class: 'th' }, pic(t.id, 'ti'), el('div', {}, el('h1', {}, t.name), el('p', {}, t.desc)), bar), t.warn ? el('p', { class: 'warn' }, t.warn) : '', body);
    const paper = el('article', { class: 'paper' + (t.land ? ' land' : '') });
    const pbtn = () => [el('button', { class: 'btn main', onclick: () => print() }, '列印'), el('button', { class: 'btn', onclick: () => H.word(paper, t.name, t.land).catch(() => H.toast('存檔失敗，請改用列印')) }, '存 Word'), el('button', { class: 'btn', onclick: () => H.copy(paper.innerText) }, '複製文字')];
    const wipe = el('button', { class: 'btn ghost', onclick() { delete DATA[t.id]; again(); } }, '清空');
    if (t.mount) { t.mount(body, s, { again, paper, pbtn, bar }); if (paper.isConnected) bar.append(...pbtn()); if (!t.nowipe) bar.append(wipe); }
    else {
      const draw = () => { paper.innerHTML = t.render(s); };
      body.append(el('form', { class: 'fields', onsubmit: e => e.preventDefault() }, t.fields.map(f => H.control(f, s, draw))), paper); draw();
      bar.append(...pbtn(), t.ex ? el('button', { class: 'btn ghost', onclick() { DATA[t.id] = { ...s, ...structuredClone(t.ex) }; again(); } }, '看範例') : '', wipe);
    }
  }
  function route() {
    H.leave?.(); H.leave = null;
    const id = location.hash.slice(1), t = TOOLS.find(x => x.id === id);
    last = t ? id : null; if (t) openCat = t.cat;
    t ? page(t) : home(); scrollTo(0, 0);
  }

  /* ---- 對話框 ---- */
  function ask(title, note, fields, okText, ok) {
    const err = el('p', { class: 'err', role: 'alert' });
    dlg.replaceChildren(el('form', { onsubmit: async e => { e.preventDefault(); err.textContent = ''; try { const m = await ok(); if (m) err.textContent = m; else dlg.close(); } catch { err.textContent = '沒有成功，請再試一次。'; } } }, el('h2', {}, title), el('p', {}, note), fields, err, el('div', { class: 'bar' }, el('button', { class: 'btn main' }, okText), el('button', { class: 'btn', type: 'button', onclick: () => dlg.close() }, '取消'))));
    slide(false); dlg.showModal();
  }
  const pwd = lab => el('input', { type: 'password', placeholder: lab, 'aria-label': lab, autocomplete: 'new-password' });
  function saveDlg() {
    const a = pwd('密碼（至少 8 個字）'), b = pwd('再打一次');
    ask('存成加密檔', '所有工具的內容會存成一個檔案。忘記密碼就打不開。', [a, b], '存檔', async () => {
      if (a.value.length < 8) return '密碼至少要 8 個字。'; if (a.value !== b.value) return '兩次密碼不一樣。';
      H.save(`專輔抽屜_${H.today()}.cdesk`, await VAULT.pack(a.value, DATA)); dirty = false; H.toast('已存檔');
    });
  }
  function openDlg() {
    const f = el('input', { type: 'file', accept: '.cdesk', 'aria-label': '選擇檔案' }), a = pwd('密碼');
    ask('開啟加密檔', '會取代目前畫面上的內容。', [f, a], '開啟', async () => {
      if (!f.files[0]) return '請先選檔案。';
      let o; try { o = await VAULT.open(a.value, await f.files[0].arrayBuffer()); } catch (e) { return e.message === 'kind' ? '這不是專輔抽屜的檔案。' : '密碼不對，或檔案壞了。'; }
      for (const k in DATA) delete DATA[k]; for (const t of TOOLS) if (o[t.id]) { const got = o[t.id]; DATA[t.id] = { ...stateOf(t), ...got }; }
      dirty = false; route(); H.toast('已開啟');
    });
  }
  function meDlg() {
    const a = el('input', { placeholder: '學校名稱', 'aria-label': '學校名稱' }), b = el('input', { placeholder: '老師稱呼', 'aria-label': '老師稱呼' }); a.value = ME.school; b.value = ME.teacher;
    ask('學校資料', '會自動帶進通知單和同意書，並記在這台電腦。', [a, b], '記住', () => { ME.school = a.value.trim(); ME.teacher = b.value.trim(); LS.set('me', ME); route(); });
  }

  paint(); slide(false); addEventListener('hashchange', route); route();
}
