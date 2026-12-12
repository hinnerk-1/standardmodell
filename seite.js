{
const T = window.TEILCHEN, G = window.GRUPPEN, WW = window.WW, SZ = window.SZENEN, KF = window.KAMMERFARBEN;
const $ = id => document.getElementById(id), nachId = Object.fromEntries(T.map(t => [t.id, t]));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const symHtml = t => t.sub ? `${t.sym}<sub>${t.sub}</sub>` : t.sym;
const KRAFT = {stark: 's', elektromagnetisch: 'e', schwach: 'w'};
/* Spuren, die es nur im Teilchendetektor gibt (kurzlebige oder an Hadronen gebundene Teilchen) */
const DETEKTOR = ['jet', 'jetb', 'top', 'knick', 'w', 'zz', 'h'];

/* ---------- Kammer und Steckbrief ---------- */
let ueb = null;
const K = window.Kammer($('kammer'), {tipp: id => { if (ueb) pruefe(id); else waehle(id); }});
function waehle(id) {
  K.waehle(id); const t = nachId[id], g = G[t.gruppe];
  const gen = t.gen ? ` · ${t.gen}. Generation` : '';
  const ww = t.kraft ? `<span style="--k:${WW[KRAFT[t.kraft]][2]}"><i></i>vermittelt: ${t.kraft}</span>` : '';
  const teil = t.ww ? [...t.ww].map(k => `<span style="--k:${WW[k][2]}"><i></i>${WW[k][0]}</span>`).join('') : '<span>trägt keine Ladung</span>';
  $('detail').innerHTML = `<div class="dtext">
    <div class="dkopf" style="--k:${g[1]}"><div><p class="dkicker">${g[0]}${gen}</p><h2>${t.name}</h2></div><span class="dsym">${symHtml(t)}</span></div>
    <div class="werte"><div><small>Masse</small><b>${t.m}</b></div><div><small>el. Ladung</small><b>${t.q}</b></div><div><small>Spin</small><b>${t.spin}</b></div></div>
    <p class="satz">${t.satz}</p>
    <p class="wwz">${ww}${t.ww ? '<span>macht mit:</span>' : ''}${teil}</p>
    <p class="grenze"><b>Grenze des Vergleichs:</b> ${t.grenze}</p></div>
   <figure class="szene">${SZ[t.szene]}<span class="schild">${t.schild}</span></figure>`;
  if (!ueb) $('spur').innerHTML = `<span><b>${DETEKTOR.includes(t.spur) ? 'Spur im Detektor' : 'Spur im Magnetfeld'}:</b> ${t.spurText}${DETEKTOR.includes(t.spur) ? ' <small>(So rekonstruiert ein Teilchendetektor am Beschleuniger. In der Nebelkammer der Schule sieht man das nicht.)</small>' : ''}</span>`;
}
/* Ansicht */
const LEG = {
  gruppen: () => Object.values(G).map(([n, f]) => `<span style="--k:${f}"><i></i>${n}</span>`).join(''),
  masse: () => { const pos = e => ((Math.log10(e) - KF.LOG0) / (KF.LOG1 - KF.LOG0) * 100).toFixed(1); return `<div class="balken"><div class="verlauf" style="background:linear-gradient(90deg,${KF.SKALA.join(',')})"></div><div class="marken" style="position:relative;height:16px">${[['1 eV', 1], ['1 keV', 1e3], ['1 MeV', 1e6], ['1 GeV', 1e9]].map(([s, e]) => `<span style="position:absolute;left:${pos(e)}%;transform:translateX(-${pos(e) > 90 ? 100 : 50}%)">${s}</span>`).join('')}</div></div><span class="hohl"><i></i>masselos: leere Kugel (nur γ und g)</span><span>Neutrinos: winzig, aber nicht null</span>`; },
  ladung: () => [['−1', '#6aa8ff'], ['−1/3', '#a9c8ff'], ['0', '#8f889e'], ['+2/3', '#ffb7a6'], ['+1', '#ff8f7a']].map(([s, f]) => `<span style="--k:${f}"><i></i>${s}</span>`).join('') + '<span>W: ±1</span>',
  spin: () => [['0 · Higgs', '#f3cd6e'], ['1/2 · Materie', '#7fd3c2'], ['1 · Austausch', '#b7a2ff']].map(([s, f]) => `<span style="--k:${f}"><i></i>${s}</span>`).join(''),
  kraefte: () => Object.values(WW).map(([n, l, f]) => `<span style="--k:${f}"><i></i>${l} → ${n}</span>`).join('') + '<span class="hohl"><i></i>Schwerkraft → kein Teilchen im Standardmodell</span><span class="tipp">Tippe ein Austauschteilchen an: Es leuchten alle, die seine Ladung tragen.</span>'
};
function ansicht(a) { K.ansicht(a); document.querySelectorAll('.seg>button').forEach(b => b.setAttribute('aria-pressed', b.dataset.a === a)); $('legende').innerHTML = LEG[a](); }
document.querySelectorAll('.seg>button').forEach(b => b.addEventListener('click', () => ansicht(b.dataset.a)));
ansicht('gruppen'); waehle('e');

/* ---------- Üben in der Kammer ---------- */
const FRAGEN = {
  kraft: [['Welches Teilchen vermittelt die elektromagnetische Wechselwirkung?', ['ga']], ['Welches Teilchen hält die Quarks im Proton zusammen?', ['g']], ['Welches Teilchen verwandelt bei der Fusion in der Sonne ein Up- in ein Down-Quark?', ['W']], ['Welches Austauschteilchen der schwachen Wechselwirkung ist elektrisch neutral?', ['Z']], ['Welches Teilchen wurde 2012 am CERN entdeckt und gehört zu dem Feld, das Ruhemasse erklärt?', ['H']], ['Welches Austauschteilchen trägt selbst Farbladung?', ['g']], ['Welches Austauschteilchen trägt selbst elektrische Ladung?', ['W']]],
  steck: [['Das schwerste Quark.', ['t']], ['Das elektrisch geladene Lepton der 2. Generation.', ['mu']], ['Ein Quark der 1. Generation mit Ladung −1/3.', ['d']], ['Ein Lepton, das nur die schwache Wechselwirkung spürt.', ['ve', 'vm', 'vt']], ['Das Teilchen mit Spin 0.', ['H']], ['Das leichteste elektrisch geladene Lepton.', ['e']], ['Ein Quark mit Ladung +2/3 aus der 2. Generation.', ['c']], ['Ein Teilchen ganz ohne Masse.', ['ga', 'g']], ['Das Lepton, das fast doppelt so schwer ist wie ein Proton.', ['tau']], ['Ein Quark der 3. Generation mit Ladung −1/3.', ['b']]]
};
let punkte = 0, runden = 0, warte = null;
function stelle() {
  const L = FRAGEN[ueb.art]; let f; do f = L[Math.floor(Math.random() * L.length)]; while (L.length > 1 && f === ueb.f); ueb.f = f; ueb.offen = true; K.markiere({});
  $('spur').className = 'spur aufgabe'; $('spur').innerHTML = `<span><b>Aufgabe:</b> ${f[0]} Tippe es in der Kammer an.<br><small>${punkte} von ${runden} richtig</small></span><button type="button" class="knopf" id="ende">Beenden</button>`;
  $('ende').onclick = ende;
}
function pruefe(id) {
  if (!ueb.offen) return; ueb.offen = false; const ok = ueb.f[1].includes(id); runden++; if (ok) punkte++;
  const m = {}; ueb.f[1].forEach(x => m[x] = 'ok'); if (!ok) m[id] = 'nein'; waehle(id); K.markiere(m);
  const rl = ueb.f[1].map(x => nachId[x].name).join(' oder ');
  $('spur').innerHTML = `<span class="${ok ? 'ok' : 'nein'}"><b>${ok ? 'Richtig' : 'Nicht ganz'}:</b> ${ok ? nachId[id].name + '.' : 'gesucht war ' + rl + '.'}<br><small>${punkte} von ${runden} richtig</small></span><button type="button" class="knopf" id="ende">Beenden</button>`;
  $('ende').onclick = ende; clearTimeout(warte); warte = setTimeout(() => ueb && stelle(), ok ? 1600 : 2800);
}
function ende() { clearTimeout(warte); ueb = null; K.markiere({}); $('spur').className = 'spur'; waehle(K.gewaehlt || 'e'); }
document.querySelectorAll('[data-ueb]').forEach(b => b.addEventListener('click', () => {
  ueb = {art: b.dataset.ueb}; punkte = runden = 0; stelle();
  const ziel = matchMedia('(max-width:600px)').matches ? $('kammer') : document.querySelector('.held');
  ziel.scrollIntoView({behavior: still ? 'auto' : 'smooth', block: 'start'});
}));

/* ---------- Ladung von Hadronen ---------- */
const QL = {u: 2, d: -1, s: -1, U: -2, D: 1, S: 1}, QS = {u: 'u', d: 'd', s: 's', U: '<span class="ob">u</span>', D: '<span class="ob">d</span>', S: '<span class="ob">s</span>'};
const QT = c => c.toLowerCase();
const drittel = n => n % 3 === 0 ? (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n / 3) : (n > 0 ? '+' : '−') + Math.abs(n) + '/3';
const HADR = [['uud', 'Proton'], ['udd', 'Neutron'], ['uus', 'Σ⁺'], ['dds', 'Σ⁻'], ['uds', 'Λ'], ['sss', 'Ω⁻'], ['uuu', 'Δ⁺⁺'], ['uD', 'π⁺'], ['dU', 'π⁻'], ['uS', 'K⁺'], ['sU', 'K⁻'], ['UUD', 'Antiproton']];
let had = null;
function hadFrage() { let h; do h = HADR[Math.floor(Math.random() * HADR.length)]; while (h === had); had = h;
  $('lad-frage').innerHTML = `Das <b>${h[1]}</b> besteht aus <b>${[...h[0]].map(c => QS[c]).join(' ')}</b>. Welche elektrische Ladung hat es?`;
  $('lad-wahl').innerHTML = [-1, 0, 1, 2].map(v => `<button type="button" data-v="${v}">${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}</button>`).join(''); $('lad-rueck').textContent = ''; }
$('lad-wahl').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || $('lad-wahl').dataset.zu) return; const soll = [...had[0]].reduce((s, c) => s + QL[c], 0) / 3, ok = +b.dataset.v === soll;
  b.classList.add(ok ? 'ok' : 'nein'); if (!ok) $('lad-wahl').querySelector(`[data-v="${soll}"]`).classList.add('ok');
  $('lad-rueck').innerHTML = `${ok ? '<b>Richtig.</b>' : '<b>Nicht ganz.</b>'} ${[...had[0]].map(c => drittel(QL[c])).join(' ')} = ${drittel(soll * 3)}`;
  $('lad-wahl').dataset.zu = 1; setTimeout(() => { delete $('lad-wahl').dataset.zu; hadFrage(); }, ok ? 1800 : 3200); });
