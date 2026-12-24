{
  const $ = (s) => document.querySelector(s);
  const { t, live } = prefs;
  const num = (n) => prefs.lang === 'fr' ? n.replace('.', ',') : n;
  const inSvg = (x) => prefs.lang === 'ar' ? `\u2067${t(x)}\u2069` : t(x); // keeps mixed Arabic text in order

  /* ---------- Language and colour mode: translate the fixed text ---------- */
  {
    const nodes = [], attrs = [], walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const n = walk.currentNode, k = n.data.trim().replace(/\s+/g, ' ');
      if (prefs.has(k) && !n.parentElement.closest('script, textarea, #langs')) nodes.push([n, k, /^\s/.test(n.data) ? ' ' : '', /\s$/.test(n.data) ? ' ' : '']);
    }
    for (const e of document.querySelectorAll('[aria-label], [alt]')) for (const a of ['aria-label', 'alt']) if (prefs.has(e.getAttribute(a))) attrs.push([e, a, e.getAttribute(a)]);
    const pick = $('#lang'), menu = $('#langs'), items = [...menu.children], mode = $('#theme');
    live(() => {
      for (const [n, k, a, b] of nodes) n.data = a + t(k) + b;
      for (const [e, a, k] of attrs) e.setAttribute(a, t(k));
      pick.firstElementChild.textContent = prefs.lang.toUpperCase();
      pick.setAttribute('aria-label', `${prefs.lang.toUpperCase()}, ${t('Language')}`);
      for (const b of items) b.setAttribute('aria-current', b.value === prefs.lang);
      const label = t(prefs.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      mode.setAttribute('aria-label', label); mode.title = label;
    });
    const box = pick.parentElement;
    const open = (yes) => { menu.hidden = !yes; pick.setAttribute('aria-expanded', yes); };
    pick.onclick = () => open(menu.hidden);
    for (const b of items) b.onclick = () => { prefs.lang = b.value; open(false); pick.focus(); };
    box.onkeydown = (e) => {
      if (e.key === 'Escape' && !menu.hidden) { open(false); pick.focus(); }
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault(); open(true);
      const at = items.indexOf(document.activeElement);
      (at < 0 ? items.find((b) => b.value === prefs.lang) : items[(at + step + items.length) % items.length]).focus();
    };
    box.addEventListener('focusout', (e) => { if (e.relatedTarget && !box.contains(e.relatedTarget)) open(false); });
    document.addEventListener('pointerdown', (e) => { if (!box.contains(e.target)) open(false); });
    mode.onclick = () => { prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark'; };
  }

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Braille alphabet: each letter is the string of its raised dots ---------- */
  const BR = { w: '2456' };
  const first = ['1', '12', '14', '145', '15', '124', '1245', '125', '24', '245'];
  first.forEach((d, i) => { BR['abcdefghij'[i]] = d; BR['klmnopqrst'[i]] = d + '3'; });
  [...'uvxyz'].forEach((c, i) => { BR[c] = first[i] + '36'; });
  const key = (dots) => [...dots].sort().join('');
  const PRINT = Object.fromEntries(Object.entries(BR).map(([c, d]) => [key(d), c]));

  /* ---------- Braille cell reader ---------- */
  {
    const cell = $('#cell'), on = new Set('135');
    let word = 'hell';
    cell.innerHTML = [1, 2, 3, 4, 5, 6].map((d) => `<button type="button" data-d="${d}" ></button>`).join('');
    const now = () => PRINT[key(on)] || '';
    const show = () => {
      for (const b of cell.children) { b.setAttribute('aria-pressed', on.has(b.dataset.d)); b.setAttribute('aria-label', t(`Dot ${b.dataset.d}`)); }
      $('#letter').textContent = now() || (on.size ? '?' : '–');
      $('#word').textContent = word + now() || t('Your word appears here');
    };
    cell.addEventListener('click', (e) => {
      const d = e.target.dataset.d; if (!d) return;
      on.has(d) ? on.delete(d) : on.add(d); show();
    });
    $('#add').onclick = () => { if (now() && word.length < 18) { word += now(); on.clear(); show(); } };
    $('#clear').onclick = () => { word = ''; on.clear(); show(); };
    if ('speechSynthesis' in window) {
      $('#say').onclick = () => {
        const text = word + now(); if (!text) return;
        const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB';
        speechSynthesis.cancel(); speechSynthesis.speak(u);
      };
    } else $('#say').hidden = true;
    live(show);
  }

  /* ---------- PharmaDash forecast (synthetic, repeatable data) ---------- */
  {
    const svg = $('#chart'), PAST = 60, btns = document.querySelectorAll('[data-h]');
    let seed = 11, days = 30;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const base = (i) => (i % 7 > 4 ? 13 : 27) + 4 * Math.sin(i / 11);
    const past = Array.from({ length: PAST }, (_, i) => Math.max(0, base(i) + (rnd() - .5) * 20));
    const draw = () => {
      const w = svg.clientWidth, h = svg.clientHeight, B = 32, T = 30, n = PAST + days, max = 50, P = Math.max(18, w * .045);
      const x = (i) => (i + .5) * w / n, y = (v) => h - B - v * (h - B - T) / max, now = x(PAST - .5);
      const bw = Math.max(1.5, w / n * .7), f = Array.from({ length: days }, (_, k) => k + PAST);
      const half = (i) => 7 + 5 * Math.sqrt((i - PAST) / 90);
      const line = (g) => f.map((i) => `${x(i).toFixed(1)},${y(g(i)).toFixed(1)}`);
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.innerHTML =
        `<rect x="${now}" y="0" width="${w - now}" height="${h - B}" fill="var(--soft)"/>` +
        past.map((v, i) => `<rect x="${x(i) - bw / 2}" y="${y(v)}" width="${bw}" height="${h - B - y(v)}" rx="${Math.min(3, bw / 3)}" fill="var(--t)"/>`).join('') +
        `<polygon points="${line((i) => base(i) + half(i)).concat(line((i) => Math.max(0, base(i) - half(i))).reverse()).join(' ')}" fill="var(--band)"/>` +
        `<polyline points="${line(base).join(' ')}" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linejoin="round"/>` +
        `<text x="${P}" y="${h - 8}">${inSvg('60 days ago')}</text><text x="${w - P}" y="${h - 8}" text-anchor="end">${inSvg(`in ${days} days`)}</text>` +
        `<text x="${now - 10}" y="18" text-anchor="end">${inSvg('Today')}</text>` +
        (w - now > 230 ? `<text x="${now + 12}" y="18">${inSvg('Forecast, 80% interval')}</text>` : '');
    };
    for (const b of btns) b.onclick = () => { days = +b.dataset.h; btns.forEach((o) => o.setAttribute('aria-pressed', o === b)); draw(); };
    live(draw); new ResizeObserver(draw).observe(svg);
  }

  /* ---------- HEnergy wall: ISO 6946 U-value, inside 20 °C, outside 5 °C ---------- */
  {
    // [name, thickness cm, thermal resistance m²K/W, colour], from inside to outside
    const layers = (e) => [
      ['', 1.5, .015 / .35, '#faf7f2'], ['Brick', 10, .20, '#a5563c'], ['Air', 5, .18, '#f3ece4'], ['Brick', 15, .30, '#a5563c'],
      ['Insulation', e, e / 100 / .038, '#d9b872'], ['', 2, .02 / 1.15, '#8d8794'],
    ];
    const RSI = .13, RSE = .04, TI = 20, TE = 5, svg = $('#wall');
    const total = (e) => RSI + RSE + layers(e).reduce((s, l) => s + l[2], 0);
    const draw = () => {
      const e = +$('#ins').value, RT = total(e), W = svg.clientWidth, H = svg.clientHeight, lip = 0;
      const S = W * .6 / 53.5, X0 = W * .2, low = H - lip - 40, ty = (t) => low - (t - TE) / 15 * (low - 80);
      let x = X0, r = RSI, out = '';
      const at = () => TI - (TI - TE) * r / RT, pts = [[-9, ty(TI)], [X0 * .72, ty(TI)], [X0, ty(at())]];
      for (const [name, cm, res, col] of layers(e)) {
        const w = cm * S; if (!w) continue;
        out += `<rect x="${x}" width="${w + .5}" height="${H}" fill="${col}"/>`;
        if (name === 'Brick') for (let y = 0; y < H; y += 62) out += `<path d="M${x} ${y}h${w}" stroke="#f0e2d3" stroke-width="5"/>`;
        if (name === 'Insulation') for (let y = 16; y < H; y += 32) for (let k = x + 10, i = 0; k < x + w - 5; k += 19, i++) out += `<circle cx="${k}" cy="${y + (i % 2) * 16}" r="4" fill="#b8934a"/>`;
        if (name && w > 34) out += `<text transform="translate(${x + w / 2 - 6} 22) rotate(90)" fill="#2b1822">${t(name)}</text>`;
        x += w; r += res; pts.push([x, ty(at())]);
      }
      pts.push([x + X0 * .28, ty(TE)], [W + 9, ty(TE)]);
      const p = pts.map((q) => q.map((n) => n.toFixed(1))).join(' '), P = Math.max(18, W * .045);
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = `<rect width="${W}" height="${H}" fill="#f6ecdf"/><rect x="${x}" width="${W - x}" height="${H}" fill="#cdbfca"/>${out}` +
        `<polyline points="${p}" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round"/><polyline points="${p}" fill="none" stroke="#2b1822" stroke-width="5" stroke-linejoin="round"/>` +
        `<text x="${P}" y="${ty(TI) - 40}" fill="#2b1822">${t('Inside')}<tspan x="${P}" dy="22">20 °C</tspan></text>` +
        `<text x="${W - P}" y="${ty(TE) - 40}" text-anchor="end" fill="#2b1822">${t('Outside')}<tspan x="${W - P}" dy="22">5 °C</tspan></text>`;
      $('#cm').textContent = `${e} ${t('cm')}`;
      $('#u').textContent = num((1 / RT).toFixed(2));
      $('#save').textContent = e ? `${Math.round((1 - total(0) / RT) * 100)}${prefs.lang === 'fr' ? '\u00a0' : ''}% ${t('less heat lost than the bare wall')}` : t('The bare wall, before insulation');
    };
    $('#ins').oninput = draw; live(draw); new ResizeObserver(draw).observe(svg);
  }

  const group = (box, labels, pick) => {
    let now = 0;
    box.innerHTML = labels.map(() => '<button type="button"></button>').join('');
    const go = (n) => { now = n; [...box.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n)); pick(n); };
    [...box.children].forEach((b, i) => { b.onclick = () => go(i); });
    live(() => { [...box.children].forEach((b, i) => { b.textContent = t(labels[i]); }); go(now); });
  };

  /* ---------- Sentiment: hand-written examples ---------- */
  {
    const C = [
      ['Bzaf chaba l’ambiance, n3awdou nwelou!', 'Darija, Latin letters', 'Positive', 'Atmosphere', 'Lovely atmosphere, we’ll be back!', 'ar-Latn'],
      ['Le parking est toujours plein le week-end.', 'French', 'Negative', 'Parking', 'The car park is always full at weekends.', 'fr'],
      ['متى يفتح المركز يوم الجمعة؟', 'Arabic', 'Neutral, a question', 'Opening hours', 'When does the centre open on Friday?', 'ar'],
      ['المحلات ملاح بصح الغلا بزاف', 'Darija, Arabic script', 'Negative', 'Prices', 'The shops are good, but prices are very high.', 'ar'],
      ['😍🔥❤️', 'Emoji only', 'Positive', 'None', 'No words needed.', ''],
    ];
    const tone = { P: '#d9b27c', N: '#ec9d80' };
    group($('#picks'), ['Darija', 'French', 'Arabic', 'Darija in Arabic script', 'Emoji'], (n) => {
      const [text, lang, mood, theme, en, code] = C[n], q = $('#quote');
      q.textContent = text; q.lang = code; q.dir = code === 'ar' ? 'rtl' : 'ltr';
      q.style.color = mood[1] === 'e' && mood[2] === 'u' ? '#fff' : tone[mood[0]];
      $('#read').innerHTML = [['Language', lang], ['Sentiment', mood], ['Theme', theme], ['In English', en]].map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('');
    });
  }

  /* ---------- El Medina: quick replies and the approval step ---------- */
  {
    const chat = $('#chat'), Q = [
      ['ساعات العمل', 'Opening hours', 'Here are this week’s opening hours.'], ['استفسار متجر', 'Find a shop', 'Which shop are you looking for? Type its name.'],
      ['الباركينج', 'Parking', 'Here is how to reach the car park.'], ['الموقع', 'Location', 'Here is the centre on the map.'],
    ];
    const add = (t, me) => { const p = document.createElement('p'); p.textContent = t; if (me) p.className = 'me'; chat.append(p); chat.scrollTop = chat.scrollHeight; };
    $('#quick').innerHTML = Q.map(([ar]) => `<button type="button"><bdi lang="ar">${ar}</bdi><span></span></button>`).join('');
    let spoken;
    live(() => {
      if (spoken === prefs.lang) return; spoken = prefs.lang;
      chat.textContent = '';
      add(t('Welcome to El Medina Center.')); add(t('How can I help you?')); add(t('Parking'), true); add(t(Q[2][2]));
      [...$('#quick').children].forEach((b, i) => { const s = b.lastChild; s.textContent = t(Q[i][1]); s.hidden = spoken === 'ar'; });
    });
    [...$('#quick').children].forEach((b, i) => { b.onclick = () => { const l = prefs.lang; add(t(Q[i][1]), true); setTimeout(() => { if (l === prefs.lang) add(t(Q[i][2])); }, calm ? 0 : 450); }; });
    const pub = $('#publish'), st = $('#state'), ta = $('#draft'), own = ta.defaultValue;
    let step = 'Draft';
    const show = () => {
      const done = step === 'Published';
      if (step === 'Draft') ta.value = t(own);
      st.textContent = t(step); st.className = done ? 'sent' : '';
      pub.textContent = t(done ? 'Approved by you' : 'Publish reply'); pub.disabled = done || !ta.value.trim();
    };
    live(show);
    pub.onclick = () => { step = 'Published'; show(); };
    ta.oninput = () => { step = 'Edited draft'; show(); };
  }

  /* ---------- BI Bot: one dashboard, one view per person ---------- */
  {
    const R = [['West', [42, 55, 48, 70, 66, 82]], ['Centre', [80, 74, 88, 79, 95, 90]], ['East', [30, 38, 52, 47, 60, 58]]];
    const col = ['#d9b27c', '#cf8ea4', '#f0dcc8'];
    const bars = (v, c, x, y, w, h) => v.map((n, i) => `<rect x="${x + i * w / 6}" y="${y + h - n / 100 * h}" width="${w / 6 - 6}" height="${n / 100 * h}" rx="4" fill="${c}"/>`).join('');
    group($('#who'), R.map((r) => r[0]), (n) => {
      $('#board').innerHTML = `<text x="30" y="48" font-size="22" fill="#fff">${t('Sales by region')}</text>` + R.map(([name, v], i) => {
        const x = 30 + i * 238, on = i === n;
        return `<g opacity="${on ? 1 : .32}"><rect x="${x}" y="74" width="224" height="336" rx="14" fill="#3b2130"/>` +
          `<text x="${x + 18}" y="108" font-size="18" fill="#fff">${t(name)}</text>${bars(v, col[i], x + 18, 140, 194, 250)}</g>` +
          (on ? `<rect x="${x - 5}" y="69" width="234" height="346" rx="18" fill="none" stroke="#fff" stroke-width="4"/>` : '');
      }).join('');
      $('#to').innerHTML = `${t(`To: ${R[n][0]} region manager`)}<b>${t(`Your ${R[n][0]} figures for today`)}</b>`;
      $('#crop').innerHTML = `<text x="16" y="30" font-size="15" fill="#fff">${t(R[n][0])}</text>${bars(R[n][1], col[n], 16, 44, 274, 112)}`;
    });
  }
}
