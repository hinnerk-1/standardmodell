/* Gezeichnete Alltagsszenen (SVG 320×180). Jede Szene zeigt einen erkennbaren Gegenstand; das Schild setzt seite.js darüber. */
{
const H = (a, b, c) => `<linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
const R = (a, b, c, cx = .35, cy = .3) => `<radialGradient id="${a}" cx="${cx}" cy="${cy}" r=".75"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const svg = (defs, inner) => `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true"><defs>${defs}<filter id="wei"><feGaussianBlur stdDeviation="3"/></filter></defs>${inner}</svg>`;
const quarks = (cx, cy, r, s) => { const p = [[0, -.42], [-.38, .26], [.38, .26]]; const f = ['#ff6b6b', '#5fd38d', '#6aa8ff'];
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(255,236,214,.16)" stroke="rgba(255,240,225,.75)" stroke-width="1.5"/>` +
  p.map(([x, y], i) => `<path d="M${cx + x * r} ${cy + y * r} Q${cx} ${cy} ${cx + p[(i + 1) % 3][0] * r} ${cy + p[(i + 1) % 3][1] * r}" stroke="rgba(255,240,225,.45)" stroke-width="1.4" fill="none" stroke-dasharray="2 3"/>`).join('') +
  p.map(([x, y], i) => `<circle cx="${cx + x * r}" cy="${cy + y * r}" r="${r * .26}" fill="${f[i]}"/><text x="${cx + x * r}" y="${cy + y * r + r * .1}" class="qt" style="font-size:${r * .3}px">${s[i]}</text>`).join(''); };
const waage = (links, rechts, kipp = 0) => {
  const a = kipp * 6, ly = 92 + a, ry = 92 - a;
  return svg(H('wb', '#3b2f4a', '#1e1728') + R('wp', '#fff3c4', '#d29b2a'),
  `<rect width="320" height="180" fill="url(#wb)"/><rect y="150" width="320" height="30" fill="#2a2133"/>
   <path d="M160 150 L150 150 L156 60 L164 60 L170 150Z" fill="#8a7a99"/><circle cx="160" cy="58" r="6" fill="#c9b8da"/>
   <line x1="80" y1="${ly - 34}" x2="240" y2="${ry - 34}" stroke="#c9b8da" stroke-width="5" stroke-linecap="round"/>
   <path d="M80 ${ly - 34} L58 ${ly} M80 ${ly - 34} L102 ${ly}" stroke="#a896ba" stroke-width="1.5"/>
   <path d="M240 ${ry - 34} L218 ${ry} M240 ${ry - 34} L262 ${ry}" stroke="#a896ba" stroke-width="1.5"/>
   <path d="M52 ${ly} h56 a28 9 0 0 1 -56 0z" fill="#d9cbe8"/><path d="M212 ${ry} h56 a28 9 0 0 1 -56 0z" fill="#d9cbe8"/>
   <g transform="translate(80 ${ly - 8})">${links}</g><g transform="translate(240 ${ry - 8})">${rechts}</g>`); };
const punkt = (s, f) => `<circle r="14" fill="${f}" opacity=".25" filter="url(#wei)"/><circle r="7" fill="${f}"/><text y="-14" class="st">${s}</text>`;
const kugeln = (n, f, r = 6) => { let o = ''; const k = Math.ceil(Math.sqrt(n)); for (let i = 0; i < n; i++) { const x = (i % k - (k - 1) / 2) * r * 1.6, y = -Math.floor(i / k) * r * 1.4; o += `<circle cx="${x}" cy="${y}" r="${r}" fill="${f[i % f.length]}" stroke="rgba(0,0,0,.25)"/>`; } return o; };

window.SZENEN = {
apfel: svg(H('ab', '#f5e6d3', '#e3cdb2') + R('ap', '#ff8a7a', '#b3242c') + H('ti', '#9a6a45', '#6e4629'),
 `<rect width="320" height="180" fill="url(#ab)"/><rect y="128" width="320" height="52" fill="url(#ti)"/>
  <ellipse cx="112" cy="138" rx="52" ry="8" fill="rgba(0,0,0,.25)"/>
  <path d="M112 62 C76 40 46 72 58 106 C66 130 92 142 112 132 C132 142 158 130 166 106 C178 72 148 40 112 62Z" fill="url(#ap)"/>
  <path d="M112 64 C112 52 116 44 122 38" stroke="#5a3a1e" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M120 48 C134 34 152 38 156 44 C144 52 130 54 120 48Z" fill="#5aa350"/>
  <ellipse cx="84" cy="82" rx="9" ry="16" fill="rgba(255,255,255,.35)" transform="rotate(-25 84 82)"/>
  <line x1="150" y1="98" x2="206" y2="84" stroke="#6b5a4a" stroke-width="1.5" stroke-dasharray="3 3"/>
  <circle cx="250" cy="74" r="50" fill="#2a2036"/><circle cx="250" cy="74" r="50" fill="none" stroke="#c9a970" stroke-width="5"/>
  ${quarks(250, 76, 30, ['u', 'u', 'd'])}<text x="250" y="140" class="sl">Proton</text>`),
wasser: svg(H('wb', '#e8eef3', '#c9d5de') + H('wa', 'rgba(150,200,235,.55)', 'rgba(70,140,200,.75)'),
 `<rect width="320" height="180" fill="url(#wb)"/><rect y="146" width="320" height="34" fill="#b7a48d"/>
  <ellipse cx="104" cy="148" rx="44" ry="7" fill="rgba(0,0,0,.18)"/>
  <path d="M66 36 L142 36 L134 146 L74 146Z" fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.9)" stroke-width="2"/>
  <path d="M69 66 L139 66 L134 146 L74 146Z" fill="url(#wa)"/><ellipse cx="104" cy="66" rx="35" ry="4" fill="rgba(210,235,250,.9)"/>
  <circle cx="92" cy="120" r="3" fill="rgba(255,255,255,.7)"/><circle cx="116" cy="100" r="2" fill="rgba(255,255,255,.7)"/><circle cx="104" cy="132" r="2.5" fill="rgba(255,255,255,.7)"/>
  <rect x="76" y="40" width="7" height="100" rx="3" fill="rgba(255,255,255,.5)"/>
  <line x1="138" y1="96" x2="200" y2="80" stroke="#7d8b96" stroke-width="1.5" stroke-dasharray="3 3"/>
  <circle cx="250" cy="74" r="50" fill="#22283a"/><circle cx="250" cy="74" r="50" fill="none" stroke="#9fb2c4" stroke-width="5"/>
  ${quarks(250, 76, 30, ['u', 'd', 'd'])}<text x="250" y="140" class="sl dunkel">Neutron</text>`),
flugzeug: svg(H('hb', '#0d1a3a', '#6a8fc4'),
 `<rect width="320" height="180" fill="url(#hb)"/><path d="M0 150 Q160 128 320 150 V180 H0Z" fill="#2c4a2f"/>
  ${[[150, 0, 120, 70], [150, 0, 160, 75], [150, 0, 190, 72], [120, 70, 96, 112], [120, 70, 128, 118], [160, 75, 150, 124], [160, 75, 176, 128], [190, 72, 214, 118], [190, 72, 236, 108]].map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#ffe7a3" stroke-width="1.4" opacity=".8"/>`).join('')}
  <circle cx="150" cy="2" r="4" fill="#fff3c4"/>
  <g transform="translate(232 44) rotate(-8)"><path d="M-42 0 C-30 -6 20 -6 40 -2 C46 0 46 3 40 4 C20 7 -30 6 -42 0Z" fill="#eef2f7"/><path d="M-6 0 L-24 22 L-14 22 L10 2Z" fill="#c8d2de"/><path d="M-6 -2 L-18 -16 L-10 -16 L8 -3Z" fill="#c8d2de"/><path d="M-38 -1 L-46 -14 L-38 -14 L-30 -2Z" fill="#c8d2de"/></g>
  <text x="308" y="152" class="sl" style="text-anchor:end">Teilchenschauer in der Luft</text>`),
ring: svg(H('rb', '#9ec5e8', '#dfeaf2') + H('rf', '#7aa35c', '#4f7a3c'),
 `<rect width="320" height="180" fill="url(#rb)"/><path d="M0 70 L40 40 L80 62 L120 34 L170 66 L210 44 L260 70 L320 50 V90 H0Z" fill="#8296a8"/>
  <rect y="86" width="320" height="94" fill="url(#rf)"/><path d="M0 120 L320 104 M0 150 L320 132" stroke="#6f9650" stroke-width="2"/>
  <rect x="64" y="96" width="14" height="10" fill="#e8dccb"/><path d="M62 96 L71 89 L80 96Z" fill="#a04a3a"/><rect x="238" y="100" width="16" height="11" fill="#e8dccb"/><path d="M236 100 L246 92 L256 100Z" fill="#a04a3a"/>
  <ellipse cx="160" cy="134" rx="128" ry="34" fill="none" stroke="#ffd76b" stroke-width="3" stroke-dasharray="7 5"/>
  <circle cx="288" cy="134" r="4" fill="#fff6c9"/><circle cx="32" cy="134" r="4" fill="#fff6c9"/>
  <text x="308" y="152" class="sl" style="text-anchor:end">27 km Ring, 100 m unter der Erde</text>`),
detektor: svg(R('db', '#2f3b55', '#111726', .5, .5),
 `<rect width="320" height="180" fill="#151b29"/>
  ${[78, 64, 50, 36, 22].map((r, i) => `<circle cx="150" cy="90" r="${r}" fill="${['#4a5670', '#6b5a3a', '#3f6a6a', '#525a78', '#2b3450'][i]}" stroke="#1a2030" stroke-width="2"/>`).join('')}
  ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="146" y="6" width="8" height="10" fill="#8a96b3" transform="rotate(${a} 150 90)"/>`).join('')}
  <path d="M150 90 Q172 70 214 52 M150 90 Q132 64 118 28 M150 90 Q178 104 226 118 M150 90 L120 132" stroke="#ffe98a" stroke-width="2" fill="none"/>
  <circle cx="156" cy="86" r="2.5" fill="#ff8a5c"/><path d="M156 86 Q170 92 190 108 M156 86 L176 72" stroke="#ff8a5c" stroke-width="1.6" fill="none"/>
  <g transform="translate(270 138)"><circle cy="-30" r="6" fill="#e6d3c0"/><rect x="-6" y="-24" width="12" height="22" rx="4" fill="#5b8bd6"/><rect x="-5" y="-3" width="4" height="18" fill="#30476e"/><rect x="1" y="-3" width="4" height="18" fill="#30476e"/></g>
  <text x="308" y="152" class="sl" style="text-anchor:end">Mensch zum Vergleich</text>`),
