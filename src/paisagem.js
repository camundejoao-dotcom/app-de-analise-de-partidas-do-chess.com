// ---------- a jornada desenhada: um caminho que atravessa doze paisagens ----------
// Cada nível tem a sua paisagem, e cada etapa é um lugar à beira do caminho. Tudo é desenhado aqui, em SVG, com 390 de largura.
const PG = (() => {
  const po = (p, f, x = '') => `<path d="M${p}Z" fill="${f}" ${x}/>`, re = (x, y, w, h, f, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`, ci = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, li = (d, c, w = 2.5) => `<path d="M${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // lugares: a base fica em 0,0 e a altura vai até uns 66. k = escuro, p = claro, a e b = cores da paisagem
  const L = {
    casa: c => re(12, -56, 8, 18, c.k) + re(-25, -29, 50, 29, c.p) + re(8, -29, 17, 29, '#0000001f') + po('-32-27L-19-50H20L33-27', c.a) + po('-32-27L-19-50H-9L-3-27', '#ffffff26') + re(-6, -18, 11, 18, c.k) + re(-20, -21, 9, 9, c.k) + re(12, -21, 9, 9, c.k),
    sobrado: c => re(-21, -52, 42, 52, c.p) + re(8, -52, 13, 52, '#0000001f') + po('-26-50L0-68L26-50', c.a) + re(-15, -44, 9, 11, c.k) + re(5, -44, 9, 11, c.k) + re(-15, -25, 9, 11, c.k) + re(3, -24, 12, 24, c.k) + re(-19, -32, 17, 3, c.a),
    arvore: c => re(-4, -24, 8, 24, c.k) + li('0-18L10-30', c.k, 4) + ci(-11, -38, 15, c.b) + ci(12, -37, 14, c.b) + ci(0, -50, 16, c.b) + ci(-4, -53, 9, '#ffffff24'),
    pinheiro: c => re(-4, -10, 8, 10, c.k) + po('-23-9L0-38L23-9', c.b) + po('-18-26L0-52L18-26', c.b) + po('-12-43L0-67L12-43', c.b) + po('0-67L12-43H2L18-26H3L23-9H0', '#00000022'),
    moinho: c => po('-17 0L-11-42H11L17 0', c.p) + po('3 0L3-42H11L17 0', '#0000001f') + po('-14-41L0-54L14-41', c.a) + re(-5, -15, 10, 15, c.k) + [20, 110, 200, 290].map(g => `<g transform="translate(0 -43) rotate(${g})">${re(-1.5, -27, 3, 27, c.k)}${re(1.5, -26, 7, 18, c.p, `stroke="${c.k}" stroke-width="1.5"`)}</g>`).join('') + ci(0, -43, 3.5, c.k),
    poco: c => re(-18, -48, 4, 30, c.k) + re(14, -48, 4, 30, c.k) + po('-26-44L0-61L26-44', c.a) + li('0-46V-29', c.k, 1.8) + re(-5, -30, 10, 8, c.k) + re(-21, -20, 42, 20, c.p) + [[-17, -16], [-3, -16], [10, -16], [-11, -8], [4, -8]].map(([x, y]) => re(x, y, 10, 5, '#00000026')).join(''),
    ponte: c => po('-34 0V-12Q0-44 34-12V0H21Q0-25-21 0', c.p) + li('-34-20Q0-52 34-20', c.a, 4) + [-28, -15, 0, 15, 28].map(x => re(x - 1.5, -18 - 18 * (1 - (x / 34) ** 2), 3, 12, c.a)).join(''),
    barco: c => po('-28-14H28L18 0H-19', c.a) + re(-2, -60, 4, 46, c.k) + po('5-58L27-19H5', c.p) + po('-5-50V-19H-22', c.b) + li('-34 2Q-26-4-18 2T-2 2T14 2T32 2', '#ffffff99', 2.5),
    farol: c => po('-12 0L-8-46H8L12 0', c.p) + po('-11-10L-10-21H10L11-10', c.a) + po('-9.300-31L-8.400-41H8.400L9.300-31', c.a) + re(-11, -49, 22, 4, c.k) + re(-6, -59, 12, 10, '#ffd86b') + po('-9-59L0-68L9-59', c.k) + po('7-57L36-64V-46L7-51', '#ffe9a066'),
    coqueiro: c => li('3 0Q-3-26 3-46', c.k, 6) + [[-26, -38], [-21, -58], [4, -67], [27, -57], [29, -37]].map(([x, y]) => `<path d="M3-47Q${x * .5} ${y - 9} ${x} ${y}Q${x * .45} ${y + 6} 3-45Z" fill="${c.b}"/>`).join('') + ci(0, -44, 3.5, c.k) + ci(7, -43, 3.5, c.k),
    sombra: c => re(-1.5, -50, 3, 50, c.k) + `<path d="M-29-36Q-22-60 0-60T29-36Z" fill="${c.a}"/><path d="M-10-36Q-9-60 0-60T10-36Z" fill="${c.p}"/>` + po('-27-5H-7L-1 0H-29', c.p),
    feira: c => re(-25, -36, 4, 36, c.k) + re(21, -36, 4, 36, c.k) + re(-27, -17, 54, 12, c.k) + [-17, -6, 5, 16].map((x, i) => ci(x, -20, 5, i % 2 ? c.b : c.a)).join('') + po('-32-35L-25-55H25L32-35', c.p) + [-1, 1].map(s => po(`${s * 11}-35L${s * 8}-55H${s * 17}L${s * 22}-35`, c.a)).join('') + po('-4-35L-3-55H3L4-35', c.a),
    barraca: c => po('-31 0L0-46L31 0', c.a) + po('0-46L31 0H12', '#00000024') + po('-9 0L0-31L9 0', c.k) + li('0-46V-60', c.k, 2.5) + po('0-60L15-55L0-50', c.p),
    fogueira: c => po('-17 0L13-9L17-4L-12 4', c.k) + po('17 0L-13-9L-17-4L12 4', c.k) + `<path d="M-12-8Q-15-24-3-40Q-1-27 5-32Q15-20 12-8Z" fill="#e8622c"/><path d="M-6-8Q-7-17 0-25Q7-17 6-8Z" fill="#ffd05a"/>`,
    pico: c => po('-34 0L-7-58L8-31L17-44L35 0', c.b) + po('-7-58L-17-37L-8-41L-3-35L2-42', c.p) + po('17-44L11-33L17-35L22-32', c.p) + po('-7-58L8-31L2 0H14L17-44L35 0H-2L-4-30', '#0000001f'),
    boneco: c => ci(0, -13, 14, c.p) + ci(0, -35, 10, c.p) + ci(-3, -37, 1.6, c.k) + ci(4, -37, 1.6, c.k) + po('0-34L11-32L0-31', '#e8862c') + re(-9, -28, 18, 5, c.a) + re(3, -27, 5, 13, c.a) + re(-10, -47, 20, 3.5, c.k) + re(-6, -59, 12, 13, c.k) + li('-13-16L-25-27M13-16L24-29', c.k, 2.5),
    cacto: c => li('0 0V-54', c.b, 13) + li('0-20H-18V-37', c.b, 9) + li('0-27H18V-46', c.b, 9) + li('-1-5V-52M-18-26V-36M18-32V-44', '#ffffff3d', 1.8),
    piramide: c => po('-35 0L-3-54L35 0', c.a) + po('-3-54L35 0H7', '#0000002b') + li('-27-13H2M-20-25H1M-12-38H-1', '#00000026', 2),
    predio: c => re(-24, -47, 20, 47, c.b) + re(-5, -66, 24, 66, c.p) + re(11, -66, 8, 66, '#00000026') + [0, 1, 2, 3, 4].map(r => re(-1, -60 + r * 11, 4, 6, r % 3 ? '#ffd86b' : c.k) + re(6, -60 + r * 11, 4, 6, r % 2 ? c.k : '#ffd86b')).join('') + [0, 1, 2].map(r => re(-20, -41 + r * 12, 4, 6, r % 2 ? c.k : '#ffd86b') + re(-12, -41 + r * 12, 4, 6, r % 2 ? '#ffd86b' : c.k)).join(''),
    poste: c => ci(0, -51, 19, '#ffe08a3d') + re(-2, -46, 4, 46, c.k) + re(-7, -4, 14, 4, c.k) + po('-7-45L-5-60H5L7-45', '#ffdf85') + po('-9-59L0-67L9-59', c.k),
    relogio: c => re(-11, -49, 22, 49, c.p) + re(4, -49, 7, 49, '#00000022') + po('-15-48L0-68L15-48', c.a) + ci(0, -37, 8, c.k) + ci(0, -37, 6, c.p) + li('0-41V-37L3-35', c.k, 1.6) + re(-4, -14, 8, 14, c.k),
    ruina: c => re(-28, -4, 56, 4, c.p) + re(-22, -45, 10, 41, c.p) + re(-6, -33, 10, 29, c.p) + re(12, -49, 10, 45, c.p) + re(-25, -50, 16, 5, c.p) + po('-6-33L-1-38L4-34V-31H-6', c.p) + re(9, -54, 16, 5, c.p) + [-19, 15].map(x => li(`${x}-42V-8M${x + 4}-42V-8`, '#00000030', 1.4)).join(''),
    estatua: c => re(-15, -11, 30, 11, c.p) + re(-12, -15, 24, 5, c.a) + `<svg class="pg-pc" x="-25" y="-62" width="50" height="50" overflow="visible"><foreignObject width="50" height="50"><i class="${c.pc}"></i></foreignObject></svg>`,
    castelo: c => re(-29, -36, 14, 36, c.p) + re(15, -36, 14, 36, c.p) + re(-16, -28, 32, 28, c.p) + [-31, -22, 13, 22].map(x => re(x, -43, 7, 8, c.p)).join('') + [-15, -4, 8].map(x => re(x, -34, 7, 7, c.p)).join('') + `<path d="M-7 0V-12a7 7 0 0 1 14 0V0Z" fill="${c.k}"/>` + li('-22-43V-64M22-43V-64', c.k, 2) + po('-22-64L-8-59L-22-54', c.a) + po('22-64L36-59L22-54', c.a)
  };
  // céu, céu perto do horizonte, morros, chão, riscos do chão, caminho, borda; e as cores dos lugares
  const C = [
    { s: ['#f9dfa4', '#f5b887'], m: '#5d8a55', g: '#93b56a', r: '#7da057', v: '#f7ead0', o: '#4c6236', k: '#3a2320', p: '#fff3dc', a: '#b23a3a', b: '#3f7a48', l: ['moinho', 'arvore', 'casa', 'poco', 'arvore'] },
    { s: ['#ffd58a', '#f39a5e'], m: '#a4543f', g: '#e3ab66', r: '#cf9350', v: '#fbeed6', o: '#8a4a2c', k: '#3a1c1c', p: '#fff0d8', a: '#9c2f45', b: '#5b8757', l: ['sobrado', 'feira', 'casa', 'relogio', 'poste'] },
    { s: ['#cfe9e4', '#f4e0b4'], m: '#3b7a72', g: '#86b898', r: '#6fa384', v: '#f6ecd4', o: '#2f6156', k: '#20383a', p: '#fff6e2', a: '#b5533a', b: '#2f7d6a', l: ['ponte', 'arvore', 'barco', 'casa', 'pinheiro'] },
    { s: ['#e9e9b4', '#b9cf8e'], m: '#2d5a45', g: '#5b8d5f', r: '#4b7b50', v: '#ecdfb8', o: '#254a35', k: '#1f2c22', p: '#f4ecd0', a: '#b5482f', b: '#1f5239', l: ['pinheiro', 'barraca', 'arvore', 'fogueira', 'pinheiro'] },
    { s: ['#8fd6e4', '#fbe7b0'], m: '#2589a6', g: '#f3d7a0', r: '#e2c184', v: '#fff6df', o: '#b98a4e', k: '#4a2f22', p: '#ffffff', a: '#d1493f', b: '#2f8a63', l: ['coqueiro', 'sombra', 'farol', 'barco', 'coqueiro'] },
    { s: ['#fbd08a', '#ee8f54'], m: '#8d3a2c', g: '#d48a48', r: '#bd7538', v: '#fbe8c8', o: '#7a3520', k: '#331a17', p: '#ffeed2', a: '#7c1d33', b: '#a63a1f', l: ['arvore', 'casa', 'poco', 'arvore', 'feira'] },
    { s: ['#cddcf0', '#f6d3c0'], m: '#56698f', g: '#9fb2b0', r: '#8a9f9c', v: '#f2ebdd', o: '#44566a', k: '#26303f', p: '#ffffff', a: '#a8323f', b: '#4b5d80', l: ['pico', 'barraca', 'pinheiro', 'fogueira', 'pico'] },
    { s: ['#9fbfde', '#e7dfee'], m: '#c3d6e6', g: '#eef4f8', r: '#d5e3ed', v: '#c9d9e6', o: '#7f9db6', k: '#283545', p: '#ffffff', a: '#b02f45', b: '#3d6e6a', l: ['boneco', 'pinheiro', 'casa', 'pinheiro', 'poste'], n: '#b9cede' },
    { s: ['#f7b768', '#e5683f'], m: '#a93f31', g: '#ecbd78', r: '#d9a45d', v: '#fff0d2', o: '#a0602f', k: '#40201a', p: '#fff0d4', a: '#c9803a', b: '#3f7a52', l: ['cacto', 'piramide', 'barraca', 'cacto', 'poco'] },
    { s: ['#17203f', '#6a4378'], m: '#262b50', g: '#3c4674', r: '#4b5687', v: '#d9cfe4', o: '#1b2040', k: '#14172e', p: '#c9c3dd', a: '#d4536d', b: '#7f8bc0', l: ['predio', 'poste', 'sobrado', 'relogio', 'predio'], e: 1 },
    { s: ['#101a33', '#2d6a72'], m: '#1b3f4c', g: '#2f6468', r: '#3d777a', v: '#dfe6d2', o: '#123038', k: '#0f2027', p: '#d9dfcf', a: '#e0a63c', b: '#1f4f4c', l: ['ruina', 'fogueira', 'estatua', 'pinheiro', 'ruina'], e: 1 },
    { s: ['#f6b65c', '#a82f45'], m: '#4f1522', g: '#8b2b3f', r: '#9f3c50', v: '#f8e6cc', o: '#430f1c', k: '#260a11', p: '#f8e6cc', a: '#e9ab3e', b: '#5c1a2b', l: ['estatua', 'castelo', 'poste', 'estatua', 'relogio'] }
  ];
  const PCS = ['wp', 'wn', 'wb', 'wr', 'wq'], claro = h => parseInt(h.slice(1, 3), 16) * .3 + parseInt(h.slice(3, 5), 16) * .59 + parseInt(h.slice(5, 7), 16) * .11 > 125;
  const quebra = t => { const w = t.split(' '); if (t.length < 14 || w.length < 2) return [t]; let n = 1, m = 99; for (let i = 1; i < w.length; i++) { const d = Math.max(w.slice(0, i).join(' ').length, w.slice(i).join(' ').length); if (d < m) { m = d; n = i; } } return [w.slice(0, n).join(' '), w.slice(n).join(' ')]; };
  const DY = 136, curva = (a, b, c, d, n = 26) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / n, s = 1 - t; return [0, 1].map(k => s * s * s * a[k] + 3 * s * s * t * b[k] + 3 * s * t * t * c[k] + t * t * t * d[k]); });
  // geometria do caminho de um nível: pontos, e em que ponto fica cada etapa (de baixo para cima)
  function rota(n, zero) {
    const f = Math.ceil(n / 3) + (zero ? 1 : 0), H = 292 + (f - 1) * DY + 74, y0 = H - 74, E = []; let dir = f % 2 ? 1 : -1, q = 0; const X = x => dir > 0 ? x : 390 - x, P = [[X(20), H + 6]];
    const ate = (b, c, d, k) => P.push(...curva(P[P.length - 1], b, c, d, k));
    ate([X(20), H - 30], [X(26), y0 + 6], [X(56), y0 + 3], 12);
    for (let r = 0; r < f; r++) {
      const y = y0 - r * DY, xs = zero && !r ? [X(170)] : [92, 188, 280].slice(0, Math.min(3, n - q)).map(x => dir > 0 ? x : 390 - x);
      if (r) { const a = P[P.length - 1], l = dir > 0 ? 1 : -1; ate([a[0] - l * 62, a[1] - 4], [xs[0] - l * 98, y + 10], [xs[0] - l * 36, y + 3], 26); }
      for (const [j, x] of xs.entries()) { const a = P[P.length - 1]; ate([a[0] + (x - a[0]) * .4, a[1] - 3], [a[0] + (x - a[0]) * .7, y + (j % 2 ? 5 : -4)], [x, y - j * 3], 14); E.push({ x, y: y - j * 3, p: P.length - 1 }); q += zero && !r ? 0 : 1; }
      if (r < f - 1) { const a = P[P.length - 1], l = dir > 0 ? 1 : -1; ate([a[0] + 12 * l, a[1]], [a[0] + 24 * l, a[1]], [a[0] + 36 * l, a[1] - 1], 4); dir *= -1; }
    }
    const a = P[P.length - 1]; ate([a[0] + 110 * dir, a[1] - 6], [296, 214], [262, 158], 26); E.push({ x: 262, y: 158, p: P.length - 1, boss: 1 }); return { P, E, H };
  }
  const pata = (x, y, g, f) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(0)}) scale(.8)"><ellipse cy="2" rx="3.700" ry="3"/>${[[-4.3, -2.4], [-1.5, -4.700], [1.700, -4.700], [4.400, -2.400]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.500"/>`).join('')}</g>`;
  const ceu = (c, u, w) => `<defs><linearGradient id="pgc${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.s[0]}"/><stop offset="1" stop-color="${c.s[1]}"/></linearGradient></defs>${re(0, 0, 390, 170, `url(#pgc${u})`)}`;
  // et: lista de { n: nome, e: 'feito' | 'atual' | 'pulo' | 'fech', id, rot } de baixo para cima; a última é o chefe, com pc = peça
  return (u, et, zero) => {
    const c = C[u % C.length], rnd = sorteFixa(u * 7919 + 31), { P, E, H } = rota(et.length - 1 - (zero ? 1 : 0), zero), tx = claro(c.g) ? '#2b1510' : '#fff6e6', Y = 158;
    let s = ceu(c, u);
    if (c.e) for (let i = 0; i < 38; i++) s += ci((rnd() * 390).toFixed(0), (rnd() * 110).toFixed(0), rnd() < .2 ? 1.8 : 1, '#fff'); s += c.e ? ci(84, 62, 25, '#f4ecd0') + ci(94, 55, 22, c.s[0]) : ci([92, 300, 78, 200, 96, 88, 110, 84, 90, 0, 0, 92][u], [88, 74, 70, 64, 72, 96, 66, 70, 92, 0, 0, 100][u], 32, u % 4 === 2 ? '#fff8e0' : '#fff3c4cc');
    const mor = (b, h, cor, f) => { let d = `0 175V${b}`; for (let x = 0; x <= 390; x += 26) d += `L${x} ${(b - Math.abs(Math.sin(x / f + u * 1.7)) * h - rnd() * 4).toFixed(0)}`; return po(d + 'V175', cor); };
    s += u === 4 ? re(0, 124, 390, 50, c.m) + [132, 141, 150].map((y, i) => li(`${20 + i * 46} ${y}h34M${190 + i * 30} ${y + 3}h46`, '#ffffff66', 2)).join('') : mor(150, 38, `color-mix(in srgb,${c.m} 62%,${c.s[1]})`, 41) + mor(160, 20, c.m, 58);
    s += re(0, Y, 390, H - Y, c.g);
    for (let i = 0; i < H / 8; i++) { const x = rnd() * 380, y = Y + 14 + rnd() * (H - Y - 24), w = 7 + rnd() * 15; s += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}q${(w / 2).toFixed(0)}-3.500 ${w.toFixed(0)} 0" fill="none" stroke="${c.r}" stroke-width="2.600" stroke-linecap="round"/>`; }
    const d = P.map((p, i) => (i ? 'L' : 'M') + p.map(v => v.toFixed(1)).join(' ')).join(''), at = et.findIndex(x => x.e === 'atual'), ate = at >= 0 ? E[at].p : et[0].e === 'fech' ? 0 : P.length - 1;
    const B = E[E.length - 1], cb = { ...c, pc: 'p-' + et[et.length - 1].pc }, op = e => e === 'fech' ? ' opacity=".42"' : '';
    s += `<path d="${d}" fill="none" stroke="${c.o}" stroke-width="33" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.v}" stroke-width="27" stroke-linejoin="round" stroke-linecap="round"/>`;
    let pa = '', ac = 0, l = 1; for (let i = 1; i <= ate - 3; i++) { ac += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (ac < 14) continue; ac = 0; l = -l; const g = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]); pa += pata(P[i][0] - Math.sin(g) * 5 * l, P[i][1] + Math.cos(g) * 5 * l, g * 180 / Math.PI + 90); } s += `<g fill="#8b2239">${pa}</g>`;
    E.slice(0, -1).forEach((e, i) => { const q = et[i], nome = zero && !i ? 'estatua' : c.l[(i * 3 + Math.floor(i / 5)) % c.l.length], cc = { ...c, pc: 'p-' + (zero && !i ? 'wk' : PCS[i % 5]) }; if (q.e !== 'atual') s += `<g transform="translate(${e.x} ${e.y - 15}) scale(.9)"${op(q.e)}>${L[nome](cc)}</g>`; const T = quebra(q.n); s += `<text x="${e.x}" y="${e.y + 31}" text-anchor="middle" font-size="13.500" font-weight="700" fill="${tx}" stroke="${c.g}" stroke-width="4" paint-order="stroke"${q.e === 'fech' ? ' opacity=".78"' : ''}>${T.map((t, j) => `<tspan x="${e.x}" dy="${j ? 15 : 0}">${h(t)}</tspan>`).join('')}</text>`; });
    s += `<g transform="translate(${B.x} ${B.y + 3}) scale(1.35)"${op(et[et.length - 1].e)}>${L.castelo(u === 11 ? c : { ...c, p: claro(c.m) ? '#8d6f78' : c.p })}</g>`;
    const bot = E.map((e, i) => { const q = et[i], b = e.boss; return `<button class="no ${q.e} ${b ? 'chefe' : ''}" data-et="${q.id}" aria-label="${h(q.rot)}" style="left:${(e.x - (b ? 58 : 50)) / 3.9}%;top:${(b ? e.y - 92 : e.y - 82) / H * 100}%;width:${(b ? 116 : 100) / 3.9}%;height:${(b ? 112 : 128) / H * 100}%">${b ? `<i class="p-${q.pc} pgch"></i>` : ''}</button>`; }).join('');
    const A = at >= 0 && E[at]; return `<div class="pg-c" style="aspect-ratio:390/${H}"><svg viewBox="0 0 390 ${H}" aria-hidden="true">${s}</svg>${bot}${A ? `<span class="pg-g"${at ? ` data-r="${P.slice(E[at - 1].p, A.p + 1).map(([x, y]) => `${(x / 3.9).toFixed(1)},${((y + 7) / H * 100).toFixed(2)}`).join(' ')}"` : ''} style="left:${A.x / 3.9}%;top:${(A.boss ? A.y + 44 : A.y + 7) / H * 100}%">${gato('oriun')}</span>` : ''}</div>`;
  };
})();
