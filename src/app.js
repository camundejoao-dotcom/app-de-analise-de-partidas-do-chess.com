{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = $('#app'), cap = s => s[0].toUpperCase() + s.slice(1), ic = (p, c = '') => `<i class="p-${p} ${c}" aria-hidden="true"></i>`;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('lal-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('lal-' + k, JSON.stringify(v)); } catch {} } };
// Endereço do servidor de partidas; quando o próprio servidor entrega a página, é ele mesmo.
const SRV = SERVIDOR || (/\.workers\.dev$/.test(location.hostname) ? location.origin : ''), COD = (location.pathname.match(/^\/j\/([a-z0-9]{6})$/i) || location.search.match(/^\?j=([a-z0-9]{6})$/i) || [])[1];
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const CLS = { rapid: 'Rápidas', blitz: 'Blitz', bullet: 'Bullet', daily: 'Diárias' };

// ---------- cache local ----------
const db = new Promise(ok => { try { const r = indexedDB.open('lance-a-lance', 1); r.onupgradeneeded = () => { r.result.createObjectStore('an'); r.result.createObjectStore('mes'); }; r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ok(null); } catch { ok(null); } });
const idb = async (s, mode, f) => { const d = await db; if (!d) return; return new Promise(ok => { try { const q = f(d.transaction(s, mode).objectStore(s)); q.onsuccess = () => ok(q.result); q.onerror = () => ok(); } catch { ok(); } }); };

// ---------- motor ----------
let pool = null, poolErr = false;
function engines() {
  if (pool) return pool;
  const src = `const B=${JSON.stringify($('#sfwasm').textContent)};self.fetch=async()=>new Response(Uint8Array.from(atob(B),c=>c.charCodeAt(0)),{headers:{'Content-Type':'application/wasm'}});\n` + $('#sfjs').textContent.replace(/<\\\/script/g, '</script');
  const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })), n = Math.max(1, Math.min(4, Math.floor((navigator.hardwareConcurrency || 2) / 2)));
  pool = Array.from({ length: n }, () => { const w = new Worker(url), e = uciEngine(s => w.postMessage(s)); w.onmessage = m => typeof m.data === 'string' && e.line(m.data); w.onerror = () => { if (!poolErr) { poolErr = true; S.run && (S.run.err = 1); paintRun(); } }; return e; });
  return pool;
}
const evalFast = (fen, nodes = 150000) => { const p = engines(); return p.reduce((a, b) => b.load < a.load ? b : a).go(fen, 'nodes ' + nodes, null, true); };

// avaliação guardada: serve para adiantar a análise de uma partida enquanto ela acontece
const AV = new Map(), avalia = (fen, ja = true) => { if (!AV.has(fen)) { if (AV.size > 900) AV.clear(); const p = engines(); AV.set(fen, p.reduce((a, b) => b.load < a.load ? b : a).go(fen, 'nodes 40000', null, ja)); } return AV.get(fen); };
const adianta = fen => { try { avalia(fen, false); } catch {} };

// ---------- estado ----------
const S = { user: null, demo: false, all: [], an: new Map(), cls: 'all', per: 'all', run: null, view: 'inicio' };
let games = [], byId = new Map(), st, sm, dg;
function compute() {
  const lim = { all: 0, y: 365, q: 90 }[S.per] * 864e5, last = S.all.length ? S.all[S.all.length - 1].t : 0;
  games = S.all.filter(g => (S.cls === 'all' || g.cls === S.cls) && (!lim || g.t > last - lim));
  byId = new Map(S.all.map(g => [g.id, g])); st = stats(games);
  const ids = games.filter(g => S.an.has(g.id)); sm = summary(ids.map(g => S.an.get(g.id)), byId); dg = diagnose(st, sm);
}
async function begin(user, json, demo, part) {
  S.part = part || null;  S.user = user; S.demo = !!demo; S.cls = S.per = 'all'; S.run = null;
  const seen = new Set(); S.all = json.map(j => readGame(j, user)).filter(g => g && !seen.has(g.id) && seen.add(g.id)).sort((a, b) => a.t - b.t);
  if (!S.all.length) throw Error('vazio');
  S.an = new Map();
  if (demo) for (const [k, v] of Object.entries(demo.an)) S.an.set(k, v);
  else { store.set('user', user); await Promise.all(S.all.slice(-400).map(async g => { const a = await idb('an', 'readonly', o => o.get(g.id)); if (a) S.an.set(g.id, a); })); }
  compute(); S.msg = null; const q = S.quer || 'resumo'; if (S.view === 'analise') { S.quer = null; if (location.hash === '#' + q) route(); else location.hash = q; } else if (S.view === 'treino' && $('#sem')) route(); else if ($('#ini')) pintaCasa();
  if (!demo && S.an.size < 15) analyse(20);
}

// ---------- Chess.com ----------
const API = 'https://api.chess.com/pub/player/';
async function getJson(u) {
  for (let i = 0; ; i++) {
    let r; try { r = await fetch(u); } catch { if (i < 1) { await new Promise(r => setTimeout(r, 800)); continue; } throw Error('rede'); }
    if (r.ok) return r.json(); if (r.status === 404 || r.status === 410) throw Error('404');
    if (i > 3 || (r.status === 403 && i)) throw Error('rede'); await new Promise(k => setTimeout(k, 1500 * (i + 1)));
  }
}
let loadId = 0;
async function loadUser(name) {
  const my = ++loadId, u = name.trim().replace(/^.*\/member\//, '').replace(/^@/, '').replace(/[/?#].*$/, '').toLowerCase(); if (!u) return loadMsg('Digite seu nome de usuário do Chess.com.');
  if (!/^[\w-]+$/.test(u)) return loadMsg('O nome de usuário só tem letras, números, _ e -. Confira na sua página de perfil.');
  loadMsg('Procurando suas partidas', 0);
  try {
    const { archives } = await getJson(API + u + '/games/archives'); const out = []; let part = null;
    for (let i = archives.length - 1; i >= 0; i--) {
      const a = archives[i], [y, m] = a.split('/').slice(-2), key = u + y + m; if (my !== loadId) return;
      loadMsg(`Baixando ${new Date(+y, m - 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}. ${out.length.toLocaleString('pt-BR')} partidas até agora`, (archives.length - i) / archives.length);
      let g = i < archives.length - 1 ? await idb('mes', 'readonly', o => o.get(key)) : null;
      if (!g) { let j; try { j = await getJson(a); } catch (e) { if (!out.length) throw e; part = new Date(+y, m, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }); break; } g = j.games.filter(x => x.pgn).map(x => ({ url: x.url, pgn: x.pgn, eco: x.eco, rules: x.rules, end_time: x.end_time, time_class: x.time_class, white: { username: x.white.username, rating: x.white.rating, result: x.white.result }, black: { username: x.black.username, rating: x.black.rating, result: x.black.result } })); if (i < archives.length - 1) idb('mes', 'readwrite', o => o.put(g, key)); }
      out.push(...g);
    }
    if (my === loadId) await begin(u, out, null, part);
  } catch (e) {
    if (my !== loadId) return;
    if (e.message === '404') loadMsg(`O Chess.com não tem nenhum jogador chamado “${u}”. Confira se digitou igual ao seu perfil.`);
    else if (e.message === 'vazio') loadMsg('Encontrei o perfil, mas ele ainda não tem partidas de xadrez comum.');
    else { loadMsg('Não consegui falar com o Chess.com daqui. Tente de novo ou envie o arquivo das partidas logo abaixo.'); $('#imp') && ($('#imp').open = true); }
  }
}
function loadMsg(t, p) { S.msg = [t, p]; const e = $('#msg'); if (!e) return; e.innerHTML = `<p role="status">${h(t)}</p>${p == null ? '' : `<div class="meter"><i style="width:${Math.max(3, p * 100)}%"></i></div>`}`; }

// ---------- fila de análise ----------
async function analyse(n) {
  if (!S.user || (S.run && !S.run.done)) return; const todo = games.filter(g => !S.an.has(g.id) && g.plies >= 10).slice(-n).reverse(); if (!todo.length) return;
  const run = S.run = { n: todo.length, k: 0, f: 0, done: false }, who = S.all; paintRun(); let p; try { p = engines(); } catch { run.err = 1; return paintRun(); }
  await Promise.all(p.map(async e => { let g; while (S.all === who && !run.stop && (g = todo.shift())) {
    try { const a = await analyseGame(g, f => e.go(f, 'nodes 60000'), x => { run.f = x; paintRun(); }); if (S.all !== who) return; S.an.set(g.id, a); idb('an', 'readwrite', o => o.put(a, g.id)); } catch (err) { console.warn('partida ignorada', g.id, err); }
    run.k++; compute(); paintRun(); if (S.view === 'resumo' && !$('.board:focus-within')) renderReport();
  } }));
  run.done = true; compute(); if (S.all === who) { paintRun(); if (['resumo', 'plano', 'erros', 'partidas'].includes(S.view)) route(true); }
}
function paintRun() {
  const e = $('#run'); if (!e) return; const r = S.run, left = games.filter(g => !S.an.has(g.id) && g.plies >= 10).length;
  if (r && r.err) e.innerHTML = '<p>Este navegador não conseguiu iniciar o motor de análise. As estatísticas continuam valendo; para ver os erros lance a lance, abra no Chrome, Edge, Firefox ou Safari atualizado.</p>';
  else if (r && !r.done) e.innerHTML = `<div class="stackv" style="gap:8px"><p><b>Examinando suas partidas: ${r.k} de ${r.n}</b></p><div class="meter"><i style="width:${(r.k + Math.min(r.f, .9)) / r.n * 100}%"></i></div><p class="soft"><small>O relatório vai ficando mais preciso. Pode navegar enquanto isso.</small></p></div>`;
  else e.innerHTML = `<div class="row"><p style="flex:1 1 260px">${sm.n ? `Os erros vêm de <b>${plural(sm.n, 'partida examinada', 'partidas examinadas')}</b> lance a lance. As outras estatísticas usam todas as ${games.length.toLocaleString('pt-BR')}.` : 'Nenhuma partida examinada lance a lance neste filtro.'}${S.part ? ` O Chess.com interrompeu o envio: entraram só as partidas desde ${S.part}. <button class="txt" data-again>Buscar o restante</button>` : ''}</p>${left && !S.demo ? `<button class="btn o" data-an="20">Examinar mais ${Math.min(20, left)}</button>${left > 40 ? '<button class="btn o" data-an="100">Mais 100</button>' : ''}` : ''}</div>`;
}

