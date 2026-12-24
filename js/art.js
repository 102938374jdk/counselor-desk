/* 全站插畫：手寫 inline SVG。同一套語彙：深褐描邊 2.2、圓角、紙色＋分類色＋暖黃。
   顏色由 css/app.css 的 svg.ic 規則決定（.a 分類色 .s 淡色 .p 紙 .y 暖黃 .d 墨 .b 分類色線 .n 無描邊）。 */
window.ART = {};
{
  const ic = (c, body) => `<svg class="ic" data-c="${c}" viewBox="0 0 48 48" focusable="false">${body}</svg>`;
  const phone = 'M13 6l5.500-1 3.500 9-4.500 3.500c2 5.500 7.500 11 13 13l3.500-4.500 9 3.500-1 5.500c-.5 3-3 5.200-6 5-15-1-27-13-28-28-.2-3 2-5.400 5-6z';
  const set = (c, o) => { for (const k in o) ART[k] = ic(c, o[k]); };

  /* ---- 分類 ---- */
  set('talk', { 'c-talk': '<path class="s" d="M19 6h20a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-2v6l-7-6H19a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z"/><path class="a" d="M9 18h18a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H17l-7 6v-6H9a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4z"/><circle class="d" cx="12.500" cy="27" r="1.600"/><circle class="d" cx="18" cy="27" r="1.600"/><circle class="d" cx="23.500" cy="27" r="1.600"/>' });
  set('case', { 'c-case': '<rect class="p" x="12" y="6" width="24" height="20" rx="2"/><path d="M17 12h14M17 17h9"/><path class="a" d="M5 19a3 3 0 0 1 3-3h9l4 4h19a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/><rect class="p" x="11" y="27" width="14" height="7" rx="1.500"/>' });
  set('crisis', { 'c-crisis': '<path d="M18 13V9.500A2.500 2.500 0 0 1 20.500 7h7A2.500 2.500 0 0 1 30 9.500V13"/><rect class="a" x="5" y="13" width="38" height="28" rx="5"/><circle class="p" cx="24" cy="27" r="9"/><path class="b" d="M24 21.500v11M18.500 27h11" stroke-width="4"/>' });
  set('out', { 'c-out': '<rect class="p" x="5" y="10" width="38" height="28" rx="4"/><path class="a" d="M5.500 13.500L24 27l18.500-13.500A4 4 0 0 0 39 10H9a4 4 0 0 0-3.500 3.500z"/><path d="M6 36l11-10M42 36L31 26"/>' });
  set('admin', { 'c-admin': '<rect class="a" x="8" y="8" width="32" height="36" rx="4"/><rect class="p" x="12" y="13" width="24" height="27" rx="2"/><rect class="y" x="17" y="4" width="14" height="8" rx="3"/><path d="M16 21l2 2 3.500-4M25 21.500h7M16 30l2 2 3.500-4M25 30.500h7"/>' });

  /* ---- 晤談室 ---- */
  set('talk', {
    emo: '<rect class="s" x="17" y="7" width="23" height="30" rx="4" transform="rotate(12 28 22)"/><g transform="rotate(-8 19 26)"><rect class="y" x="7" y="11" width="24" height="30" rx="4"/><circle class="d" cx="14.500" cy="22.500" r="1.700"/><circle class="d" cx="23.500" cy="22.500" r="1.700"/><path d="M13.500 28.500q5.500 5.500 11 0"/></g>',
    scale: '<rect class="y" x="4" y="24" width="40" height="14" rx="3"/><path d="M10 24v5M17 24v8M24 24v5M31 24v8M38 24v5"/><path class="a" d="M24 22L18.300 13.600A7 7 0 1 1 29.700 13.600Z"/><circle class="p" cx="24" cy="9.500" r="2.400"/>',
    ask: '<rect class="a" x="8" y="10" width="20" height="28" rx="3.500" transform="rotate(-14 18 24)"/><g transform="rotate(8 29 24)"><rect class="p" x="18" y="9" width="22" height="30" rx="3.500"/><path d="M25 19.500a4.200 4.200 0 1 1 6.200 3.700c-1.600 1-2.200 1.800-2.200 3.600"/><circle class="d" cx="29" cy="31.500" r="1.500"/></g>',
    calm: '<circle class="s" cx="24" cy="24" r="19.500" stroke-dasharray="2.500 5"/><circle class="a" cx="24" cy="24" r="12"/><path d="M18.500 22.500q2 2 4 0M25.500 22.500q2 2 4 0M21 28q3 2.200 6 0"/>',
    sort: '<rect class="p" x="18" y="5" width="12" height="12" rx="2" transform="rotate(-10 24 11)"/><path d="M24 20v5.500M21.300 23.300l2.700 2.700 2.700-2.700"/><path class="s" d="M4 30h12v11H4z"/><path class="a" d="M18 30h12v11H18z"/><path class="y" d="M32 30h12v11H32z"/>',
    timer: '<path class="p" d="M15 6v6c0 5 9 8 9 12s-9 7-9 12v6h18v-6c0-5-9-8-9-12s9-7 9-12V6z"/><path class="a n" d="M18.500 13h11c-1 3-5.500 5.500-5.500 5.500s-4.500-2.500-5.500-5.500zM17.500 40.500c0-4 3.500-6.500 6.500-6.500s6.500 2.500 6.500 6.500z"/><path d="M12 6h24M12 42h24"/>'
  });

  /* ---- 個案 ---- */
  set('case', {
    note: '<rect class="p" x="7" y="6" width="26" height="36" rx="3"/><path class="a" d="M7 9a3 3 0 0 1 3-3h20a3 3 0 0 1 3 3v5H7z"/><path d="M12 21h16M12 27h13M12 33h8"/><path class="y" d="M41.500 20.500l3 3L31 37l-4.500 1.500L28 34z"/><path d="M38.500 23.500l3 3"/>',
    concept: '<path class="y" d="M24 5a12 12 0 0 0-7 21.800c1.500 1.200 2 2.600 2 4.200h10c0-1.600.5-3 2-4.200A12 12 0 0 0 24 5z"/><path class="a" d="M19 31h10v5a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3z"/><path d="M19 35h10M20.500 20.500l3.500 3.500 3.500-3.500M24 24v7M24 42v1.500"/>',
    geno: '<path d="M11.500 19v5.500h25V19.500M24 24.500V30"/><rect class="s" x="5" y="6" width="13" height="13" rx="1.500"/><circle class="a" cx="36.500" cy="12.500" r="6.800"/><path class="y" d="M24 30l7 7-7 7-7-7z"/>',
    eco: '<path d="M24 11v6M35.800 28.300l-4.800-1.800M12.200 28.300l4.800-1.800"/><circle class="a" cx="24" cy="24" r="7.500"/><circle class="p" cx="24" cy="7" r="4.500"/><circle class="s" cx="40" cy="30" r="4.500"/><circle class="y" cx="8" cy="30" r="4.500"/><circle class="p" cx="36" cy="42" r="2.500"/><path d="M29.500 30.500l5 9.500" stroke-dasharray="1.500 4"/>',
    plan: '<path d="M22 41c6 0 5-7 11-7s5-4 9-4" stroke-dasharray="1 5"/><path class="a" d="M14 8h21l-5.500 7 5.500 7H14z"/><path d="M14 43V6M8 43h12"/>',
    close: '<path class="a" d="M5 13a3 3 0 0 1 3-3h9l4 4h16a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/><circle class="p" cx="24" cy="26.500" r="8"/><path d="M19.500 26.500h9M25.500 23l3.500 3.500-3.500 3.500"/>'
  });

  /* ---- 危機 ---- */
  set('crisis', {
    now: '<circle class="p" cx="24" cy="24" r="18"/><circle class="b" cx="24" cy="24" r="12.750" stroke-width="9.500" stroke-dasharray="10.010 10.010" stroke-linecap="butt" transform="rotate(22.500 24 24)"/><circle cx="24" cy="24" r="18"/><circle class="s" cx="24" cy="24" r="7.500"/>',
    report: '<path class="p" d="M12 30l2 10h5.500l-2-9"/><path class="a" d="M29 9v29l-15-8H9a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3h5z"/><path d="M34.500 18a8 8 0 0 1 0 11M39 13a15 15 0 0 1 0 21"/>',
    bsrs: '<path class="p" d="M19 9a5 5 0 0 1 10 0v17.500a9 9 0 1 1-10 0z"/><circle class="a n" cx="24" cy="34" r="5.500"/><path class="b" d="M24 32V17" stroke-width="4"/><path d="M33.500 11h4M33.500 17h4M33.500 23h4"/>',
    risk: '<path class="a" d="M24 41C14 34 6 27 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 9-8 16-18 23z"/><path d="M20.500 19.500a3.800 3.800 0 1 1 5.600 3.300c-1.500.9-2.100 1.700-2.100 3.200"/><circle class="d" cx="24" cy="30.800" r="1.500"/>',
    safety: '<path d="M24 22v16a4 4 0 0 1-8 0M24 6V3.500"/><path class="a" d="M5 24a19 19 0 0 1 38 0c-2.200-2.600-4.400-2.600-6.300 0-2-2.600-4.300-2.600-6.400 0-2-2.600-4.300-2.600-6.300 0-2-2.600-4.300-2.600-6.300 0-2-2.600-4.400-2.600-6.400 0-1.900-2.600-4.100-2.600-6.300 0z"/>',
    tel: `<path class="a" d="${phone}"/><path d="M29 8a11 11 0 0 1 11 11M29 14a5 5 0 0 1 5 5"/>`
  });

  /* ---- 聯絡 ---- */
  set('out', {
    call: `<rect class="p" x="6" y="5" width="25" height="33" rx="3"/><path d="M11 12h15M11 18h15M11 24h7"/><circle class="a" cx="34" cy="33" r="10.500"/><path class="p" d="${phone}" stroke-width="6" transform="translate(27 26) scale(.29)"/>`,
    consent: '<rect class="p" x="7" y="5" width="28" height="38" rx="3"/><path d="M12 13h18M12 19h18M12 25h9"/><path class="b" d="M12 36c2-5 4-5 4 0 2-6 5-6 5 0h3"/><circle class="a" cx="35" cy="33" r="8"/><path d="M31 33l2.800 2.800 5-5.600"/>',
    slip: '<path class="a" d="M5 14a3 3 0 0 1 3-3h32a3 3 0 0 1 3 3v5a5 5 0 0 0 0 10v5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-5a5 5 0 0 0 0-10z"/><path d="M17 15v18" stroke-dasharray="2 4"/><path d="M23 20.500h12M23 27.500h8"/>',
    tip: '<path class="s" d="M8 7h32a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H22l-9 8v-8H8a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z"/><path class="y" d="M24 10.500l2.700 5.600 6.100.8-4.500 4.200 1.200 6-5.500-3-5.500 3 1.200-6-4.500-4.200 6.100-.8z"/>',
    meet: '<circle class="s" cx="12" cy="15.500" r="4.700"/><circle class="s" cx="36" cy="15.500" r="4.700"/><circle class="a" cx="24" cy="11.500" r="5.300"/><path class="p" d="M5.500 28a6.500 6.500 0 0 1 13 0zM29.500 28a6.500 6.500 0 0 1 13 0z"/><path class="a" d="M16.500 28a7.500 7.500 0 0 1 15 0z"/><rect class="y" x="4" y="28" width="40" height="7" rx="3"/><path d="M10 35v8M38 35v8"/>'
  });

  /* ---- 行政 ---- */
  set('admin', {
    week: '<rect class="p" x="6" y="9" width="36" height="33" rx="4"/><rect class="y n" x="18" y="19" width="12" height="11.500"/><path class="a" d="M6 13a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v6H6z"/><path d="M6 30.500h36M18 19v23M30 19v23M15 5v8M33 5v8"/>',
    turn: '<circle class="a" cx="24" cy="24" r="6"/><path d="M38.500 17.500A15.500 15.500 0 0 0 9.500 19M39.500 9v8.500H31M9.500 30.500A15.500 15.500 0 0 0 38.500 29M8.500 39v-8.500H17"/>',
    stat: '<rect class="s" x="8" y="25" width="8" height="16" rx="1.500"/><rect class="a" x="20" y="10" width="8" height="31" rx="1.500"/><rect class="y" x="32" y="18" width="8" height="23" rx="1.500"/><path d="M4 41h40"/>',
    group: '<circle class="s" cx="24" cy="10.500" r="5.500"/><path class="s" d="M14.500 27a9.500 9.500 0 0 1 19 0z"/><circle class="a" cx="13" cy="26" r="5.500"/><path class="a" d="M3.500 43a9.500 9.500 0 0 1 19 0z"/><circle class="y" cx="35" cy="26" r="5.500"/><path class="y" d="M25.500 43a9.500 9.500 0 0 1 19 0z"/>',
    mask: '<rect class="p" x="8" y="5" width="32" height="38" rx="3"/><path d="M14 13h9M14 32h20M14 37.500h12"/><rect class="d" x="26.500" y="10.500" width="8.500" height="5" rx="1"/><rect class="d" x="13.500" y="20" width="14" height="5.500" rx="1"/><rect class="a" x="30.500" y="19" width="5.500" height="7.500" rx="1.500"/>',
    hours: '<path class="s" d="M11 22.500v9.500c0 3.500 6 6 13 6s13-2.500 13-6v-9.500l-13 6z"/><path class="a" d="M24 8L3 18l21 10 21-10z"/><path d="M41 20v10"/><circle class="y" cx="41" cy="32.500" r="2.700"/>',
    care: '<path class="a" d="M21 16c-4-2.700-6-5-6-7.500a3.200 3.200 0 0 1 6-1.500 3.200 3.200 0 0 1 6 1.500c0 2.500-2 4.800-6 7.500z"/><path d="M34 24h2.500a4.500 4.500 0 0 1 0 9H33"/><path class="p" d="M8 21h26v8a11 11 0 0 1-11 11h-4A11 11 0 0 1 8 29z"/><path d="M5 44h32"/>'
  });

  /* ---- 標誌：一格拉開的抽屜 ---- */
  ART.logo = '<svg viewBox="0 0 48 48" focusable="false" fill="none" stroke="#4a3526" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="38" height="38" rx="6" fill="#c08a4e"/><path d="M5 17h38"/><circle cx="24" cy="11" r="1.800" fill="#4a3526" stroke="none"/><path fill="#fffaf0" d="M13 25v-8.500h9V25z"/><path fill="#fbd9cb" d="M24 25V14h10v11z"/><rect x="8" y="24" width="32" height="14" rx="3" fill="#f0c98d"/><circle cx="24" cy="31" r="3.200" fill="#e8695c"/></svg>';

  /* ---- 主畫面：櫃子上的輔導室一角。所有東西站在底線 y=250 上 ---- */
  const leaf = (r, s, f) => `<g transform="translate(508 200) rotate(${r}) scale(${s})"><path fill="${f}" d="M0 0c-15-12-19-38 0-58 19 20 15 46 0 58z"/><path d="M0-4v-40"/></g>`;
  ART.hero = `<svg viewBox="0 0 640 252" focusable="false" fill="none" stroke="#4a3526" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ec"/><stop offset="1" stop-color="#fff3d2"/></linearGradient><clipPath id="hwin"><rect x="246" y="28" width="168" height="148" rx="4"/></clipPath></defs>
<path stroke="none" fill="#fff1b8" opacity=".55" d="M70 150h52l34 100H36z"/>
<circle cx="150" cy="50" r="27" fill="#fffaf0"/><path d="M150 29v4M150 67v4M129 50h4M167 50h4"/><path d="M150 50V37M150 50l10 6" stroke-width="3"/><circle cx="150" cy="50" r="2.500" fill="#e8695c" stroke="none"/>
<g><rect x="498" y="26" width="34" height="34" rx="3" fill="#fbd36b" transform="rotate(-6 515 43)"/><rect x="540" y="34" width="34" height="34" rx="3" fill="#bfe0c0" transform="rotate(5 557 51)"/><rect x="516" y="70" width="34" height="34" rx="3" fill="#f7c4b4" transform="rotate(-3 533 87)"/><path d="M506 40l16-2M506 47l10-1M549 47l16 1M549 54l10 1M524 84h17"/></g>
<rect x="232" y="14" width="196" height="176" rx="10" fill="#e9bd7c"/><rect x="246" y="28" width="168" height="148" rx="4" fill="url(#hsky)"/>
<g clip-path="url(#hwin)"><circle cx="374" cy="68" r="17" fill="#fbd36b" stroke="none"/><path stroke="none" fill="#fff" d="M262 70h36a9 9 0 0 0-15-7 11 11 0 0 0-21 7z"/><path fill="#b7d99a" d="M240 156q42-34 88-8t92-18v52H240z"/><path d="M290 160v-20"/><circle cx="290" cy="126" r="17" fill="#6fae72"/><path d="M352 158v-12"/><circle cx="352" cy="138" r="10" fill="#8cc084"/></g>
<path d="M330 28v148M246 102h168"/><rect x="246" y="28" width="168" height="148" rx="4"/>
<path fill="#f7c4b4" d="M220 14h38q6 72-24 164h-14zM440 14h-38q-6 72 24 164h14z"/><path d="M240 20q2 60-10 120M420 20q-2 60 10 120"/><path d="M206 12h248" stroke-width="4"/>
<rect x="220" y="186" width="220" height="13" rx="5" fill="#d9a86c"/>
<path fill="#f08a5d" d="M19 208l-4-36 8-1 4 37z"/><path fill="#7fb069" d="M29 208l5-44 8 2-6 42z"/><path fill="#fbd36b" d="M24 208l-1-28h7l1 28z"/><rect x="10" y="206" width="36" height="44" rx="6" fill="#5aa9c4"/><path d="M10 220h36"/>
<ellipse cx="96" cy="243" rx="30" ry="7" fill="#b98148"/><rect x="92.500" y="148" width="7" height="92" rx="3" fill="#e9c46a"/><path fill="#f6c453" d="M66 150l11-52h38l11 52z"/><path d="M80 110h32"/>
<rect x="146" y="228" width="74" height="22" rx="3" fill="#e8695c"/><rect x="152" y="209" width="62" height="19" rx="3" fill="#9b88c9"/><rect x="148" y="192" width="68" height="17" rx="3" fill="#7fb069"/><path d="M156 239h26M160 218.500h20"/>
<path d="M198 172h5a6 6 0 0 1 0 12h-5"/><path fill="#fffaf0" d="M170 166h28v20a6 6 0 0 1-6 6h-16a6 6 0 0 1-6-6z"/><path d="M179 158q-4-6 0-11M189 158q-4-6 0-11" stroke-width="2"/>
<path fill="#fff" d="M318 214c-4-18 4-30 13-24 5-10 18-5 17 7-.5 8-3 11-3 17z"/><rect x="294" y="212" width="80" height="38" rx="7" fill="#f3b6a5"/><path d="M314 214q20 8 40 0"/><path d="M304 232h10M354 232h10" stroke-width="2"/>
${leaf(-64, .8, '#8cc084')}${leaf(64, .8, '#8cc084')}${leaf(-32, 1, '#6fae72')}${leaf(32, 1, '#6fae72')}${leaf(0, 1.150, '#5a9a63')}
<path fill="#d9794f" d="M478 206h60l-7 44h-46z"/><rect x="471" y="196" width="74" height="13" rx="5" fill="#e89468"/>
<rect x="578" y="184" width="50" height="66" rx="5" fill="#e9bd7c"/><rect x="586" y="192" width="34" height="50" rx="2" fill="#fffaf0"/><path fill="#e8695c" d="M603 228c-7-5-10-9-10-13a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 8-10 13z"/>
<path d="M2 251h636" stroke-width="2"/></svg>`;
}