hadFrage();

/* ---------- Baukasten ---------- */
const NAMEN = {duu: 'Proton (p)', ddu: 'Neutron (n)', uuu: 'Delta-Baryon Δ⁺⁺', ddd: 'Delta-Baryon Δ⁻', dsu: 'Lambda Λ⁰ (oder Σ⁰)', suu: 'Sigma Σ⁺', dds: 'Sigma Σ⁻', ssu: 'Xi Ξ⁰', dss: 'Xi Ξ⁻', sss: 'Omega Ω⁻',
  DUU: 'Antiproton (p̄)', DDU: 'Antineutron (n̄)', Du: 'Pion π⁺', Ud: 'Pion π⁻', Uu: 'Pion π⁰', Dd: 'Pion π⁰ (oder η)', Su: 'Kaon K⁺', Us: 'Kaon K⁻', Sd: 'Kaon K⁰', Ds: 'Anti-Kaon K̄⁰', Ss: 'Phi-Meson φ'};
const FARB = ['#ff5d5d', '#4fd17e', '#5a9dff'], ANTI = ['#3fe0e0', '#ff5fe0', '#ffe14d'];
const FNAME = ['rot', 'grün', 'blau'], ANAME = ['anti-rot', 'anti-grün', 'anti-blau'];
/* Massen in MeV: Quarks nach PDG 2024 (Antiquark = gleiche Masse), Hadronen nach PDG */
const QM = {u: 2.16, d: 4.70, s: 93.5}, HM = {duu: 938.3, ddu: 939.6, uuu: 1232, ddd: 1232, dsu: 1115.7, suu: 1189.4, dds: 1197.4, ssu: 1314.9, dss: 1321.7, sss: 1672.5, DUU: 938.3, DDU: 939.6, Du: 139.6, Ud: 139.6, Uu: 135.0, Dd: 135.0, Su: 493.7, Us: 493.7, Sd: 497.6, Ds: 497.6, Ss: 1019.5};
const zahl = v => v.toLocaleString('de-DE', {maximumFractionDigits: v < 10 ? 1 : 0});
let bau = [], innen = false, farbName = false, zug = 0, zugT = null;
function zeigeBau() {
  const n = bau.length, q = bau.filter(c => c === c.toLowerCase()).length, a = n - q;
  const pos = n === 1 ? [[120, 120]] : n === 2 ? [[82, 120], [158, 120]] : [[120, 72], [78, 150], [162, 150]];
  let farb = []; if (q === 3 || a === 3) farb = q === 3 ? FARB : ANTI; else if (q === 1 && a === 1) farb = bau.map(c => c === c.toLowerCase() ? FARB[0] : ANTI[0]); else farb = bau.map((c, i) => c === c.toLowerCase() ? FARB[i % 3] : ANTI[i % 3]);
  const gut = (q === 3 && a === 0) || (a === 3 && q === 0) || (q === 1 && a === 1);
  let s = `<defs><radialGradient id="hb" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${gut ? '#5a4a74' : '#3a3046'}"/><stop offset="1" stop-color="#1c1526"/></radialGradient></defs><circle cx="120" cy="120" r="104" fill="url(#hb)" stroke="${gut ? '#f3cd6e' : 'rgba(240,230,255,.3)'}" stroke-width="${gut ? 3 : 1.5}" ${gut ? '' : 'stroke-dasharray="6 6"'}/>`;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const [x1, y1] = pos[i], [x2, y2] = pos[j], L = Math.hypot(x2 - x1, y2 - y1), k = 9; let d = `M${x1} ${y1}`; for (let m = 1; m <= k; m++) { const t = m / k, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t, o = (m % 2 ? 6 : -6); d += ` Q${x1 + (x2 - x1) * (t - .5 / k) - (y2 - y1) / L * o} ${y1 + (y2 - y1) * (t - .5 / k) + (x2 - x1) / L * o} ${x} ${y}`; } s += `<path d="${d}" stroke="rgba(243,205,110,.7)" stroke-width="2" fill="none"/>`; }
  /* Blick ins Innere: Gluonen und kurzlebige Quark-Antiquark-Paare zwischen den drei Valenzquarks */
  if (innen && gut && n === 3) { saatB = 11; for (let i = 0; i < 7; i++) { const a = zufB() * 6.28, rr = 30 + zufB() * 55, x = 120 + Math.cos(a) * rr, y = 120 + Math.sin(a) * rr; s += `<g opacity=".8"><circle cx="${x - 7}" cy="${y}" r="6" fill="#9a8fb0"/><circle cx="${x + 7}" cy="${y}" r="6" fill="#6f6585"/><text x="${x - 7}" y="${y + 1}" class="kl">q</text><text x="${x + 7}" y="${y + 1}" class="kl">q̄</text></g>`; }
    for (let i = 0; i < 6; i++) { const a = zufB() * 6.28, x = 120 + Math.cos(a) * (20 + zufB() * 70), y = 120 + Math.sin(a) * (20 + zufB() * 70); s += `<path d="M${x} ${y} q4 -6 8 0 t8 0 t8 0" stroke="rgba(243,205,110,.75)" stroke-width="1.6" fill="none"/>`; } }
  bau.forEach((c, i) => { const [x, y] = pos[i], fn = c === c.toLowerCase() ? FNAME : ANAME, fi = q === 1 && a === 1 ? 0 : i % 3;
    s += farbName ? `<circle cx="${x}" cy="${y}" r="26" fill="#d9d2e3" stroke="rgba(0,0,0,.35)" stroke-width="2"/><text x="${x}" y="${y + 40}" class="fn">${fn[fi]}</text>` : `<circle cx="${x}" cy="${y}" r="26" fill="${farb[i]}" stroke="rgba(0,0,0,.35)" stroke-width="2"/>`;
    s += `<circle cx="${x - 8}" cy="${y - 9}" r="7" fill="rgba(255,255,255,.45)"/><text x="${x}" y="${y + 3}" text-anchor="middle" dominant-baseline="middle" style="font:700 24px 'Noto Serif Display',serif;fill:#15101c">${QT(c)}</text>${c === c.toUpperCase() ? `<line x1="${x - 7}" x2="${x + 7}" y1="${y - 13}" y2="${y - 13}" stroke="#15101c" stroke-width="2.2"/>` : ''}`; });
  if (!n) s += `<text x="120" y="124" text-anchor="middle" style="font:500 15px 'Fira Sans',sans-serif;fill:#c2b7d2">Quarks hinzufügen</text>`;
  $('hadron').innerHTML = s;
  const sum = bau.reduce((x, c) => x + QL[c], 0);
  $('summe').textContent = n ? `${bau.map(c => drittel(QL[c])).join(' ')} = ${drittel(sum)}` : 'Ladung: –';
  const key = [...bau].sort().join('');
  /* Masse: Quarkmassen (Higgs) gegen Masse des Hadrons */
  const qm = bau.reduce((x, c) => x + QM[QT(c)], 0), hm = gut ? HM[key] : null;
  $('masse').innerHTML = !n ? '' : `<div class="mzeile"><span>Quarkmassen</span><b>${zahl(qm)} MeV</b><small>${bau.map(c => `${c === c.toUpperCase() ? 'Anti-' : ''}${QT(c)} ${zahl(QM[QT(c)])}`).join(' + ')}${a ? ' · Antiquarks wiegen genauso viel' : ''}</small></div>` + (hm ? `<div class="mbalken" role="img" aria-label="Quarkmassen ${zahl(qm)} von ${zahl(hm)} MeV"><i style="width:${Math.max(.6, qm / hm * 100).toFixed(1)}%"></i></div><div class="mzeile"><span>Hadron</span><b>${zahl(hm)} MeV</b><small>Nur ${zahl(qm / hm * 100)} % stammen aus den Quarkmassen (Higgs). Der Rest ist Energie der Quarks und Gluonen.</small></div>` : '');
  $('bau-innen').hidden = !(gut && n === 3); $('bau-innen').textContent = innen ? 'Innen ausblenden' : 'Ins Innere schauen'; $('bau-innen').setAttribute('aria-pressed', innen);
  $('bau-zieh').hidden = n !== 1;
  $('ergebnis').innerHTML = !n ? 'Tipp: Ein Proton besteht aus u u d.' : gut ? `<b>${NAMEN[key] || (a === 3 ? 'ein Antibaryon' : q === 3 ? 'ein Baryon' : 'ein Meson')}</b><br>${q === 3 ? 'Baryon: drei Quarks mit den Farbladungen rot, grün, blau – zusammen farbneutral.' : a === 3 ? 'Antibaryon: drei Antiquarks mit Anti-Farbladungen – zusammen farbneutral.' : 'Meson: Quark und Antiquark mit Farbe und passender Anti-Farbe – farbneutral.'}`
    : n === 1 ? 'Ein einzelnes Quark ist nicht farbneutral. Allein kommt es nie vor (Einschluss, englisch Confinement). Probier es: „Quark herausziehen“.' : n === 3 || n === 2 ? 'Nicht farbneutral – so ein Teilchen gibt es nicht frei. Möglich sind drei Quarks, drei Antiquarks oder Quark + Antiquark.' : '';
  document.querySelectorAll('.qk button').forEach(b => b.disabled = n >= 3);
}
let saatB = 1; const zufB = () => { saatB = (saatB * 16807) % 2147483647; return saatB / 2147483647; };
const setze = (q, opt = {}) => { clearTimeout(zugT); bau = q; innen = !!opt.innen; zeigeBau(); };
document.querySelector('.qk').addEventListener('click', e => { const b = e.target.closest('button'); if (b && bau.length < 3) { clearTimeout(zugT); bau.push(b.dataset.q); zeigeBau(); } });
$('bau-weg').onclick = () => { clearTimeout(zugT); bau.pop(); zeigeBau(); }; $('bau-neu').onclick = () => setze([]); $('bau-p').onclick = () => setze(['u', 'u', 'd']);
$('bau-innen').onclick = () => { innen = !innen; zeigeBau(); };
$('bau-farbe').onclick = () => { farbName = !farbName; $('bau-farbe').setAttribute('aria-pressed', farbName); zeigeBau(); };
/* Ein Quark herausziehen: das Band dehnt sich, reißt, und es entstehen zwei Mesonen */
function ziehe() {
  if (bau.length !== 1) return; const q = bau[0], ql = q === q.toLowerCase(), qq = ql ? 'u' : 'U', paar = ql ? 'U' : 'u';
  const stufe = k => { const L = [40, 90, 140][k] || 0, kugel = (x, c, t, anti) => `<circle cx="${x}" cy="120" r="20" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width="2"/><text x="${x}" y="122" class="kq">${t}</text>${anti ? `<line x1="${x - 6}" x2="${x + 6}" y1="108" y2="108" stroke="#15101c" stroke-width="2"/>` : ''}`;
    const band = (x1, x2) => { let d = `M${x1} 120`; for (let m = 1, k2 = Math.max(4, Math.round((x2 - x1) / 12)); m <= k2; m++) d += ` q${(x2 - x1) / k2 / 2} ${m % 2 ? -7 : 7} ${(x2 - x1) / k2} 0`; return `<path d="${d}" stroke="rgba(243,205,110,.85)" stroke-width="${k === 2 ? 3.5 : 2}" fill="none"/>`; };
    if (k < 3) return `<circle cx="120" cy="120" r="104" fill="#241c30" stroke="rgba(240,230,255,.3)" stroke-dasharray="6 6"/>${band(120 - L / 2, 120 + L / 2)}${kugel(120 - L / 2, '#ff5d5d', QT(q), !ql)}${kugel(120 + L / 2, '#3fe0e0', 'q', ql)}<text x="120" y="200" class="kl2">${['Quark herausziehen …', 'Das Band wird länger, die Energie steigt …', 'Genug Energie für ein neues Paar!'][k]}</text>`;
    return `<circle cx="120" cy="120" r="104" fill="#241c30" stroke="#f3cd6e" stroke-width="3"/>${band(42, 92)}${kugel(42, '#ff5d5d', QT(q), !ql)}${kugel(92, '#3fe0e0', 'q', ql)}${band(148, 198)}${kugel(148, '#ff5d5d', 'q', !ql)}${kugel(198, '#3fe0e0', 'q', ql)}<text x="120" y="200" class="kl2">Zwei Mesonen – kein freies Quark</text>`; };
  let k = 0; const weiter = () => { $('hadron').innerHTML = stufe(k); if (k === 3) { $('ergebnis').innerHTML = '<b>Kein einzelnes Quark</b><br>Die Energie im Band wurde zu einem neuen Quark-Antiquark-Paar. Heraus kommen immer ganze Hadronen (Einschluss, englisch Confinement).'; return; } k++; zugT = setTimeout(weiter, still ? 0 : 1100); };
  clearTimeout(zugT); if (still) { k = 3; weiter(); } else weiter();
}
$('bau-zieh').onclick = ziehe;
zeigeBau();

