// Servidor do Lance a Lance: contas, amigos, desafios, partidas ao vivo e chat.
// Um único Durable Object (Sala) guarda tudo em SQLite e mantém as conexões abertas.
import { DurableObject } from 'cloudflare:workers';
import { Chess } from 'chess.js';

const PACOTE = 'https://raw.githubusercontent.com/camundejoao-dotcom/app-de-analise-de-partidas-do-chess.com/download/';

const CERT = '5ed6eb9cdd114bd029f7779dfe7664143975b7e8e32fdbf35b5090cae480b5e3'.toUpperCase().match(/../g).join(':');

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === '/ws') return req.headers.get('Upgrade') === 'websocket' ? env.SALA.get(env.SALA.idFromName('sala')).fetch(req) : new Response('websocket', { status: 426 });
    if (u.pathname === '/avisos' && req.method === 'POST') return env.SALA.get(env.SALA.idFromName('sala')).fetch(req);
    // Prova ao Android que os links /j/CODIGO podem abrir direto no app.
    if (u.pathname === '/.well-known/assetlinks.json') return Response.json([{ relation: ['delegate_permission/common.handle_all_urls'], target: { namespace: 'android_app', package_name: 'br.lancealance.app', sha256_cert_fingerprints: [CERT] } }]);
    if (u.pathname === '/saude') return new Response('ok', { headers: { 'Access-Control-Allow-Origin': '*' } });
    // Qualquer outro endereço (/, /j/CODIGO) abre o próprio app, sempre na versão publicada.
    if (u.pathname !== '/' && !/^\/j\/[A-Z0-9]{6}$/i.test(u.pathname)) return new Response('Página não encontrada', { status: 404 });
    try {
      const t = await (await fetch(PACOTE + 'atualizacao.txt', { cf: { cacheTtl: 60 } })).text(), v = t.match(/^versao=(\d+)$/m)[1];
      const r = await fetch(PACOTE + `app-${v}.html.gz`, { cf: { cacheTtl: 86400, cacheEverything: true } }); if (!r.ok) throw 0;
      return new Response(r.body, { encodeBody: 'manual', headers: { 'Content-Type': 'text/html; charset=utf-8', 'Content-Encoding': 'gzip', 'Cache-Control': 'public, max-age=60', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer' } });
    } catch { return new Response('O aplicativo está indisponível agora. Tente de novo em um minuto.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
  }
};

const MIN = 6e4, DIA = 864e5, TEMPOS = ['3+2', '5+0', '5+3', '10+0', '10+5', '15+10', '30+0'];
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async s => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
const senhaHash = async (p, salt) => hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: 100000, salt: new TextEncoder().encode(salt) }, await crypto.subtle.importKey('raw', new TextEncoder().encode(p), 'PBKDF2', false, ['deriveBits']), 256));
const igual = (a, b) => { let d = a.length ^ b.length; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return !d; };
const codigo = () => [...crypto.getRandomValues(new Uint8Array(6))].map(x => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x % 32]).join('');
class Aviso extends Error {}
const erro = m => { throw new Aviso(m); };