// ---------- tabuleiro ----------
class Board {
  constructor(el, o = {}) {
    this.el = el; this.o = { fen: START, flip: false, marks: {}, arrows: [], ...o }; this.sel = null; el.classList.add('board');
    let down = null;
    el.addEventListener('pointerdown', e => { const b = e.target.closest('.sq'); if (!b || !this.live) return; const s = b.dataset.s; down = { s, x: e.clientX, y: e.clientY, was: this.sel, el: null }; if (this.o.onSquare) return;
      if (this.sel && this.can(this.sel, s)) return; if (this.mine(s)) { this.sel = s; this.draw(); down.el = $(`[data-s=${s}] i`, el); } });
    const mv = e => { if (!down || !down.el) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; if (down.mv || Math.hypot(dx, dy) > 6) { down.mv = 1; down.el.classList.add('drag'); down.el.parentNode.style.zIndex = 8; down.el.style.transform = `translate(${dx}px,${dy}px) scale(1.15)`; } };
    const up = e => { if (!down) return; const d = down; down = null; if (d.mv) { d.el.style.transform = ''; const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('.sq'); if (t && el.contains(t) && this.can(d.s, t.dataset.s)) { this.solto = t.dataset.s; this.go(d.s, t.dataset.s); } else this.draw(); } else this.tap(d.s, d.was); };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', () => { if (down) { down = null; this.sel = null; this.draw(); } });
    el.addEventListener('click', e => { if (e.detail === 0) { const b = e.target.closest('.sq'); if (b && this.live) this.tap(b.dataset.s, this.sel); } });
    this.set({});
  }
  get live() { return this.o.onMove || this.o.onSquare; }
  set(o) { Object.assign(this.o, o); this.ch = new Chess(this.o.fen, { skipValidation: true }); this.sel = null; this.lm = this.o.onMove ? this.ch.moves({ verbose: true }) : []; this.draw(); }
  mine(s) { return this.lm.some(m => m.from === s); } can(a, b) { return this.lm.some(m => m.from === a && m.to === b); }
  tap(s, was) { if (this.o.onSquare) return this.o.onSquare(s); if (was && this.can(was, s)) return this.go(was, s); this.sel = this.mine(s) && was !== s ? s : null; this.draw(); }
  // Desliza as peças que mudaram de casa, some com a capturada e toca o som do lance.
  anima(F, R) {
    const now = {}, was = this.was, key = F, solto = this.solto; for (const r of this.ch.board()) for (const p of r) if (p) now[p.square] = p.color + p.type; this.was = now; this.solto = null;
    if (!was || this.wasF !== key) return void (this.wasF = key); const came = Object.keys(now).filter(s => now[s] !== was[s]), gone = Object.keys(was).filter(s => now[s] !== was[s]); if (!came.length || came.length > 2 || gone.length > 4) return;
    const L = this.o.last, cap = Object.keys(was).length > Object.keys(now).length; if (!this.o.mudo) som(cap ? 'captura' : 'lance'); if (!this.o.mudo && this.ch.inCheck()) som('xeque'); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const w = this.el.clientWidth / 8; if (!w) return; const xy = s => [F.indexOf(s[0]) * w, R.indexOf(s[1]) * w];
    for (const s of came) {
      const from = L && L[1] === s && was[L[0]] ? L[0] : gone.find(g => was[g] === now[s]), i = $(`[data-s=${s}] i`, this.el); if (!i) continue;
      if (was[s] && was[s] !== now[s]) { const g = document.createElement('i'); g.className = 'p-' + was[s]; i.before(g); g.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.4) rotate(18deg)' }], { duration: 230, easing: 'ease-in' }).onfinish = () => g.remove(); }
      if (solto === s) i.animate([{ transform: 'scale(1.15)' }, { transform: 'none' }], { duration: 120, easing: 'ease-out' });
      else if (from) { const [a, b] = xy(from), [c, d] = xy(s), sq = i.parentNode; sq.style.zIndex = 6; i.animate([{ transform: `translate(${a - c}px,${b - d}px)` }, { transform: 'none' }], { duration: Math.min(260, 130 + Math.hypot(a - c, b - d) / w * 26), easing: 'cubic-bezier(.22,.8,.3,1)' }).onfinish = () => sq.style.zIndex = ''; }
    }
  }
  promove(a, b, l) {
    const d = document.createElement('div'); d.className = 'promo'; d.innerHTML = `<div role="dialog" aria-label="Escolha a peça">${['q', 'n', 'r', 'b'].map(t => `<button type="button" data-pr="${t}" aria-label="${PIECE[t]}">${ic(this.ch.turn() + t)}</button>`).join('')}</div>`;
    let novo = false; d.onpointerdown = e => { e.stopPropagation(); novo = true; }; // o toque que abriu a escolha também gera um clique: só vale o próximo
    d.onclick = e => { e.stopPropagation(); if (!novo && e.detail) return; const t = e.target.closest('[data-pr]'); d.remove(); if (t) { const m = l.find(x => x.promotion === t.dataset.pr); if (m && this.o.onMove) this.o.onMove(m); } else this.draw(); }; this.el.append(d);
  }
  go(a, b) { this.sel = null; const f = this.o.onMove, m = this.lm.find(m => m.from === a && m.to === b), l = this.lm.filter(m => m.from === a && m.to === b); if (l.length > 1 && this.o.promo) { this.draw(); return this.promove(a, b, l); } f(this.lm.find(x => x.from === a && x.to === b && x.promotion === 'q') || m); }
  draw() {
    const { flip, marks, arrows, last } = this.o, F = flip ? 'hgfedcba' : 'abcdefgh', R = flip ? '12345678' : '87654321', live = this.live, act = document.activeElement?.dataset?.s && this.el.contains(document.activeElement) ? document.activeElement.dataset.s : null;
    this.el.classList.toggle('still', !live); let x = '', chk = false; try { chk = this.ch.inCheck(); } catch {}
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const s = F[f] + R[r], p = this.ch.get(s), c = ['sq', (r + f) % 2 ? 'd' : '']; if (marks[s]) c.push(marks[s]); else if (chk && p && p.type === 'k' && p.color === this.ch.turn()) c.push('chk'); else if (s === this.sel) c.push('sel'); else if (last && last.includes(s)) c.push('last'); if (this.sel && this.can(this.sel, s)) c.push('can', p ? 'has' : '');
      const name = (p ? PIECE[p.type] + (p.color === 'w' ? ' branco' : ' preto') + ' em ' : '') + s;
      x += `<${live ? 'button type="button"' : 'div'} class="${c.join(' ')}" data-s="${s}" ${live ? `aria-label="${this.o.blind ? 'casa' : name}"` : ''}>${p ? ic(p.color + p.type) : ''}${this.o.nocoord ? '' : (r === 7 ? `<b class="f">${F[f]}</b>` : '') + (f === 0 ? `<b class="r">${R[r]}</b>` : '')}</${live ? 'button' : 'div'}>`; }
    const xy = s => [F.indexOf(s[0]) + .5, R.indexOf(s[1]) + .5];
    x += '<svg viewBox="0 0 8 8" aria-hidden="true">' + arrows.map(([u, col]) => { const [a, b] = xy(u.slice(0, 2)), [c, d] = xy(u.slice(2, 4)), L = Math.hypot(c - a, d - b) || 1, ux = (c - a) / L, uy = (d - b) / L, ex = c - ux * .42, ey = d - uy * .42; return `<g fill="${col}" stroke="${col}" opacity=".88"><path d="M${a + ux * .25} ${b + uy * .25}L${ex} ${ey}" stroke-width=".17"/><path stroke="none" d="M${c - ux * .08} ${d - uy * .08}L${ex - uy * .25} ${ey + ux * .25}L${ex + uy * .25} ${ey - ux * .25}Z"/></g>`; }).join('') + '</svg>';
    this.el.innerHTML = x; this.anima(F, R); if (act) $(`[data-s=${act}]`, this.el)?.focus();
  }
}
const RED = '#c9301a', GRN = '#0a7a56';

