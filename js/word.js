/* 存 Word（取自輔導主題盒，SVG 會轉成圖片） */
{
  const { el } = H;
  const b64 = s => { const u = new TextEncoder().encode(s); let r = ''; for (let i = 0; i < u.length; i += 8192) r += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(r).replace(/.{76}/g, '$&\r\n'); };
  async function png(svg) {
    const r = svg.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height);
    const k = svg.cloneNode(true); k.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); k.setAttribute('width', w); k.setAttribute('height', h);
    const src = [svg, ...svg.querySelectorAll('*')], dst = [k, ...k.querySelectorAll('*')];
    src.forEach((s, i) => { const cs = getComputedStyle(s); for (const p of ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'font-size', 'font-family', 'font-weight', 'text-anchor', 'dominant-baseline', 'opacity', 'color']) dst[i].style.setProperty(p, cs.getPropertyValue(p)); });
    const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(k));
    await im.decode();
    const cv = el('canvas', { width: Math.round(w * 2), height: Math.round(h * 2) }), g = cv.getContext('2d');
    g.drawImage(im, 0, 0, cv.width, cv.height);
    return { w: Math.round(w), h: Math.round(h), data: cv.toDataURL('image/png').split(',')[1] };
  }
  async function word(paper, name, land) {
    const k = paper.cloneNode(true), a = [...paper.querySelectorAll('svg')], b = [...k.querySelectorAll('svg')], imgs = [];
    for (let i = 0; i < a.length; i++) { const p = await png(a[i]); imgs.push(p); b[i].replaceWith(el("img", { "data-cid": `i${i}@tt`, width: p.w, height: p.h })); }
    k.querySelectorAll('.wl').forEach(w => w.replaceWith(el('p', { style: 'border-bottom:1px solid #888;margin:0;line-height:24pt' }, '\u00a0')));
    k.querySelectorAll('.fr').forEach(f => f.replaceWith(`${f.children[0].textContent}/${f.children[1].textContent}`));
    /* Word 不認得 grid／flex：多欄排版改成表格 */
    k.querySelectorAll('[data-cols]').forEach(g => {
      const n = +g.dataset.cols, tb = el('table', { style: 'width:100%' }), kids = [...g.children];
      for (let i = 0; i < kids.length; i += n) tb.append(el('tr', {}, Array.from({ length: n }, (_, j) => el('td', { style: (kids[i + j]?.getAttribute('style') || '') + ';vertical-align:top' }, ...(kids[i + j] ? [...kids[i + j].childNodes] : [])))));
      g.replaceWith(tb);
    });
    const css = `@page S{size:${land ? '841.9pt 595.3pt;mso-page-orientation:landscape' : '595.3pt 841.9pt'};margin:42pt}div.S{page:S}body{font-family:"Microsoft JhengHei";font-size:12pt;line-height:1.6}h1{font-size:18pt;text-align:center;margin:0}h2{font-size:14pt;margin:12pt 0 4pt}p{margin:4pt 0}table{border-collapse:collapse;width:100%}td,th{border:1px solid #555;padding:4pt 6pt;vertical-align:top}th{background:#eee}li{margin:0 0 8pt}.sub,.who{text-align:center}.pb{page-break-before:always}.nob td{border:0}.ask td{width:50%}`;
    const html = `<html xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>${css}</style></head><body><div class="S">${k.innerHTML.replace(/data-cid="/g, `src="cid:`)}</div></body></html>`;
    const B = '----tt-part', part = (h, d) => `--${B}\r\n${h}\r\nContent-Transfer-Encoding: base64\r\n\r\n${d}\r\n`;
    const doc = `MIME-Version: 1.0\r\nContent-Type: multipart/related; boundary="${B}"; type="text/html"\r\n\r\n` + part('Content-Type: text/html; charset="utf-8"\r\nContent-Location: file:///C:/tt.htm', b64(html)) + imgs.map((p, i) => part(`Content-Type: image/png\r\nContent-ID: <i${i}@tt>`, p.data.replace(/.{76}/g, '$&\r\n'))).join('') + `--${B}--\r\n`;
    H.save(name + '.doc', new Blob([doc], { type: 'application/msword' }));
  }
  H.word = word;
}
