// Lógica pura: leitura das partidas, estatísticas, análise e diagnóstico.
// Funciona no navegador e no Node (para testes). Precisa de `Chess` (chess.js).
const PIECE = { p: 'peão', n: 'cavalo', b: 'bispo', r: 'torre', q: 'dama', k: 'rei' };
const FEM = { r: 1, q: 1 };
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const seu = t => (FEM[t] ? 'sua ' : 'seu ') + PIECE[t];
const pct = x => Math.round(x * 100) + '%';
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;

// ---------- aberturas ----------
// [prefixo em inglês no chess.com, nome em português]
const FAMILIES = [
  ['Sicilian Defense', 'Defesa Siciliana'], ['French Defense', 'Defesa Francesa'], ['Caro Kann Defense', 'Defesa Caro-Kann'],
  ['Scandinavian Defense', 'Defesa Escandinava'], ['Pirc Defense', 'Defesa Pirc'], ['Modern Defense', 'Defesa Moderna'],
  ['Alekhines Defense', 'Defesa Alekhine'], ['Alekhine Defense', 'Defesa Alekhine'], ['Philidor Defense', 'Defesa Philidor'],
  ['Petrovs Defense', 'Defesa Petrov'], ['Russian Game', 'Defesa Petrov'], ['Italian Game', 'Abertura Italiana'],
  ['Giuoco Piano', 'Abertura Italiana'], ['Evans Gambit', 'Gambito Evans'], ['Two Knights Defense', 'Dois Cavalos'],
  ['Ruy Lopez', 'Ruy López (Espanhola)'], ['Scotch Game', 'Abertura Escocesa'], ['Scotch Gambit', 'Abertura Escocesa'],
  ['Four Knights Game', 'Quatro Cavalos'], ['Three Knights', 'Três Cavalos'], ['Vienna Game', 'Abertura Vienense'],
  ['Bishops Opening', 'Abertura do Bispo'], ['Kings Gambit', 'Gambito do Rei'], ['Center Game', 'Partida do Centro'],
  ['Danish Gambit', 'Gambito Dinamarquês'], ['Ponziani', 'Abertura Ponziani'], ['Kings Pawn', 'Peão do Rei (1.e4)'],
  ['Queens Gambit Accepted', 'Gambito da Dama Aceito'], ['Queens Gambit Declined', 'Gambito da Dama Recusado'],
  ['Queens Gambit', 'Gambito da Dama'], ['Slav Defense', 'Defesa Eslava'], ['Semi Slav Defense', 'Defesa Semieslava'],
  ['London System', 'Sistema Londres'], ['Kings Indian Attack', 'Ataque Índio do Rei'], ['Kings Indian Defense', 'Defesa Índia do Rei'],
  ['Nimzo Indian Defense', 'Defesa Nimzoíndia'], ['Queens Indian Defense', 'Defesa Índia da Dama'], ['Grunfeld Defense', 'Defesa Grünfeld'],
  ['Benoni Defense', 'Defesa Benoni'], ['Benko Gambit', 'Gambito Benko'], ['Dutch Defense', 'Defesa Holandesa'],
  ['Indian Game', 'Jogo Indiano'], ['Trompowsky Attack', 'Ataque Trompowsky'], ['Catalan Opening', 'Abertura Catalã'],
  ['Englund Gambit', 'Gambito Englund'], ['Blackmar Diemer Gambit', 'Gambito Blackmar-Diemer'], ['Queens Pawn', 'Peão da Dama (1.d4)'],
  ['English Opening', 'Abertura Inglesa'], ['Reti Opening', 'Abertura Réti'], ['Birds Opening', 'Abertura Bird'], ['Bird Opening', 'Abertura Bird'],
  ['Nimzowitsch Larsen Attack', 'Ataque Larsen'], ['Nimzowitsch Defense', 'Defesa Nimzowitsch'], ['Owens Defense', 'Defesa Owen'],
  ['Van t Kruijs Opening', 'Abertura Van ’t Kruijs'], ['Mieses Opening', 'Abertura Mieses'], ['Polish Opening', 'Abertura Polonesa'],
  ['Grob Opening', 'Abertura Grob'], ['Hungarian Opening', 'Abertura Húngara'], ['Undefined', 'Sem nome']
].sort((a, b) => b[0].length - a[0].length);

