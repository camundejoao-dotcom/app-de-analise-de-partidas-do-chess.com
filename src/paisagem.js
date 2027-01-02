// ---------- a jornada desenhada como um mapa antigo do Brasil ----------
// Cada nível é um lugar; as imagens de src/mapas trazem o terreno e as gravuras, e aqui entram o caminho, os números e os nomes.
const PG = (() => {
  const C = [['Mata Atlântica', -42.2, -20.4], ['Litoral', -39.3, -16.2], ['Chapada Diamantina', -41.4, -12.3], ['Caatinga', -39.4, -7.6], ['Lençóis Maranhenses', -43.1, -3.1], ['Manguezais', -47.6, -1.6], ['Amazônia', -61.3, -3.5], ['Pantanal', -57, -18.6], ['Cerrado', -49.3, -15.2], ['Mantiqueira', -46.6, -22.2], ['Serra Catarinense', -50.2, -27.4], ['Pampa', -54.6, -30.4]];
  const curva = Q => { let d = `M${Q[0].map(v => v.toFixed(1))}`; for (let i = 0; i < Q.length - 1; i++) { const a = Q[Math.max(0, i - 1)], b = Q[i], c = Q[i + 1], e = Q[Math.min(Q.length - 1, i + 2)], n = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(v => v.toFixed(1)); d += `C${n.join(' ')}`; } return d; };
  const traco = (Q, at) => `<path d="${curva(Q)}" class="rb"/><path d="${curva(Q)}" class="rt"/>${at > 1 ? `<path d="${curva(Q.slice(0, at))}" class="rf"/>` : ''}`;
  // um nível: as etapas sobem da base até o chefe
  const PG = (u, et, zero) => {
    const n = et.length, H = 204 + (n - 1) * 112, Q = et.map((_, i) => [i === n - 1 ? 195 : 195 + 88 * Math.sin(i * Math.PI / 3 + Math.PI / 6), H - 100 - i * 112 - (i === n - 1 ? 14 : 0)]), at = et.findIndex(e => e.e === 'atual'), fei = et.reduce((m, e, i) => e.e === 'feito' ? i : m, -1), R = at > 0 ? [Q[at - 1], [(Q[at - 1][0] + Q[at][0]) / 2, (Q[at - 1][1] + Q[at][1]) / 2], Q[at]] : [];
    const po = ([x, y]) => `left:${(x / 3.9).toFixed(2)}%;top:${(y / H * 100).toFixed(2)}%`;
    return `<div class="pg-c mp-${u + 1}" style="aspect-ratio:390/${H}"><svg viewBox="0 0 390 ${H}" aria-hidden="true">${traco([[195 - (u ? 0 : 130), H + 8], ...Q], (at < 0 ? fei + 1 : at + 1) + 1)}</svg>${et.map((q, i) => { const b = i === n - 1; return `<button class="no ${q.e}${b ? ' chefe' : ''}" data-et="${q.id}" aria-label="${h(q.rot)}" style="${po(Q[i])}"><span class="nn">${b ? ic('wk') : zero ? i || ic('wp') : i + 1}</span><span class="np">${b ? '<small>Chefe</small>' : ''}${h(q.n.replace(/^Chefe: /, ''))}</span></button>`; }).join('')}${at >= 0 ? `<span class="pg-g"${at ? ` data-r="${R.map(([x, y]) => `${((x + GX(x)) / 3.9).toFixed(1)},${((y + 27) / H * 100).toFixed(2)}`).join(' ')}"` : ''} style="left:${((Q[at][0] + GX(Q[at][0])) / 3.9).toFixed(1)}%;top:${((Q[at][1] + 27) / H * 100).toFixed(2)}%">${gato('oriun')}</span>` : ''}</div>`;
  };
  const GX = x => x < 195 ? -64 : 64;
  // o Brasil inteiro; P[u] = { ab, feitas, n, at }
  PG.brasil = P => {
    const Q = C.map(([, a, b]) => [(a + 74.9) / 41.4 * 390, (6.3 - b) / 41.4 * 390]), at = P.findIndex(p => p.at), ate = at < 0 ? 0 : at + 1;
    return `<div class="pg-br mp-0"><svg viewBox="0 0 390 390" aria-hidden="true">${traco(Q, ate)}</svg>${C.map(([t], u) => `<a class="bn ${P[u].at ? 'atual' : P[u].fim ? 'feito' : P[u].ab ? 'pulo' : 'fech'}" href="#jornada-n${u}" aria-label="Nível ${u + 1}, ${t}" style="left:${(Q[u][0] / 3.9).toFixed(2)}%;top:${(Q[u][1] / 3.9).toFixed(2)}%">${u + 1}</a>`).join('')}</div><div class="brl">${C.map(([t], u) => `<a class="${P[u].at ? 'atual' : P[u].fim ? 'feito' : P[u].ab ? '' : 'fech'}" href="#jornada-n${u}"><b>${u + 1}</b><span><strong>${t}</strong><small>${P[u].n}</small></span><em>${P[u].at ? 'Você está aqui' : P[u].ab ? `${P[u].feitas} de ${NE}` : 'Fechado'}</em></a>`).join('')}</div>`;
  };
  PG.lugar = u => C[u % C.length][0]; return PG;
})();
