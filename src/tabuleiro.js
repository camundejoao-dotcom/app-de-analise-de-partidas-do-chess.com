// ---------- tabuleiro: arrastar, tocar, lance antecipado, setas com o botão direito e selos ----------
const LADO = (a, b) => [b.charCodeAt(0) - a.charCodeAt(0), b[1] - a[1]];
// Para onde a peça poderia ir se o adversário saísse do caminho (lance antecipado).
const alcanca = (t, c, a, b) => { const [x, y] = LADO(a, b), X = Math.abs(x), Y = Math.abs(y), f = c === 'w' ? 1 : -1; if (!X && !Y) return false; return { n: X * Y === 2, b: X === Y, r: !X || !Y, q: X === Y || !X || !Y, k: Math.max(X, Y) === 1 || (!Y && X === 2 && a === (c === 'w' ? 'e1' : 'e8')), p: (y === f && X < 2) || (!X && y === 2 * f && a[1] === (c === 'w' ? '2' : '7')) }[t]; };
const SELO = { ok: ['#26946f', '<path d="M6.500 12.500l3.700 3.700 7.500-8"/>'], no: ['#f0642a', '<path d="M8 8l8 8M16 8l-8 8"/>'], estrela: ['#26946f', '<path fill="#fff" stroke-width="1" d="M12 5.500l1.900 4.300 4.600.4-3.500 3.100 1.100 4.600L12 15.400l-4.100 2.500L9 13.300 5.500 10.200l4.600-.4z"/>'], coroa: ['#26946f', '<path fill="#fff" stroke-width="1.400" d="M6.500 16.500h11l1-7.500-3.700 2.800L12 7l-2.800 4.800L5.500 9z"/>'], caiu: ['#f0642a', '<path d="M9.500 7L8.500 17M15.500 7l-1 10M7 10.200h10.500M6.500 14H17"/>'], igual: ['#9a7880', '<path d="M7.500 10h9M7.500 14h9"/>'], '?': ['#e58f2a', '?'], '??': ['#f0642a', '??'], '?!': ['#e0b02c', '?!'] };
const selo = k => { const [c, d] = SELO[k]; return `<svg class="selo" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12.700" r="11" fill="#0003" stroke="none"/><circle cx="12" cy="12" r="11" fill="${c}" stroke="none"/>${d[0] === '<' ? d : `<text x="12" y="16.600">${d}</text>`}</svg>`; };
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
class Board {
  constructor(el, o = {}) {
    this.el = el; this.o = { fen: START, flip: false, marks: {}, arrows: [], ...o }; this.sel = null; this.pm = null; this.vai = []; this.nt = { s: {}, a: {} }; el.classList.add('board'); let dir = null;
    const casa = e => { const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('.sq'); return t && el.contains(t) ? t.dataset.s : null; };
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('pointerdown', e => {
      const b = e.target.closest('.sq'); if (!b) return; if (e.button === 2) { dir = b.dataset.s; if (this.pm) { this.pm = null; this.draw(); } return; } if (e.button) return;
      if (Object.keys(this.nt.s).length || Object.keys(this.nt.a).length) { this.nt = { s: {}, a: {} }; this.draw(); } if (!this.live) return;
      const s = b.dataset.s, d = this.arr = { s, x: e.clientX, y: e.clientY, was: this.sel, el: null }; if (this.o.onSquare) return; if (this.pm && !this.o.onMove) { this.pm = null; this.draw(); }
      if (this.sel && this.can(this.sel, s)) return; if (this.mine(s)) { this.sel = s; this.draw(); d.el = $(`[data-s=${s}] i`, el); } });
    const mv = e => { const d = this.arr; if (!d || !d.el) return; if (!d.mv && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return; d.mv = 1; d.px = e.clientX; d.py = e.clientY; this.segue(); const s = casa(e); if (s !== d.sob) { $('.sob', el)?.classList.remove('sob'); d.sob = s; if (s) $(`[data-s=${s}]`, el).classList.add('sob'); } };
    const up = e => {
      if (e.button === 2 && dir) { const a = dir, b = casa(e); dir = null; if (!b) return; if (a === b) this.nt.s[a] = !this.nt.s[a] || undefined; else this.nt.a[a + b] = !this.nt.a[a + b] || undefined; for (const k of ['s', 'a']) for (const i in this.nt[k]) if (!this.nt[k][i]) delete this.nt[k][i]; return this.draw(); }
      const d = this.arr; if (!d) return; this.arr = null; if (!d.mv) return this.tap(d.s, d.was); el.classList.remove('leva'); const t = casa(e), ok = t && this.can(d.s, t), q = $(`[data-s=${ok ? t : d.s}]`, el).getBoundingClientRect(), u = d.el.getBoundingClientRect(), dx = (u.left + u.width / 2 - q.left - q.width / 2) / q.width, dy = (u.top + u.height / 2 - q.top - q.height / 2) / q.height;
      if (ok) { this.solto = t; this.larga = [dx, dy]; this.go(d.s, t); this.larga = null; } else { if (t && t !== d.s) this.proibido(); const p = this.ch.get(d.s); if (p) this.parte(d.s, p.color + p.type, dx, dy, { solta: 1 }); this.draw(); } };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', () => { if (this.arr) { this.arr = null; this.sel = null; el.classList.remove('leva'); this.draw(); } });
    el.addEventListener('click', e => { if (e.detail === 0) { const b = e.target.closest('.sq'); if (b && this.live) this.tap(b.dataset.s, this.sel); } });
    this.set({});
  }
  segue() { const d = this.arr, r = d.el.parentNode.getBoundingClientRect(); this.el.classList.add('leva'); d.el.classList.add('drag'); d.el.parentNode.style.zIndex = 9; d.el.style.transform = `translate(${d.px - r.left - r.width / 2}px,${d.py - r.top - r.height / 2}px)`; }
  get live() { return this.o.onMove || this.o.onSquare || this.o.pre; }
  set(o) {
    const a = this.o, pr = a.onMove && $('.promo', this.el), igual = this.ch && (!o.fen || o.fen === a.fen) && (!('onMove' in o) || !o.onMove === !a.onMove) && (!('flip' in o) || o.flip === a.flip); Object.assign(this.o, o); if (igual && pr) return; // nada mudou no tabuleiro: não fecha a escolha da promoção
    this.ch = new Chess(this.o.fen, { skipValidation: true });
    // um aviso ou o lance do adversário não podem soltar a peça que a pessoa já escolheu
    if (!this.arr?.mv && !igual && !(this.sel && this.was?.[this.sel] && this.o.onMove && this.segura && (p => p && p.color + p.type === this.was[this.sel])(this.ch.get(this.sel)))) this.sel = null; this.segura = !!this.o.pre && !this.o.onMove; this.lm = this.o.onMove ? this.ch.moves({ verbose: true }) : []; if (!this.o.onMove && !this.o.pre) this.pm = null;
    const pm = this.pm; if (pm && this.o.onMove) { this.pm = null; const m = this.lm.find(m => m.from === pm[0] && m.to === pm[1] && (!m.promotion || m.promotion === 'q')); if (m) { this.ja = pm; this.draw(); setTimeout(() => { this.ja = null; if (!this.el.isConnected || !this.o.onMove || this.ch.fen() !== m.before) return; this.solto = m.to; this.o.onMove(m); }, 70); return; } }
    this.draw();
  }
  mine(s) { if (this.o.pre && !this.o.onMove) return this.ch.get(s)?.color === this.o.pre; return this.lm.some(m => m.from === s); }
  // No lance antecipado, peça própria nunca é destino: parecia que dava para comê-la.
  can(a, b) { if (this.o.pre && !this.o.onMove) { const p = this.ch.get(a); return !!p && p.color === this.o.pre && this.ch.get(b)?.color !== this.o.pre && alcanca(p.type, p.color, a, b); } return this.lm.some(m => m.from === a && m.to === b); }
  proibido() { if (!this.o.onMove) return; let x = false; try { x = this.ch.inCheck(); } catch {} if (!x) return; som('ilegal'); const k = this.ch.board().flat().find(p => p && p.type === 'k' && p.color === this.ch.turn()); setTimeout(() => $(`[data-s=${k.square}]`, this.el)?.classList.add('pisca')); }
  tap(s, was) { if (this.o.onSquare) return this.o.onSquare(s); if (was && this.can(was, s)) return this.go(was, s); if (was && was !== s && !this.mine(s)) this.proibido(); this.sel = this.mine(s) && was !== s ? s : null; this.draw(); }
  // Cada movimento fica em this.vai até terminar. O tabuleiro é refeito a cada mudança (relógio, resposta, toque), e sem isso a peça pularia para o fim no meio do caminho.
  parte(s, p, dx, dy, o = {}) { if (calmo()) return; const d = Math.hypot(dx, dy); if (d < .02) return; this.vai = this.vai.filter(v => v.s !== s); this.vai.push({ s, p, dx, dy, t0: performance.now(), ms: o.solta ? 130 + 25 * Math.min(d, 5) : 230 + 24 * Math.min(d, 6), ...o }); }
  toca() {
    const t = performance.now(); this.vai = this.vai.filter(v => { const p = this.ch.get(v.s); return t < v.t0 + v.ms && p && p.color + p.type === v.p; });
    for (const v of this.vai) {
      const i = $(`[data-s=${v.s}] i`, this.el); if (!i) continue; const sq = i.parentNode, anda = (e, k, o) => { const a = e.animate(k, { duration: v.ms, fill: 'backwards', ...o }); a.currentTime = t - v.t0; return a; }; sq.style.zIndex = v.solta ? 8 : 6;
      if (v.come) { const g = document.createElement('i'); g.className = 'p-' + v.come; i.before(g); anda(g, [{ opacity: 1, transform: 'none' }, { opacity: 1, transform: 'none', offset: v.solta ? 0 : .45 }, { opacity: 0, transform: 'scale(.72)' }], { fill: 'both' }); }
      anda(i, [{ transform: `translate(${v.dx * 100}%,${v.dy * 100}%)` }, { transform: 'none' }], { easing: v.solta ? 'cubic-bezier(.2,.8,.3,1)' : 'cubic-bezier(.3,.05,.15,1)' }).onfinish = () => { sq.style.zIndex = ''; };
      anda(i, v.solta ? [{ scale: 1.15 }, { scale: 1 }] : [{ scale: 1 }, { scale: 1.09, offset: .35 }, { scale: 1 }], { easing: 'ease-out' });
    }
  }
  anima(F, R) {
    const now = {}, was = this.was, key = F, solto = this.solto; for (const r of this.ch.board()) for (const p of r) if (p) now[p.square] = p.color + p.type; this.was = now; this.solto = null;
    if (!was || this.wasF !== key) { this.vai = []; return void (this.wasF = key); } const came = Object.keys(now).filter(s => now[s] !== was[s]), gone = Object.keys(was).filter(s => now[s] !== was[s]); if (!came.length || came.length > 6) return;
    const L = this.o.last, cap = Object.keys(was).length > Object.keys(now).length; if (!this.o.mudo) { let x = false; try { x = this.ch.inCheck(); } catch {} som(x ? 'xeque' : cap ? 'captura' : came.length === 2 && came.every(s => 'kr'.includes(now[s][1])) ? 'roque' : L && was[L[0]]?.[1] === 'p' && now[L[1]] && now[L[1]][1] !== 'p' ? 'promove' : 'lance'); } const usado = new Set(), larga = this.larga;
    for (const s of came) {
      const from = L && L[1] === s && was[L[0]] ? L[0] : gone.find(g => was[g] === now[s] && !usado.has(g)); if (!from) continue; usado.add(from); const come = was[s] && was[s] !== now[s] ? was[s] : null;
      if (solto === s) { if (larga) this.parte(s, now[s], larga[0], larga[1], { come, solta: 1 }); } else this.parte(s, now[s], F.indexOf(from[0]) - F.indexOf(s[0]), R.indexOf(from[1]) - R.indexOf(s[1]), { come });
    }
  }
  promove(a, b, l) {
    const d = document.createElement('div'), F = this.o.flip ? 'hgfedcba' : 'abcdefgh', cima = (b[1] === '8') !== this.o.flip; d.className = 'promo'; d.innerHTML = `<div role="dialog" aria-label="Escolha a peça" class="${cima ? '' : 'sob2'}" style="left:${F.indexOf(b[0]) * 12.5}%">${['q', 'n', 'r', 'b'].map(t => `<button type="button" data-pr="${t}" aria-label="${PIECE[t]}">${ic(this.ch.turn() + t)}</button>`).join('')}<button type="button" class="px" aria-label="Cancelar">${I('<path d="M7 7l10 10M17 7L7 17"/>')}</button></div>`;
    let novo = false; d.onpointerdown = e => { e.stopPropagation(); novo = true; }; // o toque que abriu a escolha também gera um clique: só vale o próximo
    d.onclick = e => { e.stopPropagation(); if (!novo && e.detail) return; const t = e.target.closest('[data-pr]'); d.remove(); if (t) { const m = l.find(x => x.promotion === t.dataset.pr); if (m && this.o.onMove) this.o.onMove(m); } else this.draw(); }; this.el.append(d);
  }
  go(a, b) {
    this.sel = null; if (this.o.pre && !this.o.onMove) { this.solto = null; this.pm = [a, b]; som('antes'); return this.draw(); }
    const f = this.o.onMove, m = this.lm.find(m => m.from === a && m.to === b), l = this.lm.filter(m => m.from === a && m.to === b); if (l.length > 1 && this.o.promo) { this.draw(); return this.promove(a, b, l); } f(this.lm.find(x => x.from === a && x.to === b && x.promotion === 'q') || m); }
  seta(u, col, F, R) {
    const xy = s => [F.indexOf(s[0]) + .5, R.indexOf(s[1]) + .5], [a, b] = xy(u.slice(0, 2)), [c, d] = xy(u.slice(2, 4)), X = Math.abs(c - a), Y = Math.abs(d - b), L = X * Y === 2, [m, n] = L ? (X > Y ? [c, b] : [a, d]) : [a, b], q = Math.hypot(c - m, d - n) || 1, ux = (c - m) / q, uy = (d - n) / q, ex = c - ux * .36, ey = d - uy * .36, q0 = L ? 2 : q, sx = L ? (m - a) / q0 : ux, sy = L ? (n - b) / q0 : uy;
    return `<g fill="${col}" stroke="${col}" opacity=".8"><path fill="none" stroke-linejoin="miter" d="M${a + sx * .36} ${b + sy * .36}${L ? `L${m} ${n}` : ''}L${ex} ${ey}" stroke-width=".2"/><path stroke="none" d="M${c} ${d}L${ex - uy * .26} ${ey + ux * .26}L${ex + uy * .26} ${ey - ux * .26}Z"/></g>`;
  }
  draw() {
    const { flip, marks, arrows, last, selos = {} } = this.o, F = flip ? 'hgfedcba' : 'abcdefgh', R = flip ? '12345678' : '87654321', live = this.live, pm = this.pm || this.ja, act = document.activeElement?.dataset?.s && this.el.contains(document.activeElement) ? document.activeElement.dataset.s : null;
    this.el.classList.toggle('still', !live); let x = '', chk = false; try { chk = this.ch.inCheck(); } catch {}
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const s = F[f] + R[r], p = pm && s === pm[0] ? null : this.ch.get(pm && s === pm[1] ? pm[0] : s), c = ['sq', (r + f) % 2 ? 'd' : '']; if (this.nt.s[s]) c.push('nota'); else if (marks[s]) c.push(marks[s]); else if (pm && pm.includes(s)) c.push('pre'); else if (s === this.sel) c.push('sel'); else if (chk && p && p.type === 'k' && p.color === this.ch.turn()) c.push('chk'); else if (last && last.includes(s)) c.push('last'); if (this.sel && this.can(this.sel, s)) c.push('can', p ? 'has' : ''); if (live && !this.o.onSquare && p && this.mine(s)) c.push('pg');
      const name = (p ? PIECE[p.type] + (p.color === 'w' ? ' branco' : ' preto') + ' em ' : '') + s;
      x += `<${live ? 'button type="button"' : 'div'} class="${c.join(' ')}" data-s="${s}" ${live ? `aria-label="${this.o.blind ? 'casa' : name}"` : ''}>${p && !this.o.cego ? ic(p.color + p.type) : ''}${this.o.nocoord ? '' : (r === 7 ? `<b class="f">${F[f]}</b>` : '') + (f === 0 ? `<b class="r">${R[r]}</b>` : '')}${selos[s] ? selo(selos[s]) : ''}</${live ? 'button' : 'div'}>`; }
    this.el.innerHTML = x + '<svg class="setas" viewBox="0 0 8 8" aria-hidden="true">' + arrows.map(([u, col]) => this.seta(u, col, F, R)).join('') + Object.keys(this.nt.a).map(u => this.seta(u, '#ffaa00', F, R)).join('') + '</svg>'; this.anima(F, R); this.toca();
    if (this.arr?.mv) { const d = this.arr, i = $(`[data-s=${d.s}] i`, this.el); if (i && this.mine(d.s)) { d.el = i; this.segue(); } else { this.arr = null; this.el.classList.remove('leva'); } } else if (this.arr?.el) this.arr.el = $(`[data-s=${this.arr.s}] i`, this.el);
    if (this.o.aoMarcar && !!this.pm !== this.marcou) { this.marcou = !!this.pm; this.o.aoMarcar(this.marcou); }
    if (act) $(`[data-s=${act}]`, this.el)?.focus();
  }
}
// Lance com o desenho da peça no lugar da letra em inglês: todo mundo entende.
const sanf = (san, brancas) => /^[KQRBN]/.test(san) ? ic((brancas ? 'w' : 'b') + san[0].toLowerCase(), 'fg') + `<span class="so">${PIECE[san[0].toLowerCase()]} </span>` + h(san.slice(1)) : h(san);
// Barra de vantagem ao lado do tabuleiro.
const barraV = (el, w, flip, txt) => { if (!el) return; el.classList.toggle('vira', !!flip); el.innerHTML ||= '<i></i><b></b>'; el.firstChild.style.height = Math.max(3, Math.min(97, w)) + '%'; const b = el.lastChild; b.textContent = txt; b.className = w >= 50 ? 'b' : 'p'; };