'waage-gold': waage(punkt('t', '#f2977f'), `${kugeln(1, ['#f3cd6e'], 16)}<text y="-24" class="st">Goldatom</text>`, .15),
'waage-tau': waage(punkt('τ', '#6fd0b9'), `${kugeln(1, ['#e8a08f'], 11)}<text y="-20" class="st">Proton</text>`, .9),
'waage-z': waage(punkt('Z', '#b7a2ff'), `${kugeln(16, ['#e8a08f', '#a9bde0'], 4)}<text y="-26" class="st">≈ 97 Protonen</text>`, 0),
steckdose: svg(H('sw', '#efe6da', '#d9ccbb'),
 `<rect width="320" height="180" fill="url(#sw)"/><rect x="40" y="50" width="76" height="76" rx="14" fill="#fbfaf6" stroke="#cbbfae" stroke-width="2"/><circle cx="78" cy="88" r="26" fill="#ece6dc"/>
  <circle cx="68" cy="88" r="4" fill="#5a524a"/><circle cx="88" cy="88" r="4" fill="#5a524a"/>
  <path d="M96 92 C150 96 150 150 200 140 C230 134 236 110 236 96" stroke="#2f2f35" stroke-width="5" fill="none" stroke-linecap="round"/>
  <rect x="88" y="80" width="26" height="22" rx="6" fill="#3a3a42"/>
  <circle cx="236" cy="66" r="44" fill="#fff2b0" opacity=".35" filter="url(#wei)"/><path d="M222 92 h28 v-8 c0-10 16-18 16-34 a30 30 0 0 0 -60 0 c0 16 16 24 16 34z" fill="#ffe89a" stroke="#d8b860" stroke-width="2"/>
  <rect x="224" y="92" width="24" height="12" rx="3" fill="#9a9aa6"/>
  ${[0, 1, 2, 3, 4].map(i => `<circle cx="${132 + i * 18}" cy="${120 + Math.sin(i) * 14}" r="3" fill="#6aa8ff"/>`).join('')}
  <text x="308" y="152" class="sl dunkel" style="text-anchor:end">Elektronen im Kabel</text>`),
