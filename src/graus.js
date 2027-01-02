// ---------- graus: cada bot e cada treino tem cinco passos ----------
// Bots: 8 personagens x 5 graus = 40 níveis. O grau 3 é a força original; os outros ficam entre um personagem e o vizinho.
function botDe(G) {
  const n = G.n, s = G.s || 3, B = BOTS[n]; if (s === 3) return { ...B, grau: 3 }; const k = n + (s - 3) * .2, i = Math.max(0, Math.min(6, Math.floor(k))), f = k - i, a = BOTS[i], b = BOTS[i + 1], mix = (x, y) => x + (y - x) * f;
  if (n === 7 && s > 3) return { ...B, grau: s, r: B.r + (s - 3) * 90, n: [900000, 1500000][s - 4] };
  let e = Math.max(0, mix(a.e, b.e)); if (n > 5 && e < 4) e = 4; return { ...B, grau: s, r: Math.round(mix(a.r, b.r) / 10) * 10, d: b.d ? Math.max(1, Math.round(mix(a.d, b.d))) : a.d + Math.round(f * 7), n: Math.round(Math.exp(mix(Math.log(a.n), Math.log(Math.min(b.n, 120000))))), e, x: Math.max(0, mix(a.x, b.x)) };
}
const nvBot = (n, s = 3) => n * 5 + s, GRAU = ['', 'Leve', 'Fácil', 'Normal', 'Puxado', 'Duro'];
const graus = () => store.get('graus', {}), grauDe = k => graus()[k] || 1, poeGrau = (k, g) => store.set('graus', { ...graus(), [k]: g });
// Seletor de cinco graus, acima do tabuleiro.
function grauSel(k, nomes, muda) {
  const e = document.createElement('div'); e.className = 'grs5 filt'; const pinta = () => { const g = grauDe(k); e.innerHTML = `<div role="group" aria-label="Grau">${nomes.map((n, i) => `<button type="button" data-gr="${i + 1}" aria-pressed="${i + 1 === g}" aria-label="Grau ${i + 1}: ${n}"><i class="${i < g ? 'on' : ''}"></i></button>`).join('')}</div><span><b>Grau ${g} de ${nomes.length}</b> ${nomes[g - 1]}</span>`; }; pinta();
  e.onclick = x => { const b = x.target.closest('[data-gr]'); if (!b) return; poeGrau(k, +b.dataset.gr); som('tic'); muda(); }; $('.play')?.before(e);
}
const sobeGrau = (k, max = 5) => grauDe(k) < max ? `<button class="btn" data-sobe="${k}">Subir para o grau ${grauDe(k) + 1}</button>` : '';
document.addEventListener('click', e => { const b = e.target.closest('[data-sobe]'); if (b) { poeGrau(b.dataset.sobe, grauDe(b.dataset.sobe) + 1); cleanup?.(); cleanup = null; DR[b.dataset.sobe](); } });

