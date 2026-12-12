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
  masse: () => { const pos = e => ((Math.log10(e) - KF.LOG0) / (KF.LOG1 - KF.LOG0) * 100).toFixed(1); return `<div class="balken"><div class="verlauf" style="background:linear-gradient(90deg,${KF.SKALA.join(',')})"></div><div class="marken" style="position:relative;height:16px">${[['1 eV', 1], ['1 keV', 1e3], ['1 MeV', 1e6], ['1 GeV', 1e9], ['100 GeV', 1e11]].map(([s, e]) => `<span style="position:absolute;left:${pos(e)}%;transform:translateX(-${pos(e) > 90 ? 100 : 50}%)">${s}</span>`).join('')}</div></div><span style="--k:#7d7590"><i></i>masselos</span>`; },
  ladung: () => [['−1', '#6aa8ff'], ['−1/3', '#a9c8ff'], ['0', '#8f889e'], ['+2/3', '#ffb7a6'], ['+1', '#ff8f7a']].map(([s, f]) => `<span style="--k:${f}"><i></i>${s}</span>`).join('') + '<span>W: ±1</span>',
  spin: () => [['0 · Higgs', '#f3cd6e'], ['1/2 · Materie', '#7fd3c2'], ['1 · Austausch', '#b7a2ff']].map(([s, f]) => `<span style="--k:${f}"><i></i>${s}</span>`).join(''),
  kraefte: () => Object.values(WW).map(([n, l, f]) => `<span style="--k:${f}"><i></i>${l} → ${n}</span>`).join('')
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
let bau = [];
function zeigeBau() {
  const n = bau.length, q = bau.filter(c => c === c.toLowerCase()).length, a = n - q;
  const pos = n === 1 ? [[120, 120]] : n === 2 ? [[82, 120], [158, 120]] : [[120, 72], [78, 150], [162, 150]];
  let farb = []; if (q === 3 || a === 3) farb = q === 3 ? FARB : ANTI; else if (q === 1 && a === 1) farb = bau.map(c => c === c.toLowerCase() ? FARB[0] : ANTI[0]); else farb = bau.map((c, i) => c === c.toLowerCase() ? FARB[i % 3] : ANTI[i % 3]);
  const gut = (q === 3 && a === 0) || (a === 3 && q === 0) || (q === 1 && a === 1);
  let s = `<defs><radialGradient id="hb" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${gut ? '#5a4a74' : '#3a3046'}"/><stop offset="1" stop-color="#1c1526"/></radialGradient></defs><circle cx="120" cy="120" r="104" fill="url(#hb)" stroke="${gut ? '#f3cd6e' : 'rgba(240,230,255,.3)'}" stroke-width="${gut ? 3 : 1.5}" ${gut ? '' : 'stroke-dasharray="6 6"'}/>`;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const [x1, y1] = pos[i], [x2, y2] = pos[j], L = Math.hypot(x2 - x1, y2 - y1), k = 9; let d = `M${x1} ${y1}`; for (let m = 1; m <= k; m++) { const t = m / k, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t, o = (m % 2 ? 6 : -6); d += ` Q${x1 + (x2 - x1) * (t - .5 / k) - (y2 - y1) / L * o} ${y1 + (y2 - y1) * (t - .5 / k) + (x2 - x1) / L * o} ${x} ${y}`; } s += `<path d="${d}" stroke="rgba(243,205,110,.7)" stroke-width="2" fill="none"/>`; }
  bau.forEach((c, i) => { const [x, y] = pos[i]; s += `<circle cx="${x}" cy="${y}" r="26" fill="${farb[i]}" stroke="rgba(0,0,0,.35)" stroke-width="2"/><circle cx="${x - 8}" cy="${y - 9}" r="7" fill="rgba(255,255,255,.45)"/><text x="${x}" y="${y + 3}" text-anchor="middle" dominant-baseline="middle" style="font:700 24px "Noto Serif Display",serif;fill:#15101c">${QT(c)}</text>${c === c.toUpperCase() ? `<line x1="${x - 7}" x2="${x + 7}" y1="${y - 13}" y2="${y - 13}" stroke="#15101c" stroke-width="2.2"/>` : ''}`; });
  if (!n) s += `<text x="120" y="124" text-anchor="middle" style="font:500 15px 'Fira Sans',sans-serif;fill:#c2b7d2">Quarks hinzufügen</text>`;
  $('hadron').innerHTML = s;
  const sum = bau.reduce((x, c) => x + QL[c], 0);
  $('summe').textContent = n ? `${bau.map(c => drittel(QL[c])).join(' ')} = ${drittel(sum)}` : 'Ladung: –';
  const key = [...bau].sort().join('');
  $('ergebnis').innerHTML = !n ? 'Tipp: Ein Proton besteht aus u u d.' : gut ? `<b>${NAMEN[key] || (a === 3 ? 'ein Antibaryon' : q === 3 ? 'ein Baryon' : 'ein Meson')}</b><br>${q === 3 ? 'Baryon: drei Quarks mit den Farbladungen rot, grün, blau – zusammen farbneutral.' : a === 3 ? 'Antibaryon: drei Antiquarks mit Anti-Farbladungen – zusammen farbneutral.' : 'Meson: Quark und Antiquark mit Farbe und passender Anti-Farbe – farbneutral.'}`
    : n === 1 ? 'Ein einzelnes Quark ist nicht farbneutral. Allein kommt es nie vor (Einschluss, englisch Confinement).' : n === 3 || n === 2 ? 'Nicht farbneutral – so ein Teilchen gibt es nicht frei. Möglich sind drei Quarks, drei Antiquarks oder Quark + Antiquark.' : '';
  document.querySelectorAll('.qk button').forEach(b => b.disabled = n >= 3);
}
document.querySelector('.qk').addEventListener('click', e => { const b = e.target.closest('button'); if (b && bau.length < 3) { bau.push(b.dataset.q); zeigeBau(); } });
$('bau-weg').onclick = () => { bau.pop(); zeigeBau(); }; $('bau-neu').onclick = () => { bau = []; zeigeBau(); }; $('bau-p').onclick = () => { bau = ['u', 'u', 'd']; zeigeBau(); };
zeigeBau();

