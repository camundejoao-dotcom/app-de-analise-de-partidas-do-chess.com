// ---------- Oriun, o professor da jornada ----------
// Oriun (preto, cachecol vinho) ensina; Luna (preta, cachecol amarelo) conta as histórias; Chiquinho (laranja) comenta acerto e erro. Imagens em src/gatos.
const nomeGato = k => ({ luna: 'Luna', acerto: 'Chiquinho', erro: 'Chiquinho' })[k] || 'Oriun';
const gato = (k, cls = '') => `<i class="gt gt-${k} ${cls}" role="img" aria-label="${nomeGato(k)}"></i>`;
const UCI = s => ({ from: s.slice(0, 2), to: s.slice(2, 4), promotion: s[4] });
const emPartida = i => { const g = BT?.jor && !BT.res ? BT : store.get('jorbot', null); return !!g && g.jor - 1 === i && !g.res; };
// explicação da etapa; no fim, segue direto para os exercícios dela
function teoria(n) {
  const E = etapa(n), N = E.N, pgs = TEORIA[E.u][E.k], tit = E.t, tipo = `Nível ${E.u + 1}, etapa ${E.k + 1}`; let k = -1, morto = false, tl = [], c = null, flip = false, tropecos = 0;
  shell(`<section class="aula auo" id="aula"><div class="atop"><button class="mais" id="asai" aria-label="Sair">${I(IJ.x)}</button><div class="abar"><i></i></div><button class="txt" id="apl">Pular</button></div><div class="aco"><div class="abd"><div id="b"></div></div><div class="papel" id="papel" aria-live="polite"></div></div></section>`);
  document.body.classList.add('emjogo'); document.body.style.setProperty('--cj', N.cor);
  const fecha = () => { morto = true; tl.forEach(clearTimeout); document.body.classList.remove('emjogo'); }; cleanup = fecha; const bd = new Board($('#b'), { promo: true }), dep = (f, t) => tl.push(setTimeout(() => !morto && f(), t));
  $('#asai').onclick = () => location.hash = 'jornada'; const fim = () => { fecha(); cleanup = null; const p = jor(); p.li = { ...p.li, [n]: 1 }; jorSalva(p); jorSinc(); history.replaceState(null, '', '#jornada-' + n); aula(E); }; $('#apl').onclick = fim;
  const ult = () => { const m = c?.history({ verbose: true }).pop(); return m ? [m.from, m.to] : null; }, poe = o => bd.set({ fen: c.fen(), flip, last: ult(), marks: {}, selos: {}, arrows: [], onMove: null, onSquare: null, ...o });
  const fala = (g, t, s) => { const f = $('#afb'); f.className = `afb on ${g}`; f.innerHTML = `${gato(g === 'bem' ? 'acerto' : 'erro')}<p><small class="gn">Chiquinho</small><b>${t}</b> ${s}</p>`; if (!calmo()) f.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 200); f.scrollIntoView({ block: 'nearest', behavior: calmo() ? 'auto' : 'smooth' }); };
  const segue = (t = 'Continuar') => { const b = $('#aseg'); b.hidden = false; b.textContent = k === pgs.length - 1 ? E.tipo === 'chefe' ? 'Enfrentar o chefe' : E.tipo === 'bot' ? 'Jogar a partida' : 'Agora é com você' : t; b.onclick = () => vai(k + 1); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: calmo() ? 'auto' : 'smooth' }); };
  const LV = ['Isso.', 'Certo.', 'Boa.', 'É essa.'], NV = ['Ainda não.', 'Essa não.', 'Quase.'], certo = p => { som('certo'); fala('bem', LV[k % 4], p.ok); segue(); }, errado = (p, s) => { tropecos++; som('errado'); fala('mal', NV[tropecos % 3], s || p.no || 'Pense mais um pouco.'); };
  function pede(p) {
    if (p.q) { const o = shuffle([...p.q]); $('#aop').innerHTML = o.map((t, i) => `<button data-o="${i}">${h(t)}</button>`).join(''); $('#aop').onclick = e => { const b = e.target.closest('[data-o]'); if (!b || b.disabled) return; if (o[+b.dataset.o] === p.q[0]) { $$('#aop button').forEach(x => { x.disabled = true; x.classList.remove('e'); }); b.classList.add('c'); return certo(p); } $$('#aop .e').forEach(x => x.classList.remove('e')); b.classList.add('e'); errado(p, 'Tente outra resposta.'); }; }
    else if (p.s) { const falta = new Set(p.s.split(' ')), tot = falta.size, mk = {}; let er = 0; const arma = () => bd.set({ marks: { ...mk, ...(er > 2 ? Object.fromEntries([...falta].map(s => [s, 'nota'])) : {}) }, onSquare: falta.size ? s => { if (mk[s] === 'ok') return; if (falta.delete(s)) { mk[s] = 'ok'; delete mk.x; som('tic'); $('#acont').textContent = falta.size ? `${tot - falta.size} de ${tot}` : ''; if (!falta.size) certo(p); return arma(); } er++; for (const q in mk) if (mk[q] === 'no') delete mk[q]; mk[s] = 'no'; errado(p); arma(); } : null }); $('#acont').textContent = tot > 1 ? `0 de ${tot}` : 'Toque na casa'; arma(); }
    else if (p.j) { let er = 0; const ok = p.j.split('|'), vez = () => poe({ marks: er > 1 ? { [ok[0].slice(0, 2)]: 'ok' } : {}, arrows: er > 2 ? [[ok[0].slice(0, 4), GRN]] : [], onMove: m => { if (!ok.includes(m.lan)) { er++; bd.set({ fen: m.after, last: [m.from, m.to], selos: { [m.to]: 'no' }, marks: {}, arrows: [], onMove: null }); errado(p); return dep(vez, 650); } c.move(UCI(m.lan)); $('#acont').textContent = ''; poe({ selos: { [m.to]: 'ok' } }); if (!p.r) return certo(p); dep(() => { c.move(UCI(p.r)); poe(); certo(p); }, 520); } }); $('#acont').textContent = `${c.turn() === 'w' ? 'Brancas' : 'Pretas'} jogam`; vez(); }
    else segue();
  }
  function vai(i) {
    if (i >= pgs.length) return fim(); k = i; const p = pgs[i]; tl.forEach(clearTimeout); tl = []; $('.abar i').style.width = Math.max(5, (i + 1) / pgs.length * 100) + '%';
    if (p.f === 0) c = null; else if (p.f) { c = new Chess(p.f === 'ini' ? undefined : p.f, { skipValidation: true }); for (const u of (p.l || '').split(' ').filter(Boolean)) c.move(UCI(u)); flip = !!p.p; }
    const com = !!c; $('.aco').classList.toggle('semtab', !com); const pose = p.o || (p.j || p.s ? 'pata' : 'oriun');
    $('#papel').innerHTML = `${i ? '' : `<p class="atit">${tipo}<b>${h(tit)}</b></p>`}<div class="afala">${gato(pose, 'chega')}<div><small class="gn gn-${pose}">${nomeGato(pose)}</small><p>${p.t}</p><p class="acont ${p.v || p.s || p.j ? 'tem' : ''}" id="acont"></p></div></div><div class="aop" id="aop"></div><div class="afb" id="afb"></div><button class="btn" id="aseg" hidden></button>`; scrollTo(0, 0);
    if (!com) return pede(p); bd.was = null; const cs = p.c ? Object.fromEntries(p.c.split(' ').map(s => [s, 'nota'])) : {};
    const ls = (p.v || '').split(' ').filter(Boolean); const sa = (p.a || '').split(' ').filter(Boolean).map(u => [u, '#ffaa00']), dica = { marks: cs, arrows: sa }; poe(ls.length ? {} : dica); if (!ls.length) { const s0 = bd.o.marks; pede(p); if (p.c) bd.set({ marks: { ...cs, ...(p.j ? {} : s0) } }); return; }
    // o Oriun mostra os lances; um toque em "Pular" vai direto ao fim
    $('#acont').innerHTML = '<button class="txt" id="apula">Pular os lances</button>'; let q = 0; const acaba = () => { while (q < ls.length) c.move(UCI(ls[q++])); tl.forEach(clearTimeout); $('#acont').textContent = ''; poe(dica); pede(p); }, anda = () => { if (q >= ls.length) return acaba(); c.move(UCI(ls[q++])); poe(); dep(anda, 720); }; $('#apula').onclick = acaba; dep(anda, 600);
  }
  vai(0);
}