function openingName(url) {
  if (!url) return 'Sem nome';
  const s = decodeURIComponent(url.split('/openings/')[1] || url).replace(/'/g, '').replace(/-/g, ' ').replace(/\s\d+\.*.*$/, '').trim();
  const f = FAMILIES.find(f => s.startsWith(f[0]));
  if (f) return f[1];
  const m = s.match(/^(.*?(?:Defense|Opening|Game|Gambit|Attack|System))/);
  return m ? m[1] : s || 'Sem nome';
}

// Linhas para o treino de abertura. s = lado de quem estuda.
const LINES = [
  { id: 'italiana', s: 'w', name: 'Abertura Italiana', m: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O',
    idea: 'O bispo em c4 mira f7, a casa mais frágil das pretas. Você protege o rei cedo e prepara o avanço no centro.',
    why: ['Ocupa o centro e abre caminho para a dama e o bispo.', 'Desenvolve o cavalo e ataca o peão de e5.', 'Mira a casa f7, que só o rei protege.', 'Prepara o avanço do peão da dama para d4.', 'Protege o peão de e4 e abre o outro bispo.', 'Rei em segurança e torre em jogo.'] },
  { id: 'londres', s: 'w', name: 'Sistema Londres', m: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 c5 c3 Nc6 Nbd2 Bd6 Bg3 O-O Bd3',
    idea: 'O mesmo esquema serve contra quase tudo. É a escolha mais fácil para quem tem pouco tempo para estudar.',
    why: ['Ocupa o centro com um peão já protegido pela dama.', 'Tira o bispo antes de fechar a diagonal dele.', 'Sustenta d4 e abre o outro bispo.', 'Desenvolve o cavalo e controla e5.', 'Forma a pirâmide de peões c3, d4 e e3.', 'O cavalo apoia o centro sem bloquear o peão de c3.', 'Mantém o bispo em jogo: se trocarem, sua torre ganha a coluna h.', 'O bispo aponta para o rei das pretas.'] },
  { id: 'gdama', s: 'w', name: 'Gambito da Dama', m: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1',
    idea: 'Você ataca o centro das pretas pelo lado. O peão de c4 raramente se perde: quase sempre dá para recuperá-lo.',
    why: ['Ocupa o centro.', 'Ataca o peão de d5 e tenta desviá-lo do centro.', 'Aumenta a pressão em d5.', 'Prende o cavalo que defende d5.', 'Firma o centro e abre o bispo.', 'Completa o desenvolvimento dos cavalos.', 'A torre ocupa a coluna que costuma se abrir.'] },
  { id: 'espanhola', s: 'w', name: 'Ruy López (Espanhola)', m: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3',
    idea: 'Você pressiona o cavalo que defende e5. É um plano lento, que rende um centro forte.',
    why: ['Ocupa o centro.', 'Ataca o peão de e5.', 'Pressiona o cavalo que defende e5.', 'Mantém a pressão em vez de trocar.', 'Rei em segurança; o peão de e4 volta depois.', 'Agora e4 está defendido de verdade.', 'O bispo volta a mirar f7.', 'Prepara d4 e dá uma casa de fuga ao bispo.'] },
  { id: 'carokann', s: 'b', name: 'Defesa Caro-Kann', against: '1.e4', m: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7',
    idea: 'Defesa sólida contra 1.e4: seu bispo sai antes de os peões fecharem o caminho, e o rei fica protegido.',
    why: ['Prepara d5 com apoio de um peão.', 'Disputa o centro na hora.', 'Troca o peão para liberar o bispo.', 'Bispo em jogo, atacando o cavalo.', 'Recua para uma casa boa.', 'Abre uma fuga para o bispo.', 'Impede o cavalo branco de chegar a e5.'] },
  { id: 'e5', s: 'b', name: 'Resposta clássica 1...e5', against: '1.e4', m: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O',
    idea: 'Responder 1.e4 com e5 ensina os princípios: centro, peças em jogo e rei seguro.',
    why: ['Divide o centro em partes iguais.', 'Defende o peão de e5.', 'Bispo ativo, mirando f2.', 'Ataca o peão de e4.', 'Firma e5 e abre o bispo de c8.', 'Rei em segurança.'] },
  { id: 'gdr', s: 'b', name: 'Gambito da Dama Recusado', against: '1.d4', m: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6',
    idea: 'Resposta firme contra 1.d4: você segura o centro, protege o rei e só depois libera o bispo de c8.',
    why: ['Ocupa o centro.', 'Sustenta d5 com outro peão.', 'Desenvolve e defende d5.', 'Desfaz a prisão do cavalo.', 'Rei em segurança.', 'Pergunta ao bispo o que ele quer.', 'Abre outro caminho para o bispo de c8.'] },
  { id: 'escandinava', s: 'b', name: 'Defesa Escandinava', against: '1.e4', m: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5',
    idea: 'Você decide o rumo da partida já no primeiro lance. Há pouca teoria para lembrar.',
    why: ['Ataca o centro imediatamente.', 'Recupera o peão.', 'Sai do ataque e fica ativa.', 'Desenvolve o cavalo.', 'Dá à dama um caminho de volta.', 'Bispo em jogo antes de fechar os peões.'] }
];

// ---------- leitura ----------
const cleanMoves = pgn => pgn.slice(pgn.lastIndexOf(']\n') + 1).replace(/\{[^}]*\}/g, ' ').replace(/\([^)]*\)/g, ' ')
  .replace(/\$\d+/g, ' ').replace(/\d+\.+/g, ' ').replace(/(1-0|0-1|1\/2-1\/2|\*)\s*$/, '').trim().split(/\s+/).filter(Boolean);