// ---------- banco de problemas, dentro do próprio app ----------
let BANCO = null;
const banco = () => BANCO ||= $('#probs').textContent.split('\n').map(l => { const [id, fen, last, sol, r, t, so] = l.split('|'); return { id, fen: fen + ' 0 1', last, sol: sol.split(' '), r: +r, t, so }; });
const LT = { mix: '', mateIn1: 'a', mateIn2: 'b', mateIn3: 'c', hangingPiece: 'd', fork: 'e', pin: 'f', skewer: 'g', discoveredAttack: 'h', backRankMate: 'i', deflection: 'j', attraction: 'k', trappedPiece: 'l', sacrifice: 'm', advancedPawn: 'n', promotion: 'o', pawnEndgame: 'p', rookEndgame: 'q', queenEndgame: 'r', doubleCheck: 's', defensiveMove: 't', kingsideAttack: 'u', intermezzo: 'v', clearance: 'w', quietMove: 'x', exposedKing: 'y', smotheredMate: 'z', endgame: 'A' };
const vistos = () => store.get('vistos', []), viu = id => store.set('vistos', [id, ...vistos().filter(x => x !== id)].slice(0, 900));
// O problema ainda não visto mais perto do nível pedido, com um pouco de sorte no meio.
function sorteia(tema, r) { const c = LT[tema] || '', v = new Set(vistos()), a = banco().filter(p => p.t.includes(c)).map(p => [Math.abs(p.r - r) + (v.has(p.id) ? 500 : 0) + Math.random() * 45, p]).sort((x, y) => x[0] - y[0]); return a[Math.floor(Math.random() * Math.min(5, a.length))][1]; }
// Posição de antes do último lance, para ele aparecer no tabuleiro antes da sua vez.
function fenAntes(p) { const a = p.last.slice(0, 2), b = p.last.slice(2, 4), c = new Chess(p.fen, { skipValidation: true }), x = c.get(b); if (!x || (x.type === 'k' && Math.abs(a.charCodeAt(0) - b.charCodeAt(0)) > 1)) return p.fen; c.remove(b); c.put(x, a); return c.fen(); }
// Só a peça e os peões parados: caminhos possíveis e o menor número de lances para capturar todos.
function passos(t, s, alvos) { const r = [], tem = new Set(alvos), x = s.charCodeAt(0) - 97, y = +s[1] - 1, D = { r: [[1, 0], [-1, 0], [0, 1], [0, -1]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], n: [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]] }, d = t === 'q' || t === 'k' ? [...D.r, ...D.b] : D[t]; for (const [a, b] of d) for (let i = 1; i < (t === 'n' || t === 'k' ? 2 : 8); i++) { const X = x + a * i, Y = y + b * i; if (X < 0 || Y < 0 || X > 7 || Y > 7) break; const q = 'abcdefgh'[X] + (Y + 1); r.push(q); if (tem.has(q)) break; } return r; }
// peão preto que ataca a casa s (ele captura na diagonal, para baixo)
function guarda(s, alvos) { const x = s.charCodeAt(0), y = +s[1] + 1; return alvos.find(q => +q[1] === y && Math.abs(q.charCodeAt(0) - x) === 1); }
function menor(t, s, alvos) { let f = [[s, alvos]]; const v = new Set(); for (let n = 1; n < 16; n++) { const g = []; for (const [q, a] of f) for (const z of passos(t, q, a)) { const b = a.filter(x => x !== z); if (!b.length) return n; if (guarda(z, b)) continue; const k = z + b.join(''); if (!v.has(k)) { v.add(k); g.push([z, b]); } } f = g; if (!f.length) break; } return 0; }
function criaPasseio(t, n, rnd = Math.random) { const sq = () => 'abcdefgh'[Math.floor(rnd() * 8)] + (1 + Math.floor(rnd() * 8)); for (let k = 0; k < 200; k++) { const s = sq(), a = []; while (a.length < n) { const q = sq(); if (q !== s && !a.includes(q) && q[1] > 1 && q[1] < 8) a.push(q); } if (guarda(s, a)) continue; const m = menor(t, s, a); if (m >= n && m <= n * 2 + 1) { const c = new Chess('8/8/8/8/8/8/8/8 w - - 0 1', { skipValidation: true }); c.put({ type: t, color: 'w' }, s); a.forEach(q => c.put({ type: 'p', color: 'b' }, q)); return { t, s, alvos: a, m, fen: c.fen() }; } } return criaPasseio(t, Math.max(1, n - 1), rnd); }
// Passeio: as pretas não jogam; devolve ao terminar ou ao estourar o limite.
// folga além do caminho mais curto: cresce com o tamanho do passeio
const folga = m => m + Math.max(2, Math.ceil(m / 2));
// "Qual peça está de graça?": o que dizer quando o toque não é a resposta. erro: só peça do adversário conta.
function toqueSolta(fen, s) {
  const c = new Chess(fen), p = c.get(s), eu = c.turn(), cor = eu === 'w' ? 'preta' : 'branca', art = k => k === 'r' || k === 'q' ? 'a' : 'o';
  if (!p) return { t: 'Essa casa está vazia', s: `Toque em uma peça ${cor}.`, set: [] };
  if (p.color === eu) { const a = [...new Set(c.moves({ square: s, verbose: true }).filter(m => m.captured).map(m => m.to))]; return { t: 'Essa peça é sua', s: a.length ? `As setas mostram o que ela pode capturar. Agora toque na peça ${cor} que está de graça.` : `Ela não captura nada agora. Toque na peça ${cor} que está de graça.`, set: a.map(z => s + z) }; }
  if (p.type === 'p') return { t: 'Peões não contam aqui', s: `Procure uma peça ${cor} que não seja peão.`, set: [] };
  if (p.type === 'k') return { t: 'O rei não pode ser capturado', s: `Procure outra peça ${cor}.`, set: [] };
  const at = c.moves({ verbose: true }).filter(m => m.to === s), A = art(p.type), nome = `${A} ${PIECE[p.type]} de ${s}`;
  if (!at.length) return { erro: 1, t: 'Essa não', s: `Nenhuma peça sua consegue capturar ${nome}.`, set: [] };
  const r = new Chess(at[0].after).moves({ verbose: true }).find(m => m.to === s);
  return { erro: 1, t: 'Essa não', s: r ? `Se você capturar ${nome}, ${art(r.piece)} ${PIECE[r.piece]} de ${r.from} captura de volta.` : 'Ela está defendida.', set: r ? [r.from + s] : [] };
}
function jogaPasseio(bd, P, limite, conta, fim) {
  let s = P.s, a = [...P.alvos], n = 0; const lado = (f, t) => f.replace(t === 'w' ? / b / : / w /, ` ${t} `).replace(/ \S+ \S+ \d+ \d+$/, ' - - 0 1');
  const mostra = (last, fen) => bd.set({ fen, last, flip: false, arrows: [], marks: {}, selos: {}, onSquare: null, pre: null, onMove: n < limite && a.length ? m => {
    n++; const resto = a.filter(x => x !== m.to), g = guarda(m.to, resto), pos = lado(m.after, 'w');
    if (g) { // parou na mira de um peão: mostra a captura e devolve a peça
      conta(n, a.length, `O peão de ${g} captura na diagonal e pegaria ${P.t === 'n' || P.t === 'b' ? 'o seu' : 'a sua'} ${PIECE[P.t]} em ${m.to}. Procure uma casa segura.`);
      bd.set({ fen: pos, last: [m.from, m.to], arrows: [[g, m.to]], onMove: null }); const c = new Chess(pos, { skipValidation: true }); c.remove(g); c.remove(m.to); c.put({ type: 'p', color: 'b' }, m.to);
      setTimeout(() => vivo() && bd.set({ fen: c.fen(), last: [g, m.to], arrows: [] }), 750);
      return void setTimeout(() => { if (!vivo()) return; if (n >= limite) return fim(false, n); mostra(null, fen); }, 1900);
    }
    s = m.to; a = resto; conta(n, a.length, ''); mostra([m.from, m.to], pos); if (!a.length || n >= limite) setTimeout(() => fim(!a.length, n), 260);
  } : null }); const vivo = () => document.contains(bd.el); mostra(null, P.fen);
}

