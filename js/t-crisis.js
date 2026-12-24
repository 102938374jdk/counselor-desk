/* 危機。法規依據見 README「出處」，改內容前先重查條文 */
{
  const { el, esc, v, sec, info, roc, title } = H;
  const STEP = [['陪著學生', '不要讓學生一個人。移到安全、安靜的地方。'], ['看有沒有立即危險', '受傷、吃藥、手上有工具、人在高處：打 119 或 110。'], ['叫第二個人來', '請同事通知輔導主任和學務處。你留在學生身邊。'], ['收走危險物品', '刀片、藥物、繩索。邊做邊告訴學生為什麼。'], ['聽學生說', '直接問：「你有想過要自殺嗎？」不承諾保密。'], ['聯絡家長', '請家長到校接回。家裡若是危險來源，先和社政討論。'], ['通報', '知悉後 24 小時內。用「通報小幫手」看要報哪裡。'], ['約好下一次', '明天誰會看到學生？離校前寫好安全計畫。']];
  const hm = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  T({
    id: 'now', cat: 'crisis', name: '危機第一步', desc: '照順序做，做完按一下會記時間', kw: '緊急 自殺 自傷 處理流程', init: () => ({ t: {} }),
    mount(r, s, { again, paper }) {
      r.append(el('div', { class: 'dial' }, el('a', { class: 'btn main', href: 'tel:119' }, '119 救護'), el('a', { class: 'btn main', href: 'tel:110' }, '110 報警'), el('a', { class: 'btn', href: 'tel:113' }, '113 保護')),
        el('ol', { class: 'steps' }, STEP.map(([a, b], i) => el('li', { class: s.t[i] ? 'ok' : '' }, el('button', { 'aria-pressed': String(!!s.t[i]), onclick() { if (s.t[i]) delete s.t[i]; else s.t[i] = Date.now(); H.touch(); again(); } }, el('b', {}, a), el('span', {}, b), s.t[i] ? el('time', {}, hm(s.t[i])) : '')))),
        el('div', { class: 'bar mid' }, el('a', { class: 'btn', href: '#report' }, '通報小幫手'), el('a', { class: 'btn', href: '#risk' }, '自殺風險訪談'), el('a', { class: 'btn', href: '#safety' }, '安全計畫')));
      if (Object.keys(s.t).length) { paper.innerHTML = title('危機處理時間紀錄', '密件') + H.tbl(['時間', '處理', '備註'], Object.entries(s.t).sort((a, b) => a[1] - b[1]).map(([i, t]) => [hm(t), STEP[i][0], '<br>'])); r.append(paper); }
    }
  });
  const LAW = {
    cy53: ['兒童及少年福利與權益保障法第 53 條', '縣市社政主管機關', 1], cy54: ['兒童及少年福利與權益保障法第 54 條', '縣市主管機關', 0], dv: ['家庭暴力防治法第 50 條', '縣市主管機關', 1], sa: ['性侵害犯罪防治法第 11 條', '縣市主管機關', 1],
    ge: ['性別平等教育法第 22 條', '學校權責人員，再由學校向教育和社政主管機關通報', 1], bu: ['校園霸凌防制準則第 17 條', '學校權責人員', 1], se: ['兒童及少年性剝削防制條例第 7 條', '縣市主管機關', 1], su: ['自殺防治法第 11 條、施行細則第 13 條', '自殺防治通報系統', 1]
  };
  const CASE = { 被家人打罵或傷害: ['cy53', 'dv'], 沒人照顧或被忽略: ['cy53'], 家庭遇到困難: ['cy54'], 疑似性侵害: ['sa', 'cy53', 'ge'], 校園性騷擾或性霸凌: ['ge'], 私密影像或性剝削: ['se', 'cy53'], 疑似校園霸凌: ['bu'], 自殺行為: ['su'], 施用毒品: ['cy53'] };
  T({
    id: 'report', cat: 'crisis', name: '通報小幫手', desc: '勾情況，看要報哪裡、幾點前', kw: '責任通報 24小時 社政 校安 性平 霸凌 家暴 法規', warn: '「疑似」就要通報，不需要先查證。拿不準時，先和輔導主任討論，或打 113 問。',
    fields: [{ k: 't', label: '什麼時候知道的', t: 'dt', v: () => { const d = new Date(); return H.ymd(d) + 'T' + d.toTimeString().slice(0, 5); } }, { k: 'c', label: '有哪些情況', t: 'multi', opts: Object.keys(CASE) }, { k: 'who', label: '已告知校內權責人員', ph: '姓名或職稱' }, { k: 'fact', label: '學生說的話、看到的事', t: 'area', ph: '寫原話和觀察，不寫推測' }],
    render(s) {
      const k = [...new Set(s.c.flatMap(c => CASE[c]))], d = new Date(s.t), ok = !isNaN(d), fmt = x => `${x.getFullYear() - 1911} 年 ${hm(x)}`;
      return title('通報檢核', '密件') + info([['知悉時間', ok ? fmt(d) : '＿＿＿＿', '最晚通報', `<b>${ok ? fmt(new Date(+d + 864e5)) : '＿＿＿＿'}</b>`]]) + '<h2>要通報</h2>' + (k.length ? H.tbl(['報給誰', '時限', '依據', '完成'], k.map(x => [LAW[x][1], LAW[x][2] ? '立即，最晚 24 小時' : '條文未寫時限，請盡快', LAW[x][0], '□'])) : '<p>先勾選左邊的情況。</p>') + (s.c.includes('疑似性侵害') ? '<p>性別平等教育法適用於校園性別事件；若和校園無關，由學校權責人員判斷。</p>' : '') + (k.length ? '<p>同時告訴學校權責人員，由學校辦理校安通報。</p>' : '') + info([['已告知', v(s.who, 10)]]) + sec('事實紀錄', s.fact, 5) + '<p class="src">條文查證：2026 年 12 月，全國法規資料庫。各縣市流程可能不同，以主管機關規定為準。</p>';
    }
  });
  const Q = ['睡眠困難，譬如難以入睡、易醒或早醒', '感覺緊張不安', '覺得容易苦惱或動怒', '感覺憂鬱、心情低落', '覺得比不上別人'], OP = ['完全沒有', '輕微', '中等程度', '厲害', '非常厲害'];
  T({
    id: 'bsrs', cat: 'crisis', name: '心情溫度計', desc: 'BSRS-5，全部答完才看結果', kw: 'BSRS 篩檢 量表 憂鬱', warn: '這是篩檢，不是診斷。分數低也要看學生本人的狀況。', init: () => ({ a: {}, ok: false }),
    mount(r, s, { again, paper }) {
      const all = [...Q, '有自殺的想法'];
      r.append(el('p', { class: 'big' }, '最近一星期（包括今天），這些事讓你多困擾？'), el('ol', { class: 'quiz' }, all.map((q, i) => el('li', {}, el('p', {}, q), el('div', { class: 'chips', role: 'group', 'aria-label': q }, OP.map((o, n) => el('button', { class: 'chip', 'aria-pressed': String(s.a[i] === n), onclick(e) { s.a[i] = n; s.ok = false; H.touch(); [...e.currentTarget.parentNode.children].forEach((b, j) => b.setAttribute('aria-pressed', String(j === n))); paper.remove(); go.disabled = Object.keys(s.a).length < 6; } }, o)))))));
      const go = el('button', { class: 'btn main', disabled: Object.keys(s.a).length < 6, onclick() { s.ok = true; again(); app.querySelector('.paper')?.scrollIntoView(); } }, '看結果'); r.append(el('div', { class: 'bar mid' }, go));
      if (!s.ok) return;
      const n = Q.reduce((a, _, i) => a + s.a[i], 0), [lv, tip] = n <= 5 ? ['一般正常範圍', '身心適應狀況良好。'] : n <= 9 ? ['輕度情緒困擾', '建議找家人或朋友談談，紓發情緒。'] : n <= 14 ? ['中度情緒困擾', '建議尋求心理諮商或接受專業諮詢。'] : ['重度情緒困擾', '建議尋求心理諮商或接受精神科醫師治療。'];
      paper.innerHTML = title('心情溫度計結果', H.roc(H.today())) + info([['前五題總分', `<b>${n}</b> / 20`, '範圍', lv]]) + `<p>${tip}</p>` + (s.a[5] ? `<p class="alert"><b>自殺想法：${OP[s.a[5]]}（${s.a[5]} 分）</b><br>不管總分多少，今天就當面問清楚，不要讓學生一個人離開。接著用「自殺風險訪談」。</p>` : '') + H.tbl(['題目', '分數'], all.map((q, i) => [q, s.a[i]])) + '<p class="src">量表：臺大李明濱教授等人發展。切點依衛生福利部與全國自殺防治中心資料。</p>'; r.append(paper);
    }
  });
  const K = { a: ['想法', '最近有想過不想活、或想結束生命嗎？'], b: ['計畫', '有想過要怎麼做嗎？什麼時候、在哪裡？'], c: ['工具', '那個東西現在拿得到嗎？'], d: ['意圖', '你覺得自己會真的去做嗎？'], e: ['行為', '以前試過嗎？最近一次是什麼時候？'] };
  T({
    id: 'risk', cat: 'crisis', name: '自殺風險訪談', desc: '五個一定要問的問題', kw: '自殺 自傷 評估 風險', warn: '直接問不會讓學生更想自殺。這是訪談提示，不是量表；最後以你和團隊的判斷為準。',
    fields: [{ k: 'code', label: '個案代碼' }, ...Object.entries(K).flatMap(([k, [n, q]]) => [{ k, label: q, t: 'sel', opts: k === 'e' ? ['還沒問', '沒有', '以前有', '最近有'] : ['還沒問', '沒有', '不確定', '有'] }, { k: k + 'n', label: n + '：學生原話', t: 'area', rows: 2 }]), { k: 'pro', label: '拉住學生的力量', t: 'area', ph: '誰、什麼事讓他撐到現在' }, { k: 'act', label: '已經做的', t: 'multi', opts: ['有人陪著', '通知主管', '通知家長', '移除工具', '寫安全計畫', '完成通報', '轉介就醫', '約好下次'] }],
    render(s) {
      const y = x => s[x] === '有' || s[x] === '不確定', left = Object.keys(K).filter(k => s[k] === '還沒問');
      const hot = s.d === '有' || s.d === '不確定' && y('a') || y('b') && y('c') || s.e === '最近有', mid = Object.keys(K).some(k => y(k)) || s.e === '以前有';
      const [t, w] = hot ? ['現在就處理', '有人全程陪著，不要讓學生自己離開。通知主管和家長，評估緊急就醫。有立即危險打 119。'] : mid ? ['今天要處理', '離校前寫好安全計畫，通知主管和家長，討論是否轉介或就醫。這幾天密集追蹤。'] : left.length ? ['還沒問完', '把沒問的補上再判斷。'] : ['持續關心', '目前沒有發現。約好下次時間，告訴學生怎麼找到你。'];
      return title('自殺風險訪談', '密件・個案代碼：' + (s.code || '＿＿＿＿')) + `<p class="alert"><b>${t}</b><br>${w}${left.length && t !== '還沒問完' ? `<br>還沒問：${left.map(k => K[k][0]).join('、')}` : ''}</p>` + H.tbl(['項目', '回答', '學生原話'], Object.entries(K).map(([k, [n]]) => [n, s[k], esc(s[k + 'n']) || '<br>'])) + sec('拉住學生的力量', s.pro, 2) + `<h2>已經做的</h2><p>${['有人陪著', '通知主管', '通知家長', '移除工具', '寫安全計畫', '完成通報', '轉介就醫', '約好下次'].map(x => (s.act.includes(x) ? '■' : '□') + x).join('　')}</p>`;
    }
  });
  T({
    id: 'safety', cat: 'crisis', name: '安全計畫', desc: '和學生一起寫，讓他帶走', kw: '自殺 自傷 安全契約 safety plan',
    fields: [['a', '我怎麼知道快撐不住了', '例如：一直滑手機到很晚、想躲起來'], ['b', '我自己可以先做的', '例如：洗臉、聽歌、抱貓'], ['c', '可以轉移注意的人和地方', '例如：去球場、找阿成'], ['d', '可以求助的大人', '姓名和電話'], ['e', '讓身邊更安全', '哪些東西要請誰收起來'], ['f', '讓我想留下來的', '人、寵物、想做的事']].map(([k, label, ph]) => ({ k, label, ph, t: 'area', rows: 2 })),
    render: s => title('我的安全計畫') + ['我怎麼知道快撐不住了', '我自己可以先做的', '可以轉移注意的人和地方', '可以求助的大人', '讓身邊更安全', '讓我想留下來的'].map((t, i) => sec(`${i + 1}. ${t}`, s['abcdef'[i]], 2)).join('') + '<p class="alert"><b>撐不住時，馬上打電話</b><br>1925 安心專線　1995 生命線　1980 張老師<br>有立即危險：119 或 110</p>'
  });
  const TEL = [['1925', '安心專線', '心情很差、想不開'], ['1995', '生命線', '想找人說話'], ['1980', '張老師', '各種煩惱'], ['113', '保護專線', '被打、被侵犯、沒人照顧'], ['1953', '反霸凌專線', '校園霸凌，教育部'], ['0800013999', '男性關懷專線', '每天 7:00–23:00'], ['119', '救護', '受傷、有生命危險'], ['110', '報警', '有立即危險']];
  T({
    id: 'tel', cat: 'crisis', name: '求助專線', desc: '點了就能撥，也能印成海報', kw: '電話 1925 1995 113 1953 海報',
    fields: [{ k: 'room', label: '輔導室位置', ph: '例如：行政大樓 2 樓' }, { k: 'ext', label: '輔導室電話' }],
    render: s => title('需要幫忙的時候', ME.school) + H.tbl(null, TEL.map(([n, a, b]) => [`<a class="tel" href="tel:${n}">${n === '0800013999' ? '0800-013-999' : n}</a>`, `<b>${a}</b><br>${b}`]), 'tels') + `<p class="alert"><b>也可以來輔導室</b><br>${v(s.room, 10)}　電話 ${v(s.ext, 8)}</p>`
  });
}