const tag = (pgn, k) => (pgn.match(new RegExp('\\[' + k + ' "([^"]*)"')) || [])[1] || '';

const HOW = { checkmated: 'mate', timeout: 'tempo', resigned: 'desistência', abandoned: 'abandono' };
function readGame(j, user) {
  if (!j.pgn || (j.rules && j.rules !== 'chess')) return null;
  if (tag(j.pgn, 'SetUp') === '1') return null;
  const u = user.toLowerCase(), me = j.white.username.toLowerCase() === u ? 'w' : j.black.username.toLowerCase() === u ? 'b' : null;
  if (!me) return null;
  const a = me === 'w' ? j.white : j.black, b = me === 'w' ? j.black : j.white;
  const res = a.result === 'win' ? 1 : b.result === 'win' ? 0 : .5;
  const sans = cleanMoves(j.pgn);
  if (sans.length < 4) return null;
  return { id: j.url || j.uuid, url: j.url, t: j.end_time * 1000, cls: j.time_class || 'rapid', me, res,
    how: res === .5 ? 'empate' : HOW[res ? b.result : a.result] || 'outro', my: a.rating || 0, op: b.rating || 0, opp: b.username,
    plies: sans.length, first: sans.slice(0, 14), open: openingName(j.eco || tag(j.pgn, 'ECOUrl')), pgn: j.pgn };
}
// Arquivo PGN baixado -> mesmo formato da API
function pgnToJson(text) {
  return text.replace(/\r/g, '').split(/\n(?=\[Event )/).filter(p => p.includes('[White ')).map((p, i) => {
    const r = tag(p, 'Result'), term = tag(p, 'Termination').toLowerCase();
    const lose = /checkmate|xeque-mate/.test(term) ? 'checkmated' : /time|tempo/.test(term) ? 'timeout' : /abandon/.test(term) ? 'abandoned' : 'resigned';
    const base = parseInt(tag(p, 'TimeControl')) || 600, daily = tag(p, 'TimeControl').includes('/');
    const [Y, M, D] = (tag(p, 'UTCDate') || tag(p, 'Date') || '2024.01.01').split('.').map(Number), [h, m] = (tag(p, 'EndTime') || tag(p, 'UTCTime') || '12:00').split(':').map(Number);
    return { url: tag(p, 'Link') || 'pgn-' + i + '-' + tag(p, 'White') + tag(p, 'UTCDate') + tag(p, 'UTCTime'), pgn: p, eco: tag(p, 'ECOUrl'), rules: 'chess',
      end_time: Date.UTC(Y, (M || 1) - 1, D || 1, h || 0, m || 0) / 1000, time_class: daily ? 'daily' : base < 180 ? 'bullet' : base < 600 ? 'blitz' : 'rapid',
      white: { username: tag(p, 'White'), rating: +tag(p, 'WhiteElo') || 0, result: r === '1-0' ? 'win' : r === '0-1' ? lose : 'agreed' },
      black: { username: tag(p, 'Black'), rating: +tag(p, 'BlackElo') || 0, result: r === '0-1' ? 'win' : r === '1-0' ? lose : 'agreed' } };
  });
}

// ---------- estatísticas ----------
const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
const score = a => a.length ? sum(a, g => g.res) / a.length : 0;
const group = (a, f) => { const m = new Map(); for (const x of a) { const k = f(x); m.has(k) ? m.get(k).push(x) : m.set(k, [x]); } return m; };
const wdl = a => ({ n: a.length, w: a.filter(g => g.res === 1).length, d: a.filter(g => g.res === .5).length, l: a.filter(g => !g.res).length, s: score(a) });

function stats(games) { // games em ordem cronológica
  const lost = games.filter(g => !g.res), won = games.filter(g => g.res === 1);
  const opens = me => [...group(games.filter(g => g.me === me), g => g.open)].map(([name, a]) => ({ name, me, ...wdl(a) })).sort((a, b) => b.n - a.n);
  const after = { loss: [], other: [] };
  for (let i = 1; i < games.length; i++) if (games[i].cls !== 'daily' && games[i].t - games[i - 1].t < 45 * 6e4) (games[i - 1].res ? after.other : after.loss).push(games[i]);
  const part = g => { const h = new Date(g.t).getHours(); return h < 6 ? 0 : h < 12 ? 1 : h < 18 ? 2 : 3; };
  const how = a => { const m = group(a, g => g.how); return ['mate', 'desistência', 'tempo', 'abandono', 'outro'].map(k => [k, (m.get(k) || []).length]).filter(x => x[1]); };
  return { all: wdl(games), white: wdl(games.filter(g => g.me === 'w')), black: wdl(games.filter(g => g.me === 'b')), openW: opens('w'), openB: opens('b'),
    lossHow: how(lost), winHow: how(won), lost: lost.length, quick: lost.filter(g => g.plies < 40 && g.how !== 'abandono').length,
    afterLoss: wdl(after.loss), afterOther: wdl(after.other), parts: [0, 1, 2, 3].map(p => wdl(games.filter(g => part(g) === p))) };
}

// ---------- análise com o motor ----------
const winP = e => e.mate != null ? (e.mate > 0 ? 100 : 0) : 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * e.cp)) - 1);
const uci = s => ({ from: s.slice(0, 2), to: s.slice(2, 4), promotion: s[4] });
function material(ch, me) { let t = 0; for (const r of ch.board()) for (const p of r) if (p) t += (p.color === me ? 1 : -1) * VAL[p.type]; return t; }
function phaseOf(ch, ply) { if (ply < 20) return 'o'; let n = 0; for (const r of ch.board()) for (const p of r) if (p && !'pk'.includes(p.type)) n++; return n <= 6 ? 'e' : 'm'; }
// Saldo de material depois da sequência prevista (parando sempre depois do lance de `me`)
function pvGain(fen, pv, me) {
  const ch = new Chess(fen), base = material(ch, me); let out = 0;
  for (let i = 0; i < Math.min(pv.length, 7); i++) { try { ch.move(uci(pv[i])); } catch { break; } if (ch.turn() !== me || ch.isGameOver()) out = material(ch, me) - base; if (i >= 5 && ch.turn() !== me) break; }
  return out;
}
function mvInfo(fen, u) { try { const m = new Chess(fen).move(uci(u)); return { san: m.san, piece: m.piece, cap: m.captured || null, from: m.from, to: m.to, promo: m.promotion || null }; } catch { return null; } }
const say = m => m.san.startsWith('O-O-O') ? 'roque grande' : m.san.startsWith('O-O') ? 'roque pequeno' :
  `${PIECE[m.piece]} ${m.cap ? `captura ${PIECE[m.cap]} em` : 'para'} ${m.to}${m.promo ? ` e vira ${PIECE[m.promo]}` : ''}${m.san.endsWith('#') ? ', xeque-mate' : m.san.endsWith('+') ? ', com xeque' : ''}`;