export class Sala extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql; this.vivos = new Map(); this.freio = new Map();
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS u(id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT, chave TEXT UNIQUE, sal TEXT, hash TEXT, chess TEXT DEFAULT '', pts REAL DEFAULT 1200, v INT DEFAULT 0, e INT DEFAULT 0, d INT DEFAULT 0, criado INT);
      CREATE TABLE IF NOT EXISTS s(h TEXT PRIMARY KEY, uid INT, t INT);
      CREATE INDEX IF NOT EXISTS s_uid ON s(uid);
      CREATE TABLE IF NOT EXISTS a(de INT, para INT, ok INT, PRIMARY KEY(de, para)) WITHOUT ROWID;
      CREATE INDEX IF NOT EXISTS a_para ON a(para);
      CREATE TABLE IF NOT EXISTS b(de INT, para INT, PRIMARY KEY(de, para)) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS g(id INTEGER PRIMARY KEY AUTOINCREMENT, cod TEXT UNIQUE, dono INT, alvo INT, cor TEXT, w INT, b INT, base INT, inc INT, lances TEXT DEFAULT '', tw INT, tb INT, ult INT, st INT DEFAULT 0, res TEXT, como TEXT, oferta INT, chat TEXT DEFAULT '[]', dp INT DEFAULT 0, criado INT);
      CREATE INDEX IF NOT EXISTS g_st ON g(st);
      CREATE INDEX IF NOT EXISTS g_w ON g(w);
      CREATE INDEX IF NOT EXISTS g_b ON g(b);`);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  q(s, ...a) { return this.sql.exec(s, ...a).toArray(); }
  um(s, ...a) { return this.q(s, ...a)[0]; }

  // Consulta do app fechado: uma linha por aviso, "chave<TAB>título<TAB>texto". Não conta como estar online.
  async avisos(req) {
    if (!this.limite('v' + (req.headers.get('CF-Connecting-IP') || 'local'), 300, MIN)) return new Response('', { status: 429 });
    const s = this.um('SELECT uid FROM s WHERE h=?', await sha((req.headers.get('Authorization') || '').replace(/^Bearer /, ''))); if (!s) return new Response('', { status: 401 });
    const l = this.q('SELECT * FROM g WHERE st=0 AND alvo=? AND criado>?', s.uid, Date.now() - DIA).map(g => { const [b, i] = this.tc(g).split('+'); return `g${g.id}\t${this.pessoa(g.dono).nome} desafiou você\tPartida de ${b} min${+i ? ` + ${i} s por lance` : ''}. Toque para jogar.`; });
    for (const r of this.q('SELECT de FROM a WHERE para=? AND ok=0 LIMIT 5', s.uid)) l.push(`a${r.de}\t${this.pessoa(r.de).nome} quer ser seu amigo\tToque para responder.`);
    return new Response(l.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
  async fetch(req) {
    if (new URL(req.url).pathname === '/avisos') return this.avisos(req);
    const [c, s] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(s); s.serializeAttachment({ ip: req.headers.get('CF-Connecting-IP') || 'local', t: Date.now() });
    return new Response(null, { status: 101, webSocket: c });
  }

  // ---------- conexões ----------
  eu(ws) { return ws.deserializeAttachment()?.uid || 0; }
  socks(uid, menos) {
    return this.ctx.getWebSockets().filter(w => { if (w === menos || w.readyState !== 1) return false; const a = w.deserializeAttachment(); if (a?.uid !== uid) return false; const p = this.ctx.getWebSocketAutoResponseTimestamp(w); return Date.now() - Math.max(a.t, p ? +p : 0) < 150000; });
  }
  online(uid, menos) { return this.socks(uid, menos).length > 0; }
  manda(uid, m) { const s = JSON.stringify(m); for (const w of this.socks(uid)) try { w.send(s); } catch {} }
  limite(k, n, ms) { const t = Date.now(), l = (this.freio.get(k) || []).filter(x => t - x < ms); if (l.length >= n) return false; l.push(t); this.freio.set(k, l); if (this.freio.size > 5000) this.freio.clear(); return true; }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > 2000) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    const at = ws.deserializeAttachment(); if (!this.limite('w' + at.ip + (at.uid || ''), 60, 10000)) return ws.send(JSON.stringify({ t: 'r', id: m.id, erro: 'Calma, foram pedidos demais. Espere alguns segundos.' }));
    try {
      const f = ACOES[m.t]; if (!f) erro('Atualize o aplicativo para usar esta função.');
      if (!at.uid && !f.livre) erro('Entre na sua conta.');
      const r = await f.call(this, m, at.uid, ws, at); ws.send(JSON.stringify({ t: 'r', id: m.id, ok: r ?? true }));
    } catch (e) { if (!(e instanceof Aviso)) console.error(e.stack || e); try { ws.send(JSON.stringify({ t: 'r', id: m.id, erro: e instanceof Aviso ? e.message : 'Algo deu errado. Tente de novo.' })); } catch {} }
  }
  webSocketClose(ws) { const uid = this.eu(ws); try { ws.close(); } catch {} if (uid && !this.online(uid, ws)) this.presenca(uid, ws); }
  webSocketError(ws) { this.webSocketClose(ws); }
  presenca(uid) { for (const f of this.amigos(uid)) if (this.online(f)) this.lista(f); const g = this.jogo(uid); if (g) this.manda(g.w === uid ? g.b : g.w, { t: 'conexao', g: g.id, on: this.online(uid) }); }

  // ---------- pessoas ----------
  pessoa(id) { const u = this.um('SELECT id,nome,chess,pts FROM u WHERE id=?', id); return u ? { id: u.id, nome: u.nome, chess: u.chess, pts: Math.round(u.pts), on: this.online(u.id) } : { id: 0, nome: 'conta excluída', chess: '', pts: 0, on: false }; }
  amigos(uid) { return this.q('SELECT CASE WHEN de=?1 THEN para ELSE de END x FROM a WHERE ok=1 AND (de=?1 OR para=?1)', uid).map(r => r.x); }
  bloq(a, b) { return !!this.um('SELECT 1 FROM b WHERE (de=?1 AND para=?2) OR (de=?2 AND para=?1)', a, b); }
  jogo(uid) { return this.um('SELECT * FROM g WHERE st=1 AND (w=?1 OR b=?1)', uid); }
  estado(uid) {
    const u = this.um('SELECT id,nome,chess,pts,v,e,d FROM u WHERE id=?', uid), g = this.jogo(uid), desde = Date.now() - DIA;
    return { eu: { ...u, pts: Math.round(u.pts) }, amigos: this.amigos(uid).map(x => ({ ...this.pessoa(x), jogando: !!this.jogo(x) })),
      pedidos: this.q('SELECT de FROM a WHERE para=? AND ok=0', uid).map(r => this.pessoa(r.de)), enviados: this.q('SELECT para FROM a WHERE de=? AND ok=0', uid).map(r => this.pessoa(r.para)),
      convites: this.q('SELECT * FROM g WHERE st=0 AND alvo=? AND criado>?', uid, desde).map(g => this.convite(g)), meus: this.q('SELECT * FROM g WHERE st=0 AND dono=? AND criado>?', uid, desde).map(g => this.convite(g)),
      bloqueados: this.q('SELECT para FROM b WHERE de=?', uid).map(r => this.pessoa(r.para)), jogo: g ? g.id : 0,
      ultimas: this.q("SELECT id,w,b,res,como,base,inc,criado FROM g WHERE st=2 AND res!='x' AND (w=?1 OR b=?1) ORDER BY id DESC LIMIT 100", uid).map(g => ({ id: g.id, cor: g.w === uid ? 'w' : 'b', res: g.res, como: g.como, tempo: this.tc(g), t: g.criado, op: this.pessoa(g.w === uid ? g.b : g.w).nome })) };
  }
  lista(uid) { if (this.online(uid)) this.manda(uid, { t: 'estado', ...this.estado(uid) }); }
  async abre(uid, ws) { const tok = rnd(24); this.q('INSERT INTO s VALUES(?,?,?)', await sha(tok), uid, Date.now()); this.q('DELETE FROM s WHERE uid=?1 AND h NOT IN (SELECT h FROM s WHERE uid=?1 ORDER BY t DESC LIMIT 8)', uid); return this.liga(uid, ws, tok); }
  liga(uid, ws, tok) { const antes = this.online(uid); ws.serializeAttachment({ ...ws.deserializeAttachment(), uid, t: Date.now() }); if (!antes) this.presenca(uid); return { tok, agora: Date.now(), ...this.estado(uid) }; }

  // ---------- partidas ----------
  tc(g) { return g.base / MIN + '+' + g.inc / 1000; }
  convite(g) { return { id: g.id, cod: g.cod, de: this.pessoa(g.dono), para: g.alvo ? this.pessoa(g.alvo) : null, tempo: this.tc(g), cor: g.cor, t: g.criado }; }
  novo(uid, m, alvo) {
    const [b, i] = (TEMPOS.includes(m.tempo) ? m.tempo : '10+0').split('+').map(Number); let cod; do cod = codigo(); while (this.um('SELECT 1 FROM g WHERE cod=?', cod));
    return this.um('INSERT INTO g(cod,dono,alvo,cor,base,inc,criado) VALUES(?,?,?,?,?,?,?) RETURNING *', cod, uid, alvo, ['w', 'b'].includes(m.cor) ? m.cor : '', b * MIN, i * 1000, Date.now());
  }
  comeca(g, uid) {
    if (this.jogo(uid)) erro('Termine sua partida atual primeiro.'); if (this.jogo(g.dono)) erro('Essa pessoa já está em outra partida.');
    if (!this.online(g.dono)) { // quem desafiou saiu: o convite volta para essa pessoa, que recebe o aviso
      this.q('DELETE FROM g WHERE id=? OR (st=0 AND dono=? AND alvo=?)', g.id, uid, g.dono); this.novo(uid, { tempo: this.tc(g), cor: g.cor === 'w' ? 'b' : g.cor === 'b' ? 'w' : '' }, g.dono); this.lista(uid); return { espera: this.pessoa(g.dono).nome };
    }
    const dono = g.cor || (crypto.getRandomValues(new Uint8Array(1))[0] & 1 ? 'w' : 'b'), w = dono === 'w' ? g.dono : uid, b = dono === 'w' ? uid : g.dono;
    this.q('UPDATE g SET st=1,w=?,b=?,tw=base,tb=base,ult=?,criado=? WHERE id=?', w, b, Date.now(), Date.now(), g.id);
    // os outros convites destes dois perdem a validade
    const outros = this.q('SELECT dono,alvo FROM g WHERE st=0 AND dono IN (?1,?2)', w, b); this.q('DELETE FROM g WHERE st=0 AND dono IN (?1,?2)', w, b);
    this.solta(g.id); for (const x of new Set([w, b, ...outros.map(o => o.alvo)])) if (x) this.lista(x); this.relogio(); return { jogo: g.id };
  }
  viva(id) { let v = this.vivos.get(id); if (!v) { const g = this.um('SELECT * FROM g WHERE id=?', id); if (!g) erro('Partida não encontrada.'); const c = new Chess(); for (const l of g.lances.split(' ').filter(Boolean)) c.move({ from: l.slice(0, 2), to: l.slice(2, 4), promotion: l[4] }); v = { g, c }; if (g.st === 1) this.vivos.set(id, v); } return v; }
  minha(id, uid) { const v = this.viva(+id); if (v.g.w !== uid && v.g.b !== uid) erro('Esta partida não é sua.'); return v; }
  foto(g) {
    const n = g.lances ? g.lances.split(' ').length : 0, agora = Date.now(), gasto = g.st === 1 && n >= 1 ? agora - g.ult : 0, t = { w: g.tw, b: g.tb }; t[n % 2 ? 'b' : 'w'] -= gasto;
    return { id: g.id, w: this.pessoa(g.w), b: this.pessoa(g.b), base: g.base, inc: g.inc, lances: g.lances, tw: Math.max(0, t.w), tb: Math.max(0, t.b), em: agora, st: g.st, res: g.res, como: g.como, oferta: g.oferta, chat: JSON.parse(g.chat), dp: g.dp, criado: g.criado };
  }
  solta(id) { const { g } = this.viva(id), m = { t: 'jogo', g: this.foto(g) }; this.manda(g.w, m); this.manda(g.b, m); }
  grava(g) { this.q('UPDATE g SET lances=?,tw=?,tb=?,ult=?,oferta=?,chat=? WHERE id=?', g.lances, g.tw, g.tb, g.ult, g.oferta, g.chat, g.id); }
  fim(g, res, como) { // res: w, b, = ou x (anulada)
    if (g.st !== 1) return; g.st = 2; g.res = res; g.como = como; g.oferta = null;
    if (res !== 'x') {
      const p = i => this.um('SELECT pts FROM u WHERE id=?', i)?.pts ?? 1200, a = p(g.w), b = p(g.b), s = res === 'w' ? 1 : res === 'b' ? 0 : .5, dp = 32 * (s - 1 / (1 + 10 ** ((b - a) / 400))); g.dp = Math.round(dp);
      const c = x => x === 1 ? 'v' : x ? 'e' : 'd'; this.q(`UPDATE u SET pts=pts+?,${c(s)}=${c(s)}+1 WHERE id=?`, dp, g.w); this.q(`UPDATE u SET pts=pts-?,${c(1 - s)}=${c(1 - s)}+1 WHERE id=?`, dp, g.b);
    }
    this.grava(g); this.q('UPDATE g SET st=2,res=?,como=?,dp=? WHERE id=?', res, como, g.dp, g.id); this.vivos.delete(g.id);
    const m = { t: 'jogo', g: this.foto(g) }; for (const x of [g.w, g.b]) { this.manda(x, m); this.lista(x); for (const f of this.amigos(x)) if (f !== g.w && f !== g.b) this.lista(f); }
  }
  prazo(g) { const n = g.lances ? g.lances.split(' ').length : 0; return n < 2 ? g.ult + MIN : g.ult + (n % 2 ? g.tb : g.tw); }
  esgotou(v) { // devolve true se a partida acabou por tempo
    const { g, c } = v; if (g.st !== 1 || Date.now() < this.prazo(g)) return false; const n = c.history().length;
    if (n < 2) this.fim(g, 'x', 'ninguém jogou o primeiro lance a tempo');
    else { const t = c.turn(), o = t === 'w' ? 'b' : 'w'; g[t === 'w' ? 'tw' : 'tb'] = 0; const so = c.board().flat().filter(p => p && p.color === o); so.length === 1 || (so.length === 2 && so.some(p => 'bn'.includes(p.type))) ? this.fim(g, '=', 'tempo, sem peças para dar mate') : this.fim(g, o, 'tempo'); }
    return true;
  }
  relogio() { const p = this.q('SELECT * FROM g WHERE st=1').map(g => this.prazo(this.vivos.get(g.id)?.g || g)); if (p.length) this.ctx.storage.setAlarm(Math.max(Date.now() + 50, Math.min(...p) + 30)); else this.ctx.storage.setAlarm(Date.now() + DIA); }
  async alarm() {
    for (const { id } of this.q('SELECT id FROM g WHERE st=1')) this.esgotou(this.viva(id));
    this.q('DELETE FROM g WHERE st=0 AND criado<?', Date.now() - DIA); this.q("DELETE FROM g WHERE st=2 AND res='x' AND criado<?", Date.now() - DIA); /* só as anuladas somem; o histórico fica */ this.q('DELETE FROM s WHERE t<?', Date.now() - 365 * DIA); this.relogio();
  }
}

const NOME = /^[A-Za-z0-9_]{3,16}$/, acao = (f, livre) => Object.assign(f, { livre });
const amigoDe = (s, uid, id) => { if (!s.amigos(uid).includes(+id)) erro('Vocês ainda não são amigos.'); };
const ACOES = {
  hora: acao(() => Date.now(), 1),
  criar: acao(async function (m, _, ws, at) {
    const nome = String(m.nome || '').trim(), senha = String(m.senha || ''); if (!NOME.test(nome)) erro('O nome precisa ter de 3 a 16 letras, números ou _, sem espaço nem acento.'); if (senha.length < 6 || senha.length > 100) erro('A senha precisa ter pelo menos 6 caracteres.');
    if (this.um('SELECT 1 FROM u WHERE chave=?', nome.toLowerCase())) erro('Esse nome já existe. Escolha outro.');
    if (at.ip !== 'local' && !this.limite('c' + at.ip, 30, 36e5)) erro('Muitas contas criadas nesta rede. Tente daqui a uma hora.');
    const sal = rnd(16), hash = await senhaHash(senha, sal); if (this.um('SELECT 1 FROM u WHERE chave=?', nome.toLowerCase())) erro('Esse nome já existe. Escolha outro.');
    return this.abre(this.um('INSERT INTO u(nome,chave,sal,hash,criado) VALUES(?,?,?,?,?) RETURNING id', nome, nome.toLowerCase(), sal, hash, Date.now()).id, ws);
  }, 1),
  entrar: acao(async function (m, _, ws, at) {
    const k = String(m.nome || '').trim().toLowerCase(); if (!this.limite('e' + at.ip + k, 8, 10 * MIN) || !this.limite('e' + k, 40, 10 * MIN)) erro('Muitas tentativas. Espere 10 minutos.');
    const u = this.um('SELECT id,sal,hash FROM u WHERE chave=?', k), h = await senhaHash(String(m.senha || '').slice(0, 100), u ? u.sal : 'x'); if (!u || !igual(h, u.hash)) erro('Nome ou senha não conferem.'); return this.abre(u.id, ws);
  }, 1),
  token: acao(async function (m, _, ws) { const s = this.um('SELECT uid FROM s WHERE h=?', await sha(String(m.tok || ''))); if (!s) return { invalido: 1 }; return this.liga(s.uid, ws); }, 1),
  convite: acao(function (m) { const g = this.um('SELECT * FROM g WHERE cod=? AND st=0 AND criado>?', String(m.cod || '').toUpperCase(), Date.now() - DIA); if (!g) erro('Este desafio já foi usado ou expirou. Peça outro link.'); return this.convite(g); }, 1),
  async sair(m, uid, ws) { this.q('DELETE FROM s WHERE h=?', await sha(String(m.tok || ''))); const a = ws.deserializeAttachment(); delete a.uid; ws.serializeAttachment(a); if (!this.online(uid)) this.presenca(uid); },
  async excluir(m, uid) {
    if (!this.limite('x' + uid, 5, 10 * MIN)) erro('Muitas tentativas. Espere 10 minutos.'); const u = this.um('SELECT sal,hash FROM u WHERE id=?', uid); if (!igual(await senhaHash(String(m.senha || '').slice(0, 100), u.sal), u.hash)) erro('A senha não confere.');
    const g = this.jogo(uid); if (g) this.fim(this.viva(g.id).g, g.w === uid ? 'b' : 'w', 'desistência'); const am = this.amigos(uid);
    for (const [t, c] of [['u', 'id'], ['s', 'uid']]) this.q(`DELETE FROM ${t} WHERE ${c}=?`, uid); this.q('DELETE FROM a WHERE de=?1 OR para=?1', uid); this.q('DELETE FROM b WHERE de=?1 OR para=?1', uid); this.q('DELETE FROM g WHERE st=0 AND (dono=?1 OR alvo=?1)', uid);
    for (const r of this.q('SELECT id,chat FROM g WHERE w=?1 OR b=?1', uid)) this.q('UPDATE g SET chat=? WHERE id=?', JSON.stringify(JSON.parse(r.chat).filter(x => x[0] !== uid)), r.id);
    for (const w of this.ctx.getWebSockets()) if (this.eu(w) === uid) { const a = w.deserializeAttachment(); delete a.uid; w.serializeAttachment(a); } am.forEach(x => this.lista(x));
  },
  chess(m, uid) { const c = String(m.chess || '').trim(); if (c && !/^[\w-]{1,40}$/.test(c)) erro('Nome do Chess.com inválido.'); this.q('UPDATE u SET chess=? WHERE id=?', c, uid); this.lista(uid); },
  buscar(m, uid) { const k = String(m.q || '').toLowerCase().replace(/[^a-z0-9_]/g, ''); if (k.length < 2) return []; return this.q("SELECT id FROM u WHERE chave>=?1 AND chave<?1||'~' AND id!=?2 ORDER BY chave LIMIT 6", k, uid).filter(r => !this.bloq(uid, r.id)).map(r => this.pessoa(r.id)); },
  amigo(m, uid) {
    const u = this.um('SELECT id FROM u WHERE chave=?', String(m.nome || '').trim().toLowerCase()); if (!u || this.bloq(uid, u.id)) erro('Não encontrei ninguém com esse nome.'); if (u.id === uid) erro('Esse é você.'); if (this.amigos(uid).includes(u.id)) erro('Vocês já são amigos.');
    if (this.um('SELECT 1 FROM a WHERE de=? AND para=?', u.id, uid)) this.q('UPDATE a SET ok=1 WHERE de=? AND para=?', u.id, uid); else { if (!this.limite('a' + uid, 20, 36e5)) erro('Muitos pedidos de amizade. Espere um pouco.'); this.q('INSERT OR IGNORE INTO a VALUES(?,?,0)', uid, u.id); this.manda(u.id, { t: 'aviso', tipo: 'pedido', de: this.pessoa(uid) }); }
    this.lista(uid); this.lista(u.id);
  },
  aceitar(m, uid) { this.q('UPDATE a SET ok=1 WHERE de=? AND para=?', +m.uid, uid); this.lista(uid); this.lista(+m.uid); this.manda(+m.uid, { t: 'aviso', tipo: 'aceito', de: this.pessoa(uid) }); },
  remover(m, uid) { this.q('DELETE FROM a WHERE (de=?1 AND para=?2) OR (de=?2 AND para=?1)', uid, +m.uid); this.lista(uid); this.lista(+m.uid); },
  bloquear(m, uid) { if (+m.uid === uid || !this.um('SELECT 1 FROM u WHERE id=?', +m.uid)) return; this.q('DELETE FROM a WHERE (de=?1 AND para=?2) OR (de=?2 AND para=?1)', uid, +m.uid); this.q('DELETE FROM g WHERE st=0 AND ((dono=?1 AND alvo=?2) OR (dono=?2 AND alvo=?1))', uid, +m.uid); this.q('INSERT OR IGNORE INTO b VALUES(?,?)', uid, +m.uid); this.lista(uid); this.lista(+m.uid); },
  desbloquear(m, uid) { this.q('DELETE FROM b WHERE de=? AND para=?', uid, +m.uid); this.lista(uid); },
  desafiar(m, uid) {
    const o = +m.uid; amigoDe(this, uid, o); if (this.jogo(uid)) erro('Termine sua partida atual primeiro.'); if (!this.limite('d' + uid, 12, MIN)) erro('Muitos desafios seguidos. Espere um pouco.');
    this.q('DELETE FROM g WHERE st=0 AND dono=? AND alvo=?', uid, o); const g = this.novo(uid, m, o); this.lista(uid); this.lista(o); this.manda(o, { t: 'aviso', tipo: 'desafio', c: this.convite(g) }); return { on: this.online(o) };
  },
  link(m, uid) { if (this.jogo(uid)) erro('Termine sua partida atual primeiro.'); if (!this.limite('d' + uid, 12, MIN)) erro('Muitos desafios seguidos. Espere um pouco.'); this.q('DELETE FROM g WHERE st=0 AND dono=? AND alvo IS NULL', uid); const g = this.novo(uid, m, null); this.lista(uid); return this.convite(g); },
  jogar(m, uid) { const g = this.um('SELECT * FROM g WHERE cod=? AND st=0', String(m.cod || '').toUpperCase()); if (!g || (g.alvo && g.alvo !== uid)) erro('Este desafio já foi usado ou expirou. Peça outro link.'); if (g.dono === uid) erro('Este desafio é seu. Envie para outra pessoa.'); if (this.bloq(uid, g.dono)) erro('Este desafio não está disponível.'); return this.comeca(g, uid); },
  recusar(m, uid) { const g = this.um('SELECT * FROM g WHERE cod=? AND st=0 AND (dono=?2 OR alvo=?2)', String(m.cod || ''), uid); if (!g) return; this.q('DELETE FROM g WHERE id=?', g.id); this.lista(g.dono); if (g.alvo) this.lista(g.alvo); if (g.dono !== uid) this.manda(g.dono, { t: 'aviso', tipo: 'recusado', de: this.pessoa(uid) }); },
  ver(m, uid) { const v = this.minha(m.g, uid); this.esgotou(v); return this.foto(this.viva(+m.g).g); },
  lance(m, uid) {
    const v = this.minha(m.g, uid), { g, c } = v; if (g.st !== 1 || this.esgotou(v)) erro('A partida já terminou.'); const n = c.history().length, eu = g.w === uid ? 'w' : 'b';
    if (m.n !== n || c.turn() !== eu) erro('Não é sua vez.'); let l; try { l = c.move({ from: String(m.u).slice(0, 2), to: String(m.u).slice(2, 4), promotion: String(m.u)[4] }); } catch { erro('Lance inválido.'); }
    const t = Date.now(); if (n >= 1) { const k = eu === 'w' ? 'tw' : 'tb'; g[k] = Math.max(1, g[k] - (t - g.ult)) + g.inc; } g.ult = t; g.lances += (g.lances ? ' ' : '') + l.lan; if (g.oferta && g.oferta !== uid) g.oferta = null;
    if (c.isGameOver()) return void this.fim(g, c.isCheckmate() ? eu : '=', c.isCheckmate() ? 'xeque-mate' : c.isStalemate() ? 'rei afogado' : c.isThreefoldRepetition() ? 'repetição' : c.isInsufficientMaterial() ? 'falta de peças' : 'regra dos 50 lances');
    this.grava(g); const x = { t: 'lance', g: g.id, n, u: l.lan, tw: g.tw, tb: g.tb, em: g.ult, oferta: g.oferta }; this.manda(g.w, x); this.manda(g.b, x); this.relogio();
  },
  desistir(m, uid) { const v = this.minha(m.g, uid), { g, c } = v; if (g.st !== 1 || this.esgotou(v)) return; c.history().length < 2 ? this.fim(g, 'x', 'partida cancelada no início') : this.fim(g, g.w === uid ? 'b' : 'w', 'desistência'); },
  empate(m, uid) { const v = this.minha(m.g, uid), { g, c } = v; if (g.st !== 1 || this.esgotou(v)) return; if (m.nao) { if (g.oferta !== uid) g.oferta = null; } else if (g.oferta && g.oferta !== uid) return void this.fim(g, '=', 'acordo'); else { if (c.history().length < 2) erro('Jogue pelo menos um lance antes.'); if (!this.limite('o' + uid + g.id, 3, 2 * MIN)) erro('Você já propôs empate há pouco.'); g.oferta = uid; } this.grava(g); const x = { t: 'oferta', g: g.id, de: g.oferta }; this.manda(g.w, x); this.manda(g.b, x); },
  chat(m, uid) {
    const { g } = this.minha(m.g, uid), txt = String(m.txt || '').replace(/\s+/g, ' ').trim().slice(0, 200); if (!txt) return; const o = g.w === uid ? g.b : g.w; if (this.bloq(uid, o)) erro('O chat está fechado nesta partida.'); if (!this.limite('m' + uid, 6, 8000)) erro('Devagar com as mensagens.');
    const l = [...JSON.parse(g.chat), [uid, txt]].slice(-80); g.chat = JSON.stringify(l); this.q('UPDATE g SET chat=? WHERE id=?', g.chat, g.id); const x = { t: 'chat', g: g.id, m: [uid, txt] }; this.manda(g.w, x); this.manda(g.b, x);
  },
  revanche(m, uid) {
    const { g } = this.minha(m.g, uid); if (g.st !== 2) return; const o = g.w === uid ? g.b : g.w; if (this.bloq(uid, o)) erro('Essa pessoa não está disponível.'); if (!this.online(o)) erro('Essa pessoa saiu do app.');
    const r = this.um('SELECT * FROM g WHERE st=0 AND dono=? AND alvo=?', o, uid); if (r) return this.comeca(r, uid); if (this.jogo(uid)) erro('Termine sua partida atual primeiro.'); if (!this.limite('d' + uid, 12, MIN)) erro('Muitos desafios seguidos. Espere um pouco.');
    this.q('DELETE FROM g WHERE st=0 AND dono=? AND alvo=?', uid, o); const n = this.novo(uid, { tempo: this.tc(g), cor: g.w === uid ? 'b' : 'w' }, o); this.lista(uid); this.lista(o); this.manda(o, { t: 'aviso', tipo: 'revanche', c: this.convite(n), g: g.id });
  }
};