/* ---------- Stimmt das? Jeder Satz wird im Modell geprüft ---------- */
const zu = el => el.scrollIntoView({behavior: still ? 'auto' : 'smooth', block: 'start'});
const ST = [
 ['Protonen sind die kleinsten Bausteine der Materie.', 'Nein. Im Baukasten siehst du ins Proton: drei Quarks (u, u, d), dazu Gluonen und kurzlebige Quark-Antiquark-Paare.', () => { setze(['u', 'u', 'd'], {innen: true}); zu($('h-bau')); }],
 ['Licht besteht aus winzigen Kügelchen mit Masse.', 'Nein. In der Masse-Ansicht sind Photon und Gluon leere Kugeln: Ruhemasse null. Energie und Impuls trägt Licht trotzdem.', () => { ansicht('masse'); waehle('ga'); zu(document.querySelector('.held')); }],
 ['Das Higgs gibt allem seine Masse.', 'Nur einem kleinen Teil. Der Massenbalken im Baukasten zeigt: Beim Proton stammen rund 1 % aus den Quarkmassen, der Rest ist Energie der Quarks und Gluonen.', () => { setze(['u', 'u', 'd']); zu($('h-bau')); }],
 ['Mit einem guten Mikroskop könnte man ein einzelnes Quark sehen.', 'Nein. Zieh im Baukasten ein Quark heraus: Das Band reißt, und es entstehen zwei Mesonen. Freie Quarks gibt es nicht (Confinement).', () => { setze(['u']); zu($('h-bau')); setTimeout(ziehe, still ? 0 : 600); }],
 ['Antimaterie ist Materie mit negativer Masse.', 'Nein. Das Antiproton im Baukasten wiegt genau so viel wie das Proton, nur die Ladungen sind umgekehrt. Antiwasserstoff fällt nach unten (CERN 2023).', () => { setze(['U', 'U', 'D']); zu($('h-bau')); }],
 ['Kräfte entstehen, weil Teilchen kleine Bälle hin- und herwerfen.', 'Das Ballbild erklärt keine Anziehung. In der Kräfte-Ansicht leuchtet zum Gluon jedes Teilchen auf, das Farbladung trägt: Wer die Ladung trägt, nimmt an der Wechselwirkung teil.', () => { ansicht('kraefte'); waehle('g'); zu(document.querySelector('.held')); }],
 ['Im Standardmodell stecken alle vier Grundkräfte.', 'Nein. Die Kräfte-Ansicht kennt drei Ladungen mit Austauschteilchen. Für die Schwerkraft gibt es kein Teilchen in der Kammer, sie beschreibt die Allgemeine Relativitätstheorie.', () => { ansicht('kraefte'); waehle('ga'); zu(document.querySelector('.held')); }],
 ['Neutrinos haben keine Masse.', 'Doch, eine winzige. In der Masse-Ansicht sind die Neutrinos volle Kugeln mit kleinem Bogen (< 0,45 eV), nur γ und g sind leer. Ohne Masse könnten Neutrinos ihre Sorte nicht wechseln.', () => { ansicht('masse'); waehle('ve'); zu(document.querySelector('.held')); }],
 ['Rote, grüne und blaue Quarks haben echte Farben.', 'Nein. Schalte im Baukasten auf „Farbladung nur als Name“: Die Quarks sind gleich, nur die drei Werte der starken Ladung heißen rot, grün und blau.', () => { setze(['u', 'u', 'd']); farbName = true; $('bau-farbe').setAttribute('aria-pressed', true); zeigeBau(); zu($('h-bau')); }]
];
$('steine').innerHTML = ST.map(([q, a], i) => `<div class="stein"><q>${q}</q><button type="button" class="knopf" data-i="${i}">Im Modell prüfen</button><p class="loes" id="l${i}" hidden>${a}</p></div>`).join('');
$('steine').addEventListener('click', e => { const b = e.target.closest('.knopf'); if (!b) return; const i = +b.dataset.i; $('l' + i).hidden = false; ST[i][2](); });
}