const THEMES = {
  mate: ['Deixou entrar mate', 'O lance permitiu um xeque-mate forçado.'],
  solta: ['Entregou material', 'Uma peça ficou sem defesa suficiente, ou caiu num golpe.'],
  naoviu: ['Não viu material de graça', 'Dava para ganhar material e o lance passou batido.'],
  naomate: ['Deixou escapar o mate', 'Havia um xeque-mate forçado a seu favor.'],
  plano: ['Perdeu a posição', 'Nada foi capturado, mas a posição piorou bastante.']
};

async function analyseGame(g, evalFen, onPly, junto) {
  const ch = new Chess(); ch.loadPgn(g.pgn);
  const H = ch.history({ verbose: true }), clk = [...g.pgn.matchAll(/%clk (\d+):(\d+):([\d.]+)/g)].map(m => m[1] * 3600 + m[2] * 60 + +m[3]);
  const inc = +(tag(g.pgn, 'TimeControl').split('+')[1] || 0), start = parseInt(tag(g.pgn, 'TimeControl')) || 0, timed = clk.length >= H.length - 1 && g.cls !== 'daily';
  const fens = [...H.map(m => m.before), H[H.length - 1].after], E = [], W = [];
  const mede = f => { const c = new Chess(f); return c.isCheckmate() ? { mate: -1, pv: [] } : c.isStalemate() || c.isInsufficientMaterial() ? { cp: 0, pv: [] } : evalFen(f); };
  let k = 0; const todas = junto && await Promise.all(fens.map(async f => { const e = await mede(f); onPly && onPly(++k / fens.length); return e; })); // junto: todas as posições de uma vez, em vários motores
  for (let i = 0; i < fens.length; i++) {
    const c = new Chess(fens[i]), t = c.turn(), e = todas ? todas[i] : await mede(fens[i]);
    E.push(e); const w = c.isCheckmate() ? 0 : winP(e); W.push(Math.round(t === g.me ? w : 100 - w));
    if (!junto && onPly) onPly(i / fens.length);
  }
  const ph = { o: [0, 0], m: [0, 0], e: [0, 0] }, mist = []; let tot = 0, n = 0, fast = 0, nTimed = 0;
  for (let i = 0; i < H.length; i++) {
    const m = H[i]; if (m.color !== g.me) continue;
    const e = E[i], r = E[i + 1], played = m.lan, best = e.pv[0], same = best && played.slice(0, 4) === best.slice(0, 4);
    const loss = same ? 0 : Math.max(0, W[i] - W[i + 1]), acc = Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * loss) - 3.1669));
    const c = new Chess(m.before), p = phaseOf(c, i); ph[p][0] += acc; ph[p][1]++; tot += acc; n++;
    const left = timed ? clk[i] : null, spent = timed ? Math.max(0, (i > 1 ? clk[i - 2] : start) + inc - clk[i]) : null;
    if (spent != null) { nTimed++; if (spent <= 4) fast++; }
    if (loss < 15 || !best) continue;
    const reply = r.pv[0] ? mvInfo(m.after, r.pv[0]) : null, gain = pvGain(m.before, e.pv, g.me);
    const cost = pvGain(m.before, [played, ...r.pv], g.me);
    const theme = r.mate > 0 ? 'mate' : e.mate > 0 ? 'naomate' : cost <= -2 ? 'solta' : gain - Math.max(0, cost) >= 2 ? 'naoviu' : 'plano';
    mist.push({ g: g.id, ply: i, fen: m.before, p: mvInfo(m.before, played), pu: played, b: mvInfo(m.before, best), bu: best, r: reply, ru: r.pv[0] || null, w0: W[i], w1: W[i + 1], loss, theme, cost, gain, phase: p, spent, left });
  }
  return { id: g.id, W, san: H.map(m => m.san), acc: n ? tot / n : 0, ph, mist, max: Math.max(...W.slice(8), 0), min: Math.min(...W.slice(8), 100), n, fast, nTimed };
}