/* ---------- Stolpersteine ---------- */
const S = inner => `<svg viewBox="0 0 320 120" aria-hidden="true">${inner}</svg>`;
const kugel = (x, y, r, f, t) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .28}" fill="rgba(255,255,255,.45)"/>${t ? `<text x="${x}" y="${y + 1}" class="q">${t}</text>` : ''}`;
const ST = [
 ['Protonen sind die kleinsten Bausteine der Materie.', '<b>Sie bestehen aus drei Quarks.</b> Schießt man schnelle Elektronen auf Protonen, prallen sie an winzigen, harten Punkten im Inneren ab. Drei Quarks (u, u, d) bestimmen Ladung und Art des Protons. Dazu kommen Gluonen und kurzlebige Quark-Antiquark-Paare. Fachbegriff: Hadron.',
  S(`<circle cx="90" cy="60" r="46" fill="#3a2c48" stroke="#f3cd6e" stroke-width="2"/>${kugel(90, 38, 13, '#ff5d5d', 'u')}${kugel(70, 74, 13, '#4fd17e', 'u')}${kugel(110, 74, 13, '#5a9dff', 'd')}<path d="M170 60 h40" stroke="#efe7f8" stroke-width="2"/><text x="226" y="56">Proton = u u d</text><text x="226" y="76">nicht elementar</text>`)],
 ['Elektronen kreisen um den Kern wie Planeten um die Sonne.', '<b>Es gibt keine Bahn.</b> Man kann ein Elektron im Atom nicht auf einer Linie verfolgen. Man kann nur angeben, wo man es wahrscheinlich antrifft – eine Wolke um den Kern. Fachbegriff: Orbital (Aufenthaltsraum).',
  S(`<circle cx="70" cy="60" r="6" fill="#ff8f7a"/><ellipse cx="70" cy="60" rx="44" ry="26" fill="none" stroke="#efe7f8" stroke-dasharray="4 4"/><circle cx="114" cy="60" r="4" fill="#6aa8ff"/><path d="M40 30 L100 90 M100 30 L40 90" stroke="#ff7a7a" stroke-width="3"/><defs><radialGradient id="wo"><stop offset="0" stop-color="#6aa8ff" stop-opacity=".7"/><stop offset="1" stop-color="#6aa8ff" stop-opacity="0"/></radialGradient></defs><circle cx="230" cy="60" r="50" fill="url(#wo)"/><circle cx="230" cy="60" r="6" fill="#ff8f7a"/><text x="196" y="116">Wolke ✓</text>`)],
 ['Licht besteht aus winzigen Kügelchen mit Masse.', '<b>Photonen haben keine Ruhemasse.</b> Darum fliegen sie immer mit Lichtgeschwindigkeit. Energie und Impuls tragen sie trotzdem: Licht kann ein Sonnensegel im All anschieben. Fachbegriff: masseloses Austauschteilchen der elektromagnetischen Wechselwirkung.',
  S(`${[0, 1, 2].map(i => `<path d="M${30 + i * 60} 60 q8 -14 16 0 t16 0 t16 0" stroke="#fff4b8" stroke-width="2.5" fill="none"/>`).join('')}<text x="220" y="52">m = 0</text><text x="220" y="76">E = h · f</text>`)],
 ['Das Higgs gibt allem seine Masse.', '<b>Nur ein kleiner Teil.</b> Rechne nach: Zwei Up- und ein Down-Quark haben zusammen etwa 9 MeV, das Proton aber 938 MeV. Das Higgs-Feld erklärt die Ruhemassen von Quarks, geladenen Leptonen, W und Z – beim Proton sind das rund 1 %. Woher die winzige Neutrinomasse kommt, ist noch offen. Der Rest ist Energie der Quarks und Gluonen (E = mc²).',
  S(`<rect x="20" y="40" width="280" height="28" rx="6" fill="#3a2c48"/><rect x="20" y="40" width="4" height="28" fill="#f3cd6e"/><text x="20" y="30">Protonmasse 938 MeV</text><text x="20" y="90" style="fill:#f3cd6e">≈ 1 %: Quarkmassen (Higgs)</text><text x="20" y="110">≈ 99 %: Energie der Quarks und Gluonen</text>`)],
 ['Mit einem guten Mikroskop könnte man ein einzelnes Quark sehen.', '<b>Quarks kommen nie allein.</b> Zieht man Quark und Antiquark auseinander, steckt bald so viel Energie zwischen ihnen, dass ein neues Quark-Antiquark-Paar entsteht. Heraus kommen immer ganze Hadronen. Fachbegriff: Einschluss (Confinement).',
  S(`${kugel(40, 60, 12, '#ff5d5d', 'q')}<path d="M54 60 q10 -10 20 0 t20 0 t20 0 t20 0" stroke="#f3cd6e" stroke-width="2" fill="none"/>${kugel(148, 60, 12, '#3fe0e0', 'q̄')}<path d="M170 60 h20" stroke="#efe7f8" stroke-width="2"/>${kugel(212, 60, 12, '#ff5d5d', 'q')}${kugel(240, 60, 12, '#3fe0e0', 'q̄')}${kugel(268, 60, 12, '#ff5d5d', 'q')}${kugel(296, 60, 12, '#3fe0e0', 'q̄')}<text x="210" y="100">zwei Mesonen</text>`)],
 ['Antimaterie ist Materie mit negativer Masse.', '<b>Gleiche Masse, entgegengesetzte Ladungen.</b> Antiwasserstoff fällt im Schwerefeld nach unten wie normaler Wasserstoff (am CERN 2023 gemessen). Treffen Teilchen und Antiteilchen aufeinander, wird ihre Energie zu neuen Teilchen, etwa zu Photonen. Fachbegriff: Annihilation.',
  S(`${kugel(70, 60, 16, '#6aa8ff', 'e⁻')}${kugel(130, 60, 16, '#ff8f7a', 'e⁺')}<path d="M160 60 h30" stroke="#efe7f8" stroke-width="2"/><path d="M200 50 q6 -10 12 0 t12 0 t12 0" stroke="#fff4b8" stroke-width="2" fill="none"/><path d="M200 74 q6 -10 12 0 t12 0 t12 0" stroke="#fff4b8" stroke-width="2" fill="none"/><text x="262" y="66">γ γ</text>`)],
 ['Kräfte entstehen, weil Teilchen kleine Bälle hin- und herwerfen.', '<b>Das Ballbild erklärt keine Anziehung.</b> Wer auf Rollschuhen einen Ball wirft, rollt weg – nie zum Fänger hin. Austauschteilchen sind ein Rechenbild für Felder: Wer die passende Ladung trägt, nimmt an der Wechselwirkung teil. Die Linien in Feynman-Diagrammen sind keine Bahnen.',
  S(`<circle cx="60" cy="40" r="9" fill="#e6d3c0"/><rect x="52" y="50" width="16" height="30" rx="5" fill="#7fd3c2"/><circle cx="260" cy="40" r="9" fill="#e6d3c0"/><rect x="252" y="50" width="16" height="30" rx="5" fill="#b7a2ff"/><circle cx="160" cy="44" r="7" fill="#f3cd6e"/><path d="M84 46 Q120 20 150 42" stroke="#efe7f8" stroke-dasharray="3 3" fill="none"/><path d="M48 96 h-30 M272 96 h30" stroke="#ff9a9a" stroke-width="3"/><text x="118" y="106">stößt ab – zieht nie an</text>`)],
 ['Im Standardmodell stecken alle vier Grundkräfte.', '<b>Die Schwerkraft fehlt.</b> In der Kammer gibt es kein Teilchen für sie. Für Teilchen ist sie unvorstellbar schwach: Ein kleiner Magnet hebt eine Büroklammer gegen die Anziehung der ganzen Erde. Die Gravitation beschreibt die Allgemeine Relativitätstheorie.',
  S(`<path d="M120 20 h40 v40 a20 20 0 0 1 -40 0z" fill="none" stroke="#ff6b6b" stroke-width="12"/><rect x="114" y="14" width="12" height="12" fill="#c9ccd6"/><rect x="154" y="14" width="12" height="12" fill="#c9ccd6"/><path d="M132 92 h20 a6 6 0 0 0 0 -12 h-16 a4 4 0 0 0 0 8 h12" stroke="#c9ccd6" stroke-width="3" fill="none"/><path d="M220 30 v60 l-8 -10 M220 90 l8 -10" stroke="#efe7f8" stroke-width="2" fill="none"/><text x="232" y="64">ganze Erde</text>`)],
 ['Neutrinos haben keine Masse.', '<b>Winzig, aber nicht null.</b> Neutrinos wechseln unterwegs ihre Sorte, etwa vom Elektron- zum Myon-Neutrino. Ohne Masse ginge das nicht. Ihre Masse liegt unter 0,45 eV – rund eine Million Mal weniger als beim Elektron. Fachbegriff: Neutrino-Oszillation (Nobelpreis 2015).',
  S(`<defs><linearGradient id="nu" x1="0" x2="1"><stop offset="0" stop-color="#6fd0b9"/><stop offset="1" stop-color="#b7a2ff"/></linearGradient></defs><path d="M20 60 C80 20 120 100 180 60 S280 20 300 60" stroke="url(#nu)" stroke-width="4" fill="none"/><text x="20" y="100">νₑ</text><text x="280" y="100">ν<tspan font-size="9" dy="3">μ</tspan></text><text x="120" y="24">m &lt; 0,45 eV</text>`)],
 ['Rote, grüne und blaue Quarks haben echte Farben.', '<b>„Farbe“ ist nur ein Name.</b> Quarks sind viel kleiner als die Wellenlänge von Licht – Farben gibt es für sie nicht. Die starke Ladung hat drei Werte, die man rot, grün und blau nennt. Wie beim Licht ergeben alle drei zusammen „weiß“: Hadronen sind farbneutral. Fachbegriff: Farbladung.',
  S(`${kugel(60, 50, 14, '#ff5d5d', 'u')}${kugel(90, 50, 14, '#4fd17e', 'u')}${kugel(75, 76, 14, '#5a9dff', 'd')}<path d="M120 60 h30" stroke="#efe7f8" stroke-width="2"/><circle cx="190" cy="60" r="26" fill="#f2ecf8"/><text x="230" y="56">farbneutral</text><text x="230" y="76">(nur ein Name)</text>`)]
];
$('steine').innerHTML = ST.map(([q, a, b], i) => `<div class="stein"><q>${q}</q><button type="button" class="knopf" aria-expanded="false" aria-controls="l${i}">Aufdecken</button><div class="loes" id="l${i}" hidden>${b}<p style="margin:0">${a}</p></div></div>`).join('');
$('steine').addEventListener('click', e => { const b = e.target.closest('.knopf'); if (!b) return; const l = $(b.getAttribute('aria-controls')), o = l.hidden; l.hidden = !o; b.setAttribute('aria-expanded', o); b.textContent = o ? 'Zudecken' : 'Aufdecken'; });
}
