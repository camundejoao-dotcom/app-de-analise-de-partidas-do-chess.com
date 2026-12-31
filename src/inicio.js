// ---------- navegação ----------
function route(keep) {
  cleanup && cleanup(); cleanup = null; ro?.disconnect(); let v = location.hash.slice(1) || 'inicio';
  if (v === 'inicio' || (!S.user && v.split('-')[0] !== 'jogar')) { S.view = 'inicio'; home(); return scrollTo(0, 0); }
  const [a, b] = v.split('-'); if (a !== 'jogar' && !NAV.some(n => n[0] === a)) return void (location.hash = 'resumo'); S.view = a;
  ({ resumo: renderReport, aberturas: openings, erros: errors, partidas: gamesView, treino: () => (DR[b] || train)(), plano: plan, jogar: () => jogar(b) })[a](); if (keep !== true) scrollTo(0, 0);
}
addEventListener('hashchange', () => route());
document.addEventListener('click', e => { const q = s => e.target.closest(s); let x; if (q('[data-home]')) location.hash = 'inicio'; if (q('[data-again]')) { const u = S.user; location.hash = 'inicio'; setTimeout(() => loadUser(u), 50); } if (x = q('[data-an]')) analyse(+x.dataset.an); if (x = q('[data-cls]')) { S.cls = x.dataset.cls; compute(); renderReport(); } if (x = q('[data-per]')) { S.per = x.dataset.per; compute(); renderReport(); } if (x = q('[data-rc]')) { rcls = x.dataset.rc; ratingChart(); } });
// Chamado pelo app Android quando uma versão nova já foi baixada (ou quando só um APK novo resolve).
window.lalUpdate = (nome, nota, link) => {
  $('.upd')?.remove(); const e = document.createElement('div'); e.className = 'upd'; e.setAttribute('role', 'status');
  e.innerHTML = `<p><b>${link ? 'Há um aplicativo novo para baixar' : 'O app foi atualizado'}</b><br>${h(nota || 'Versão ' + nome)}${link ? '' : ' Reinicie para usar.'}</p><div class="row">${link ? `<a class="btn" style="text-decoration:none" href="${h(link)}">Baixar</a>` : '<button class="btn" id="updgo">Reiniciar agora</button>'}<button class="btn o" id="updno">Depois</button></div>`;
  document.body.append(e); $('#updno').onclick = () => e.remove(); if (!link) $('#updgo').onclick = () => location.reload();
};
const salvo = store.get('user'); if (location.search) history.replaceState(null, '', location.pathname + location.hash); if (COD) location.hash = 'jogar';
route(); liga();
if (salvo && location.hash !== '#inicio' && !COD) loadUser(salvo);
window.lalOk = true; // o app Android só mantém uma atualização que chega até aqui
}