function explain(x) {
  const r = x.r, best = say(x.b);
  const after = r ? `a resposta ${say(r)}` : 'a resposta';
  if (x.theme === 'mate') return `Depois do seu lance, ${after} leva a um mate que não dá mais para evitar. Era melhor ${best}.`;
  if (x.theme === 'naomate') return `Você tinha um mate forçado começando com ${best}.`;
  if (x.theme === 'solta') return r && r.cap ? `Depois do seu lance, o adversário joga ${say(r)}${r.to === x.p.to ? ', a peça que você acabou de mover,' : ''} e você sai no prejuízo. Era melhor ${best}.` : `Depois do seu lance, ${after} cria uma ameaça que custa material. Era melhor ${best}.`;
  if (x.theme === 'naoviu') return x.b.cap ? `Dava para jogar ${best} e sair ganhando material.` : `O lance ${best} criava um golpe que ganha material.`;
  return `Seu lance piorou a posição sem perder peça na hora. O motor prefere ${best}.`;
}

// ---------- diagnóstico ----------
const TOPIC = { o: 'abertura', m: 'meio-jogo', e: 'final' };
function summary(an, byId) {
  const mist = an.flatMap(a => a.mist), bad = mist.filter(x => x.loss >= 20), ph = {};
  for (const k of 'ome') { const s = sum(an, a => a.ph[k][0]), n = sum(an, a => a.ph[k][1]); ph[k] = n >= 15 ? s / n : null; }
  const c = k => bad.filter(x => x.theme === k).length;
  const ahead = an.filter(a => a.max >= 80), behind = an.filter(a => a.min <= 20), r = a => byId.get(a.id).res;
  const timedBad = bad.filter(x => x.spent != null && byId.get(x.g).cls !== 'bullet');
  return { n: an.length, mist, bad, ph, acc: an.length ? sum(an, a => a.acc) / an.length : 0, themes: Object.keys(THEMES).map(k => [k, c(k)]).sort((a, b) => b[1] - a[1]),
    perGame: an.length ? bad.length / an.length : 0, hung: an.length ? c('solta') / an.length : 0, missed: an.length ? c('naoviu') / an.length : 0, missMate: c('naomate'), mated: c('mate'),
    ahead: ahead.length, thrown: ahead.filter(a => r(a) < 1).length, behind: behind.length, saved: behind.filter(a => r(a) > 0).length, timedBad: timedBad.length, fastBad: timedBad.filter(x => x.spent <= 4).length };
}
// Cada item: k chave, good, w peso, t título, d dado, how o que fazer, go treino
function diagnose(st, an) {
  const out = [], add = (k, good, w, t, d, how, go) => out.push({ k, good, w, t, d, how, go });
  if (an && an.n >= 3) {
    if (an.hung >= .5) add('solta', 0, 60 + an.hung * 25, 'Você entrega peças', `${plural(Math.round(an.hung * an.n), 'vez', 'vezes')} em ${an.n} partidas, um lance seu custou material.`, 'Antes de soltar a peça, pergunte: o que o adversário captura agora? Olhe todas as capturas e todos os xeques dele.', 'solta');
    else add('solta', 1, 60, 'Você cuida bem das peças', `Entregou material só ${plural(Math.round(an.hung * an.n), 'vez', 'vezes')} em ${an.n} partidas.`);
    if (an.missed >= .4) add('naoviu', 0, 45 + an.missed * 25, 'Você deixa passar presentes', `${plural(Math.round(an.missed * an.n), 'vez', 'vezes')} o adversário errou e o material ficou lá.`, 'Depois de cada lance do adversário, procure a peça dele que ficou sem defesa.', 'solta');
    if (an.missMate >= 2) add('naomate', 0, 45 + an.missMate * 2, 'Você tem mates e não vê', `Em ${an.missMate} momentos havia um mate forçado a seu favor.`, 'Com o rei adversário exposto, examine todos os xeques antes de qualquer outro lance.', 'erros');
    const P = Object.entries(an.ph).filter(x => x[1] != null).sort((a, b) => a[1] - b[1]);
    if (P.length > 1 && P[P.length - 1][1] - P[0][1] >= 3) {
      const [lo, hi] = [P[0], P[P.length - 1]];
      add('fase', 0, 50 + (hi[1] - lo[1]) * 1.5, { o: 'Sua abertura é o ponto fraco', m: 'Você se perde no meio-jogo', e: 'Seus finais precisam de treino' }[lo[0]], `Precisão de ${Math.round(lo[1])} no ${TOPIC[lo[0]]}, contra ${Math.round(hi[1])} no ${TOPIC[hi[0]]}.`.replace('no abertura', 'na abertura'),
        { o: 'Escolha uma abertura de brancas e uma de pretas e jogue só elas por um mês.', m: 'Quando não souber o que fazer, melhore sua peça mais parada e confira se nada ficou solto.', e: 'Aprenda três finais básicos. Eles decidem partidas que pareciam empatadas.' }[lo[0]], { o: 'abertura', m: 'erros', e: 'finais' }[lo[0]]);
      add('faseboa', 1, 50, { o: 'Você sai bem da abertura', m: 'Seu meio-jogo é seu ponto alto', e: 'Você joga bem os finais' }[hi[0]], `É a fase em que você mais acerta: precisão de ${Math.round(hi[1])}.`);
    }
    if (an.ahead >= 5) { const q = an.thrown / an.ahead;
      if (q >= .25) add('converter', 0, 45 + q * 60, 'Você ganha a posição, mas não a partida', `Em ${an.ahead} partidas você ficou muito na frente. Deixou escapar ${an.thrown}.`, 'Quando estiver ganhando, troque peças (não peões), proteja o rei e não tenha pressa.', 'finais');
      else add('converter', 1, 55, 'Quando fica na frente, você ganha', `Venceu ${an.ahead - an.thrown} das ${an.ahead} partidas em que abriu grande vantagem.`); }
    if (an.behind >= 5 && an.saved / an.behind >= .25) add('virada', 1, 48, 'Você não desiste fácil', `Salvou ${an.saved} de ${an.behind} partidas que estavam quase perdidas.`);
    if (an.timedBad >= 8 && an.fastBad / an.timedBad >= .35) add('pressa', 0, 45 + an.fastBad / an.timedBad * 40, 'Você erra por pressa', `${pct(an.fastBad / an.timedBad)} dos seus erros graves saíram em 4 segundos ou menos.`, 'Nos momentos com captura ou xeque, conte até cinco antes de jogar. Prefira partidas de 10 minutos ou mais.', 'relogio');
  }
  const lh = Object.fromEntries(st.lossHow), L = st.lost;
  if (L >= 10) {
    const q = (lh.tempo || 0) / L; if (q >= .2) add('tempo', 0, 40 + q * 70, 'O relógio derruba você', `${pct(q)} das suas derrotas foram no tempo.`, 'Jogue partidas com acréscimo por lance (como 10 minutos + 5 segundos) e não gaste muito na abertura.', 'relogio');
    else if (q <= .06) add('tempo', 1, 42, 'Você controla o relógio', `Só ${pct(q)} das derrotas foram no tempo.`);
    const m = (lh.mate || 0) / L; if (m >= .4) add('rei', 0, 35 + m * 45, 'Seu rei fica exposto', `${pct(m)} das suas derrotas terminaram em xeque-mate.`, 'Faça o roque nos primeiros 10 lances e evite avançar os peões à frente do rei.', 'abertura');
    const k = st.quick / L; if (k >= .25) add('curta', 0, 35 + k * 60, 'Muitas derrotas começam cedo', `${pct(k)} das derrotas acabaram em menos de 20 lances.`, 'Desenvolva uma peça por lance, sem mover a mesma duas vezes, e faça o roque logo.', 'abertura');
  }
  const op = [...st.openW, ...st.openB].filter(o => o.n >= Math.max(8, st.all.n * .03) && o.name !== 'Sem nome').sort((a, b) => a.s - b.s);
  if (op.length > 1) { const lo = op[0], hi = op[op.length - 1], c = o => o.me === 'w' ? 'de brancas' : 'de pretas';
    if (lo.s <= st.all.s - .07) add('abruim', 0, 38 + (st.all.s - lo.s) * 90, `${lo.name} não está funcionando`, `Com ela, ${c(lo)}, você faz ${pct(lo.s)} dos pontos em ${lo.n} partidas. Sua média é ${pct(st.all.s)}.`, 'Estude a ideia dessa abertura ou troque por uma mais simples.', 'abertura');
    if (hi.s >= st.all.s + .05) add('abboa', 1, 52, `${hi.name} é sua melhor arma`, `Jogando ${c(hi)}, você faz ${pct(hi.s)} dos pontos em ${hi.n} partidas.`); }
  if (st.white.n >= 15 && st.black.n >= 15) { const d = st.white.s - st.black.s; if (Math.abs(d) >= .1) { const [a, b] = d > 0 ? ['pretas', 'brancas'] : ['brancas', 'pretas'];
    add('cor', 0, 30 + Math.abs(d) * 100, `Você rende menos de ${a}`, `${pct(Math.min(st.white.s, st.black.s))} dos pontos de ${a}, contra ${pct(Math.max(st.white.s, st.black.s))} de ${b}.`, `Aprenda uma única abertura de ${a} e repita até ficar natural.`, 'abertura'); } }
  if (st.afterLoss.n >= 20 && st.afterOther.n >= 20) { const d = st.afterOther.s - st.afterLoss.s; if (d >= .07) add('tilt', 0, 38 + d * 120, 'Você joga pior logo depois de perder', `${pct(st.afterLoss.s)} dos pontos na partida seguinte a uma derrota, contra ${pct(st.afterOther.s)} nas demais.`, 'Perdeu duas seguidas? Pare e volte mais tarde.', 'erros');
    else if (d <= .02) add('tilt', 1, 40, 'Derrota não abala você', `Seu rendimento continua igual logo depois de perder: ${pct(st.afterLoss.s)} dos pontos.`); }
  if (st.all.n >= 10 && st.all.s >= .53) add('geral', 1, 38, 'Você ganha mais do que perde', `${pct(st.all.s)} dos pontos em ${st.all.n} partidas.`);
  return out.sort((a, b) => b.w - a.w);
}