// ---------- treinos novos ----------
const LIM_CORRIDA = [['1 minuto', 60, 600], ['3 minutos', 180, 600], ['5 minutos', 300, 600], ['Sem relógio, três erros', 0, 700], ['Começa difícil', 180, 1400]];
function tCorrida() {
  drill('Corrida de problemas', 'Resolva o máximo que conseguir. Eles vão ficando mais difíceis, e o terceiro erro encerra.'); let morto = false, tm = null; cleanup = () => { morto = true; clearInterval(tm); }; const bd = new Board($('#b'), { promo: true }), side = $('#side'), g = grauDe('corrida'), [nome, seg, r0] = LIM_CORRIDA[g - 1], rec = () => store.get('corrida', {})[g] || 0;
  grauSel('corrida', LIM_CORRIDA.map(x => x[0]), tCorrida); let n = 0, erros = 0, r = r0, t1 = 0, hist = [];
  const placar = () => side.innerHTML = `<div class="crd"><span class="big" id="cn2">${n}</span><div><b id="ct2">${seg ? '' : 'Sem relógio'}</b><span class="xs">${[0, 1, 2].map(i => `<i class="${i < erros ? 'on' : ''}">${I('<path d="M7 7l10 10M17 7L7 17"/>')}</i>`).join('')}</span></div></div><p id="cq2" aria-live="polite"></p><div class="hst">${hist.map(x => `<i class="${x ? 'v' : 'f'}"></i>`).join('')}</div>${seg ? '' : '<button class="btn o" id="cpa" style="justify-self:start">Encerrar</button>'}`, hora2 = () => { const s = Math.max(0, Math.ceil((t1 - Date.now()) / 1000)); if ($('#ct2') && seg) $('#ct2').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); return s; };
  const fim = () => { if (morto) return; morto = true; clearInterval(tm); bd.set({ onMove: null }); logTrain(); const a = rec(), novo = n > a; if (novo) { store.set('corrida', { ...store.get('corrida', {}), [g]: n }); som('vitoria'); } else som('empate'); side.innerHTML = `<span class="big">${n}</span><h2>${novo ? 'Novo recorde!' : 'resolvidos'}</h2><p>${novo ? (a ? `O anterior era ${a}.` : 'O primeiro de muitos.') : `Seu recorde neste grau: ${a}.`}</p><div class="row"><button class="btn" id="ag">Correr de novo</button>${n >= 12 ? sobeGrau('corrida') : ''}</div>`; $('#ag').onclick = tCorrida; };
  const prox = () => { if (morto) return; const p = sorteia('mix', r), c = new Chess(p.fen), eu = c.turn(); let i = 0; viu(p.id); placar(); hora2(); $('#cq2').innerHTML = `<b>${eu === 'w' ? 'Brancas' : 'Pretas'} jogam.</b> Nível ${p.r}`; if (!seg) $('#cpa').onclick = fim; bd.o.mudo = true; bd.set({ fen: fenAntes(p), flip: eu === 'b', last: null, selos: {}, onMove: null }); bd.o.mudo = false;
    const vez = last => bd.set({ fen: c.fen(), last, selos: {}, onMove: m => { const ok = m.lan === p.sol[i] || m.san.endsWith('#'); bd.set({ fen: m.after, last: [m.from, m.to], onMove: null, selos: { [m.to]: ok ? 'ok' : 'no' } }); if (!ok) { erros++; hist.push(0); som('errado'); placar(); if (erros > 2) return setTimeout(fim, 700); return setTimeout(prox, 650); } c.move(uci(m.lan)); i++; if (i >= p.sol.length || c.isGameOver()) { n++; hist.push(1); r += 28; som('certo'); placar(); return setTimeout(prox, 380); } setTimeout(() => { if (morto) return; const x = c.move(uci(p.sol[i++])); vez([x.from, x.to]); }, 260); } }); setTimeout(() => !morto && vez([p.last.slice(0, 2), p.last.slice(2, 4)]), 280); };
  side.innerHTML = `${note('', nome, 'Olhe primeiro xeques, depois capturas, depois ameaças.')}<button class="btn" id="go" style="justify-self:start">Começar</button>${rec() ? `<p class="soft">Seu recorde neste grau: ${rec()}.</p>` : ''}`; $('#go').onclick = () => { som('comeco'); t1 = Date.now() + seg * 1000; if (seg) tm = setInterval(() => { if (!hora2()) fim(); }, 250); prox(); };
}
function tPasseio() {
  drill('Passeio das peças', 'Capture todos os peões com o menor número de lances. Não pare em uma casa que um peão ataca: ele captura na diagonal.'); let morto = false, k = 0, ok = 0; cleanup = () => morto = true; const g = grauDe('passeio'), bd = new Board($('#b')), side = $('#side'), N = [2, 3, 4, 5, 6][g - 1], T = [['r', 'b'], ['r', 'b', 'q'], ['n', 'r', 'b'], ['n', 'q'], ['n']][g - 1]; grauSel('passeio', ['Dois peões', 'Três peões', 'Quatro, com cavalo', 'Cinco peões', 'Seis, só cavalo'], tPasseio);
  const prox = () => { if (k >= 5) { som(ok > 2 ? 'vitoria' : 'empate'); logTrain(); bd.set({ onMove: null }); side.innerHTML = `<span class="big">${ok} de 5</span><h2>pelo caminho mais curto</h2><div class="row"><button class="btn o" id="ag">Mais uma rodada</button>${ok > 3 ? sobeGrau('passeio') : ''}</div>`; $('#ag').onclick = tPasseio; return; }
    const P = criaPasseio(T[Math.floor(Math.random() * T.length)], N), vai = () => { side.innerHTML = `<p class="soft">Passeio ${k + 1} de 5</p><h2>${cap(PIECE[P.t])}: ${P.m} lances</h2><p>Dá para capturar todos em ${P.m}. O limite é ${folga(P.m)}.</p><p>Lances feitos: <b id="pn">0</b>. Peões que faltam: <b id="pf">${P.alvos.length}</b>.</p><p class="pav" id="pav" aria-live="polite"></p>`; jogaPasseio(bd, P, folga(P.m), (n, f, av) => { $('#pn').textContent = n; $('#pf').textContent = f; $('#pav').textContent = av; if (av) som('errado'); }, (bom, n) => { if (morto) return; const cheio = bom && n === P.m; if (cheio) ok++; side.innerHTML = `<p class="soft">Passeio ${k + 1} de 5</p>${note(bom ? 'ok' : 'no', cheio ? 'O caminho mais curto!' : bom ? `Conseguiu em ${n}` : 'Passou do limite', cheio ? '' : `O mais curto tem ${P.m} lances.`)}<div class="row">${cheio ? '' : '<button class="btn o" id="re">Tentar de novo</button>'}<button class="btn" id="go">Continuar</button></div>`; if (!cheio) $('#re').onclick = vai; $('#go').onclick = () => { k++; prox(); }; }); }; vai(); }; prox();
}
