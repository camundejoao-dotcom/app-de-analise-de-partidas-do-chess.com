// ---------- sons ----------
// Gravações em src/sons (batidas em madeira, violão, folhas de livro e gatos). As que têm número se revezam: duas batidas seguidas nunca são a mesma.
let AC = null, mudo = store.get('semsom', false); const BUF = {}, SOM = { ult: {}, hora: {}, gato: -1e9 };
function ligaSom() {
  try {
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      for (const [n, b] of Object.entries(AMOSTRAS)) { const k = n.replace(/\d+$/, ''), i = +n.slice(k.length) - 1, s = atob(b), u = new Uint8Array(s.length); for (let j = 0; j < s.length; j++) u[j] = s.charCodeAt(j); AC.decodeAudioData(u.buffer, x => { (BUF[k] ||= [])[i] = x; }, () => {}); }
    }
    if (AC.state !== 'running') AC.resume();
  } catch {}
}
// No toque, o navegador só libera o som quando o dedo sai da tela: por isso também no fim do toque.
for (const e of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, ligaSom, true);
document.addEventListener('visibilitychange', () => { if (!document.hidden && AC && AC.state !== 'running') AC.resume().catch(() => {}); });
const MADEIRA = ['lance', 'captura', 'roque', 'antes', 'tic', 'ilegal'], ESPERA = { certo: .07, errado: .07 };
function som(k, atraso = 0) {
  if (mudo || !AC) return; const pediu = performance.now(); if (pediu - (SOM.hora[k] || -1e9) < 45) return; SOM.hora[k] = pediu;
  const ja = () => {
    const l = (BUF[k] || []).filter(Boolean); if (!l.length || performance.now() - pediu > 500) return; let i = Math.floor(Math.random() * l.length); if (l.length > 1 && i === SOM.ult[k]) i = (i + 1) % l.length; SOM.ult[k] = i;
    const s = AC.createBufferSource(), g = AC.createGain(), m = MADEIRA.includes(k); s.buffer = l[i]; if (m) s.playbackRate.value = .97 + Math.random() * .06; g.gain.value = m ? .85 + Math.random() * .15 : 1; s.connect(g).connect(AC.destination); s.start(AC.currentTime + atraso + (ESPERA[k] || 0));
  };
  try { if (AC.state === 'running' && BUF[k]) ja(); else AC.resume().then(() => BUF[k] ? ja() : setTimeout(ja, 120), () => {}); } catch {}
}
// botão de ligar e desligar, igual em todas as telas
const botaoSom = () => `<button type="button" class="bsom" data-som="i" aria-pressed="${!mudo}" aria-label="${mudo ? 'Ligar os sons' : 'Desligar os sons'}">${I(IC[mudo ? 'mudo' : 'som'])}</button>`;
function pintaSom() { for (const b of $$('[data-som]')) { const t = mudo ? 'Ligar os sons' : 'Desligar os sons'; if (b.dataset.som === 't') b.textContent = t; else { b.innerHTML = I(IC[mudo ? 'mudo' : 'som']); b.setAttribute('aria-pressed', !mudo); b.setAttribute('aria-label', t); } } }
document.addEventListener('click', e => { if (!e.target.closest?.('[data-som]')) return; mudo = !mudo; store.set('semsom', mudo); pintaSom(); if (!mudo) { som('certo'); aviso('<b>Som ligado.</b> Não ouviu nada? Aumente o volume de mídia e tire o celular do silencioso.', [], 5000, 'som'); } });
// os gatos miam pouco, para não cansar: nunca dois miados em menos de 5 s, e o resmungo no erro só a cada 15 s
function miau(k, atraso = 0) {
  const t = performance.now(); if (t - SOM.gato < 5000 || k === 'resmungo' && t - (SOM.hora.resmungo || -1e9) < 15000) return; SOM.gato = t; som(k, atraso);
}
document.addEventListener('click', e => { const g = e.target.closest?.('.gt'); if (!g || g.closest('a,button') || performance.now() - (SOM.hora.ronrom || -1e9) < 2300) return; som('ronrom'); });