// Alvos para "peça solta": exatamente uma peça adversária atacada e sem defesa
function looseTarget(fen) {
  const ch = new Chess(fen), me = ch.turn(), op = me === 'w' ? 'b' : 'w', t = [];
  if (ch.inCheck()) return null;
  const caps = new Set(ch.moves({ verbose: true }).filter(m => m.captured).map(m => m.to));
  for (const r of ch.board()) for (const p of r) if (p && p.color === op && !'pk'.includes(p.type) && caps.has(p.square)) {
    // defesa real: depois de capturar, alguém recaptura?
    const safe = ch.moves({ verbose: true }).filter(m => m.to === p.square).some(m => { const c = new Chess(m.after); return !c.moves({ verbose: true }).some(x => x.to === p.square); });
    if (safe) t.push(p.square);
  }
  return t.length === 1 ? t[0] : null;
}

// Protocolo UCI sobre qualquer transporte
function uciEngine(send) {
  let cur = null, info = {}, L = [], mpv = 1; const q = [];
  const next = () => { if (cur || !q.length) return; cur = q.shift(); info = {}; L = []; if ((cur.mpv || 1) !== mpv) send('setoption name MultiPV value ' + (mpv = cur.mpv || 1)); for (const o of cur.opts || []) send('setoption name ' + o); send('position fen ' + cur.fen); send('go ' + cur.go); };
  return {
    line(s) {
      if (!cur) return;
      if (s.startsWith('info') && s.includes(' pv ')) { const m = s.match(/score (cp|mate) (-?\d+)/), pv = s.split(' pv ')[1].trim().split(' '); if (m && !/(upper|lower)bound/.test(s)) { const k = +(s.match(/ multipv (\d+)/) || [0, 1])[1], x = { [m[1]]: +m[2], pv }; L[k - 1] = x; if (k === 1) info = x; } }
      else if (s.startsWith('bestmove')) { const b = s.split(' ')[1], c = cur, r = { cp: 0, ...info }; if (info.mate != null) delete r.cp; r.best = b; r.lines = L.filter(Boolean); r.pv = info.pv || (b && b !== '(none)' ? [b] : []); cur = null; c.ok(r); next(); }
    },
    go: (fen, go, opts, first, mpv) => new Promise(ok => { q[first ? 'unshift' : 'push']({ fen, go, opts, ok, mpv }); next(); }),
    get load() { return q.length + (cur ? 1 : 0); }
  };
}
// ---------- bots ----------
// d: profundidade; n: limite de posições; e: erro de avaliação (centésimos de peão); x: chance de jogar sem olhar
const BOTS = [
  { nome: 'Pipoca', r: 500, nivel: 'Primeiros passos', p: 'wp', c: 1, d: 1, n: 2000, e: 400, x: 0.34, bio: 'Acabou de aprender como as peças andam. Entrega muita coisa.', oi: 'Oba, vamos jogar!' },
  { nome: 'Tico', r: 750, nivel: 'Iniciante', p: 'bp', c: 2, d: 1, n: 2500, e: 285, x: 0.24, bio: 'Adora atacar e esquece de olhar o que ficou solto.', oi: 'Vou direto no seu rei!' },
  { nome: 'Jade', r: 950, nivel: 'Básico', p: 'wn', c: 0, d: 2, n: 4000, e: 215, x: 0.17, bio: 'Já protege as peças, mas ainda cai em garfos.', oi: 'Boa partida!' },
  { nome: 'Bento', r: 1150, nivel: 'Intermediário', p: 'bn', c: 3, d: 2, n: 6000, e: 155, x: 0.11, bio: 'Joga com calma e aproveita peça solta.', oi: 'Sem pressa. Pense bem.' },
  { nome: 'Lia', r: 1400, nivel: 'Bom jogador', p: 'wb', c: 4, d: 3, n: 10000, e: 110, x: 0.065, bio: 'Enxerga táticas curtas e raramente entrega peça.', oi: 'Cuidado com as diagonais.' },
  { nome: 'Otto', r: 1650, nivel: 'Avançado', p: 'br', c: 0, d: 4, n: 18000, e: 72, x: 0.03, bio: 'Sólido. Você vai precisar de um plano.', oi: 'Mostre o que sabe.' },
  { nome: 'Vera', r: 1950, nivel: 'Muito forte', p: 'wq', c: 2, d: 5, n: 30000, e: 50, x: 0.014, bio: 'Pune quase todo erro.', oi: 'Um erro basta.' },
  { nome: 'Sálvio', r: 2300, nivel: 'Força máxima', p: 'bk', c: 1, d: 0, n: 500000, e: 0, x: 0, bio: 'O motor com tudo que o seu aparelho aguenta. Quase imbatível.', oi: 'Boa sorte.' }
];
const botGo = (b, ply) => b.e ? [`${b.d ? `depth ${b.d} ` : ''}nodes ${b.n}`, b.e > 40 ? 60 : 10] : [`nodes ${b.n}`, ply < 8 ? 4 : 1];
function botMove(b, r, legais, ply, rnd = Math.random) {
  if (b.x && rnd() < b.x) return legais[Math.floor(rnd() * legais.length)];
  const e = b.e || (ply < 8 ? 14 : 0), g = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(6.2832 * rnd()), v = l => l.mate != null ? (l.mate > 0 ? 3000 - l.mate * 20 : -3000 - l.mate * 20) : Math.max(-2000, Math.min(2000, l.cp));
  let best = r.best, top = -1e9; for (const l of r.lines || []) { const s = v(l) + e * g(); if (l.pv[0] && s > top) { top = s; best = l.pv[0]; } } return legais.includes(best) ? best : legais[0];
}
if (typeof module !== 'undefined') module.exports = { BOTS, botGo, botMove, LINES, readGame, pgnToJson, stats, analyseGame, summary, diagnose, explain, looseTarget, uciEngine, openingName, cleanMoves, say, mvInfo, winP };
