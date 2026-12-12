/* Die Nebelkammer: rundes System der 17 Teilchen (Canvas 2D). Zeichnet nur bei Änderung. */
{
const T = window.TEILCHEN, G = window.GRUPPEN, WWF = window.WW;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rad = d => d * Math.PI / 180;
/* Lage in Einheitskoordinaten (Kammerradius 1). Gleicher Winkel = Partner der schwachen Wechselwirkung (u/ν oben, d/e unten). */
const SEKTOR = [-150, -30, 90], OBEN = ['u', 'c', 't', 've', 'vm', 'vt'];
const BOS = {g: -135, ga: -45, W: 45, Z: 135};
for (const t of T) {
  let a, r;
  if (t.gruppe === 'higgs') { a = 0; r = 0; t.rr = .11; }
  else if (t.gruppe === 'boson') { a = BOS[t.id]; r = .34; t.rr = .078; }
  else { a = SEKTOR[t.gen - 1] + (OBEN.includes(t.id) ? -16 : 16); r = t.gruppe === 'quark' ? .80 : .58; t.rr = t.gruppe === 'quark' ? .075 : .072; }
  t.x = Math.cos(rad(a)) * r; t.y = Math.sin(rad(a)) * r; t.a = a;
}
const nachId = Object.fromEntries(T.map(t => [t.id, t]));
/* Abstand zum nächsten Nachbarn (Einheitskoordinaten): begrenzt die Tippflächen, damit sie sich nicht überlappen */
for (const t of T) t.nb = Math.min(...T.filter(u => u !== t).map(u => Math.hypot(u.x - t.x, u.y - t.y)));

/* ---------- Farben je Ansicht ---------- */
const mix = (a, b, k) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const SKALA = ['#3b2a63', '#5b3f9a', '#2f8fa8', '#3fc1a0', '#c8d65a', '#f6c453'];
function skala(k) { k = Math.max(0, Math.min(1, k)) * (SKALA.length - 1); const i = Math.min(SKALA.length - 2, Math.floor(k)); return mix(SKALA[i], SKALA[i + 1], k - i); }
const LOG0 = -1, LOG1 = 11.3; /* 0,1 eV … 200 GeV */
const massAnteil = t => t.ev > 0 ? (Math.log10(t.ev) - LOG0) / (LOG1 - LOG0) : 0;
function farbe(t, ans) {
  if (ans === 'masse') return t.ev > 0 ? skala(massAnteil(t)) : '#7d7590';
  if (ans === 'ladung') return t.id === 'W' ? null : t.qv > 0 ? (t.qv > .5 ? '#ff8f7a' : '#ffb7a6') : t.qv < 0 ? (t.qv < -.5 ? '#6aa8ff' : '#a9c8ff') : '#8f889e';
  if (ans === 'spin') return t.spin === '0' ? '#f3cd6e' : t.spin === '1' ? '#b7a2ff' : '#7fd3c2';
  if (ans === 'kraefte') return '#cfc6dc';
  return G[t.gruppe][1];
}
window.KAMMERFARBEN = {skala, SKALA, LOG0, LOG1};

/* ---------- Spuren ---------- */
let saat = 1;
const zufall = () => { saat = (saat * 16807) % 2147483647; return saat / 2147483647; };
/* Bahn im Magnetfeld: Start, Richtung, Krümmung k (positiv = negativ geladen, im Uhrzeigersinn), Länge, Zunahme der Krümmung (Energieverlust) */
function bahn(x, y, dir, k, L, dk = 0) {
  const p = [[x, y]], ds = .008; let s = 0;
  while (s < L) { dir += k * ds; k += dk * ds * Math.sign(k || 1); x += Math.cos(dir) * ds; y += Math.sin(dir) * ds; s += ds; if (x * x + y * y > .93) break; p.push([x, y]); }
  return p;
}
const gerade = (x, y, dir, L) => bahn(x, y, dir, 0, L);
function spurenFuer(t) {
  saat = 7 + t.id.charCodeAt(0) * 31 + (t.id.charCodeAt(1) || 0);
  const S = [], X = t.x, Y = t.y, inn = Math.atan2(-Y, -X) + (zufall() - .5) * .9;
  const an = (p, art = 'spur', w = 1, t0 = 0, d = 1) => S.push({p, art, w, t0, d});
  const jet = (x, y, ax, n, t0 = 0, breite = .45) => { for (let i = 0; i < n; i++) { const q = zufall() < .5 ? 1 : -1; an(bahn(x, y, ax + (zufall() - .5) * breite, q * (.3 + zufall() * 2.6), .25 + zufall() * .55, zufall() < .25 ? 6 : 0), 'spur', .8 + zufall() * .5, t0 + zufall() * .15, .9); } };
  switch (t.spur) {
    case 'spirale': an(bahn(X, Y, inn, 1.3, 3.2, 3.2), 'spur', .9, 0, 1.6); break;
    case 'lang': an(bahn(X, Y, inn, .12, 2.2), 'spur', 1.1, 0, 1.1); break;
    case 'knick': { const a = bahn(X, Y, inn, .2, .16); an(a, 'spur', 1.6, 0, .35); const [ex, ey] = a[a.length - 1]; an(bahn(ex, ey, inn + .5, .35, 1.2), 'spur', 1, .35, .9); an(gerade(ex, ey, inn - .6, .7), 'geist', 1, .35, .6); an(gerade(ex, ey, inn - .2, .6), 'geist', 1, .35, .6); break; }
    case 'keine': an(gerade(X, Y, inn, 2.2), 'geist', 1, 0, 1.2); break;
    case 'paar': { const a = gerade(X, Y, inn, .55); an(a, 'geist', 1, 0, .5); const [px, py] = a[a.length - 1]; an(bahn(px, py, inn - .08, 2.2, 2.6, 4), 'spur', .9, .5, 1.3); an(bahn(px, py, inn + .08, -2.2, 2.6, 4), 'spur', .9, .5, 1.3); break; }
    case 'jet': jet(X, Y, inn, 9); break;
    case 'jetb': { jet(X, Y, inn, 6); const vx = X + Math.cos(inn) * .09, vy = Y + Math.sin(inn) * .09; an(gerade(X, Y, inn, .09), 'geist', 1, 0, .2); jet(vx, vy, inn + .15, 4, .2, .5); break; }
    case 'top': { jet(X, Y, inn - .35, 6, .1); const m = bahn(X, Y, inn + .7, .25, 1.3); an(m, 'spur', 1.1, .1, 1); an(gerade(X, Y, inn + 1.6, .8), 'geist', 1, .1, .7); break; }
    case 'w': { an(bahn(X, Y, inn - .3, .2, 1.5), 'spur', 1.1, 0, 1); an(gerade(X, Y, inn + .9, .9), 'geist', 1, 0, .8); break; }
    case 'zz': { an(bahn(X, Y, inn - .5, .45, 1.4), 'spur', 1.1, 0, 1); an(bahn(X, Y, inn + .6, -.45, 1.4), 'spur', 1.1, 0, 1); break; }
    case 'h': { [-.9, -.3, .35, 1].forEach((d, i) => an(bahn(X, Y, inn + d, (i % 2 ? -1 : 1) * (.3 + i * .08), 1.2), 'spur', 1.1, 0, 1)); break; }
  }
  /* Tröpfchen entlang der Bahn vorberechnen */
  for (const s of S) { s.dots = []; for (let i = 0; i < s.p.length; i++) { const [x, y] = s.p[i]; s.dots.push([x + (zufall() - .5) * .006, y + (zufall() - .5) * .006, .6 + zufall() * .8]); } }
  return S;
}

/* ---------- Kammer ---------- */
window.Kammer = function (wrap, opt) {
  const cv = wrap.querySelector('canvas'), ctx = cv.getContext('2d'), hit = wrap.querySelector('.treffer'), etikett = wrap.querySelector('.etikett');
  let S = 0, R = 0, C = 0, basis = null, ans = 'gruppen', sel = null, spuren = [], tStart = 0, alt = [], tAlt = 0, mark = {}, myon = null, offen = false, sicht = true;
  const knopf = {};
  for (const t of T) { const b = document.createElement('button'); b.type = 'button'; b.className = 'tr'; b.dataset.id = t.id; b.setAttribute('aria-label', t.name); b.addEventListener('click', () => opt.tipp(t.id)); b.addEventListener('mouseenter', () => { hover = t.id; bitte(); }); b.addEventListener('mouseleave', () => { hover = null; bitte(); }); hit.appendChild(b); knopf[t.id] = b; }
  let hover = null;

  function groesse() {
    const w = wrap.clientWidth, h = wrap.clientHeight; S = Math.max(200, Math.floor(Math.min(w, h))); R = S / 2 * .965; C = S / 2;
    const dpr = Math.min(2, devicePixelRatio || 1, Math.sqrt(4e6 / (S * S)));
    cv.width = Math.round(S * dpr); cv.height = Math.round(S * dpr); cv.style.width = cv.style.height = S + 'px';
    const l = (w - S) / 2, o = (h - S) / 2; cv.style.left = hit.style.left = l + 'px'; cv.style.top = hit.style.top = o + 'px'; hit.style.width = hit.style.height = S + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const t of T) { const b = knopf[t.id], d = Math.max(t.rr * R * 2.1, Math.min(Math.max(44, t.rr * R * 2.3), t.nb * R * .98)); Object.assign(b.style, {width: d + 'px', height: d + 'px', left: (C + t.x * R - d / 2) + 'px', top: (C + t.y * R - d / 2) + 'px'}); }
    basis = grund(dpr); setzeEtikett(); zeichne(performance.now());
  }
  /* statischer Grund: Kammerboden, Nebel, Rand mit Kondenstropfen, Ordnungslinien */
  function grund(dpr) {
    const o = document.createElement('canvas'); o.width = cv.width; o.height = cv.height; const g = o.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = R * .08; g.shadowOffsetY = R * .03; g.beginPath(); g.arc(C, C, R, 0, 7); g.fillStyle = '#120d18'; g.fill(); g.restore();
    let rg = g.createRadialGradient(C - R * .2, C - R * .25, R * .05, C, C, R); rg.addColorStop(0, '#3a2c48'); rg.addColorStop(.6, '#231a2e'); rg.addColorStop(1, '#130e1a'); g.beginPath(); g.arc(C, C, R, 0, 7); g.fillStyle = rg; g.fill();
    g.save(); g.beginPath(); g.arc(C, C, R * .985, 0, 7); g.clip();
    saat = 99; for (let i = 0; i < 70; i++) { const x = C + (zufall() - .5) * 2 * R, y = C + (zufall() - .5) * 2 * R, r = R * (.08 + zufall() * .25), n = g.createRadialGradient(x, y, 0, x, y, r); n.addColorStop(0, `rgba(222,210,238,${.025 + zufall() * .045})`); n.addColorStop(1, 'rgba(222,210,238,0)'); g.fillStyle = n; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    for (let i = 0; i < 900; i++) { const a = zufall() * 7, r = R * Math.sqrt(zufall()) * .98; g.fillStyle = `rgba(235,228,245,${zufall() * .12})`; g.fillRect(C + Math.cos(a) * r, C + Math.sin(a) * r, 1, 1); }
    /* Generationen: zarte, gekrümmte Rippen zwischen den Sektoren */
    g.strokeStyle = 'rgba(214,200,232,.10)'; g.lineWidth = 1;
    for (const a of [-90, 30, 150]) { g.beginPath(); for (let k = 0; k <= 1.001; k += .02) { const r = .22 + k * .76, w = rad(a + Math.sin(k * 3.2) * 7); const x = C + Math.cos(w) * r * R, y = C + Math.sin(w) * r * R; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    for (const r of [.34, .58, .80]) { g.beginPath(); g.arc(C, C, r * R, 0, 7); g.setLineDash([2, 6]); g.stroke(); } g.setLineDash([]);
    g.restore();
    /* Glasrand mit Kondenstropfen */
    g.beginPath(); g.arc(C, C, R, 0, 7); g.lineWidth = Math.max(3, R * .018); const lg = g.createLinearGradient(C - R, C - R, C + R, C + R); lg.addColorStop(0, 'rgba(240,232,255,.55)'); lg.addColorStop(.5, 'rgba(140,120,170,.35)'); lg.addColorStop(1, 'rgba(60,45,80,.6)'); g.strokeStyle = lg; g.stroke();
    saat = 5; for (let i = 0; i < 160; i++) { const a = zufall() * 7, r = R * (.955 - zufall() * .05), s = R * (.003 + zufall() * .008), x = C + Math.cos(a) * r, y = C + Math.sin(a) * r; g.beginPath(); g.arc(x, y, s, 0, 7); g.fillStyle = 'rgba(230,222,245,.22)'; g.fill(); g.beginPath(); g.arc(x - s * .3, y - s * .3, s * .35, 0, 7); g.fillStyle = 'rgba(255,255,255,.4)'; g.fill(); }
    /* Beschriftung der Ringe und Generationen */
    const fs = Math.max(11, R * .036); g.font = `600 ${fs}px "Fira Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(214,204,230,.78)';
    [['Quarks', .80], ['Leptonen', .58]].concat(R > 220 ? [['Austauschteilchen', .34]] : []).forEach(([s, r]) => g.fillText(s, C, C - r * R));
    g.fillStyle = 'rgba(214,204,230,.62)'; g.font = `500 ${fs}px "Fira Sans", sans-serif`;
    SEKTOR.forEach((a, i) => { const r = .925; const x = C + Math.cos(rad(a)) * r * R, y = C + Math.sin(rad(a)) * r * R; g.save(); g.translate(x, y); let w = rad(a) + Math.PI / 2; if (Math.sin(rad(a)) > 0) w += Math.PI; g.rotate(w); const tx = `${i + 1}. Generation`, tw = g.measureText(tx).width + fs; g.fillStyle = 'rgba(19,14,26,.82)'; g.beginPath(); g.roundRect(-tw / 2, -fs * .8, tw, fs * 1.6, fs * .8); g.fill(); g.fillStyle = 'rgba(214,204,230,.72)'; g.fillText(tx, 0, 0); g.restore(); });
    return o;
  }

  function perle(t, jetzt) {
    const x = C + t.x * R, y = C + t.y * R, r = t.rr * R, gew = sel === t.id, f = farbe(t, ans), m = mark[t.id];
    /* Kräfte-Ansicht: zum gewählten Austauschteilchen leuchten alle, die seine Ladung tragen (und umgekehrt) */
    let teil = false;
    if (ans === 'kraefte' && sel) { const s = nachId[sel], KC = {stark: 's', elektromagnetisch: 'e', schwach: 'w'};
      teil = s.kraft ? t.ww.includes(KC[s.kraft]) : !!(t.kraft && s.ww.includes(KC[t.kraft])); }
    const ruhig = sel && !gew && !m && !teil;
    const hohl = ans === 'masse' && t.ev === 0;
    /* ruhige Perlen bleiben deckend: Spuren laufen sichtbar darunter, nicht hindurch */
    if (ruhig) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = '#1b1424'; ctx.fill(); }
    ctx.save(); ctx.globalAlpha = ruhig ? .62 : 1;
    /* Schatten auf dem Kammerboden */
    ctx.beginPath(); ctx.ellipse(x + r * .18, y + r * .32, r * 1.02, r * .9, 0, 0, 7); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fill();
    if (gew) { const p = 1; ctx.save(); ctx.shadowColor = G[t.gruppe][1]; ctx.shadowBlur = r * 1.6 * p; ctx.beginPath(); ctx.arc(x, y, r * 1.12, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill(); ctx.restore(); }
    /* Masselos: leere Glaskugel, nur Umriss */
    if (hohl) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = 'rgba(18,13,24,.92)'; ctx.fill();
      ctx.setLineDash([3, 3]); ctx.strokeStyle = 'rgba(230,220,245,.75)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]);
      const fs = Math.max(13, r * 1.12); ctx.fillStyle = 'rgba(240,234,248,.92)'; ctx.font = `600 ${fs}px "Noto Serif Display", Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t.sym, x, y + fs * .02);
      if (R > 230) { ctx.font = `500 ${Math.max(12, R * .03)}px "Fira Mono", monospace`; ctx.fillText('0', x, y + r * 1.75); }
      if (m) { ctx.beginPath(); ctx.arc(x, y, r * 1.22, 0, 7); ctx.strokeStyle = m === 'ok' ? '#7ef0a8' : '#ff7a7a'; ctx.lineWidth = 3; ctx.stroke(); }
      ctx.restore(); return;
    }
    /* Glasperle */
    const kern = f || '#ff8f7a';
    let g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r * 1.05);
    g.addColorStop(0, mix(kern, '#ffffff', .55)); g.addColorStop(.55, kern); g.addColorStop(1, mix(kern, '#120a1a', .55));
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = g; ctx.fill();
    if (!f) { /* W±: halb positiv, halb negativ */ ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.clip(); g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r * 1.05); g.addColorStop(0, '#dbe8ff'); g.addColorStop(.55, '#6aa8ff'); g.addColorStop(1, '#1e2a55'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.strokeStyle = 'rgba(20,10,30,.55)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x - r * .32, y - r * .42, r * .38, r * .2, -.6, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * .3, y + r * .38, r * .14, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill();
    /* Masse als Bogen um die Perle */
    if (ans === 'masse') { const k = massAnteil(t); ctx.beginPath(); ctx.arc(x, y, r * 1.28, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); ctx.strokeStyle = 'rgba(246,240,255,.85)'; ctx.lineWidth = Math.max(2, r * .14); ctx.lineCap = 'round'; ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r * 1.28, 0, 7); ctx.strokeStyle = 'rgba(246,240,255,.14)'; ctx.stroke(); }
    /* Ladungen als Trabanten */
    if (ans === 'kraefte') { [['s', -90], ['e', 150], ['w', 30]].forEach(([k, a]) => { const px = x + Math.cos(rad(a)) * r * 1.32, py = y + Math.sin(rad(a)) * r * 1.32; ctx.beginPath(); ctx.arc(px, py, Math.max(3, r * .24), 0, 7); if (t.ww.includes(k)) { ctx.fillStyle = WWF[k][2]; ctx.fill(); } else { ctx.strokeStyle = 'rgba(230,220,245,.25)'; ctx.lineWidth = 1; ctx.stroke(); } }); }
    /* Symbol */
    const fs = Math.max(13, r * (t.sub ? 1.0 : 1.12));
    ctx.fillStyle = '#1a1022'; ctx.font = `600 ${fs}px "Noto Serif Display", Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (t.sub) { ctx.fillText(t.sym, x - fs * .16, y - fs * .04); ctx.font = `600 ${fs * .55}px "Noto Serif Display", Georgia, serif`; ctx.fillText(t.sub, x + fs * .3, y + fs * .22); } else ctx.fillText(t.sym, x, y + fs * .02);
    /* Wert darunter (nur bei genug Platz) */
    if (R > 230 && ans !== 'gruppen' && ans !== 'kraefte') { const w = ans === 'masse' ? t.m : ans === 'ladung' ? t.q : t.spin; ctx.font = `500 ${Math.max(12, R * .03)}px "Fira Mono", monospace`; ctx.fillStyle = 'rgba(240,234,248,.9)'; if (t.gruppe === 'lepton' && t.gen === 3) { /* darunter liegt das Quark: Wert seitlich nach außen */ const li = t.x < 0; ctx.textAlign = li ? 'right' : 'left'; ctx.fillText(w, x + (li ? -1 : 1) * r * (ans === 'masse' ? 1.45 : 1.25), y); ctx.textAlign = 'center'; } else ctx.fillText(w, x, y + r * (ans === 'masse' ? 1.75 : 1.55)); }
    if (m) { ctx.beginPath(); ctx.arc(x, y, r * 1.22, 0, 7); ctx.strokeStyle = m === 'ok' ? '#7ef0a8' : '#ff7a7a'; ctx.lineWidth = 3; ctx.stroke(); }
    if (hover === t.id && !gew) { ctx.beginPath(); ctx.arc(x, y, r * 1.12, 0, 7); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.restore();
  }
  function spurZeichnen(s, k, alpha) {
    if (k <= 0) return; const n = Math.max(1, Math.floor(s.dots.length * Math.min(1, k)));
    if (s.art === 'geist') { ctx.save(); ctx.setLineDash([4, 6]); ctx.strokeStyle = `rgba(200,190,225,${.45 * alpha})`; ctx.lineWidth = 1.2; ctx.beginPath(); for (let i = 0; i < n; i++) { const [x, y] = s.p[i]; i ? ctx.lineTo(C + x * R, C + y * R) : ctx.moveTo(C + x * R, C + y * R); } ctx.stroke(); ctx.restore(); return; }
    ctx.save(); ctx.strokeStyle = `rgba(235,240,255,${.13 * alpha})`; ctx.lineWidth = 5 * s.w; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i < n; i++) { const [x, y] = s.p[i]; i ? ctx.lineTo(C + x * R, C + y * R) : ctx.moveTo(C + x * R, C + y * R); } ctx.stroke();
    ctx.fillStyle = `rgba(246,248,255,${.85 * alpha})`; const d = Math.max(.7, R * .0035) * s.w;
    for (let i = 0; i < n; i += 1) { const [x, y, q] = s.dots[i]; ctx.beginPath(); ctx.arc(C + x * R, C + y * R, d * q, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  function zeichne(jetzt) {
    if (!S) return; let weiter = false;
    ctx.clearRect(0, 0, S, S); ctx.drawImage(basis, 0, 0, S, S);
    ctx.save(); ctx.beginPath(); ctx.arc(C, C, R * .975, 0, 7); ctx.clip();
    /* Hintergrund-Myon aus der Höhenstrahlung */
    if (myon) { const k = (jetzt - myon.t) / 2600; if (k >= 1) myon = null; else { const a = k < .15 ? k / .15 : k > .6 ? (1 - k) / .4 : 1; spurZeichnen(myon.s, 1, .32 * a); weiter = true; } }
    if (alt.length) { const k = 1 - (jetzt - tAlt) / 400; if (k <= 0) alt = []; else { alt.forEach(s => spurZeichnen(s, 1, k)); weiter = true; } }
    const dt = (jetzt - tStart) / 1000;
    for (const s of spuren) { const k = still ? 1 : (dt - s.t0) / s.d; spurZeichnen(s, k, 1); if (k < 1) weiter = true; }
    ctx.restore();
    for (const t of T) perle(t, jetzt);
    /* Führungslinie zum Etikett */
    if (sel && !etikett.hidden) { const t = nachId[sel], e = etikett.getBoundingClientRect(), c = cv.getBoundingClientRect(); const ex = (e.left + e.right) / 2 - c.left, ey = (e.top > c.top + S / 2 ? e.top : e.bottom) - c.top; const x = C + t.x * R, y = C + t.y * R, w = Math.atan2(ey - y, ex - x), r = t.rr * R * 1.25;
      ctx.beginPath(); ctx.moveTo(x + Math.cos(w) * r, y + Math.sin(w) * r); ctx.lineTo(ex, ey); ctx.strokeStyle = 'rgba(246,240,255,.7)'; ctx.lineWidth = 1; ctx.stroke(); ctx.beginPath(); ctx.arc(x + Math.cos(w) * r, y + Math.sin(w) * r, 2.5, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); }
    if (weiter && sicht) { offen = true; requestAnimationFrame(zeichne); } else offen = false;
  }
  function bitte() { if (!offen) { offen = true; requestAnimationFrame(t => { offen = false; zeichne(t); }); } }
  function setzeEtikett() {
    if (!sel || !S) { etikett.hidden = true; return; }
    const t = nachId[sel]; etikett.hidden = false; etikett.textContent = t.name;
    const oben = t.y < 0, links = t.x < 0, l = parseFloat(cv.style.left), o = parseFloat(cv.style.top);
    etikett.style.left = etikett.style.right = etikett.style.top = etikett.style.bottom = '';
    if (links) etikett.style.left = (l + 4) + 'px'; else etikett.style.right = (wrap.clientWidth - l - S + 4) + 'px';
    if (oben) etikett.style.top = (o + 4) + 'px'; else etikett.style.bottom = (wrap.clientHeight - o - S + 4) + 'px';
  }
  /* gelegentlich ein Myon aus der Höhenstrahlung (echt: die häufigste Spur in jeder Nebelkammer) */
  function hoehenstrahlung() {
    if (!still && sicht && !document.hidden && S) { saat = (Date.now() % 9973) + 3; const a = zufall() * 7, b = a + Math.PI + (zufall() - .5) * 1.2; const x = Math.cos(a) * .95, y = Math.sin(a) * .95; myon = {t: performance.now(), s: {p: gerade(x, y, Math.atan2(Math.sin(b) * .95 - y, Math.cos(b) * .95 - x), 2), art: 'spur', w: .8}}; myon.s.dots = myon.s.p.map(([x, y]) => [x, y, .5 + zufall() * .7]); bitte(); }
    setTimeout(hoehenstrahlung, 5000 + Math.random() * 5000);
  }
  setTimeout(hoehenstrahlung, 2500);
  new ResizeObserver(groesse).observe(wrap);
  const io = new IntersectionObserver(e => { sicht = e[0].isIntersecting; if (sicht) bitte(); }); io.observe(wrap);
  if (document.fonts) document.fonts.ready.then(groesse);
  return {
    waehle(id) { if (sel !== id) { alt = spuren; tAlt = performance.now(); } sel = id; spuren = id ? spurenFuer(nachId[id]) : []; tStart = performance.now(); setzeEtikett(); for (const t of T) knopf[t.id].setAttribute('aria-pressed', t.id === id); bitte(); },
    ansicht(a) { ans = a; bitte(); },
    markiere(m) { mark = m || {}; bitte(); },
    get gewaehlt() { return sel; }
  };
};
}