hand: svg(H('hb2', '#20243a', '#3d3550'),
 `<rect width="320" height="180" fill="url(#hb2)"/>
  ${[60, 98, 132, 170, 204, 238, 268].map((x, i) => `<line x1="${x + 10}" y1="0" x2="${x - 6}" y2="${150 - i % 3 * 18}" stroke="#bfe7ff" stroke-width="1.3" opacity="${.35 + i % 3 * .2}"/>`).join('')}
  <g transform="translate(160 176)">
   <line x1="-30" y1="-30" x2="-68" y2="-82" stroke="#b98b6b" stroke-width="21" stroke-linecap="round"/><line x1="-30" y1="-30" x2="-68" y2="-82" stroke="#e9c3a3" stroke-width="18" stroke-linecap="round"/>
   <g fill="#e9c3a3" stroke="#b98b6b" stroke-width="1.5"><path d="M-42 0 C-46 -30 -44 -58 -38 -72 L38 -72 C44 -58 46 -30 40 0Z"/>
   <rect x="-38" y="-128" width="17" height="62" rx="8.5"/><rect x="-19" y="-142" width="17" height="76" rx="8.5"/>
   <rect x="0" y="-138" width="17" height="72" rx="8.5"/><rect x="19" y="-122" width="16" height="56" rx="8"/></g>
   <path d="M-38 -68 L38 -68" stroke="#e9c3a3" stroke-width="5"/><path d="M-28 -40 C-12 -30 14 -30 30 -44" stroke="#c99a7a" stroke-width="1.5" fill="none"/></g>
  <rect x="68" y="22" width="184" height="22" rx="11" fill="#20243a" opacity=".9"/><text x="160" y="37" class="sl">Myonen aus der Höhenstrahlung</text>`),
