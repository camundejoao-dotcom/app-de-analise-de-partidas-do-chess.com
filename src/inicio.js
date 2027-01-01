// ---------- navegação ----------
function semPartidas(b) { const [, t, , f] = TR.find(x => x[0] === b); shell(`<section class="band" id="sem">${tmenu()}<div class="stackv" style="margin-top:24px"><h1>${t}</h1>${S.msg?.[1] != null ? '<div id="msg" class="stackv" style="max-width:500px"></div>' : `<p>${h(f())}</p><p class="soft">Este treino usa as suas partidas do Chess.com. Diga seu nome de usuário uma vez e pronto.</p><a class="btn" style="justify-self:start" href="#analise">Trazer minhas partidas</a>`}</div></section>`); if (S.msg?.[1] != null) loadMsg(...S.msg); }
const TELAS = { inicio: () => inicio(), jogar: b => jogar(b), grupos: () => pgGrupos(), conta: () => pgConta(), jornada: b => pgJornada(b), nivel: () => pgNivel(), problema: () => SRV ? problema() : void (location.hash = 'treino'), treino: b => (!S.user && ['erros', 'relogio', 'evolucao'].includes(b) ? semPartidas(b) : (DR[b] || train)()), analise: () => porta(), resumo: () => renderReport(), aberturas: () => openings(), erros: () => errors(), partidas: () => gamesView(), plano: () => plan() };
function route(keep) {
  cleanup && cleanup(); cleanup = null; ro?.disconnect(); const [a, b] = (location.hash.slice(1) || 'inicio').split('-'); if (!TELAS[a]) return void (location.hash = 'inicio');
  if (!S.user && SUB.some(s => s[0] === a)) { S.quer = a; S.view = 'analise'; porta(); } else { if (a === 'analise') S.quer = null; S.view = a; TELAS[a](b); } if (keep !== true) scrollTo(0, 0);
}
addEventListener('hashchange', () => route());
document.addEventListener('click', e => { const q = s => e.target.closest(s); let x; if (q('[data-pecas-abre]')) escolhePecas(); if (q('[data-home]')) location.hash = 'analise'; if (q('[data-again]')) { const u = S.user; location.hash = 'analise'; setTimeout(() => loadUser(u), 50); } if (x = q('[data-an]')) analyse(+x.dataset.an); if (x = q('[data-cls]')) { S.cls = x.dataset.cls; compute(); renderReport(); } if (x = q('[data-per]')) { S.per = x.dataset.per; compute(); renderReport(); } if (x = q('[data-rc]')) { rcls = x.dataset.rc; ratingChart(); } });
// Chamado pelo app Android quando uma versão nova já foi baixada (ou quando só um APK novo resolve).
window.lalUpdate = (nome, nota, link) => {
  $('.upd')?.remove(); const e = document.createElement('div'); e.className = 'upd'; e.setAttribute('role', 'status');
  e.innerHTML = `<p><b>${link ? 'Há um aplicativo novo para baixar' : 'O app foi atualizado'}</b><br>${h(nota || 'Versão ' + nome)}${link ? '' : ' Reinicie para usar.'}</p><div class="row">${link ? `<a class="btn" style="text-decoration:none" href="${h(link)}">Baixar</a>` : '<button class="btn" id="updgo">Reiniciar agora</button>'}<button class="btn o" id="updno">Depois</button></div>`;
  document.body.append(e); $('#updno').onclick = () => e.remove(); if (!link) $('#updgo').onclick = () => location.reload();
};
const salvo = store.get('user'); if (location.search) history.replaceState(null, '', location.pathname + location.hash); if (COD) location.hash = COD[0] === '0' ? 'jogar-w' + COD : 'jogar';
compute(); if (salvo) S.msg = ['Buscando suas partidas', 0]; route(); liga();
if (salvo) loadUser(salvo);
window.lalOk = true; // o app Android só mantém uma atualização que chega até aqui
}
