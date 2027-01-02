// ---------- sons ----------
// Gravações em src/sons (batidas em madeira, violão, folhas de livro e gatos). As que têm número se revezam: duas batidas seguidas nunca são a mesma.
let AC = null, mudo = store.get('mudo', false); const BUF = {}, SOM = { ult: {}, hora: {}, gato: -1e9 };
function ligaSom() {
  try {
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      for (const [n, b] of Object.entries(AMOSTRAS)) { const k = n.replace(/\d+$/, ''), i = +n.slice(k.length) - 1, s = atob(b), u = new Uint8Array(s.length); for (let j = 0; j < s.length; j++) u[j] = s.charCodeAt(j); AC.decodeAudioData(u.buffer, x => { (BUF[k] ||= [])[i] = x; }, () => {}); }
    }
    if (AC.state !== 'running') AC.resume();
  } catch {}
}
for (const e of ['pointerdown', 'keydown']) addEventListener(e, ligaSom, true);
const MADEIRA = ['lance', 'captura', 'roque', 'antes', 'tic', 'ilegal'], ESPERA = { certo: .07, errado: .07 };
function som(k, atraso = 0) {
  if (mudo || !AC) return; const pediu = performance.now(); if (pediu - (SOM.hora[k] || -1e9) < 45) return; SOM.hora[k] = pediu;
  const ja = () => {
    const l = (BUF[k] || []).filter(Boolean); if (!l.length || performance.now() - pediu > 500) return; let i = Math.floor(Math.random() * l.length); if (l.length > 1 && i === SOM.ult[k]) i = (i + 1) % l.length; SOM.ult[k] = i;
    const s = AC.createBufferSource(), g = AC.createGain(), m = MADEIRA.includes(k); s.buffer = l[i]; if (m) s.playbackRate.value = .97 + Math.random() * .06; g.gain.value = m ? .85 + Math.random() * .15 : 1; s.connect(g).connect(AC.destination); s.start(AC.currentTime + atraso + (ESPERA[k] || 0));
  };
  try { if (AC.state === 'running' && BUF[k]) ja(); else AC.resume().then(() => BUF[k] ? ja() : setTimeout(ja, 120), () => {}); } catch {}
}
// os gatos miam pouco, para não cansar: nunca dois miados em menos de 5 s, e o resmungo no erro só a cada 15 s
function miau(k, atraso = 0) {
  const t = performance.now(); if (t - SOM.gato < 5000 || k === 'resmungo' && t - (SOM.hora.resmungo || -1e9) < 15000) return; SOM.gato = t; som(k, atraso);
}
document.addEventListener('click', e => { const g = e.target.closest?.('.gt'); if (!g || g.closest('a,button') || performance.now() - (SOM.hora.ronrom || -1e9) < 2300) return; som('ronrom'); });