// ---------- telas ----------
const ABAS = [['inicio', 'Início', '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'], ...(SRV ? [['jogar', 'Jogar', '<path d="M12 3a3.500 3.500 0 0 1 2 6.400c.3 3.200 1.200 5.200 3 7.100H7c1.800-1.900 2.700-3.900 3-7.100A3.500 3.500 0 0 1 12 3zM6 20.500h12"/>'], ['grupos', 'Grupos', '<path d="M4 5h11v8H9l-3 3v-3H4zM18 9h2v8h-2v3l-3-3h-4"/>']] : []), ['treino', 'Treinar', '<path d="M12 4a8 8 0 1 0 8 8M12 8a4 4 0 1 0 4 4M12 12l7-7M16 5h3V2"/>'], ['analise', 'Análise', '<path d="M4 20h16M7 16v-4M12 16V6M17 16V9"/>']];
const SUB = [['resumo', 'Resumo'], ['aberturas', 'Aberturas'], ['erros', 'Erros'], ['partidas', 'Partidas'], ['plano', 'Plano']];
const abaDe = () => SUB.some(s => s[0] === S.view) ? 'analise' : S.view === 'problema' ? 'treino' : ['conta', 'nivel'].includes(S.view) ? 'inicio' : S.view === 'jogar' && /^#jogar-[gt]\d/.test(location.hash) ? 'grupos' : S.view;
let cleanup = null;
function shell(body) {
  document.body.className = document.body.className.replace(/\b(foco|entrada|v-\w+)\b/g, '').trim() + ` v-${S.view}${/class="play"/.test(body) ? ' foco' : ''}`;
  body = body.replace(/<section class="band">(?=(?:(?!<\/section>)[^])*class="play")/, '<section class="band pg">'); const aba = abaDe(), sub = SUB.some(s => s[0] === S.view), eu = typeof ON !== 'undefined' && SRV ? minhaConta() : null;
  app.innerHTML = `<header class="top"><a class="brand" href="#inicio">${ic('wn')}Lance a Lance</a><nav aria-label="Principal">${ABAS.map(([k, t, d]) => `<a href="#${k === 'analise' && S.user ? 'resumo' : k}" data-aba="${k}" ${k === aba ? 'aria-current="page"' : ''}>${I(d)}<span>${t}</span></a>`).join('')}</nav>${eu ? `<a class="eu2" href="#conta">${rosto(eu)}${h(eu.nome)}</a>` : ''}</header>${sub ? `<div class="sub"><div role="navigation" aria-label="Análise">${SUB.map(([k, t]) => `<a href="#${k}" ${k === S.view ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</div><button class="who" data-home>${S.demo ? 'Usar minhas partidas' : h(S.user) + ', trocar'}</button></div>` : ''}<main>${body}</main>${foot(sub)}`;
  pontinho(); const c = $('.sub [aria-current]'); if (c) c.parentNode.scrollLeft = c.offsetLeft - 90;
}
const foot = an => `<footer class="band soft"><p>Grátis. A análise roda no seu aparelho.${SRV ? ' A conta serve para jogar e conversar.' : ''} Usa os dados públicos do Chess.com, sem vínculo com o site. Motor Stockfish e peças de Colin M.L. Burnett, sob licença GPL.</p>${an ? `<p class="whof"><button class="who" data-home>${S.demo ? 'Usar minhas partidas' : 'Trocar usuário do Chess.com (' + h(S.user) + ')'}</button></p>` : ''}<p>Versão ${VERSION}</p></footer>`;
const WDL = [['w', 'w', 'vitória', 'vitórias'], ['d', 'e', 'empate', 'empates'], ['l', 'l', 'derrota', 'derrotas']];
// Os números ficam fora da barra: dentro dela, uma faixa estreita cortaria o texto.
const wdlBar = (a, s) => `<div><div class="wdl ${s ? 's' : ''}" role="img" aria-label="${WDL.map(([k, , x, y]) => plural(a[k], x, y)).join(', ')}">${WDL.map(([k, c]) => a[k] ? `<span class="${c}" style="flex:${a[k]} 0 0"></span>` : '').join('')}</div>${s ? '' : `<div class="wdlt" aria-hidden="true">${WDL.map(([k, c, x, y]) => a[k] ? `<span><i class="${c}"></i>${plural(a[k], x, y)}</span>` : '').join('')}</div>`}</div>`;
const bars = (a, max = Math.max(...a.map(x => x[1]), 1e-9), f = x => x) => `<div class="bars">${a.map(([t, v, sub, hot]) => `<div class="bar ${hot ? 'hot' : ''}"><span>${t}</span><b>${f(v)}${sub ? ` <span class="soft" style="font-weight:400">${sub}</span>` : ''}</b><div class="tr"><i style="width:${v / max * 100}%"></i></div></div>`).join('')}</div>`;

function porta() {
  const d = JSON.parse($('#demo').textContent), list = Object.values(d.an).flatMap(a => a.mist).filter(x => x.theme === 'solta' && x.r && x.r.cap && x.r.cap !== 'p' && x.loss > 30), ex = list[0], last = store.get('user', '') || ON.st?.eu.chess || '';
  shell(`<section class="band teal"><div class="hero"><div class="stackv" style="gap:20px"><h1>Veja por que você perde no xadrez e o que treinar primeiro</h1>
  <p>Digite seu nome de usuário do Chess.com. Eu leio todas as suas partidas e explico, sem termos difíceis, o que está custando vitórias.</p>
  <form id="f"><div class="ask"><input id="u" value="${h(last)}" placeholder="Seu nome no Chess.com" aria-label="Nome de usuário do Chess.com" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username"><button class="btn y">Analisar</button></div></form><div id="msg" class="stackv" style="gap:8px;max-width:500px"></div>
  <div class="row"><button class="btn o" id="ex">Ver um relatório de exemplo</button>${S.user && !S.demo ? `<a class="btn o" style="text-decoration:none" href="#resumo">Voltar ao relatório de ${h(S.user)}</a>` : ''}</div>
  <details id="imp"><summary>Prefere enviar um arquivo?</summary><div class="stackv"><p>No Chess.com, abra seu histórico de partidas, marque as que quiser e baixe em PGN. Escreva seu nome acima e escolha o arquivo.</p><label class="row"><input type="file" id="file" accept=".pgn,.txt" multiple></label></div></details></div>
  <div><div id="hb" style="margin-inline:auto"></div><p class="caption" id="hc" aria-live="polite"></p></div></div></section>
  <section class="band"><div class="three">${[['Um diagnóstico', 'Seus pontos fortes e fracos em ordem de importância, cada um com o número que o comprova.'], ['Seus erros no tabuleiro', 'O que você jogou, como o adversário podia punir e qual lance era melhor.'], ['Treino com as suas posições', 'Os exercícios saem das partidas que você jogou e voltam até você acertar.']].map(([a, b]) => `<div class="stackv" style="gap:6px"><h3>${a}</h3><p class="soft">${b}</p></div>`).join('')}</div></section>`); if (S.msg) loadMsg(...S.msg);
  const flip = ex.fen.split(' ')[1] === 'b', c = $('#hc'), b = new Board($('#hb'), { fen: ex.fen, flip, onMove: m => { const ok = m.from + m.to === ex.bu.slice(0, 4); b.set({ fen: m.after, last: [m.from, m.to], onMove: null, arrows: ok ? [] : m.from + m.to === ex.pu.slice(0, 4) ? [[ex.ru, RED]] : [] });
    c.innerHTML = `${ok ? '<b>É esse!</b> ' : m.from + m.to === ex.pu.slice(0, 4) ? '<b>Foi o erro da partida.</b> ' : '<b>O motor prefere outro.</b> '}${h(ok ? cap(say(ex.b)) + ' é o melhor lance aqui.' : cap(say(ex.b)) + ' era o melhor lance.')} <button class="txt" id="hr">Tentar de novo</button>`; $('#hr').onclick = home2; } });
  const intro = `<b>Experimente:</b> ${flip ? 'pretas' : 'brancas'} jogam. Qual lance você faria?`; const home2 = () => { b.o.onMove = mv; b.set({ fen: ex.fen, last: null, arrows: [] }); c.innerHTML = intro; }; const mv = b.o.onMove; c.innerHTML = intro;
  $('#f').onsubmit = e => { e.preventDefault(); loadUser($('#u').value); }; $('#ex').onclick = () => { loadId++; begin('exemplo', d.games, d); };
  $('#file').onchange = async e => { try { const u = $('#u').value.trim(); if (!u) { e.target.value = ''; return loadMsg('Escreva primeiro seu nome de usuário no campo acima, igual ao do arquivo.'); } const t = await Promise.all([...e.target.files].map(f => f.text())); await begin(u, t.flatMap(pgnToJson)); } catch { loadMsg('Não achei partidas com esse nome no arquivo. Confira se o nome está igual ao do Chess.com.'); } };
}

function filters() {
  const c = Object.keys(CLS).filter(k => S.all.some(g => g.cls === k)); const chip = (g, v, t) => `<button class="chip" data-${g}="${v}" aria-pressed="${S[g] === v}">${t}</button>`;
  return `<div class="row" style="gap:12px 28px">${c.length > 1 ? `<div class="chips" role="group" aria-label="Ritmo">${chip('cls', 'all', 'Todas')}${c.map(k => chip('cls', k, CLS[k])).join('')}</div>` : ''}<div class="chips" role="group" aria-label="Período">${chip('per', 'all', 'Todo o histórico')}${chip('per', 'y', '1 ano')}${chip('per', 'q', '3 meses')}</div></div>`;
}
const GO = { relogio: 'Treinar contra o relógio', solta: 'Treinar peças soltas', erros: 'Treinar com meus erros', finais: 'Treinar finais', abertura: 'Treinar aberturas' };
function renderReport() {
  const bad = dg.filter(x => !x.good).slice(0, 5), good = dg.filter(x => x.good).slice(0, 5), y = scrollY, li = x => `<li><h3>${h(x.t)}</h3><p>${h(x.d)}</p>${x.how ? `<p class="soft">${h(x.how)}</p><a class="txt" href="#treino-${x.go}">${GO[x.go]}</a>` : ''}</li>`;
  const g = st.all, P = ['Madrugada', 'Manhã', 'Tarde', 'Noite'], hot = st.lossHow[0] && Math.max(...st.lossHow.map(x => x[1]));
  shell(`<section class="band teal stackv" style="gap:26px"><div class="stackv"><h1>${h(bad[0] ? bad[0].t : games.length < 10 ? 'Jogue mais um pouco para um retrato fiel' : 'Nenhuma fraqueza se destaca por enquanto')}</h1><p>${h(bad[0] ? bad[0].d + ' ' + bad[0].how : 'Com mais partidas examinadas o diagnóstico fica mais claro.')}</p></div>
  ${bad[0] ? `<div class="row"><a class="btn y" style="text-decoration:none" href="#treino-${bad[0].go}">${GO[bad[0].go]}</a><a class="btn o" style="text-decoration:none" href="#plano">Ver meu plano da semana</a></div>` : ''}
  <div class="figs"><div><span class="num">${g.n.toLocaleString('pt-BR')}</span>partidas</div><div><span class="num">${pct(g.s)}</span>dos pontos</div>${sm.n ? `<div><span class="num">${Math.round(sm.acc)}</span>de precisão, até 100</div><div><span class="num">${sm.perGame.toFixed(1).replace('.', ',')}</span>erros graves por partida</div>` : ''}</div>${wdlBar(g)}
  ${S.demo ? '<p class="soft"><small>Exemplo com jogador e partidas inventados.</small></p>' : ''}</section>
  <section class="band pan" style="padding-block:20px"><div class="stackv">${filters()}<div id="run"></div></div></section>
  <section class="band"><div class="two"><div><h2 style="margin-bottom:18px">O que melhorar, em ordem</h2>${bad.length ? `<ul class="find">${bad.map(li).join('')}</ul>` : '<p class="soft">Nada grave apareceu neste filtro.</p>'}</div><div><h2 style="margin-bottom:18px">O que você faz bem</h2>${good.length ? `<ul class="find">${good.map(li).join('')}</ul>` : '<p class="soft">Ainda faltam partidas para afirmar um ponto forte.</p>'}</div></div></section>
  <section class="band pan"><div class="stackv"><h2>Sua pontuação ao longo do tempo</h2><div id="rl" class="chips"></div><svg class="chart" id="rc" role="img" aria-label="Evolução da pontuação"></svg><p id="rt" class="soft" aria-live="polite"></p></div></section>
  <section class="band"><div class="two"><div class="stackv"><h2>Como suas partidas terminam</h2><h3>Derrotas</h3>${bars(st.lossHow.map(([k, v]) => [cap(k), v, `(${pct(v / st.lost)})`, v === hot]))}<h3 style="margin-top:10px">Vitórias</h3>${bars(st.winHow.map(([k, v]) => [cap(k), v, `(${pct(v / g.w)})`]))}</div>
  <div class="stackv"><h2>Quando você rende mais</h2><h3>Por cor</h3>${bars([['Brancas', st.white.s, `em ${st.white.n}`], ['Pretas', st.black.s, `em ${st.black.n}`]], 1, pct)}<h3 style="margin-top:10px">Por horário</h3>${bars(st.parts.map((p, i) => [P[i], p.s, `em ${p.n}`]).filter((_, i) => st.parts[i].n), 1, pct)}<p class="soft"><small>Porcentagem dos pontos: vitória vale 1, empate vale meio.</small></p></div></div></section>
  ${sm.n ? `<section class="band butter"><div class="two"><div class="stackv"><h2>Precisão em cada fase</h2>${bars([['Abertura, 10 primeiros lances', sm.ph.o], ['Meio-jogo', sm.ph.m], ['Final, poucas peças no tabuleiro', sm.ph.e]].filter(x => x[1] != null), 100, Math.round)}<p class="soft"><small>Estimativa própria, de 0 a 100. Pode diferir da precisão mostrada no Chess.com.</small></p></div><div class="stackv"><h2>Seus erros graves por tipo</h2>${bars(sm.themes.filter(x => x[1]).map(([k, v]) => [THEMES[k][0], v]))}<a class="txt" href="#erros">Ver cada um no tabuleiro</a></div></div></section>` : ''}`);
  scrollTo(0, y); paintRun(); ratingChart();
}
let rcls = null, ro = null;
function ratingChart() {
  const by = group(games.filter(g => g.my), g => g.cls), ks = [...by.keys()].sort((a, b) => by.get(b).length - by.get(a).length), svg = $('#rc'); if (!ks.length) { svg.style.display = 'none'; $('#rt').textContent = 'Sem pontuação nessas partidas.'; return; }
  if (!ks.includes(rcls)) rcls = ks[0]; $('#rl').innerHTML = ks.length > 1 ? ks.map(k => `<button class="chip" data-rc="${k}" aria-pressed="${k === rcls}">${CLS[k] || k}</button>`).join('') : '';
  const full = by.get(rcls), step = Math.ceil(full.length / 400), a = full.filter((_, i) => i % step === 0 || i === full.length - 1), lo = Math.min(...a.map(g => g.my)), hi = Math.max(...a.map(g => g.my)), pad = Math.max(15, (hi - lo) * .12);
  const top = full.reduce((m, g) => g.my > m.my ? g : m), D = t => new Date(t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' }), base = `Agora: ${full[full.length - 1].my}. Seu recorde: ${top.my}, em ${D(top.t)}.`; $('#rt').textContent = base;
  const draw = (pick) => { const w = svg.clientWidth, H = 250; if (!w) return; const X = i => 46 + (w - 62) * (a.length > 1 ? i / (a.length - 1) : .5), Y = v => 14 + (H - 44) * (1 - (v - lo + pad) / (hi - lo + 2 * pad)), t = [lo, Math.round((lo + hi) / 2), hi].filter((v, i, z) => z.indexOf(v) === i && (i === 0 || Y(z[i - 1]) - Y(v) > 18)), path = a.map((g, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(g.my).toFixed(1)).join('');
    svg.innerHTML = t.map(v => `<path d="M46 ${Y(v)}H${w}" stroke="var(--line)"/><text x="0" y="${Y(v) + 4}">${v}</text>`).join('') + `<path d="${path}L${X(a.length - 1)} ${H - 28}L${X(0)} ${H - 28}Z" fill="var(--sqD)" opacity=".22"/><path d="${path}" fill="none" stroke="var(--link)" stroke-width="2.5" stroke-linejoin="round"/>` + (pick != null ? `<circle cx="${X(pick)}" cy="${Y(a[pick].my)}" r="6" fill="var(--butter)" stroke="var(--ink)" stroke-width="2"/>` : '') + `<text x="46" y="${H - 6}">${D(a[0].t)}</text><text x="${w}" y="${H - 6}" text-anchor="end">${D(a[a.length - 1].t)}</text>`;
    svg.onpointermove = svg.onpointerdown = e => { const i = Math.max(0, Math.min(a.length - 1, Math.round((e.clientX - svg.getBoundingClientRect().left - 46) / (w - 62) * (a.length - 1)))); draw(i); $('#rt').textContent = `${D(a[i].t)}: ${a[i].my}, contra ${a[i].opp} (${a[i].op}).`; }; svg.onpointerleave = () => { draw(); $('#rt').textContent = base; }; };
  ro?.disconnect(); ro = new ResizeObserver(() => draw()); ro.observe(svg);
}

function openings() {
  let me = 'w', path = [];
  const list = () => (me === 'w' ? st.openW : st.openB).filter((o, i) => i < 12);
  shell(`<section class="band teal"><div class="stackv"><h1>${h(headline())}</h1><p>Veja o que você joga de cada lado e clique nos lances para percorrer suas próprias partidas.</p></div></section>
  <section class="band"><div class="chips" role="group" aria-label="Cor" style="margin-bottom:24px"><button class="chip" data-me="w">De brancas</button><button class="chip" data-me="b">De pretas</button></div><div class="play"><div><div id="b"></div><div class="row" style="margin-top:14px"><button class="btn o" id="bk">Voltar um lance</button><button class="btn o" id="rs">Início</button></div></div><div class="stackv" id="side" aria-live="polite"></div></div></section>
  <section class="band pan"><h2 style="margin-bottom:18px" id="ot"></h2><div id="ol" class="stackv"></div></section>
  <section class="band butter"><div class="row" style="justify-content:space-between"><div class="stackv" style="gap:6px"><h2>Quer firmar uma abertura?</h2><p>Treine a sequência no tabuleiro, com o motivo de cada lance.</p></div><a class="btn" style="text-decoration:none" href="#treino-abertura">Treinar aberturas</a></div></section>`);
  function headline() { const a = st.openW[0], b = st.openB[0]; return a && b ? `De brancas, ${a.name}. De pretas, ${b.name}.` : 'Suas aberturas'; }
  const bd = new Board($('#b'), { onMove: m => { path.push(m.san); draw(); } });
  function draw() {
    const c = new Chess(); let last = null; for (const m of path) { const x = c.move(m); last = [x.from, x.to]; }
    const a = games.filter(g => g.me === me && path.every((m, i) => g.first[i] === m)), nx = [...group(a.filter(g => g.first[path.length]), g => g.first[path.length])].map(([m, z]) => [m, wdl(z)]).sort((x, y) => y[1].n - x[1].n).slice(0, 6), mine = c.turn() === me;
    bd.set({ fen: c.fen(), flip: me === 'b', last, arrows: nx.slice(0, 1).map(([m]) => { const x = new Chess(c.fen()).move(m); return [x.from + x.to, mine ? GRN : RED]; }) });
    $('#side').innerHTML = `<h2>${path.length ? path.map((m, i) => (i % 2 ? '' : i / 2 + 1 + '. ') + h(m)).join(' ') : 'Posição inicial'}</h2>${a.length ? `<p>Aconteceu em <b>${plural(a.length, 'partida sua', 'partidas suas')}</b>. Você fez ${pct(score(a))} dos pontos.</p>${wdlBar(wdl(a))}` : '<p>Você ainda não passou por esta posição. Volte um lance para continuar.</p>'}
    ${nx.length ? `<h3 style="margin-top:8px">${mine ? 'O que você costuma jogar' : 'O que jogam contra você'}</h3><div class="list">${nx.map(([m, w]) => `<button class="li" data-mv="${h(m)}"><span><b>${h(cap(say(new Chess(c.fen()).move(m))))}</b></span><span>${pct(w.n / a.length)} das vezes</span>${wdlBar(w, 1)}</button>`).join('')}</div><p class="soft"><small>A barra mostra vitórias, empates e derrotas depois do lance.</small></p>` : path.length >= 14 ? '<p class="soft">O mapa vai até o sétimo lance de cada lado.</p>' : ''}`;
    $('#ot').textContent = `Suas aberturas de ${me === 'w' ? 'brancas' : 'pretas'}`; $('#ol').innerHTML = list().map(o => `<div class="stackv" style="gap:6px"><div class="row" style="justify-content:space-between"><b>${h(o.name)}</b><span>${pct(o.s)} dos pontos em ${o.n}</span></div>${wdlBar(o)}</div>`).join('') || '<p>Nenhuma partida deste lado.</p>';
    $$('[data-me]').forEach(b => b.setAttribute('aria-pressed', b.dataset.me === me)); $('#bk').disabled = $('#rs').disabled = !path.length;
  }
  $('main').onclick = e => { const m = e.target.closest('[data-mv]'), c = e.target.closest('[data-me]'); if (m) { path.push(m.dataset.mv); draw(); } if (c) { me = c.dataset.me; path = []; draw(); } }; $('#bk').onclick = () => { path.pop(); draw(); }; $('#rs').onclick = () => { path = []; draw(); }; draw();
}

const none = t => `<section class="band teal"><div class="stackv"><h1>${t}</h1><p>${S.run && !S.run.done ? 'O motor está examinando suas partidas. Os primeiros resultados chegam em instantes.' : 'Ainda não há partidas examinadas neste filtro.'}</p><div id="run"></div></div></section>`;
function errors() {
  if (!sm.mist.length) { shell(none('Seus erros, no tabuleiro')); return paintRun(); }
  let th = 'all', cur = 0, show = 'you';
  const top = sm.themes[0], L = () => sm.mist.filter(x => th === 'all' || x.theme === th).sort((a, b) => b.loss - a.loss).slice(0, 80);
  shell(`<section class="band teal"><div class="stackv"><h1>${top[1] ? `Seu erro mais comum: ${THEMES[top[0]][0].toLowerCase()}` : 'Seus momentos decisivos'}</h1><p>${top[1] ? THEMES[top[0]][1] + ` Aconteceu ${plural(top[1], 'vez', 'vezes')} em ${plural(sm.n, 'partida', 'partidas')}.` : ''}</p></div></section>
  <section class="band"><div class="chips" style="margin-bottom:24px"><button class="chip" data-th="all">Todos (${sm.mist.length})</button>${Object.keys(THEMES).map(k => [k, sm.mist.filter(x => x.theme === k).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<button class="chip" data-th="${k}">${THEMES[k][0]} (${n})</button>`).join('')}</div>
  <div class="play"><div><div id="b"></div><div class="chips" style="margin-top:14px"><button class="chip" data-sh="you">O que você jogou</button><button class="chip" data-sh="best">O melhor lance</button><button class="chip" data-sh="pun">A punição</button></div></div><div class="stackv"><div id="d" class="stackv" aria-live="polite"></div><div class="row"><button class="btn o" id="pv">Anterior</button><button class="btn" id="nx">Próximo erro</button></div></div></div></section>
  <section class="band butter"><div class="row" style="justify-content:space-between"><div class="stackv" style="gap:6px"><h2>Agora sem ver a resposta</h2><p>As mesmas posições viram exercícios e voltam até você acertar.</p></div><a class="btn" style="text-decoration:none" href="#treino-erros">Treinar com meus erros</a></div></section>`);
  const bd = new Board($('#b'));
  function draw() {
    const l = L(), x = l[cur], g = byId.get(x.g), c = new Chess(x.fen), flip = g.me === 'b'; let last = null, ar = [], fen = x.fen;
    if (show === 'you') { ar = [[x.pu, RED]]; } if (show === 'best') { ar = [[x.bu, GRN]]; } if (show === 'pun') { const m = c.move(uci(x.pu)); fen = c.fen(); last = [m.from, m.to]; ar = x.ru ? [[x.ru, RED]] : []; }
    bd.set({ fen, flip, last, arrows: ar });
    $('#d').innerHTML = `<p class="soft">${cur + 1} de ${l.length}. Lance ${Math.floor(x.ply / 2) + 1}, contra ${h(g.opp)}, em ${new Date(g.t).toLocaleDateString('pt-BR')}</p><h2>${THEMES[x.theme][0]}</h2><p>Você jogou <b>${h(say(x.p))}</b>. ${h(explain(x))}</p>
    <div class="bars">${bars([['Sua chance de vencer antes', x.w0], ['Depois do lance', x.w1, '', 1]], 100, v => v + '%')}</div>${x.spent != null ? `<p class="soft">Você pensou ${plural(Math.round(x.spent), 'segundo', 'segundos')} neste lance.</p>` : ''}<div class="row"><a class="txt" href="#partidas" data-open="${h(x.g)}" data-ply="${x.ply}">Ver a partida inteira</a>${/^https:\/\/www\.chess\.com\//.test(g.url) ? `<a class="txt" href="${h(g.url)}" target="_blank" rel="noopener">Abrir no Chess.com</a>` : ''}</div>`;
    $$('[data-th]').forEach(b => b.setAttribute('aria-pressed', b.dataset.th === th)); $$('[data-sh]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sh === show)); $('#pv').disabled = !cur; $('#nx').disabled = cur >= l.length - 1;
  }
  $('main').onclick = e => { const t = e.target.closest('[data-th]'), s = e.target.closest('[data-sh]'), o = e.target.closest('[data-open]'); if (t) { th = t.dataset.th; cur = 0; show = 'you'; draw(); } if (s) { show = s.dataset.sh; draw(); } if (o) openGame = [o.dataset.open, +o.dataset.ply]; };
  $('#pv').onclick = () => { cur--; show = 'you'; draw(); }; $('#nx').onclick = () => { cur++; show = 'you'; draw(); }; draw();
}

let openGame = null, avulsa = null; // avulsa: partida jogada aqui, fora do histórico do Chess.com
function gamesView() {
  const so = avulsa, an = so ? so.an : S.an, l = so ? [so.g] : games.filter(g => S.an.has(g.id)).reverse(); avulsa = null; if (!l.length) { shell(none('Suas partidas, lance a lance')); return paintRun(); }
  let g = openGame && byId.get(openGame[0]) || l[0], ply = openGame ? openGame[1] : 0; openGame = null;
  shell(`<section class="band"><div class="stackv cab" style="margin-bottom:24px"><h1>Suas partidas, lance a lance</h1><p class="soft">Escolha uma partida. Os lances em vermelho foram os que mais custaram.</p></div>
  <div class="play"><div class="stackv"><div id="b"></div><svg class="chart" id="ev" style="height:110px;cursor:pointer" role="img" aria-label="Sua chance de vencer durante a partida"></svg><p class="soft"><small>Sua chance de vencer. Clique no gráfico para ir ao momento.</small></p><div class="row"><button class="btn o" id="pv">Anterior</button><button class="btn" id="nx">Próximo</button><button class="btn o" id="ne">Próximo erro</button></div></div><div class="stackv"><div id="d" class="note" aria-live="polite"></div><div class="moves" id="mv"></div><div class="list scrolly" id="gl">${l.slice(0, 200).map(x => `<button class="li" data-g="${h(x.id)}"><span><b>${h(x.opp)}</b> <span class="soft">${x.op || ''}</span></span><span class="res r${x.res === .5 ? 5 : x.res}">${x.res === 1 ? 'Vitória' : x.res ? 'Empate' : 'Derrota'}</span><span class="soft"><small>${h(x.open)}, de ${x.me === 'w' ? 'brancas' : 'pretas'}</small></span><span class="soft"><small>precisão ${Math.round(an.get(x.id).acc)}</small></span></button>`).join('')}</div></div></div></section>`);
  const bd = new Board($('#b')); let a, fens, lasts, mk;
  const load = () => { a = an.get(g.id); const c = new Chess(); fens = [c.fen()]; lasts = [null]; for (const s of a.san) { const m = c.move(s); fens.push(c.fen()); lasts.push([m.from, m.to]); } mk = new Map(a.mist.map(x => [x.ply, x]));
    $('#mv').innerHTML = a.san.map((s, i) => `${i % 2 ? '' : `<span>${i / 2 + 1}.</span>`}<button data-p="${i + 1}" class="${mk.has(i) ? 'm2' : ''}">${h(s)}</button>`).join(''); $$('[data-g]').forEach(b => b.setAttribute('aria-current', b.dataset.g === g.id)); draw(); };
  const draw = () => { const x = mk.get(ply), pr = mk.get(ply - 1); bd.set({ fen: fens[ply], last: lasts[ply], flip: g.me === 'b', arrows: x ? [[x.bu, GRN], [x.pu, RED]] : pr && pr.ru ? [[pr.ru, RED]] : [] });
    $('#d').innerHTML = x ? `<b>${THEMES[x.theme][0]}: sua vez de jogar</b><p>Você vai jogar ${h(say(x.p))} (vermelho). Era melhor ${h(say(x.b))} (verde).</p>` : pr ? `<p>${h(explain(pr))}</p>` : `<b>${ply ? `Lance ${Math.ceil(ply / 2)}, das ${ply % 2 ? 'brancas' : 'pretas'}` : 'Início da partida'}</b><p>Sua chance de vencer: ${a.W[ply]}%.</p>`;
    $$('[data-p]').forEach(b => b.setAttribute('aria-current', +b.dataset.p === ply)); const c = $('[data-p][aria-current=true]'); if (c) { const m = $('#mv'); m.scrollTo({ top: c.offsetTop - m.offsetTop - 70, left: c.offsetLeft - 120 }); } $('#pv').disabled = !ply; $('#nx').disabled = ply >= a.san.length; $('#ne').disabled = !a.mist.some(m => m.ply > ply); ev(); };
  const svg = $('#ev'), ev = () => { const w = svg.clientWidth, H = 110, n = a.W.length - 1; if (!w) return; const X = i => i / n * w, Y = v => 4 + (H - 8) * (1 - v / 100), p = a.W.map((v, i) => `L${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
    svg.innerHTML = `<rect width="${w}" height="${H}" rx="6" fill="var(--panel)"/><path d="M0 ${H}${p}L${w} ${H}Z" fill="var(--sqD)"/><path d="M0 ${H / 2}H${w}" stroke="var(--ink)" stroke-dasharray="3 5" opacity=".5"/>${a.mist.map(m => `<circle cx="${X(m.ply + 1)}" cy="${Y(a.W[m.ply + 1])}" r="5" fill="#e4472d" stroke="var(--bg)" stroke-width="1.5"/>`).join('')}<path d="M${X(ply)} 0V${H}" stroke="var(--ink)" stroke-width="2"/>`; };
  svg.onclick = e => { const r = svg.getBoundingClientRect(); ply = Math.round((e.clientX - r.left) / r.width * a.san.length); draw(); }; const ob = new ResizeObserver(() => a && ev()); ob.observe(svg);
  $('main').onclick = e => { const x = e.target.closest('[data-g]'), p = e.target.closest('[data-p]'); if (x) { g = l.find(y => y.id === x.dataset.g); ply = 0; load(); if (innerWidth < 821) scrollTo({ top: 0 }); } if (p) { ply = +p.dataset.p; draw(); } };
  const step = d => { ply = Math.max(0, Math.min(a.san.length, ply + d)); draw(); }; $('#pv').onclick = () => step(-1); $('#nx').onclick = () => step(1); $('#ne').onclick = () => { ply = a.mist.find(m => m.ply > ply).ply; draw(); };
  const key = e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }; addEventListener('keydown', key); cleanup = () => { removeEventListener('keydown', key); ob.disconnect(); }; load();
}

// ---------- treinos ----------
const srsKey = () => 'srs-' + S.user, DAYS = [0, 1, 3, 7, 16, 35], srs = () => store.get(srsKey(), {}), due = () => { const s = srs(), now = Date.now(); return sm.mist.filter(x => x.loss >= 18 && (!s[x.g + '/' + x.ply] || s[x.g + '/' + x.ply].d <= now)); };
const grade = (x, ok) => { const s = srs(), k = x.g + '/' + x.ply, b = ok ? Math.min(5, (s[k]?.b || 0) + 1) : 0; s[k] = { b, d: Date.now() + DAYS[b] * 864e5 }; store.set(srsKey(), s); logTrain(); };
const logTrain = () => { const d = store.get('dias', {}), k = new Date().toLocaleDateString('sv'); d[k] = (d[k] || 0) + 1; store.set('dias', d); };
const done7 = () => { const d = store.get('dias', {}); let n = 0; for (let i = 0; i < 7; i++) { const t = new Date(); t.setDate(t.getDate() - i); n += d[t.toLocaleDateString('sv')] || 0; } return n; };
const TR = [['erros', 'Meus erros', 'wq', () => !S.user ? 'As posições em que você errou, até acertar.' : due().length ? `${plural(due().length, 'posição', 'posições')} das suas partidas para resolver hoje.` : 'Tudo em dia. As próximas posições voltam nos próximos dias.'], ['solta', 'Peça solta', 'bn', () => 'Ache a peça que o adversário deixou de graça. É o hábito que mais evita derrotas.'],
  ['relogio', 'Contra o relógio', 'wr', () => { const n = Math.min(10, sm.mist.filter(x => x.loss >= 18).length); return n ? 'Decida bem em 20 segundos e veja onde seu tempo vai embora.' : 'Veja onde seu tempo vai embora durante a partida.'; }],
  ['taticas', 'Táticas', 'bq', () => 'Garfos, cravadas e mates do banco gratuito do Lichess.'], ['abertura', 'Aberturas', 'wb', () => 'Aprenda uma sequência com o motivo de cada lance.'], ['finais', 'Finais', 'br', () => 'Ganhe do computador com pouca peça no tabuleiro.'], ['casas', 'Nome das casas', 'wp', () => 'Encontre o máximo de casas em um minuto.'],
  ['evolucao', 'Minha evolução', 'wk', () => 'Mês a mês: pontos, precisão e derrotas no tempo.'], ['comparar', 'Comparar jogadores', 'bk', () => 'Você e um amigo, lado a lado.']];
const GRUPOS = [['Com as suas partidas', ['erros', 'relogio', 'solta']], ['Aprender', ['taticas', 'abertura', 'finais', 'casas']], ['Acompanhar', ['evolucao', 'comparar']]];
const tmenu = () => { const k = location.hash.split('-')[1] || ''; return `<div class="tmenu" role="navigation" aria-label="Treinos"><a href="#treino">Todos</a>${TR.map(([x, t, p]) => `<a href="#treino-${x}" ${x === k ? 'aria-current="page"' : ''}>${ic(p)}${t}</a>`).join('')}</div>`; };
function train() {
  const n = done7(); shell(`<section class="band"><div class="stackv" style="margin-bottom:26px"><h1>O que vamos treinar?</h1><p class="soft">${n ? `Você completou ${plural(n, 'exercício', 'exercícios')} nos últimos 7 dias.` : 'Dez minutos por dia rendem mais do que uma hora no domingo.'}</p></div>${SRV ? `<a class="pdc" href="#problema">${ic('wn')}<span><b>Problema do dia</b><small>${(ON.st?.dia || diaLocal()).feito ? 'Feito! Veja como a turma foi' : 'O mesmo para você e seus amigos'}</small></span></a>` : ''}${GRUPOS.map(([n, ks], j) => `<h2 class="gt">${n}</h2><div class="tr5 n${ks.length}">${ks.map((k, i) => { const [, t, p, f] = TR.find(x => x[0] === k); return `<a class="tcard c${[[0, 1, 2], [4, 3, 0, 2], [1, 4]][j][i]}" style="text-decoration:none;animation-delay:${(j * 3 + i) * 35}ms" href="#treino-${k}"><h2>${t}</h2><p>${f()}</p>${ic(p, 'art')}</a>`; }).join('')}</div>`).join('')}</section>`);
}
function drill(title, sub) { cleanup?.(); cleanup = null; shell(`<section class="band">${tmenu()}<div class="stackv cab" style="gap:6px;margin:20px 0 24px"><h1>${title}</h1><p class="soft">${sub}</p></div><div class="play"><div id="b"></div><div class="stackv" id="side"></div></div></section>`); const c = $('.tmenu [aria-current]'); if (c) c.parentNode.scrollLeft = c.offsetLeft - 60; scrollTo(0, 0); }
const note = (c, t, s = '') => (c && som(c === 'ok' ? 'certo' : 'errado'), `<div class="note ${c}" role="status"><b>${t}</b>${s ? `<p>${s}</p>` : ''}</div>`);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function tErros() {
  const q = shuffle(due()).slice(0, 10); drill('Meus erros', 'Posições em que você errou de verdade. Encontre um lance melhor.');
  if (!q.length) { $('.play').innerHTML = `<div class="stackv">${note('', sm.n ? 'Nada para revisar agora' : 'Ainda não há erros examinados', sm.n ? 'As posições que você acertou voltam em alguns dias, para fixar.' : 'Espere a análise terminar no Resumo e volte aqui.')}<a class="btn" style="text-decoration:none;justify-self:start" href="#treino-solta">Treinar peça solta</a></div>`; return; }
  let i = 0, ok = 0, tries, alive = true; cleanup = () => alive = false; const bd = new Board($('#b'), {}), side = $('#side');
  const next = () => { if (i >= q.length) { bd.set({ onMove: null }); side.innerHTML = `<span class="big">${ok} de ${q.length}</span><h2>${ok === q.length ? 'Todas de primeira' : 'Sessão concluída'}</h2><p>As que você errou continuam na fila. As outras voltam mais espaçadas.</p><div class="row"><a class="btn" style="text-decoration:none" href="#treino">Outro treino</a></div>`; return; }
    const x = q[i], g = byId.get(x.g); tries = 0; const ask = (n = '') => { bd.set({ fen: x.fen, flip: g.me === 'b', last: null, arrows: [], marks: {}, onMove: mv }); side.innerHTML = `<p class="soft">Posição ${i + 1} de ${q.length}, da partida contra ${h(g.opp)}</p><h2>Você joga de ${g.me === 'w' ? 'brancas' : 'pretas'}</h2>${n || note('', x.theme === 'mate' ? 'Cuidado com o seu rei' : x.theme === 'solta' ? 'Há uma ameaça contra você' : x.theme === 'naomate' ? 'Há um mate forçado' : x.theme === 'naoviu' ? 'Há material para ganhar' : 'Procure o lance mais ativo', 'Arraste a peça ou toque nela e depois na casa.')}<div class="row"><button class="btn o" id="hint">Dica</button><button class="btn o" id="sol">Ver resposta</button></div>`; $('#hint').onclick = () => { tries++; bd.set({ marks: { [x.b.from]: 'ok' } }); }; $('#sol').onclick = () => end(false); };
    const end = good => { grade(x, good); if (good) ok++; bd.set({ fen: x.fen, onMove: null, marks: {}, arrows: [[x.bu, GRN], [x.pu, RED]] }); side.innerHTML = `<p class="soft">Posição ${i + 1} de ${q.length}</p>${note('', cap(say(x.b)), h(`Na partida você jogou ${say(x.p)}. ${explain(x)}`))}<button class="btn" id="go" style="justify-self:start">Continuar</button>`; $('#go').onclick = () => { i++; next(); }; $('#go').focus({ preventScroll: true }); };
    const win = m => { grade(x, !tries); if (!tries) ok++; bd.set({ fen: m.after, last: [m.from, m.to], onMove: null, marks: {}, arrows: [] }); side.innerHTML = `<p class="soft">Posição ${i + 1} de ${q.length}</p>${note('ok', tries ? 'Agora sim' : 'Isso!', h(cap(say(m)) + ` resolve. Na partida você tinha jogado ${say(x.p)}.`))}<button class="btn" id="go" style="justify-self:start">Continuar</button>`; $('#go').onclick = () => { i++; next(); }; $('#go').focus({ preventScroll: true }); };
    const mv = async m => { const u = m.from + m.to; if (u === x.bu.slice(0, 4)) return win(m); let good = m.san.endsWith('#'), r = null; bd.set({ fen: m.after, last: [m.from, m.to], onMove: null, marks: {} });
      if (!good && u !== x.pu.slice(0, 4)) { side.querySelector('.note').innerHTML = '<b>Conferindo seu lance</b>'; try { r = await Promise.race([evalFast(m.after), new Promise(k => setTimeout(k, 12000, null))]); } catch {} if (!alive || q[i] !== x) return; good = !!r && 100 - winP(r) >= x.w0 - 6; }
      if (good) return win(m); tries++; const re = r && r.pv[0] ? mvInfo(m.after, r.pv[0]) : u === x.pu.slice(0, 4) ? x.r : null; if (tries >= 3) return end(false); ask(note('no', u === x.pu.slice(0, 4) ? 'Foi o lance que você jogou na partida' : 'Ainda não', re ? `O adversário responderia ${h(say(re))}. Tente outro.` : 'Tente outro.')); };
    ask(); }; next();
}

function tSolta() {
  drill('Peça solta', 'Só uma peça do adversário pode ser capturada de graça. Toque nela.');
  const pool = []; for (const g of shuffle(games).slice(0, 60)) { try { const c = new Chess(); c.loadPgn(g.pgn); for (const m of c.history({ verbose: true }).slice(10)) { const t = looseTarget(m.before); if (t) { pool.push([m.before, t]); if (Math.random() < .5) break; } } } catch {} if (pool.length >= 16) break; }
  if (!pool.length) { $('#side').innerHTML = note('', 'Suas partidas não têm posições para este treino', 'Mude o filtro no Resumo para incluir mais partidas.'); new Board($('#b')); return; }
  const q = shuffle(pool).slice(0, 10); let i = 0, ok = 0, miss; const bd = new Board($('#b')), side = $('#side');
  const next = () => { if (i >= q.length) { bd.set({ onSquare: null, marks: {}, arrows: [] }); side.innerHTML = `<span class="big">${ok} de ${q.length}</span><h2>de primeira</h2><p>Leve isso para a partida: a cada lance do adversário, procure a peça que ficou sem defesa.</p><button class="btn" id="ag" style="justify-self:start">Mais uma rodada</button>`; $('#ag').onclick = tSolta; return; }
    const [fen, t] = q[i], w = fen.split(' ')[1] === 'w'; miss = 0; const head = n => side.innerHTML = `<p class="soft">Posição ${i + 1} de ${q.length}</p><h2>Você joga de ${w ? 'brancas' : 'pretas'}</h2>${n}`;
    head(note('', 'Qual peça está de graça?', `Procure uma peça ${w ? 'preta' : 'branca'} atacada e sem defesa. Peões não contam.`));
    bd.set({ fen, flip: !w, marks: {}, arrows: [], last: null, onSquare: s => { const c = new Chess(fen), p = c.get(s);
      if (s === t) { const cs = c.moves({ verbose: true }).filter(m => m.to === t), m = cs.find(m => !new Chess(m.after).moves({ verbose: true }).some(x => x.to === t)) || cs[0]; if (!miss) ok++; logTrain(); bd.set({ marks: { [t]: 'ok' }, arrows: [[m.from + m.to, GRN]], onSquare: null }); head(note('ok', 'Isso!', h(cap(say(m)) + ' e ninguém recaptura.')) + '<button class="btn" id="go" style="justify-self:start">Continuar</button>'); $('#go').onclick = () => { i++; next(); }; $('#go').focus({ preventScroll: true }); }
      else { miss++; bd.set({ marks: { [s]: 'no', ...(miss > 2 ? { [t]: 'ok' } : {}) } }); head(note('no', !p ? 'Essa casa está vazia' : p.color === (w ? 'w' : 'b') ? 'Essa peça é sua' : p.type === 'p' ? 'Peões não contam aqui' : 'Essa está defendida ou fora de alcance', miss > 2 ? 'Marquei a certa em verde. Toque nela para continuar.' : 'Olhe de novo.')); } } }); }; next();
}

function tAbertura() {
  const pick = () => { const bw = st.black, bn = group(games.filter(g => g.me === 'b'), g => g.first[0]), top = [...bn].sort((a, b) => b[1].length - a[1].length)[0]; drill('Aberturas', 'Escolha uma e repita até os lances saírem naturalmente.');
    const has = n => [...st.openW, ...st.openB].filter(o => o.name === n).reduce((s, o) => s + o.n, 0);
    $('.play').outerHTML = `<div class="two">${[['w', 'Para jogar de brancas'], ['b', 'Para jogar de pretas']].map(([s, t]) => `<div><h2 style="margin-bottom:14px">${t}</h2><div class="list">${LINES.filter(l => l.s === s).map(l => `<button class="li" data-l="${l.id}"><h3>${l.name}</h3><span class="soft">${has(l.name) ? `você jogou ${has(l.name)}` : l.against ? 'contra ' + l.against : ''}</span><p class="soft" style="grid-column:1/-1">${l.idea}</p></button>`).join('')}</div></div>`).join('')}</div>`; $$('[data-l]').forEach(b => b.onclick = () => go(LINES.find(l => l.id === b.dataset.l))); };
  const go = (l, quiz = false) => { drill(l.name, l.idea); const mv = l.m.split(' '), bd = new Board($('#b'), { flip: l.s === 'b' }), side = $('#side'); let c = new Chess(), i = 0, miss = 0, tot = 0, msg = '', alive = true; cleanup = () => alive = false;
    const turn = () => (i % 2 === 0) === (l.s === 'w'), at = () => new Chess(c.fen()).move(mv[i]);
    const step = () => { if (!alive) return; const lh = c.history({ verbose: true }).pop(), last = lh && [lh.from, lh.to];
      if (i >= mv.length) { logTrain(); bd.set({ fen: c.fen(), last, arrows: [], onMove: null, marks: {} }); side.innerHTML = `${note('ok', quiz ? (tot ? `Completa, com ${plural(tot, 'tropeço', 'tropeços')}` : 'De cor, sem errar') : 'Sequência completa', msg)}<div class="row"><button class="btn" id="q">${quiz ? 'Repetir de memória' : 'Agora sem ajuda'}</button><button class="btn o" id="re">${quiz ? 'Recomeçar com ajuda' : 'Recomeçar'}</button><button class="btn o" id="ot">Outra abertura</button></div>`; $('#q').onclick = () => go(l, true); $('#re').onclick = () => go(l); $('#ot').onclick = pick; return; }
      if (!turn()) { bd.set({ fen: c.fen(), last, arrows: [], onMove: null, marks: {} }); setTimeout(() => { if (!alive) return; c.move(mv[i++]); step(); }, 550); if (!side.innerHTML) side.innerHTML = note('', 'O adversário começa'); return; }
      const m = at(); bd.set({ fen: c.fen(), last, marks: miss > 1 ? { [m.from]: 'ok' } : {}, arrows: quiz ? [] : [[m.from + m.to, GRN]], onMove: x => { if (x.san === m.san) { c.move(x.san); msg = l.why[Math.floor(i / 2)]; i++; miss = 0; step(); } else { miss++; tot++; bd.set({}); side.querySelector('.note').className = 'note no'; side.querySelector('.note').innerHTML = `<b>${h(cap(say(x)))} não é desta sequência</b><p>${miss > 1 ? 'Marquei a peça certa.' : 'Tente de novo.'}</p>`; if (miss > 1) bd.set({ marks: { [m.from]: 'ok' } }); } } });
      const k = Math.floor(i / 2); side.innerHTML = `<p class="soft">Lance ${k + 1} de ${l.why.length}</p>${note('', quiz ? 'Sua vez, de memória' : `Jogue ${say(m)}`, quiz ? (msg || 'Lembra do próximo?') : l.why[k])}<div class="row">${k ? '<button class="btn o" id="re">Recomeçar</button>' : ''}<button class="btn o" id="ot">Outra abertura</button></div>`; if (k) $('#re').onclick = () => go(l, quiz); $('#ot').onclick = pick; }; step(); }; pick();
}

const ENDS = [['Duas torres', '8/8/8/4k3/8/8/8/RR2K3 w - - 0 1', 'O mate em escada: o mais fácil de aprender.', ['Uma torre corta uma fileira, a outra dá xeque na seguinte.', 'As torres se revezam e empurram o rei até a borda.', 'Se o rei atacar uma torre, leve-a para o outro lado do tabuleiro.']], ['Rei e dama', '8/8/8/4k3/8/8/8/Q3K3 w - - 0 1', 'Acontece sempre que um peão vira dama.', ['Use a dama para diminuir o espaço do rei adversário.', 'Quando ele chegar à borda, traga seu rei.', 'Antes de cada lance confira se ele ainda tem para onde ir: sem casa e sem xeque é empate.']], ['Rei e torre', '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', 'Pede paciência: rei e torre trabalham juntos.', ['A torre prende o rei em um retângulo.', 'Seu rei se aproxima até ficar de frente para o dele.', 'De frente, o xeque da torre faz o rei recuar uma fileira.']], ['Rei e peão', '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', 'O final que mais decide partidas.', ['Leve o rei na frente do peão, não atrás.', 'Fique de frente para o rei dele e faça-o sair do caminho.', 'Só avance o peão quando o rei já controlar a casa de promoção.']]];
function tFinais() {
  const pick = () => { drill('Finais', 'Você sempre joga de brancas e a posição está ganha. O motor defende.'); const d = store.get('finais', {}); $('.play').outerHTML = `<div class="two">${ENDS.map((e, i) => `<div class="play" style="grid-template-columns:minmax(0,170px) minmax(0,1fr);gap:18px;align-items:center"><div id="e${i}"></div><div class="stackv" style="gap:8px;justify-items:start"><h2>${e[0]}</h2><p class="soft">${e[2]}</p><button class="btn" data-e="${i}">${d[i] ? `Jogar de novo` : 'Jogar'}</button>${d[i] ? `<small>Seu recorde: ${plural(d[i], 'lance', 'lances')}</small>` : ''}</div></div>`).join('')}</div>`; ENDS.forEach((e, i) => new Board($('#e' + i), { fen: e[1], nocoord: true })); $$('[data-e]').forEach(b => b.onclick = () => go(+b.dataset.e)); };
  const go = k => { const e = ENDS[k]; drill(e[0], e[2]); const bd = new Board($('#b')), side = $('#side'); let c = new Chess(e[1]), n = 0, alive = true, prev = [], tok = 0; cleanup = () => alive = false;
    const ui = t => { side.innerHTML = `${t}<h3>Como ganhar</h3><ul class="rules">${e[3].map(x => `<li>${x}</li>`).join('')}</ul><div class="row"><button class="btn o" id="hi">Mostrar um bom lance</button><button class="btn o" id="un" ${prev.length ? '' : 'disabled'}>Desfazer</button><button class="btn o" id="re" ${prev.length ? '' : 'disabled'}>Recomeçar</button><button class="btn o" id="ot">Outro final</button></div>`; $('#re').onclick = () => go(k); $('#ot').onclick = pick; $('#un').onclick = () => { tok++; const p = prev.pop(); c = new Chess(p); n--; mine(note('', 'Lance desfeito', 'Sua vez.')); }; $('#hi').onclick = async () => { const my = tok, r = await evalFast(c.fen(), 300000); if (alive && my === tok && r.pv[0] && c.turn() === 'w' && !c.isGameOver()) bd.set({ arrows: [[r.pv[0], GRN]] }); }; };
    const mine = t => { const l = c.history({ verbose: true }).pop(); bd.set({ fen: c.fen(), last: l && [l.from, l.to], arrows: [], onMove: mv }); ui(t); };
    const over = () => { bd.set({ fen: c.fen(), onMove: null, arrows: [] }); if (c.isCheckmate()) { logTrain(); const d = store.get('finais', {}); if (!d[k] || n < d[k]) d[k] = n; store.set('finais', d); ui(note('ok', `Xeque-mate em ${plural(n, 'lance', 'lances')}`, d[k] === n ? 'É o seu recorde.' : `Seu recorde é ${d[k]}.`)); } else ui(note('no', 'Empate', c.isStalemate() ? 'O rei ficou sem casa e sem xeque. Desfaça e deixe uma saída para ele.' : c.isInsufficientMaterial() ? 'Não sobrou peça para dar mate. Desfaça o último lance.' : 'A posição se repetiu ou passou do limite de lances. Desfaça e tente outro plano.')); };
    const mv = async m => { const my = ++tok; prev.push(c.fen()); c.move({ from: m.from, to: m.to, promotion: m.promotion }); n++; if (c.isGameOver()) return over(); bd.set({ fen: c.fen(), last: [m.from, m.to], onMove: null, arrows: [] }); ui(note('', 'O motor está pensando')); $('#un').disabled = true; let r = null; try { r = await Promise.race([evalFast(c.fen(), 60000), new Promise(x => setTimeout(x, 12000, null))]); } catch {} if (!alive || my !== tok) return; const u = r && r.pv[0] || c.moves({ verbose: true })[0].lan; const a = c.move(uci(u)); if (c.isGameOver()) return over(); mine(note('', 'Sua vez', `O rei adversário foi para ${a.to}.`)); };
    mine(note('', 'Sua vez', 'Dê xeque-mate.')); }; pick();
}

function tCasas() {
  drill('Nome das casas', 'Reconhecer “cavalo f3” na hora ajuda a entender qualquer aula. As letras são as colunas; os números, as fileiras.'); let t = null, end = 0, n = 0, bad = 0, tm = null, flip = false; const side = $('#side'), best = () => store.get('casas', 0), rnd = () => { let s; do s = 'abcdefgh'[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8)); while (s === t); return s; };
  const bd = new Board($('#b'), { fen: '8/8/8/8/8/8/8/8 w - - 0 1', nocoord: true, blind: true }); cleanup = () => clearInterval(tm);
  const idle = x => { side.innerHTML = `${x}<div class="row"><button class="btn" id="st">Começar</button><button class="btn o" id="fl">${flip ? 'Ver como brancas' : 'Ver como pretas'}</button></div>${best() ? `<p class="soft">Seu recorde: ${best()} casas.</p>` : ''}`; $('#fl').onclick = () => { flip = !flip; bd.set({ flip }); idle(x); }; $('#st').onclick = run; };
  const run = () => { n = bad = 0; t = rnd(); end = Date.now() + 60000; side.innerHTML = `<p class="soft">Toque na casa</p><span class="big" id="t" aria-live="assertive">${t}</span><p><b id="n">0</b> certas</p><div class="meter"><i id="k" style="width:100%"></i></div>`; bd.set({ marks: {}, onSquare: s => { if (s === t) { n++; bd.set({ marks: { [s]: 'ok' } }); t = rnd(); $('#t').textContent = t; $('#n').textContent = n; } else { bad++; bd.set({ marks: { [s]: 'no' } }); } } });
    tm = setInterval(() => { const r = end - Date.now(); if (r > 0) return void ($('#k').style.width = r / 600 + '%'); clearInterval(tm); bd.set({ onSquare: null, marks: {} }); const rec = n > best(); if (rec) store.set('casas', n); logTrain(); idle(`<span class="big">${n} casas</span><p>${rec ? 'Novo recorde. ' : ''}${bad ? `Você errou ${plural(bad, 'toque', 'toques')}.` : 'Nenhum toque errado.'}</p>`); }, 200); };
  idle(note('', 'Um minuto no relógio', 'Aparece o nome de uma casa e você toca nela. As letras da borda ficam escondidas.'));
}
const DR = { erros: tErros, solta: tSolta, abertura: tAbertura, finais: tFinais, casas: tCasas, relogio: tRelogio, taticas: tTaticas, evolucao: tEvolucao, comparar: tComparar };

// ---------- plano ----------
function plan() {
  const b = dg.filter(x => !x.good).slice(0, 3), g = b.map(x => x.go), a = g[0] || 'erros', c = g.find(x => x !== a) || (a === 'solta' ? 'erros' : 'solta'), d = g.find(x => x !== a && x !== c) || ['finais', 'abertura', 'erros'].find(x => x !== a && x !== c);
  const T = { erros: ['Meus erros', 'Uma sessão de 10 posições'], solta: ['Peça solta', 'Duas rodadas, sem pressa'], abertura: ['Aberturas', 'Uma sequência com ajuda e duas de memória'], finais: ['Finais', 'Vença um final três vezes'], relogio: ['Contra o relógio', 'Duas rodadas de 10 posições'], jogo: ['Jogar', 'Duas partidas de 10 minutos ou mais. Depois veja só os erros graves'], rev: ['Revisar a semana', 'Atualize o relatório e releia seu ponto fraco número 1'] };
  const W = [['Segunda', a], ['Terça', c], ['Quarta', 'jogo'], ['Quinta', a], ['Sexta', d], ['Sábado', 'jogo'], ['Domingo', 'rev']], now = new Date(), mon = new Date(now); mon.setDate(now.getDate() - (now.getDay() + 6) % 7); const key = 'plano-' + S.user + '-' + mon.toLocaleDateString('sv'), ck = store.get(key, {}), today = (now.getDay() + 6) % 7;
  shell(`<section class="band teal"><div class="stackv"><h1>Seu plano para esta semana</h1><p>${b.length ? 'Montado a partir dos seus pontos fracos: ' + h(b.map(x => x.t[0].toLowerCase() + x.t.slice(1)).join('; ')) + '.' : 'Um plano equilibrado, até o diagnóstico ficar mais claro.'} Reserve de 10 a 20 minutos por dia.</p><div class="meter"><i id="pm"></i></div><p id="pt"></p></div></section>
  <section class="band"><div class="days">${W.map(([n, k], i) => `<label class="day ${ck[i] ? 'done' : ''}"><input type="checkbox" id="day${i}" data-d="${i}" ${ck[i] ? 'checked' : ''}><span><b>${n}${i === today ? ', hoje' : ''}: ${T[k][0]}</b><br><span class="soft">${T[k][1]}</span></span>${DR[k] ? `<a class="btn ${i === today ? '' : 'o'}" style="text-decoration:none" href="#treino-${k}">Abrir</a>` : k === 'rev' ? '<a class="btn o" style="text-decoration:none" href="#resumo">Abrir</a>' : ''}</label>`).join('')}</div></section>
  <section class="band butter"><div class="two"><div class="stackv"><h2>Três regras para suas próximas partidas</h2><ol class="rules">${(b.length ? b.map(x => x.how) : ['Antes de soltar a peça, olhe o que o adversário pode capturar.', 'Faça o roque nos primeiros 10 lances.', 'Prefira partidas de 10 minutos ou mais.']).map(x => `<li>${h(x)}</li>`).join('')}</ol></div><div class="stackv"><h2>Antes de cada lance</h2><ol class="rules"><li>O que o último lance dele ameaça?</li><li>Há algum xeque ou captura bom para mim?</li><li>Se eu jogar isto, o que ele captura?</li></ol><p>Leva cinco segundos e evita a maior parte dos erros simples.</p></div></div></section>`);
  const p = () => { const n = Object.values(ck).filter(Boolean).length; $('#pm').style.width = n / 7 * 100 + '%'; $('#pt').textContent = `${n} de 7 dias feitos`; }; p();
  $$('[data-d]').forEach(x => x.onchange = () => { ck[x.dataset.d] = x.checked; store.set(key, ck); x.closest('.day').classList.toggle('done', x.checked); p(); });
}