daumen: svg(H('nb', '#0e1330', '#2a2550') + R('su', '#fff6c2', '#ff9d2e', .5, .5) + R('er', '#5fa0d8', '#1f4f7f', .4, .35),
 `<rect width="320" height="180" fill="url(#nb)"/><circle cx="40" cy="90" r="46" fill="url(#su)"/><circle cx="40" cy="90" r="60" fill="#ffb64a" opacity=".25" filter="url(#wei)"/>
  ${[60, 76, 90, 104, 120].map(y => `<line x1="84" y1="${y + (y - 90) * .1}" x2="320" y2="${y + (y - 90) * .6}" stroke="#fff3b0" stroke-width="1.2" stroke-dasharray="5 5" opacity=".75"/>`).join('')}
  <circle cx="232" cy="96" r="52" fill="url(#er)"/><path d="M196 72 C210 64 226 70 232 62 C240 76 214 86 204 98Z M238 118 C254 110 268 118 272 108 C276 124 256 136 244 132Z" fill="#4f9a55"/>
  <path d="M232 96 m-52 0 a52 52 0 0 0 104 0 a52 52 0 0 0 -104 0" fill="rgba(5,10,30,.38)" transform="rotate(-90 232 96) translate(0 26)"/>
  <rect x="268" y="40" width="9" height="8" fill="#e8dccb" transform="rotate(48 272 44)"/>
  <text x="308" y="152" class="sl" style="text-anchor:end">auch nachts, quer durch die Erde</text>`),
