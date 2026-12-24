// node tools/test.cjs <pages|flow> <截圖資料夾>（兩段可同時跑，最多兩個）　逐頁開啟、溢出、互動、存檔開檔、數字正確性
const { chromium } = require('../../scholar-duel/tests/node_modules/playwright-core'), path = require('path'), fs = require('fs');
const url = 'file:///' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/'), part = process.argv[2], out = process.argv[3]; fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch({ channel: 'msedge', args: ['--disable-extensions', '--disable-gpu', '--renderer-process-limit=1'] }), bad = [];
  const end = async c => { await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]); process.exit(c); };
  setTimeout(() => { console.log('逾時', cur, bad); end(1); }, 60000);
  const c = await b.newContext({ viewport: { width: 1280, height: 860 }, acceptDownloads: true }), p = await c.newPage(); p.setDefaultTimeout(5000);
  let cur = '載入'; p.on('pageerror', e => bad.push(cur + ' 錯誤 ' + e.message)); p.on('dialog', d => d.accept());
  await p.route(/googleapis|gstatic/, r => r.abort()); await p.goto(url);
  const go = async h => { cur = h; await p.evaluate(x => { location.hash = x; }, h); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => setTimeout(r)))); };
  const ok = (v, n) => { if (!v) bad.push(cur + '：' + n); }, txt = () => p.evaluate(() => document.querySelector('.paper')?.innerText || '');
  const ids = await p.evaluate(() => TOOLS.map(t => t.id));
  const chk = async w => { const o = await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, /undefined|NaN|\[object/.test(app.innerText)]); ok(o[0] <= 1, `寬 ${w} 溢出 ${o[0]}`); ok(!o[1], 'undefined'); };
  const step = async (n, f) => { cur = n; try { await f(); } catch (e) { bad.push(n + ' ✗ ' + e.message.split('\n')[0]); } };
  if (part === 'pages') { for (const w of [1280, 768, 360]) { await p.setViewportSize({ width: w, height: 860 }); for (const i of ['', ...ids]) { await go(i); await chk(w); } } console.log(ids.length + ' 個工具 × 3 種寬度；問題：', bad); return end(bad.length ? 1 : 0); }
  await p.setViewportSize({ width: 1280, height: 860 });
  await step('抽屜', async () => {
    await go(''); await p.screenshot({ path: out + '/home.png' }); await p.click('.front[data-cat=case]'); await p.waitForTimeout(500); ok(await p.isVisible('#drawer .tl[href="#geno"]'), '沒打開個案'); await p.screenshot({ path: out + '/drawer.png' });
    await p.keyboard.press('Escape'); await p.waitForTimeout(500); ok(!await p.evaluate(() => document.body.classList.contains('out')), 'Esc 沒收');
    const r = await p.locator('#pull').boundingBox(); await p.mouse.move(r.x + 8, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + 200, r.y + r.height / 2, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(500); ok(await p.evaluate(() => document.body.classList.contains('out')), '拖不開');
    await p.fill('#drawer input', '通報'); ok(await p.locator('#drawer .tl').count() > 0, '搜尋'); await p.click('#drawer .tl[href="#report"]'); await p.waitForTimeout(400); ok((await p.evaluate(() => location.hash)) === '#report', '沒跳頁');
  });
  await step('通報', async () => { await go('report'); await p.fill('#f-t', '2026-12-31T23:30'); await p.click('text=自殺行為'); const t = await txt(); ok(/116 年 1\/1 23:30/.test(t), '期限 ' + t.slice(0, 80)); ok(/施行細則第 13 條/.test(t), '依據'); });
  await step('BSRS', async () => { await go('bsrs'); const l = p.locator('.quiz li'); for (let i = 0; i < 5; i++) await l.nth(i).locator('.chip').nth(3).click(); ok(await p.isDisabled('button:text-is("看結果")'), '沒答完就能看'); await l.nth(5).locator('.chip').nth(1).click(); await p.click('button:text-is("看結果")'); const t = await txt(); ok(/15 \/ 20/.test(t) && /重度/.test(t) && /當面問/.test(t), t.slice(0, 80)); });
  await step('風險', async () => { await go('risk'); await p.selectOption('#f-b', '有'); await p.selectOption('#f-c', '不確定'); ok(/現在就處理/.test(await txt()), '高風險沒出現'); });
  await step('家系圖', async () => {
    await go('geno'); await p.click('text=＋兄弟'); ok(await p.locator('.pp').count() === 4, '手足'); await p.click('text=＋伴侶'); await p.click('text=＋女兒'); ok(await p.locator('.pp').count() === 6, '孩子');
    await p.click('.chip:text-is("衝突")'); await p.locator('.pp').first().click(); ok(await p.locator('.gbox path[stroke="#c0392b"]').count() === 1, '關係線');
    const q = p.locator('.pp').first(), r = await q.boundingBox(), t0 = await q.getAttribute('transform'); await p.mouse.move(r.x + 20, r.y + 20); await p.mouse.down(); await p.mouse.move(r.x - 40, r.y + 20, { steps: 4 }); await p.mouse.up(); ok(t0 !== await q.getAttribute('transform'), '拖曳'); await p.screenshot({ path: out + '/geno.png', fullPage: true });
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('text=存 Word')]); await d.saveAs(out + '/geno.doc'); ok(fs.statSync(out + '/geno.doc').size > 5000, 'Word 太小');
  });
  await step('輪節', async () => { await go('turn'); await p.fill('#f-from', '2026-12-28'); await p.fill('#f-off', '2027/1/6'); const r = await p.evaluate(() => [...document.querySelectorAll('.paper table tr')].slice(1).map(x => x.innerText.replace(/\s+/g, ' '))); ok(r.length === 8, '次數 ' + r.length); ok(!r.some(x => /1 月 6 日/.test(x)), '沒避開'); console.log(r.slice(0, 5).join('\n')); });
  await step('去識別', async () => { await go('mask'); await p.fill('#f-n', '王小明=小安\n陳老師'); await p.fill('#f-t', '王小明住在桃園市中壢區中山路100號，手機0912-345-678，A123456789，和陳老師說，八年三班。'); const t = await p.innerText('#masked'); console.log(t); ok(!/王小明|陳老師|0912|A1234|中山路|三班/.test(t), '漏'); });
  await step('時數', async () => { await go('hours'); await p.fill('#f-c', '25'); await p.selectOption('#f-lv', '國中'); ok(/至少 3 位/.test(await txt()), '編制'); });
  await step('統計', async () => { await go('stat'); await p.fill('#f-n', '3'); await p.click('button:text-is("記一筆")'); await p.click('button:text-is("記一筆")'); ok(/2 筆、4 人次/.test(await txt()), (await txt()).slice(0, 50)); });
  await step('呼吸', async () => { await go('calm'); await p.click('button:text-is("開始")'); await p.waitForTimeout(1200); ok(/吸氣 3/.test(await p.innerText('#app')), '倒數'); });
  await step('紀錄兩版', async () => {
    await go('note'); ok(await p.locator('.fields textarea').count() === 3, '簡易版欄位'); await p.fill('#f-re', '重點甲'); ok(/輔導訪談諮商紀錄表/.test(await txt()) && /■初次問題瞭解/.test(await txt()), '簡易版'); await p.locator('.paper').screenshot({ path: out + '/note-s.png' });
    await p.pdf({ path: out + '/note-s.pdf', preferCSSPageSize: true }).catch(() => {}); await p.click('.chip:text-is("完整版")'); await p.click('.chip:text-is("情緒困擾")'); const t = await txt(); ok(/重點甲/.test(t) && /■情緒困擾/.test(t) && /督導回應/.test(t), '完整版沒帶入'); ok(await p.locator('.paper svg').count() === 1, '家系圖沒帶入');
    await p.locator('.paper').screenshot({ path: out + '/note-f.png' }); await p.setViewportSize({ width: 360, height: 860 }); await chk(360); await p.setViewportSize({ width: 1280, height: 860 }); await p.click('.chip:text-is("簡易版")'); ok(/重點甲/.test(await txt()), '切回遺失');
  });
  await step('存檔', async () => {
    await go('note'); await p.fill('#f-re', '<img src=x onerror=alert(1)>測試'); ok(await p.locator('.paper img').count() === 0, 'XSS'); await p.click('#pull'); await p.waitForTimeout(400); await p.click('#drawer >> text=存檔');
    const i = p.locator('dialog input'); await i.nth(0).fill('abcd1234'); await i.nth(1).fill('abcd1234'); const [d] = await Promise.all([p.waitForEvent('download'), p.click('dialog .main')]); const f = out + '/a.cdesk'; await d.saveAs(f); ok(!fs.readFileSync(f).includes('測試'), '沒加密');
    await p.reload(); await go('note'); ok(await p.inputValue('#f-re') === '', '重整後還在'); await p.click('#pull'); await p.waitForTimeout(400); await p.click('#drawer >> text=開檔');
    await p.setInputFiles('dialog input[type=file]', f); await p.fill('dialog input[type=password]', 'wrong123'); await p.click('dialog .main'); await p.waitForTimeout(1500); ok(/密碼不對/.test(await p.innerText('dialog')), '錯密碼'); await p.fill('dialog input[type=password]', 'abcd1234'); await p.click('dialog .main'); await p.waitForTimeout(1500); ok(/測試/.test(await p.inputValue('#f-re')), '沒還原');
    await go('geno'); ok(await p.locator('.pp').count() === 6, '家系圖沒還原');
  });
  console.log('操作流程；問題：', bad); await end(bad.length ? 1 : 0);
})();