tank: svg(H('tb', '#2b2722', '#14120f'),
 `<rect width="320" height="180" fill="url(#tb)"/><path d="M0 0 H320 V24 Q160 4 0 24Z" fill="#3e372f"/>
  <rect x="70" y="34" width="180" height="130" rx="10" fill="#0d2440" stroke="#7a6a52" stroke-width="3"/>
  ${Array.from({length: 54}, (_, i) => `<circle cx="${82 + (i % 9) * 19.5}" cy="${46 + Math.floor(i / 9) * 20}" r="6" fill="#c69a3c" opacity=".75"/>`).join('')}
  <path d="M120 70 L188 150 L132 156Z" fill="#7fd4ff" opacity=".45"/><ellipse cx="160" cy="153" rx="30" ry="6" fill="none" stroke="#bdf0ff" stroke-width="3"/>
  <g transform="translate(276 150)"><circle cy="-24" r="5" fill="#e6d3c0"/><rect x="-5" y="-19" width="10" height="17" rx="3" fill="#f2b84a"/><rect x="-4" y="-2" width="3" height="13" fill="#555"/><rect x="1" y="-2" width="3" height="13" fill="#555"/></g>
  <text x="160" y="36" class="sl">1000 m unter einem Berg</text>`),
erde: svg(H('eb', '#090d22', '#1a1a3a') + R('eg', '#6db3e8', '#163e6a', .38, .32) + `<linearGradient id="ep" x1="0" x2="1"><stop offset="0" stop-color="#6fd0b9"/><stop offset=".5" stop-color="#7cd7ff"/><stop offset="1" stop-color="#b7a2ff"/></linearGradient>`,
 `<rect width="320" height="180" fill="url(#eb)"/>${Array.from({length: 20}, (_, i) => `<circle cx="${(i * 71) % 320}" cy="${(i * 37) % 180}" r="1" fill="#fff" opacity=".6"/>`).join('')}
  <circle cx="160" cy="92" r="70" fill="url(#eg)"/><path d="M110 60 C130 46 152 56 162 44 C176 64 140 78 126 92 C116 86 106 74 110 60Z M168 110 C190 100 214 110 222 98 C226 124 196 146 178 138Z" fill="#4f9a55"/>
  <line x1="40" y1="40" x2="286" y2="146" stroke="url(#ep)" stroke-width="4" stroke-dasharray="8 5"/>
  <text x="40" y="34" class="sl">νμ</text><text x="296" y="148" class="sl">ντ</text>`),
lampe: svg(H('lb', '#141826', '#262b3d'),
 `<rect width="320" height="180" fill="url(#lb)"/><path d="M104 74 L320 10 V170 L104 106Z" fill="#fff4b8" opacity=".22"/>
  ${[0, 1, 2].map(i => `<path d="M${150 + i * 50} ${84 + i * 4} q6 -8 12 0 t12 0 t12 0" stroke="#fff4b8" stroke-width="2" fill="none" opacity=".9"/>`).join('')}
  <rect x="24" y="76" width="66" height="28" rx="8" fill="#4a5568"/><path d="M90 70 L110 64 L110 116 L90 110Z" fill="#6b778c"/><ellipse cx="110" cy="90" rx="5" ry="26" fill="#fff8d8"/>
  <rect x="44" y="80" width="10" height="20" rx="3" fill="#2d3442"/>
  <text x="308" y="152" class="sl" style="text-anchor:end">Licht = viele Photonen</text>`),
kleber: svg(H('kb', '#f1ece2', '#d8cfbf'),
 `<rect width="320" height="180" fill="url(#kb)"/><rect y="140" width="320" height="40" fill="#c4b49c"/>
  <g transform="rotate(-18 100 100)"><rect x="40" y="80" width="110" height="40" rx="8" fill="#f2f2f2" stroke="#b8b8b8" stroke-width="2"/><rect x="58" y="86" width="60" height="28" rx="4" fill="#e85d4a"/><text x="88" y="105" style="font:700 14px 'Fira Sans',sans-serif;fill:#fff;text-anchor:middle">KLEBER</text><path d="M150 92 L166 96 L166 104 L150 108Z" fill="#cfcfcf"/><path d="M166 98 L178 100 L166 102Z" fill="#999"/></g>
  <circle cx="186" cy="124" r="5" fill="#f6f0d8" stroke="#d6cfb0"/>
  <circle cx="252" cy="78" r="48" fill="#2a2036"/>${quarks(252, 80, 30, ['u', 'u', 'd'])}
  <text x="252" y="146" class="sl dunkel">Gluonen halten Quarks</text>`),
sonne: svg(R('sb', '#2a1f10', '#0c0806', .5, .5) + R('sg', '#fff3b0', '#ff7a1a', .45, .4),
 `<rect width="320" height="180" fill="url(#sb)"/><circle cx="120" cy="92" r="92" fill="#ff9a2e" opacity=".25" filter="url(#wei)"/><circle cx="120" cy="92" r="70" fill="url(#sg)"/>
  ${Array.from({length: 26}, (_, i) => `<circle cx="${120 + Math.cos(i * 2.4) * (i * 2.4 % 56)}" cy="${92 + Math.sin(i * 2.4) * (i * 2.4 % 56)}" r="4" fill="#ffb347" opacity=".45"/>`).join('')}
  <circle cx="252" cy="70" r="40" fill="#1e1610" stroke="#ffcf73" stroke-width="3"/>
  ${quarks(240, 66, 15, ['u', 'u', 'd'])}${quarks(266, 78, 15, ['u', 'd', 'd'])}
  <text x="252" y="128" class="sl">p → n: aus u wird d</text>`),
honig: svg(H('hob', '#f6ead2', '#e6d2ab') + H('ho', '#ffc94a', '#c7780f'),
 `<rect width="320" height="180" fill="url(#hob)"/><rect y="148" width="320" height="32" fill="#b98f5e"/><ellipse cx="150" cy="150" rx="56" ry="8" fill="rgba(0,0,0,.2)"/>
  <path d="M102 58 h96 v82 a14 14 0 0 1 -14 14 h-68 a14 14 0 0 1 -14 -14z" fill="rgba(255,255,255,.4)" stroke="rgba(255,255,255,.9)" stroke-width="2"/>
  <path d="M104 80 h92 v60 a12 12 0 0 1 -12 12 h-68 a12 12 0 0 1 -12 -12z" fill="url(#ho)"/>
  <rect x="98" y="44" width="104" height="16" rx="4" fill="#d6a25a"/>
  <path d="M170 86 L232 20" stroke="#c0c4cc" stroke-width="7" stroke-linecap="round"/><ellipse cx="166" cy="92" rx="12" ry="7" fill="#d7dbe2" transform="rotate(-40 166 92)"/>
  <path d="M232 20 C236 34 230 48 234 64 C236 72 228 76 226 68" stroke="#e8a32a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".0"/>
  <rect x="112" y="96" width="8" height="48" rx="4" fill="rgba(255,255,255,.35)"/>`)
};
}
