// Servidor do Lance a Lance: contas, amigos, desafios, partidas ao vivo e chat.
// Um único Durable Object (Sala) guarda tudo em SQLite e mantém as conexões abertas.
import { DurableObject } from 'cloudflare:workers';
import { Chess } from 'chess.js';
import PROBLEMAS from './problemas.json';
import baixar from '../publico/baixar.html';
import icone from '../publico/icone.png';
import previa from '../publico/previa.jpg';
import convite from '../publico/convite.jpg';
import telaInicio from '../publico/tela-inicio.webp';
import telaJogo from '../publico/tela-jogo.webp';
import p0 from '../publico/pecas-classicas.webp';
import p1 from '../publico/pecas-sertao.webp';
import p2 from '../publico/pecas-cordel.webp';
import p3 from '../publico/pecas-talho.webp';
import p4 from '../publico/pecas-tintas.webp';
import p5 from '../publico/pecas-traco.webp';

const PAGINAS = { '/baixar': [baixar, 'text/html; charset=utf-8', 300], '/icone.png': [icone, 'image/png'], '/previa.jpg': [previa, 'image/jpeg'], '/convite.jpg': [convite, 'image/jpeg'], '/tela-inicio.webp': [telaInicio, 'image/webp'], '/tela-jogo.webp': [telaJogo, 'image/webp'], '/pecas-classicas.webp': [p0, 'image/webp'], '/pecas-sertao.webp': [p1, 'image/webp'], '/pecas-cordel.webp': [p2, 'image/webp'], '/pecas-talho.webp': [p3, 'image/webp'], '/pecas-tintas.webp': [p4, 'image/webp'], '/pecas-traco.webp': [p5, 'image/webp'] };
// O navegador guarda as imagens por um dia. O ?v= muda sozinho quando a imagem muda, e ninguém fica vendo a antiga.
for (const [k, [d, t]] of Object.entries(PAGINAS)) if (t.startsWith('image/')) { let n = 5381; for (const x of new Uint8Array(d)) n = (n * 33 ^ x) >>> 0; PAGINAS['/baixar'][0] = PAGINAS['/baixar'][0].replaceAll(k + '"', `${k}?v=${n.toString(36)}"`); }

const PACOTE = 'https://raw.githubusercontent.com/camundejoao-dotcom/app-de-analise-de-partidas-do-chess.com/download/';

const CERT = '5ed6eb9cdd114bd029f7779dfe7664143975b7e8e32fdbf35b5090cae480b5e3'.toUpperCase().match(/../g).join(':');

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === '/ws') return req.headers.get('Upgrade') === 'websocket' ? env.SALA.get(env.SALA.idFromName('sala')).fetch(req) : new Response('websocket', { status: 426 });
    if ((u.pathname === '/avisos' && req.method === 'POST') || u.pathname === '/saude/toque') return env.SALA.get(env.SALA.idFromName('sala')).fetch(req);
    // Prova ao Android que os links /j/CODIGO podem abrir direto no app.
    if (u.pathname === '/.well-known/assetlinks.json') return Response.json([{ relation: ['delegate_permission/common.handle_all_urls'], target: { namespace: 'android_app', package_name: 'br.lancealance.app', sha256_cert_fingerprints: [CERT] } }]);
    if (u.pathname === '/saude') return new Response('ok', { headers: { 'Access-Control-Allow-Origin': '*' } });
    // Página /baixar (em publico/): o APK e o número da versão saem sempre do que está publicado.
    const pg = PAGINAS[u.pathname.replace(/(.)\/$/, '$1')]; if (pg) return new Response(req.method === 'HEAD' ? null : pg[0], { headers: { 'Content-Type': pg[1], 'Cache-Control': `public, max-age=${pg[2] || 86400}` } });
    if (u.pathname === '/versao') try { const t = await (await fetch(PACOTE + 'atualizacao.txt', { cf: { cacheTtl: 60 } })).text(), h = await fetch(PACOTE + 'lance-a-lance.apk', { method: 'HEAD', headers: { 'Accept-Encoding': 'identity' } }), n = +h.headers.get('Content-Length'); return Response.json({ nome: t.match(/^nome=(.+)$/m)[1], mb: n > 5e5 ? (n / 1e6).toFixed(1).replace('.', ',') : '' }, { headers: { 'Cache-Control': 'public, max-age=300' } }); } catch { return Response.json({}, { status: 503 }); }
    if (u.pathname === '/lance-a-lance.apk') { const r = await fetch(PACOTE + 'lance-a-lance.apk', { cf: { cacheTtlByStatus: { '200-299': 300, '300-599': 0 }, cacheEverything: true } }); if (!r.ok) return new Response('O download está indisponível agora. Tente de novo em um minuto.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      const h = { 'Content-Type': 'application/vnd.android.package-archive', 'Content-Disposition': 'attachment; filename="lance-a-lance.apk"', 'Cache-Control': 'public, max-age=300' }, n = r.headers.get('Content-Length'); if (n && !r.headers.get('Content-Encoding')) h['Content-Length'] = n; return new Response(req.method === 'HEAD' ? null : r.body, { headers: h }); }
    // Qualquer outro endereço (/, /j/CODIGO) abre o próprio app, sempre na versão publicada.
    if (u.pathname !== '/' && !/^\/j\/[A-Z0-9]{6}$/i.test(u.pathname)) return new Response('Página não encontrada', { status: 404 });
    try {
      const t = await (await fetch(PACOTE + 'atualizacao.txt', { cf: { cacheTtl: 60 } })).text(), v = t.match(/^versao=(\d+)$/m)[1];
      const tag = `W/"app-${v}"`, cab = { 'Cache-Control': 'public, max-age=60', ETag: tag }; if ((req.headers.get('If-None-Match') || '').includes(`app-${v}"`)) return new Response(null, { status: 304, headers: cab }); // já tem esta versão: não baixa 2 MB de novo
      const r = await fetch(PACOTE + `app-${v}.html.gz`, { cf: { cacheTtl: 86400, cacheEverything: true } }); if (!r.ok) throw 0;
      return new Response(r.body, { encodeBody: 'manual', headers: { 'Content-Type': 'text/html; charset=utf-8', 'Content-Encoding': 'gzip', ...cab, 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer' } });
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
      CREATE TABLE IF NOT EXISTS pu(fcm TEXT PRIMARY KEY, uid INT, s TEXT, t INT);
      CREATE INDEX IF NOT EXISTS pu_uid ON pu(uid);
      CREATE TABLE IF NOT EXISTS a(de INT, para INT, ok INT, PRIMARY KEY(de, para)) WITHOUT ROWID;
      CREATE INDEX IF NOT EXISTS a_para ON a(para);
      CREATE TABLE IF NOT EXISTS b(de INT, para INT, PRIMARY KEY(de, para)) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS g(id INTEGER PRIMARY KEY AUTOINCREMENT, cod TEXT UNIQUE, dono INT, alvo INT, cor TEXT, w INT, b INT, base INT, inc INT, lances TEXT DEFAULT '', tw INT, tb INT, ult INT, st INT DEFAULT 0, res TEXT, como TEXT, oferta INT, chat TEXT DEFAULT '[]', dp INT DEFAULT 0, criado INT);
      CREATE INDEX IF NOT EXISTS g_st ON g(st);
      CREATE INDEX IF NOT EXISTS g_w ON g(w);
      CREATE INDEX IF NOT EXISTS g_b ON g(b);
      CREATE INDEX IF NOT EXISTS g_vw ON g(w) WHERE st=1; CREATE INDEX IF NOT EXISTS g_vb ON g(b) WHERE st=1;
      CREATE TABLE IF NOT EXISTS gr(id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT, dono INT, cod TEXT UNIQUE, criado INT);
      CREATE TABLE IF NOT EXISTS gm(gr INT, uid INT, desde INT, lido INT, mudo INT DEFAULT 0, t INT, PRIMARY KEY(gr, uid)) WITHOUT ROWID;
      CREATE INDEX IF NOT EXISTS gm_uid ON gm(uid);
      CREATE TABLE IF NOT EXISTS ms(id INTEGER PRIMARY KEY AUTOINCREMENT, gr INT, uid INT, t INT, tipo TEXT, txt TEXT, x TEXT, resp INT, cod TEXT);
      CREATE INDEX IF NOT EXISTS ms_gr ON ms(gr, id);
      CREATE INDEX IF NOT EXISTS ms_cod ON ms(cod);
      CREATE TABLE IF NOT EXISTS vo(ms INT, uid INT, u TEXT, t INT, PRIMARY KEY(ms, uid)) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS pr(dia INT, uid INT, tent INT, ms INT, t INT, PRIMARY KEY(dia, uid)) WITHOUT ROWID;
      CREATE INDEX IF NOT EXISTS pr_uid ON pr(uid, dia);
      CREATE TABLE IF NOT EXISTS tor(id INTEGER PRIMARY KEY AUTOINCREMENT, gr INT, nome TEXT, dono INT, tempo TEXT, dias INT, st INT DEFAULT 0, criado INT, comeco INT, fim INT, camp TEXT DEFAULT '[]', tab TEXT);
      CREATE INDEX IF NOT EXISTS tor_gr ON tor(gr, id);
      CREATE TABLE IF NOT EXISTS jor(uid INTEGER PRIMARY KEY, xp INT, et INT, x TEXT, t INT);
      CREATE TABLE IF NOT EXISTS ti(tor INT, uid INT, t INT, PRIMARY KEY(tor, uid)) WITHOUT ROWID;`);
    if (!this.q('PRAGMA table_info(g)').some(c => c.name === 'tor')) this.sql.exec('ALTER TABLE g ADD COLUMN tor INT; CREATE INDEX g_tor ON g(tor);');
    if (!this.q('PRAGMA table_info(gr)').some(c => c.name === 'par')) this.sql.exec('ALTER TABLE gr ADD COLUMN par TEXT; CREATE UNIQUE INDEX gr_par ON gr(par);'); // conversa de duas pessoas: "menor-maior"
    if (!this.q('PRAGMA table_info(g)').some(c => c.name === 'dpb')) this.sql.exec('ALTER TABLE g ADD COLUMN dpb INT;');
    if (!this.q('PRAGMA table_info(g)').some(c => c.name === 'vt')) this.sql.exec('ALTER TABLE g ADD COLUMN vt TEXT; CREATE UNIQUE INDEX g_vt ON g(vt);'); // código do link para assistir: começa com 0, que nenhum outro código usa
    if (!this.q('PRAGMA table_info(u)').some(c => c.name === 'niv')) { // nivelamento e histórico da pontuação; o passado sai das partidas já jogadas
      this.sql.exec('ALTER TABLE u ADD COLUMN niv INT DEFAULT 0; CREATE TABLE IF NOT EXISTS hp(uid INT, t INT, pts INT); CREATE INDEX IF NOT EXISTS hp_uid ON hp(uid, t);');
      for (const { id, pts } of this.q('SELECT id,pts FROM u')) { let p = Math.round(pts); const l = []; for (const g of this.q("SELECT w,dp,criado FROM g WHERE st=2 AND res!='x' AND (w=?1 OR b=?1) ORDER BY id DESC", id)) { l.push([g.criado, p]); p -= g.w === id ? g.dp : -g.dp; } for (const [t, v] of l.reverse()) this.q('INSERT INTO hp VALUES(?,?,?)', id, t, v); }
    }
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  q(s, ...a) { return this.sql.exec(s, ...a).toArray(); }
  um(s, ...a) { return this.q(s, ...a)[0]; }

  // Consulta do app fechado: uma linha por aviso, "chave<TAB>título<TAB>texto". Não conta como estar online.
  async avisos(req) {
    if (!this.limite('v' + (req.headers.get('CF-Connecting-IP') || 'local'), 300, MIN)) return new Response('', { status: 429 });
    const hs = await sha((req.headers.get('Authorization') || '').replace(/^Bearer /, '')), s = this.um('SELECT uid FROM s WHERE h=?', hs); if (!s) return new Response('', { status: 401 });
    const fcm = req.headers.get('X-Toque') || ''; // endereço deste celular no serviço de notificações; vale enquanto a pessoa estiver conectada nele
    if (/^[\w:%.-]{20,400}$/.test(fcm) && !this.um('SELECT 1 FROM pu WHERE fcm=? AND s=?', fcm, hs)) { this.q('DELETE FROM pu WHERE s=?', hs); this.q('INSERT OR REPLACE INTO pu VALUES(?,?,?,?)', fcm, s.uid, hs, Date.now()); }
    const l = this.q('SELECT * FROM g WHERE st=0 AND alvo=? AND criado>?', s.uid, Date.now() - DIA).map(g => { const [b, i] = this.tc(g).split('+'); return `g${g.id}\t${this.pessoa(g.dono).nome} desafiou você\tPartida de ${b} min${+i ? ` + ${i} s por lance` : ''}. Toque para jogar.`; });
    const j = this.jogo(s.uid); if (j && nl(j) < 2 && !this.olhando(s.uid)) l.push(`j${j.id}\tSua partida contra ${this.nome(j.w === s.uid ? j.b : j.w)} começou\tToque para jogar.`);
    for (const r of this.q('SELECT de FROM a WHERE para=? AND ok=0 LIMIT 5', s.uid)) l.push(`a${r.de}\t${this.pessoa(r.de).nome} quer ser seu amigo\tToque para responder.`);
    // a chave só muda depois que a pessoa lê: cada grupo avisa uma vez por leva de mensagens
    for (const g of [...this.conversas(s.uid), ...this.grupos(s.uid)]) if (g.novas && !g.mudo) l.push(`m${g.id}.${g.lido}\t${g.nome}\t${g.ult.de && !g.com ? g.ult.de + ': ' : ''}${g.ult.txt.replace(/\s+/g, ' ')}${g.novas > 1 ? ` (${g.novas} mensagens novas)` : ''}`);
    return new Response(l.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
  async fetch(req) {
    const cam = new URL(req.url).pathname; if (cam === '/avisos') return this.avisos(req); if (cam === '/saude/toque') return new Response(await this.saudeToque());
    const [c, s] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(s); s.serializeAttachment({ ip: req.headers.get('CF-Connecting-IP') || 'local', t: Date.now() });
    return new Response(null, { status: 101, webSocket: c });
  }

  // ---------- conexões ----------
  eu(ws) { return ws.deserializeAttachment()?.uid || 0; }
  // quem está em cada conexão: refeito só quando alguém entra ou sai
  quemTem() { if (this.mapa) return this.mapa; const m = this.mapa = new Map(); for (const w of this.ctx.getWebSockets()) { const a = w.deserializeAttachment(); if (a?.uid) m.has(a.uid) ? m.get(a.uid).push([w, a.t]) : m.set(a.uid, [[w, a.t]]); } return m; }
  socks(uid, menos) {
    return (this.quemTem().get(uid) || []).filter(([w, t]) => { if (w === menos || w.readyState !== 1) return false; const p = this.ctx.getWebSocketAutoResponseTimestamp(w); return Date.now() - Math.max(t, p ? +p : 0) < 150000; }).map(x => x[0]);
  }
  online(uid, menos) { return this.socks(uid, menos).length > 0; }
  // ---------- toque no celular ----------
  // Pelo Google vai só um toque vazio: o app acorda e busca o aviso aqui. Sem o segredo FCM (conta de serviço do Firebase), nada é enviado e vale a consulta de 15 em 15 minutos.
  toca(uid, leva) {
    if (!this.env.FCM) return; this.levas ??= new Map(); if (leva) { const k = leva.gr + ':' + uid; if (this.levas.get(k) === leva.lido) return; this.levas.set(k, leva.lido); if (this.levas.size > 5000) this.levas.clear(); }
    this.toques ??= new Set(); if (!this.toques.size) setTimeout(() => { const l = [...this.toques]; this.toques.clear(); this.ctx.waitUntil(this.enviaToques(l).catch(e => console.error('toque', e.message))); }, 300); this.toques.add(uid);
  }
  async acesso(c) {
    if (!this.goog || this.goog.ate < Date.now()) {
      const b = x => btoa(typeof x === 'string' ? x : String.fromCharCode(...new Uint8Array(x))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), t = Math.floor(Date.now() / 1000), corpo = b('{"alg":"RS256","typ":"JWT"}') + '.' + b(JSON.stringify({ iss: c.client_email, scope: 'https://www.googleapis.com/auth/firebase.messaging', aud: c.token_uri, iat: t, exp: t + 3600 }));
      const k = await crypto.subtle.importKey('pkcs8', Uint8Array.from(atob(c.private_key.replace(/-----[^-]+-----|\s/g, '')), x => x.charCodeAt(0)), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']), jwt = corpo + '.' + b(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', k, new TextEncoder().encode(corpo)));
      const r = await fetch(c.token_uri, { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }) }); if (!r.ok) throw Error('acesso ' + r.status); this.goog = { tok: (await r.json()).access_token, ate: Date.now() + 50 * MIN };
    }
  }
  // Diz só se o Google aceita a chave (envio de mentira, validate_only); nunca devolve texto do segredo nem do erro.
  async saudeToque() {
    if (this.st?.ate > Date.now()) return this.st.v; let v; const diz = async () => {
      if (!this.env.FCM) return 'sem chave'; let c; try { c = JSON.parse(this.env.FCM); } catch { return 'chave incompleta'; } if (!c.private_key || !c.client_email || !c.project_id || !c.token_uri) return 'arquivo errado';
      try { await this.acesso(c); } catch (e) { return /^acesso \d+$/.test(e.message) ? 'google recusou: ' + e.message : 'chave invalida'; }
      const r = await fetch(`${c.base || 'https://fcm.googleapis.com'}/v1/projects/${c.project_id}/messages:send`, { method: 'POST', headers: { Authorization: 'Bearer ' + this.goog.tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ validate_only: true, message: { topic: 'prova', data: { v: '1' } } }) });
      return r.ok ? 'ok; projeto ' + c.project_id + '; celular registrado: ' + (this.um('SELECT 1 FROM pu') ? 'sim' : 'nao') : 'envio recusado: ' + r.status;
    };
    try { v = await diz(); } catch { v = 'sem resposta do google'; } this.st = { v, ate: Date.now() + 15000 }; return v;
  }
  async enviaToques(uids) {
    const l = uids.flatMap(u => this.q('SELECT pu.fcm FROM pu JOIN s ON s.h=pu.s WHERE pu.uid=? AND s.uid=pu.uid', u)).slice(0, 45); if (!l.length) return; const c = JSON.parse(this.env.FCM); await this.acesso(c);
    await Promise.all(l.map(async ({ fcm }) => { const r = await fetch(`${c.base || 'https://fcm.googleapis.com'}/v1/projects/${c.project_id}/messages:send`, { method: 'POST', headers: { Authorization: 'Bearer ' + this.goog.tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ message: { token: fcm, data: { v: '1' }, android: { priority: 'HIGH', ttl: '86400s', collapse_key: 'a' } } }) }); if (r.status === 404) this.q('DELETE FROM pu WHERE fcm=?', fcm); else if (r.status === 401) this.goog = null; if (!r.ok) console.error('toque', r.status); }));
  }
  olhando(uid) { return this.socks(uid).some(w => !w.deserializeAttachment().oc); }
  manda(uid, m) { if (m.t === 'aviso' && ['desafio', 'revanche', 'pedido'].includes(m.tipo)) this.toca(uid); const s = JSON.stringify(m); for (const w of this.socks(uid)) try { w.send(s); } catch {} }
  limite(k, n, ms) { const t = Date.now(), l = (this.freio.get(k) || []).filter(x => t - x < ms); if (l.length >= n) return false; l.push(t); this.freio.set(k, l); if (this.freio.size > 5000) this.freio.clear(); return true; }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > 6000) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    const at = ws.deserializeAttachment(); if (!this.limite('w' + (at.uid || at.ip), at.uid ? 60 : 240, 10000)) return ws.send(JSON.stringify({ t: 'r', id: m.id, erro: 'Calma, foram pedidos demais. Espere alguns segundos.' }));
    try {
      const f = ACOES[m.t]; if (!f) erro('Atualize o aplicativo para usar esta função.');
      if (!at.uid && !f.livre) erro('Entre na sua conta.');
      this.vez = at.uid; const p = f.call(this, m, at.uid, ws, at); this.vez = 0; const r = await p; ws.send(JSON.stringify({ t: 'r', id: m.id, ok: r ?? true }));
    } catch (e) { this.vez = 0; if (!(e instanceof Aviso)) console.error(e.stack || e); try { ws.send(JSON.stringify({ t: 'r', id: m.id, erro: e instanceof Aviso ? e.message : 'Algo deu errado. Tente de novo.' })); } catch {} }
  }
  webSocketClose(ws) { const uid = this.eu(ws), v = ws.deserializeAttachment()?.vendo; try { ws.close(); } catch {} this.mapa = null; if (uid && !this.online(uid, ws)) this.presenca(uid, ws); if (v) this.contaPlateia(v); }
  webSocketError(ws) { this.webSocketClose(ws); }
  presenca(uid) { for (const f of this.amigos(uid)) if (this.online(f)) this.lista(f); const g = this.jogo(uid); if (g) this.manda(g.w === uid ? g.b : g.w, { t: 'conexao', g: g.id, on: this.online(uid) }); }

  // ---------- pessoas ----------
  pessoa(id) { const u = this.um('SELECT id,nome,chess,pts,v+e+d n FROM u WHERE id=?', id); return u ? { id: u.id, nome: u.nome, chess: u.chess, pts: Math.round(u.pts), falta: Math.max(0, PROV - u.n), on: this.online(u.id) } : { id: 0, nome: 'conta excluída', chess: '', pts: 0, on: false }; }
  amigos(uid) { return this.q('SELECT CASE WHEN de=?1 THEN para ELSE de END x FROM a WHERE ok=1 AND (de=?1 OR para=?1)', uid).map(r => r.x); }
  bloq(a, b) { return !!this.um('SELECT 1 FROM b WHERE (de=?1 AND para=?2) OR (de=?2 AND para=?1)', a, b); }
  jogo(uid) { return this.um('SELECT * FROM g INDEXED BY g_vw WHERE st=1 AND w=?', uid) || this.um('SELECT * FROM g INDEXED BY g_vb WHERE st=1 AND b=?', uid); } // só olha partidas vivas, não o histórico
  estado(uid) {
    const u = this.um('SELECT id,nome,chess,pts,v,e,d,niv FROM u WHERE id=?', uid), g = this.jogo(uid), desde = Date.now() - DIA;
    return { eu: { ...u, pts: Math.round(u.pts), falta: Math.max(0, PROV - u.v - u.e - u.d) }, amigos: this.amigos(uid).map(x => ({ ...this.pessoa(x), jogando: this.jogo(x)?.id || 0 })),
      pedidos: this.q('SELECT de FROM a WHERE para=? AND ok=0', uid).map(r => this.pessoa(r.de)), enviados: this.q('SELECT para FROM a WHERE de=? AND ok=0', uid).map(r => this.pessoa(r.para)),
      convites: this.q('SELECT * FROM g WHERE st=0 AND alvo=? AND criado>?', uid, desde).map(g => this.convite(g)), meus: this.q('SELECT * FROM g WHERE st=0 AND dono=? AND criado>?', uid, desde).map(g => this.convite(g)),
      dia: this.meuDia(uid), bloqueados: this.q('SELECT para FROM b WHERE de=?', uid).map(r => this.pessoa(r.para)), jogo: g ? g.id : 0, grupos: this.grupos(uid), conversas: this.conversas(uid),
      ultimas: this.q("SELECT id,w,b,res,como,base,inc,criado FROM g WHERE st=2 AND res!='x' AND (w=?1 OR b=?1) ORDER BY id DESC LIMIT 100", uid).map(g => ({ id: g.id, cor: g.w === uid ? 'w' : 'b', res: g.res, como: g.como, tempo: this.tc(g), t: g.criado, op: this.nome(g.w === uid ? g.b : g.w) })) };
  }
  // amizade desfeita: a conversa some da tela dos dois (volta se virarem amigos de novo)
  separa(a, b) { const g = this.um('SELECT id FROM gr WHERE par=?', this.par(a, b)); if (g) for (const p of [a, b]) this.manda(p, { t: 'gfora', gr: g.id, com: 1 }); }
  // ---------- grupos ----------
  nome(id) { return this.um('SELECT nome FROM u WHERE id=?', id)?.nome || 'conta excluída'; }
  membro(gr, uid) {
    const g = this.um('SELECT gr.*, gm.desde, gm.lido, gm.mudo FROM gm JOIN gr ON gr.id=gm.gr WHERE gm.gr=? AND gm.uid=?', +gr, uid) || erro('Você não está neste grupo.');
    if (g.par) { g.com = this.outro(g.par, uid); g.nome = this.nome(g.com); if (!this.amigos(uid).includes(g.com)) erro('Esta conversa não está disponível: vocês não são mais amigos.'); } return g;
  }
  sogrupo(gr, uid) { const g = this.membro(gr, uid); if (g.par) erro('Isto só vale para grupos.'); return g; }
  outro(par, uid) { const [a, b] = par.split('-').map(Number); return a === uid ? b : a; }
  par(a, b) { return Math.min(a, b) + '-' + Math.max(a, b); }
  gente(gr) { return this.q('SELECT uid FROM gm WHERE gr=? ORDER BY t, uid', gr).map(r => r.uid); }
  // conversas de duas pessoas: só aparecem enquanto são amigas e depois da primeira mensagem
  conversas(uid) { const am = new Set(this.amigos(uid)); return this.grupos(uid, true).filter(g => am.has(g.com) && g.ult.txt).map(g => ({ ...g, com: this.pessoa(g.com) })); }
  grupos(uid, par = false) {
    return this.q('SELECT gr.par, gr.id, gr.nome, gr.dono, gm.desde, gm.lido, gm.mudo, gr.criado, (SELECT COUNT(*) FROM gm z WHERE z.gr=gr.id) n FROM gm JOIN gr ON gr.id=gm.gr WHERE gm.uid=? AND (gr.par IS NOT NULL)=?', uid, par ? 1 : 0).map(g => {
      const u = this.um("SELECT * FROM ms WHERE gr=? AND id>? AND tipo!='x' ORDER BY id DESC LIMIT 1", g.id, g.desde), novas = this.um("SELECT COUNT(*) c FROM (SELECT 1 FROM ms WHERE gr=? AND id>? AND uid!=? AND uid!=0 AND tipo!='x' LIMIT 100)", g.id, Math.max(g.lido, g.desde), uid).c;
      const com = par ? this.outro(g.par, uid) : undefined; return { id: g.id, nome: par ? this.nome(com) : g.nome, com, n: g.n, lido: g.lido, mudo: g.mudo, novas, tor: par ? null : this.cartaoTor(g.id), ult: u ? { de: u.uid ? this.nome(u.uid) : '', txt: this.resumo(u), t: u.t } : { de: '', txt: '', t: g.criado } };
    }).sort((a, b) => b.ult.t - a.ult.t);
  }
  resumo(m) { return m.tipo === 'x' ? 'Mensagem apagada' : m.txt || (m.tipo === 'partida' ? 'Enviou uma partida' : m.tipo === 'desafio' ? 'Enviou um desafio' : m.tipo === 'voto' ? 'Qual lance você faria?' : ''); }
  // O cartão de desafio acompanha a partida: aberto, jogando, resultado.
  desafio(cod) {
    const g = this.um('SELECT * FROM g WHERE cod=?', cod); if (!g || (g.st === 0 && g.criado < Date.now() - DIA)) return { st: 3 }; if (!g.st) return { st: 0, cod, tempo: this.tc(g), cor: g.cor };
    return { st: g.st, g: g.id, w: this.nome(g.w), b: this.nome(g.b), ...(g.st === 2 && g.res !== 'x' ? this.retrato(g) : { tempo: this.tc(g), x: g.res === 'x' }) };
  }
  retrato(g) { return { o: 'online', w: this.nome(g.w), b: this.nome(g.b), res: g.res, como: g.como, l: g.lances, tempo: this.tc(g), t: g.criado }; }
  msg(m) {
    const r = m.resp && this.um('SELECT * FROM ms WHERE id=? AND gr=?', m.resp, m.gr);
    return { id: m.id, u: m.uid, de: m.uid ? this.nome(m.uid) : '', t: m.t, tipo: m.tipo, txt: m.txt, x: m.tipo === 'desafio' ? this.desafio(m.cod) : m.tipo === 'voto' ? { ...JSON.parse(m.x), jog: undefined, quem: this.q('SELECT uid FROM vo WHERE ms=? ORDER BY t', m.id).map(r => r.uid) } : m.x ? JSON.parse(m.x) : null, resp: r ? { id: r.id, de: this.nome(r.uid), txt: this.resumo(r).slice(0, 90) } : null };
  }
  posta(gr, uid, tipo, txt, x = null, resp = null, cod = null) {
    const m = this.um('INSERT INTO ms(gr,uid,t,tipo,txt,x,resp,cod) VALUES(?,?,?,?,?,?,?,?) RETURNING *', gr, uid, Date.now(), tipo, txt, x && JSON.stringify(x), resp, cod);
    if (uid && this.env.FCM) for (const p of this.q('SELECT uid,lido FROM gm WHERE gr=? AND uid!=? AND mudo=0', gr, uid)) if (!this.olhando(p.uid)) this.toca(p.uid, { gr, lido: p.lido });
    if (uid) this.q('UPDATE gm SET lido=? WHERE gr=? AND uid=?', m.id, gr, uid); if (m.id % 20 === 0) this.q('DELETE FROM ms WHERE gr=?1 AND id<(SELECT MIN(id) FROM (SELECT id FROM ms WHERE gr=?1 ORDER BY id DESC LIMIT 1000))', gr), this.q('DELETE FROM vo WHERE ms NOT IN (SELECT id FROM ms)');
    const g = this.um('SELECT nome,par FROM gr WHERE id=?', gr), v = { t: 'gmsg', gr, nome: g.nome, m: this.msg(m) }; for (const p of this.gente(gr)) { if (g.par) { v.com = this.pessoa(this.outro(g.par, p)); v.nome = v.com.nome; } this.manda(p, v); } return m.id;
  }
  cartoes(cods) { for (const c of cods) for (const m of this.q('SELECT * FROM ms WHERE cod=?', c)) { const v = { t: 'gmuda', gr: m.gr, m: this.msg(m) }; for (const p of this.gente(m.gr)) this.manda(p, v); } }
  abertos(...donos) { return donos.flatMap(d => this.q('SELECT cod FROM g WHERE st=0 AND alvo IS NULL AND dono=?', d).map(r => r.cod)); }
  mudou(gr) { for (const p of this.gente(gr)) { this.lista(p); this.manda(p, { t: 'ginfo', gr }); } }
  poe(gr, uid) { const u = this.um('SELECT MAX(id) m FROM ms').m || 0; this.q('INSERT OR IGNORE INTO gm(gr,uid,desde,lido,t) VALUES(?,?,?,?,?)', gr, uid, u, u, Date.now()); }
  tira(gr, uid, frase) {
    for (const t of this.q('SELECT tor.id, st FROM tor JOIN ti ON ti.tor=tor.id WHERE gr=? AND uid=? AND st<2', gr, uid)) this.foraTor(t.id, uid);
    this.q('DELETE FROM gm WHERE gr=? AND uid=?', gr, uid); this.manda(uid, { t: 'gfora', gr }); this.lista(uid); const resto = this.gente(gr);
    if (!resto.length) { this.apagaTor(gr); this.q('DELETE FROM ms WHERE gr=?', gr); this.q('DELETE FROM gr WHERE id=?', gr); return; }
    this.posta(gr, 0, 'nota', frase); if (this.um('SELECT dono FROM gr WHERE id=?', gr).dono === uid) { this.q('UPDATE gr SET dono=? WHERE id=?', resto[0], gr); this.posta(gr, 0, 'nota', `${this.nome(resto[0])} agora cuida do grupo`); } this.mudou(gr);
  }
  dona(gr, uid) { const g = this.membro(gr, uid); if (g.dono !== uid) erro('Só quem cuida do grupo pode fazer isso.'); return g; }
  // Uma partida para o grupo: do histórico online (g), de outra mensagem (ref) ou enviada pelo aparelho (bot e Chess.com), conferida lance a lance.
  traz(p, uid, g) {
    let r; if (p.g) { const { g: j } = this.minha(p.g, uid); if (j.st !== 2 || j.res === 'x') erro('Esta partida ainda não terminou.'); r = { ...this.retrato(j), eu: j.w === uid ? 'w' : 'b' }; }
    else if (p.ref) { const o = this.um('SELECT * FROM ms WHERE id=? AND gr=? AND id>?', +p.ref, g.id, g.desde), x = o && this.msg(o).x; if (!x?.l) erro('Essa partida não está mais no grupo.'); r = x; }
    else {
      const l = String(p.l || '').split(' ').filter(Boolean), s = (v, n) => String(v || '').replace(/\s+/g, ' ').trim().slice(0, n), c = new Chess(); if (l.length < 2 || l.length > 700) erro('Não consegui ler esta partida.');
      try { for (const u of l) { if (!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(u)) throw 0; c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); } } catch { erro('Não consegui ler esta partida.'); }
      r = { o: p.o === 'bot' ? 'bot' : 'chess.com', w: s(p.w, 40) || 'Brancas', b: s(p.b, 40) || 'Pretas', res: ['w', 'b', '='].includes(p.res) ? p.res : '=', como: s(p.como, 40), l: l.join(' '), tempo: s(p.tempo, 24), t: +p.t || Date.now(), eu: p.eu === 'b' ? 'b' : 'w' };
    }
    const n = r.l.split(' ').length, k = Math.round(+p.n); return { ...r, n: k > 0 && k <= n ? k : undefined };
  }
  codGrupo() { let c; do c = codigo(); while (this.um('SELECT 1 FROM g WHERE cod=?1 UNION SELECT 1 FROM gr WHERE cod=?1', c)); return c; }
  // Quem pediu recebe na hora. Os outros entram numa fila curta: dez mudanças seguidas viram um envio só.
  lista(uid) { if (uid === this.vez) return this.envia(uid); this.fila ??= new Set(); if (!this.fila.size) setTimeout(() => this.escoa(), 20); this.fila.add(uid); }
  envia(uid) { if (this.online(uid)) this.manda(uid, { t: 'estado', ...this.estado(uid) }); }
  escoa() { let n = 0; for (const u of this.fila) { this.fila.delete(u); try { this.envia(u); } catch (e) { console.error(e.stack || e); } if (++n >= 15) break; } if (this.fila.size) setTimeout(() => this.escoa(), 1); }
  async abre(uid, ws) { const tok = rnd(24); this.q('INSERT INTO s VALUES(?,?,?)', await sha(tok), uid, Date.now()); this.q('DELETE FROM s WHERE uid=?1 AND h NOT IN (SELECT h FROM s WHERE uid=?1 ORDER BY t DESC LIMIT 8)', uid); return this.liga(uid, ws, tok); }
  liga(uid, ws, tok) { const antes = this.online(uid); ws.serializeAttachment({ ...ws.deserializeAttachment(), uid, t: Date.now() }); this.mapa = null; if (!antes) this.presenca(uid); return { tok, agora: Date.now(), ...this.estado(uid) }; }

  // ---------- partidas ----------
  tc(g) { return g.base / MIN + '+' + g.inc / 1000; }
  convite(g) { return { id: g.id, cod: g.cod, de: this.pessoa(g.dono), para: g.alvo ? this.pessoa(g.alvo) : null, tempo: this.tc(g), cor: g.cor, t: g.criado, tor: g.tor ? this.um('SELECT nome FROM tor WHERE id=?', g.tor)?.nome : undefined }; }
  novo(uid, m, alvo, tor = null) {
    const [b, i] = (TEMPOS.includes(m.tempo) ? m.tempo : '10+0').split('+').map(Number); let cod; cod = this.codGrupo();
    return this.um('INSERT INTO g(cod,dono,alvo,cor,base,inc,criado,tor) VALUES(?,?,?,?,?,?,?,?) RETURNING *', cod, uid, alvo, ['w', 'b'].includes(m.cor) ? m.cor : '', b * MIN, i * 1000, Date.now(), tor);
  }
  comeca(g, uid) {
    if (g.tor && this.duelo(g.tor, uid, g.dono)) { this.q('DELETE FROM g WHERE id=?', g.id); this.lista(uid); this.lista(g.dono); erro('Esta partida do torneio não está mais aberta.'); }
    if (this.jogo(uid)) erro('Termine sua partida atual primeiro.'); if (this.jogo(g.dono)) erro('Essa pessoa já está em outra partida.');
    if (!this.online(g.dono)) { // quem desafiou saiu: o convite volta para essa pessoa, que recebe o aviso
      this.q('DELETE FROM g WHERE id=? OR (st=0 AND dono=? AND alvo=?)', g.id, uid, g.dono); this.novo(uid, { tempo: this.tc(g), cor: g.cor === 'w' ? 'b' : g.cor === 'b' ? 'w' : '' }, g.dono, g.tor); this.toca(g.dono); this.lista(uid); return { espera: this.pessoa(g.dono).nome };
    }
    const dono = g.cor || (crypto.getRandomValues(new Uint8Array(1))[0] & 1 ? 'w' : 'b'), w = dono === 'w' ? g.dono : uid, b = dono === 'w' ? uid : g.dono;
    this.q('UPDATE g SET st=1,w=?,b=?,tw=base,tb=base,ult=?,criado=? WHERE id=?', w, b, Date.now(), Date.now(), g.id);
    const cods = [g.cod, ...this.abertos(w, b)];
    // os outros convites destes dois perdem a validade
    const outros = this.q('SELECT dono,alvo FROM g WHERE st=0 AND dono IN (?1,?2)', w, b); this.q('DELETE FROM g WHERE st=0 AND dono IN (?1,?2)', w, b);
    this.solta(g.id); if (!this.olhando(g.dono)) this.toca(g.dono); for (const x of new Set([w, b, ...outros.map(o => o.alvo)])) if (x) this.lista(x); this.relogio(); this.cartoes(cods); this.vivas(w, b); if (g.tor) this.torMudou(g.tor); return { jogo: g.id };
  }
  viva(id) { let v = this.vivos.get(id); if (!v) { const g = this.um('SELECT * FROM g WHERE id=?', id); if (!g) erro('Partida não encontrada.'); const c = new Chess(); for (const l of g.lances.split(' ').filter(Boolean)) c.move({ from: l.slice(0, 2), to: l.slice(2, 4), promotion: l[4] }); v = { g, c }; if (g.st === 1) this.vivos.set(id, v); } return v; }
  minha(id, uid) { const v = this.viva(+id); if (v.g.w !== uid && v.g.b !== uid) erro('Esta partida não é sua.'); return v; }
  foto(g) {
    const n = g.lances ? g.lances.split(' ').length : 0, agora = Date.now(), gasto = g.st === 1 && n >= 1 ? agora - g.ult : 0, t = { w: g.tw, b: g.tb }; t[n % 2 ? 'b' : 'w'] -= gasto;
    return { id: g.id, w: this.pessoa(g.w), b: this.pessoa(g.b), base: g.base, inc: g.inc, lances: g.lances, tw: Math.max(0, t.w), tb: Math.max(0, t.b), em: agora, st: g.st, res: g.res, como: g.como, oferta: g.oferta, chat: JSON.parse(g.chat), dp: g.dp, dpb: g.dpb ?? -g.dp, criado: g.criado };
  }
  solta(id) { const { g } = this.viva(id), m = { t: 'jogo', g: this.foto(g) }; this.manda(g.w, m); this.manda(g.b, m); }
  // ---------- assistir ----------
  plateia(id) { return this.ctx.getWebSockets().filter(w => w.readyState === 1 && w.deserializeAttachment()?.vendo === id); }
  mostra(id, m) { const s = JSON.stringify(m); for (const w of this.plateia(id)) try { w.send(s); } catch {} }
  publico(g) { return { ...this.foto(g), chat: [], oferta: null }; }
  nPlateia(id) { return new Set(this.plateia(id).map(w => this.eu(w) || w)).size; } // visita sem conta vale uma por conexão
  contaPlateia(id) { const g = this.um('SELECT w,b,st FROM g WHERE id=?', id); if (g?.st !== 1) return; const m = { t: 'plateia', g: id, n: this.nPlateia(id) }; this.manda(g.w, m); this.manda(g.b, m); this.mostra(id, m); }
  larga(ws) { const a = ws.deserializeAttachment(), v = a?.vendo; if (!v) return; delete a.vendo; ws.serializeAttachment(a); this.contaPlateia(v); }
  // quem convive com a pessoa: amigos e gente dos mesmos grupos
  turma(uid) { return new Set([...this.amigos(uid), ...this.q('SELECT DISTINCT b.uid x FROM gm a JOIN gm b ON b.gr=a.gr JOIN gr ON gr.id=a.gr WHERE gr.par IS NULL AND a.uid=?1 AND b.uid!=?1', uid).map(r => r.x)].filter(x => !this.bloq(uid, x))); }
  vivas(...us) { const s = new Set(us.flatMap(u => [...this.turma(u)])); for (const p of s) this.manda(p, { t: 'vivas' }); }

  // ---------- problema do dia ----------
  hoje() { return Math.floor((Date.now() - 3 * 36e5) / DIA); } // vira à meia-noite de Brasília
  meuDia(uid) { const d = this.hoje(), l = this.q('SELECT dia,tent FROM pr WHERE uid=? ORDER BY dia DESC LIMIT 400', uid); let n = 0, e = l[0]?.dia === d ? d : d - 1; for (const r of l) { if (r.dia !== e || !r.tent) break; n++; e--; } return { feito: l[0]?.dia === d, seq: n }; }

  // ---------- torneios: todos contra todos dentro do grupo ----------
  torneio(id, uid) { const t = this.um('SELECT * FROM tor WHERE id=?', +id); if (!t) erro('Este torneio não existe mais.'); this.membro(t.gr, uid); return t; }
  inscritos(id) { return this.q('SELECT uid FROM ti WHERE tor=? ORDER BY t, uid', id).map(r => r.uid); }
  duelo(id, a, b) { const t = this.um('SELECT st FROM tor WHERE id=?', id), i = this.inscritos(id); return !t || t.st !== 1 || !i.includes(a) || !i.includes(b) || !!this.um("SELECT 1 FROM g WHERE tor=?1 AND st>0 AND (res IS NULL OR res!='x') AND ((w=?2 AND b=?3) OR (w=?3 AND b=?2))", id, a, b); }
  jogosTor(id) { return this.q("SELECT id,w,b,res,st FROM g WHERE tor=? AND st>0 AND (res IS NULL OR res!='x') ORDER BY id", id); }
  tabela(id) {
    const L = new Map(this.inscritos(id).map(u => [u, { u, j: 0, v: 0, e: 0, d: 0, pts: 0, cd: 0 }])), J = this.jogosTor(id).filter(g => g.st === 2 && L.has(g.w) && L.has(g.b)), p = (g, u) => g.res === '=' ? .5 : (g.res === 'w') === (g.w === u) ? 1 : 0;
    for (const g of J) for (const u of [g.w, g.b]) { const x = L.get(u), k = p(g, u); x.j++; x.pts += k; x[k === 1 ? 'v' : k ? 'e' : 'd']++; }
    for (const x of L.values()) for (const g of J) if (g.w === x.u || g.b === x.u) { const o = L.get(g.w === x.u ? g.b : g.w); if (o.pts === x.pts) x.cd += p(g, x.u); } // desempate: jogos entre os empatados
    return [...L.values()].sort((a, b) => b.pts - a.pts || b.cd - a.cd || b.v - a.v || a.j - b.j);
  }
  avisaTor(gr, id) { for (const p of this.gente(gr)) { this.manda(p, { t: 'tmuda', gr, id }); this.lista(p); } }
  torMudou(id) {
    const t = this.um('SELECT * FROM tor WHERE id=?', id); if (!t) return; if (t.st === 1) { const n = this.inscritos(id).length, f = this.tabela(id).reduce((a, x) => a + x.j, 0) / 2; if (n < 2 || f >= n * (n - 1) / 2) return this.encerra(t); }
    this.avisaTor(t.gr, t.id);
  }
  encerra(t) {
    const l = this.tabela(t.id), a = l[0], camp = a && a.j ? l.filter(x => x.pts === a.pts && x.cd === a.cd && x.v === a.v).map(x => x.u) : []; this.q('UPDATE tor SET st=2,fim=?,camp=?,tab=? WHERE id=?', Date.now(), JSON.stringify(camp), JSON.stringify(l.map(x => ({ ...x, nome: this.nome(x.u) }))), t.id);
    const inv = this.q('SELECT dono,alvo FROM g WHERE tor=? AND st=0', t.id); this.q('DELETE FROM g WHERE tor=? AND st=0', t.id); for (const x of new Set(inv.flatMap(i => [i.dono, i.alvo]))) this.lista(x);
    this.posta(t.gr, 0, 'torneio', camp.length ? `${camp.map(u => this.nome(u)).join(' e ')} ${camp.length > 1 ? 'dividiram o título de' : 'venceu'} ${t.nome}` : `${t.nome} terminou sem partidas`, { id: t.id, fim: 1 }); this.avisaTor(t.gr, t.id);
  }
  foraTor(id, uid) { const t = this.um('SELECT st FROM tor WHERE id=?', id); this.q('DELETE FROM ti WHERE tor=? AND uid=?', id, uid); this.q('DELETE FROM g WHERE tor=?1 AND st=0 AND (dono=?2 OR alvo=?2)', id, uid); if (!t.st && !this.inscritos(id).length) { const { gr } = this.um('SELECT gr FROM tor WHERE id=?', id); this.q('DELETE FROM tor WHERE id=?', id); this.avisaTor(gr, id); } this.torMudou(id); }
  apagaTor(gr) { for (const { id } of this.q('SELECT id FROM tor WHERE gr=?', gr)) { this.q('DELETE FROM ti WHERE tor=?', id); this.q('DELETE FROM g WHERE tor=? AND st=0', id); this.q('UPDATE g SET tor=NULL WHERE tor=?', id); } this.q('DELETE FROM tor WHERE gr=?', gr); this.q('DELETE FROM vo WHERE ms IN (SELECT id FROM ms WHERE gr=?)', gr); }
  cartaoTor(gr) { const t = this.um('SELECT * FROM tor WHERE gr=? ORDER BY id DESC LIMIT 1', gr); if (!t || (t.st === 2 && t.fim < Date.now() - 3 * DIA)) return null; return { id: t.id, nome: t.nome, st: t.st, fim: t.fim, n: this.inscritos(t.id).length, camp: JSON.parse(t.camp).map(u => this.nome(u)) }; }
  grava(g) { this.q('UPDATE g SET lances=?,tw=?,tb=?,ult=?,oferta=?,chat=? WHERE id=?', g.lances, g.tw, g.tb, g.ult, g.oferta, g.chat, g.id); }
  fim(g, res, como) { // res: w, b, = ou x (anulada)
    if (g.st !== 1) return; g.st = 2; g.res = res; g.como = como; g.oferta = null;
    if (res !== 'x') {
      const p = i => this.um('SELECT pts,v+e+d n FROM u WHERE id=?', i) || { pts: 1200, n: PROV }, a = p(g.w), b = p(g.b), s = res === 'w' ? 1 : res === 'b' ? 0 : .5, dif = s - 1 / (1 + 10 ** ((b.pts - a.pts) / 400)), c = x => x === 1 ? 'v' : x ? 'e' : 'd';
      const muda = (id, x, d, r) => { const n = Math.max(100, x.pts + d); this.q(`UPDATE u SET pts=?,${c(r)}=${c(r)}+1 WHERE id=?`, n, id); if (this.um('SELECT 1 FROM u WHERE id=?', id)) this.q('INSERT INTO hp VALUES(?,?,?)', id, Date.now(), Math.round(n)); return Math.round(n) - Math.round(x.pts); };
      g.dp = muda(g.w, a, passoPts(a.n, b.n) * dif, s); g.dpb = muda(g.b, b, -passoPts(b.n, a.n) * dif, 1 - s);
    }
    this.grava(g); this.q('UPDATE g SET st=2,res=?,como=?,dp=?,dpb=? WHERE id=?', res, como, g.dp, g.dpb ?? null, g.id); this.vivos.delete(g.id);
    const m = { t: 'jogo', g: this.foto(g) }; this.mostra(g.id, { t: 've', g: this.publico(g) }); for (const x of [g.w, g.b]) { this.manda(x, m); this.lista(x); for (const f of this.amigos(x)) if (f !== g.w && f !== g.b) this.lista(f); } this.cartoes([g.cod]); this.vivas(g.w, g.b); if (g.tor) this.torMudou(g.tor);
  }
  prazo(g) { const n = nl(g), k = n % 2 ? 'b' : 'w'; return n < 2 ? g.ult + MIN : g.ult + g['t' + k] + (g.fg?.[k] || 0); }
  // Há quantos ms a pessoa está fora desta partida; 0 se está presente. O app aberto na partida dá sinal a cada 3 s.
  ausente(v, uid) { const t = Date.now(), u = v.visto?.[uid]; if (this.online(uid) && !(u && t - u > 12000)) { if (v.fora) delete v.fora[uid]; return 0; } const f = v.fora ??= {}; f[uid] ??= u || t; return Math.max(1, t - f[uid]); }
  vence(v, c, como) { const so = v.c.board().flat().filter(p => p && p.color === c); so.length === 1 || (so.length === 2 && so.some(p => 'bn'.includes(p.type))) ? this.fim(v.g, '=', como + ', sem peças para dar mate') : this.fim(v.g, c, como); }
  esgotou(v) { // devolve true se a partida acabou por tempo
    const { g, c } = v; if (g.st !== 1 || Date.now() < this.prazo(g)) return false; const n = nl(g);
    if (n < 2) this.fim(g, 'x', 'ninguém jogou o primeiro lance a tempo');
    else { const t = c.turn(), o = t === 'w' ? 'b' : 'w'; g[t === 'w' ? 'tw' : 'tb'] = 0; this.vence(v, o, 'tempo'); }
    return true;
  }
  relogio() { const p = [...this.q('SELECT * FROM g WHERE st=1').map(g => this.prazo(this.vivos.get(g.id)?.g || g)), ...this.q('SELECT fim FROM tor WHERE st=1').map(t => t.fim)]; if (p.length) this.ctx.storage.setAlarm(Math.min(Date.now() + DIA, Math.max(Date.now() + 50, Math.min(...p) + 30))); else this.ctx.storage.setAlarm(Date.now() + DIA); }
  async alarm() {
    for (const { id } of this.q('SELECT id FROM g WHERE st=1')) try { this.esgotou(this.viva(id)); } catch (e) { console.error(e.stack || e); } // uma partida com problema não segura as outras
    for (const t of this.q('SELECT * FROM tor WHERE st=1 AND fim<=?', Date.now())) if (!this.um('SELECT 1 FROM g WHERE tor=? AND st=1', t.id)) this.encerra(t); else this.q('UPDATE tor SET fim=? WHERE id=?', Date.now() + 5 * MIN, t.id); // espera a partida que está no meio
    this.q('DELETE FROM pr WHERE dia<?', this.hoje() - 400);
    this.q('DELETE FROM g WHERE st=0 AND criado<?', Date.now() - DIA); this.q("DELETE FROM g WHERE st=2 AND res='x' AND criado<?", Date.now() - DIA); /* só as anuladas somem; o histórico fica */ this.q('DELETE FROM s WHERE t<?', Date.now() - 365 * DIA); this.relogio();
  }
}

// Pontuação: quem tem poucas partidas muda rápido (provisório); quem já é firme muda pouco, e metade disso contra um provisório.
const PROV = 10, passoPts = (n, m) => n < PROV ? 80 - 4 * n : m < PROV ? 12 : 24, BOTN = { 1: 750, 3: 1150, 5: 1650 };
// Precisão média de cada nível, medida nos bots jogando entre si.
const PREC = [[50, 300], [75, 550], [78, 800], [81, 975], [83.5, 1175], [86, 1400], [89.7, 1680], [91.2, 1950], [96, 2200]];
const deQualidade = a => { if (a <= PREC[0][0]) return PREC[0][1]; for (let i = 1; i < PREC.length; i++) if (a <= PREC[i][0]) { const [x, p] = PREC[i - 1], [y, q] = PREC[i]; return p + (a - x) / (y - x) * (q - p); } return PREC[PREC.length - 1][1]; };
const GMAX = 30, nomeGrupo = s => { const n = String(s || '').replace(/\s+/g, ' ').trim(); if (n.length < 2 || n.length > 40) erro('O nome do grupo precisa ter de 2 a 40 letras.'); return n; };
const NOME = /^[A-Za-z0-9_]{3,16}$/, acao = (f, livre) => Object.assign(f, { livre });
const amigoDe = (s, uid, id) => { if (!s.amigos(uid).includes(+id)) erro('Vocês ainda não são amigos.'); };
const nl = g => g.lances ? g.lances.split(' ').length : 0; // quantos lances: contar pelo texto é muito mais leve do que refazer a partida
const espera = g => g.base > 5 * MIN ? 2 * MIN : MIN, ATRASO = 500; // ATRASO: quanto do tempo de internet, por lance, não sai do relógio de quem joga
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
  convite: acao(function (m) { if (/^0/.test(m.cod)) erro('Este link é para assistir a uma partida. Feche e abra o app para atualizar.'); const gr = this.um('SELECT * FROM gr WHERE cod=?', String(m.cod || '').toUpperCase()); if (gr) { if (!m.v) erro('Atualize o aplicativo para entrar no grupo.'); return { grupo: gr.nome, cod: gr.cod, n: this.gente(gr.id).length, de: { nome: this.nome(gr.dono) } }; }
    const g = this.um('SELECT * FROM g WHERE cod=? AND st=0 AND criado>?', String(m.cod || '').toUpperCase(), Date.now() - DIA); if (!g) erro('Este desafio já foi usado ou expirou. Peça outro link.'); return this.convite(g); }, 1),
  async sair(m, uid, ws) { this.q('DELETE FROM s WHERE h=?', await sha(String(m.tok || ''))); this.larga(ws); const a = ws.deserializeAttachment(); delete a.uid; ws.serializeAttachment(a); this.mapa = null; if (!this.online(uid)) this.presenca(uid); },
  async excluir(m, uid) {
    if (!this.limite('x' + uid, 5, 10 * MIN)) erro('Muitas tentativas. Espere 10 minutos.'); const u = this.um('SELECT sal,hash FROM u WHERE id=?', uid); if (!igual(await senhaHash(String(m.senha || '').slice(0, 100), u.sal), u.hash)) erro('A senha não confere.');
    const g = this.jogo(uid); if (g) this.fim(this.viva(g.id).g, g.w === uid ? 'b' : 'w', 'desistência'); const am = this.amigos(uid);
    for (const { id, par } of this.q('SELECT gr.id, gr.par FROM gm JOIN gr ON gr.id=gm.gr WHERE gm.uid=? AND gr.par IS NOT NULL', uid)) { this.manda(this.outro(par, uid), { t: 'gfora', gr: id, com: 1 }); this.q('DELETE FROM vo WHERE ms IN (SELECT id FROM ms WHERE gr=?)', id); for (const t of ['gm', 'ms']) this.q(`DELETE FROM ${t} WHERE gr=?`, id); this.q('DELETE FROM gr WHERE id=?', id); }
    for (const { gr } of this.q('SELECT gr FROM gm WHERE uid=?', uid)) this.tira(gr, uid, `${this.nome(uid)} saiu do grupo`); this.q('DELETE FROM ms WHERE uid=?', uid); this.q('DELETE FROM vo WHERE uid=?', uid); this.q('DELETE FROM pr WHERE uid=?', uid); this.q('DELETE FROM hp WHERE uid=?', uid); this.q('DELETE FROM jor WHERE uid=?', uid);
    for (const [t, c] of [['u', 'id'], ['s', 'uid'], ['pu', 'uid']]) this.q(`DELETE FROM ${t} WHERE ${c}=?`, uid); this.q('DELETE FROM a WHERE de=?1 OR para=?1', uid); this.q('DELETE FROM b WHERE de=?1 OR para=?1', uid); this.q('DELETE FROM g WHERE st=0 AND (dono=?1 OR alvo=?1)', uid);
    for (const r of this.q('SELECT id,chat FROM g WHERE w=?1 OR b=?1', uid)) this.q('UPDATE g SET chat=? WHERE id=?', JSON.stringify(JSON.parse(r.chat).filter(x => x[0] !== uid)), r.id);
    for (const w of this.ctx.getWebSockets()) if (this.eu(w) === uid) { const a = w.deserializeAttachment(); delete a.uid; w.serializeAttachment(a); } this.mapa = null; am.forEach(x => this.lista(x));
  },
  chess(m, uid) { const c = String(m.chess || '').trim(); if (c && !/^[\w-]{1,40}$/.test(c)) erro('Nome do Chess.com inválido.'); this.q('UPDATE u SET chess=? WHERE id=?', c, uid); this.lista(uid); },
  nivel(m, uid) { const u = this.um('SELECT niv,v+e+d n FROM u WHERE id=?', uid), p = [750, 1150, 1550][m.n]; if (!p) erro('Escolha uma das opções.'); if (!u.niv && !u.n) { this.q('UPDATE u SET pts=? WHERE id=?', p, uid); this.lista(uid); for (const x of this.amigos(uid)) this.lista(x); } },
  nivelar(m, uid) { // uma vez por conta; os lances são refeitos aqui para conferir o resultado
    const u = this.um('SELECT pts,niv,v+e+d n FROM u WHERE id=?', uid); if (u.niv) erro('Você já fez o nivelamento.'); const r = BOTN[m.bot], l = String(m.l || '').split(' ').filter(Boolean), cor = m.cor === 'b' ? 'b' : 'w', acc = +m.acc; if (!r || l.length > 600 || !(acc >= 0 && acc <= 100)) erro('Partida inválida.');
    const c = new Chess(); try { for (const x of l) c.move({ from: x.slice(0, 2), to: x.slice(2, 4), promotion: x[4] }); } catch { erro('Partida inválida.'); }
    const real = c.isCheckmate() ? (c.turn() === 'w' ? 'b' : 'w') : c.isGameOver() ? '=' : cor === 'w' ? 'b' : 'w', meus = Math.ceil((l.length - (cor === 'b' ? 1 : 0)) / 2); if (m.res !== real) erro('Partida inválida.'); if (meus < 8 && !c.isCheckmate()) erro('A partida foi curta demais para medir.');
    const des = real === '=' ? 0 : real === cor ? 200 : -200, peso = meus < 15 ? .2 : .4, q = Math.max(r - 500, Math.min(r + 500, deQualidade(acc))), est = (r + des) * (1 - peso) + q * peso, pts = Math.round(Math.max(400, u.n ? (est * 5 + u.pts * u.n) / (5 + u.n) : est));
    this.q('UPDATE u SET pts=?,niv=1 WHERE id=?', pts, uid); this.q('INSERT INTO hp VALUES(?,?,?)', uid, Date.now(), pts); this.lista(uid); for (const x of this.amigos(uid)) this.lista(x); return { pts, antes: Math.round(u.pts), falta: Math.max(0, PROV - u.n) };
  },
  // progresso da jornada: junta o que veio do aparelho com o que já estava na conta
  jornada(m, uid) {
    const TOT = 180, n = (v, max) => Math.max(0, Math.min(max, Math.floor(+v || 0))), lim = p => { const f = {}; for (const [k, v] of Object.entries(p?.f || {}).slice(0, TOT)) if (/^\d{1,3}$/.test(k) && +k < TOT && n(v, 3)) f[+k] = n(v, 3); return { f, xp: n(p?.xp, 1e6), sq: n(p?.sq, 5000), ul: /^\d{4}-\d\d-\d\d$/.test(p?.ul) ? p.ul : '', ini: n(p?.ini, TOT - 15), rv: (Array.isArray(p?.rv) ? p.rv : []).filter(x => /^\w{5}$/.test(x)).slice(0, 40), li: Object.fromEntries(Object.keys(p?.li || {}).filter(k => k === 'z' || (/^\d{1,3}$/.test(k) && +k < TOT)).map(k => [k, 1])) }; };
    const a = lim(m.p), l = this.um('SELECT x FROM jor WHERE uid=?', uid), b = l ? JSON.parse(l.x) : lim({}), r = { f: { ...b.f }, li: { ...b.li, ...a.li }, xp: Math.max(a.xp, b.xp), ini: Math.max(a.ini, b.ini), rv: a.xp >= b.xp ? a.rv : b.rv, ...(a.ul > b.ul || (a.ul === b.ul && a.sq > b.sq) ? { sq: a.sq, ul: a.ul } : { sq: b.sq, ul: b.ul }) };
    for (const k in a.f) r.f[k] = Math.max(a.f[k], r.f[k] || 0); let et = r.ini; while (et < TOT && r.f[et]) et++;
    this.q('INSERT INTO jor VALUES(?,?,?,?,?) ON CONFLICT(uid) DO UPDATE SET xp=excluded.xp,et=excluded.et,x=excluded.x,t=excluded.t', uid, r.xp, et, JSON.stringify(r), Date.now());
    return { p: r, amigos: this.amigos(uid).map(x => { const j = this.um('SELECT xp,et FROM jor WHERE uid=?', x); return j && { ...this.pessoa(x), xp: j.xp, et: j.et }; }).filter(Boolean) };
  },
  hist(m, uid) { return this.q('SELECT t,pts FROM hp WHERE uid=? ORDER BY t DESC LIMIT 300', uid).reverse().map(r => [r.t, r.pts]); },
  buscar(m, uid) { const k = String(m.q || '').toLowerCase().replace(/[^a-z0-9_]/g, ''); if (k.length < 2) return []; return this.q("SELECT id FROM u WHERE chave>=?1 AND chave<?1||'~' AND id!=?2 ORDER BY chave LIMIT 6", k, uid).filter(r => !this.bloq(uid, r.id)).map(r => this.pessoa(r.id)); },
  amigo(m, uid) {
    const u = this.um('SELECT id FROM u WHERE chave=?', String(m.nome || '').trim().toLowerCase()); if (!u || this.bloq(uid, u.id)) erro('Não encontrei ninguém com esse nome.'); if (u.id === uid) erro('Esse é você.'); if (this.amigos(uid).includes(u.id)) erro('Vocês já são amigos.');
    if (this.um('SELECT 1 FROM a WHERE de=? AND para=?', u.id, uid)) this.q('UPDATE a SET ok=1 WHERE de=? AND para=?', u.id, uid); else { if (!this.limite('a' + uid, 20, 36e5)) erro('Muitos pedidos de amizade. Espere um pouco.'); this.q('INSERT OR IGNORE INTO a VALUES(?,?,0)', uid, u.id); this.manda(u.id, { t: 'aviso', tipo: 'pedido', de: this.pessoa(uid) }); }
    this.lista(uid); this.lista(u.id);
  },
  aceitar(m, uid) { this.q('UPDATE a SET ok=1 WHERE de=? AND para=?', +m.uid, uid); this.lista(uid); this.lista(+m.uid); this.manda(+m.uid, { t: 'aviso', tipo: 'aceito', de: this.pessoa(uid) }); },
  remover(m, uid) { this.q('DELETE FROM a WHERE (de=?1 AND para=?2) OR (de=?2 AND para=?1)', uid, +m.uid); this.separa(uid, +m.uid); this.lista(uid); this.lista(+m.uid); },
  bloquear(m, uid) { if (+m.uid === uid || !this.um('SELECT 1 FROM u WHERE id=?', +m.uid)) return; this.q('DELETE FROM a WHERE (de=?1 AND para=?2) OR (de=?2 AND para=?1)', uid, +m.uid); this.q('DELETE FROM g WHERE st=0 AND ((dono=?1 AND alvo=?2) OR (dono=?2 AND alvo=?1))', uid, +m.uid); this.q('INSERT OR IGNORE INTO b VALUES(?,?)', uid, +m.uid); this.separa(uid, +m.uid); this.lista(uid); this.lista(+m.uid); },
  desbloquear(m, uid) { this.q('DELETE FROM b WHERE de=? AND para=?', uid, +m.uid); this.lista(uid); },
  desafiar(m, uid) {
    const o = +m.uid; amigoDe(this, uid, o); if (this.jogo(uid)) erro('Termine sua partida atual primeiro.'); if (!this.limite('d' + uid, 12, MIN)) erro('Muitos desafios seguidos. Espere um pouco.');
    this.q('DELETE FROM g WHERE st=0 AND dono=? AND alvo=?', uid, o); const g = this.novo(uid, m, o); this.lista(uid); this.lista(o); this.manda(o, { t: 'aviso', tipo: 'desafio', c: this.convite(g) }); return { on: this.online(o) };
  },
  link(m, uid) { const velhos = this.abertos(uid); if (this.jogo(uid)) erro('Termine sua partida atual primeiro.'); if (!this.limite('d' + uid, 12, MIN)) erro('Muitos desafios seguidos. Espere um pouco.'); this.q('DELETE FROM g WHERE st=0 AND dono=? AND alvo IS NULL', uid); const g = this.novo(uid, m, null); this.lista(uid); this.cartoes(velhos); return this.convite(g); },
  jogar(m, uid) { const g = this.um('SELECT * FROM g WHERE cod=? AND st=0', String(m.cod || '').toUpperCase()); if (!g || (g.alvo && g.alvo !== uid)) erro('Este desafio já foi usado ou expirou. Peça outro link.'); if (g.dono === uid) erro('Este desafio é seu. Envie para outra pessoa.'); if (this.bloq(uid, g.dono)) erro('Este desafio não está disponível.'); return this.comeca(g, uid); },
  recusar(m, uid) { const g = this.um('SELECT * FROM g WHERE cod=? AND st=0 AND (dono=?2 OR alvo=?2)', String(m.cod || ''), uid); if (!g) return; this.q('DELETE FROM g WHERE id=?', g.id); this.cartoes([g.cod]); this.lista(g.dono); if (g.alvo) this.lista(g.alvo); if (g.dono !== uid) this.manda(g.dono, { t: 'aviso', tipo: 'recusado', de: this.pessoa(uid) }); },
  // Conferência barata, a cada poucos segundos: o app está em dia? Fora da partida, diz se há jogo, desafio ou pedido que não chegou.
  toc(m, uid) {
    if (!m.g) { const d = Date.now() - DIA, n = (s, ...a) => this.um('SELECT COUNT(*) c FROM ' + s, ...a).c; return [this.jogo(uid)?.id || 0, n('a WHERE para=? AND ok=0', uid), n('g WHERE st=0 AND alvo=? AND criado>?', uid, d), n('g WHERE st=0 AND dono=? AND criado>?', uid, d)]; }
    const v = this.minha(m.g, uid), { g } = v; this.esgotou(v); if (g.st === 1) (v.visto ??= {})[uid] = Date.now();
    const f = g.st === 1 ? this.ausente(v, g.w === uid ? g.b : g.w) : 0; return [nl(g), g.st, Date.now(), g.oferta || 0, JSON.parse(g.chat).length, f ? 0 : 1, f];
  },
  // O adversário saiu e não volta: depois do prazo, na vez dele, quem ficou pode encerrar e vencer.
  abandono(m, uid) {
    const v = this.minha(m.g, uid), { g, c } = v; if (g.st !== 1 || this.esgotou(v)) return; const eu = g.w === uid ? 'w' : 'b', o = g.w === uid ? g.b : g.w;
    if (nl(g) < 2 || c.turn() === eu || this.ausente(v, o) < espera(g)) erro('Seu adversário voltou. A partida continua.'); this.vence(v, eu, 'abandono');
  },
  ver(m, uid) { const v = this.minha(m.g, uid); this.esgotou(v); return this.foto(this.viva(+m.g).g); },
  lance(m, uid) {
    const v = this.minha(m.g, uid), { g, c } = v; if (g.st !== 1 || this.esgotou(v)) erro('A partida já terminou.'); const n = nl(g), eu = g.w === uid ? 'w' : 'b';
    if (m.n === n - 1 && c.turn() !== eu && g.lances.split(' ').pop() === m.u) return; // o mesmo lance, reenviado depois de uma queda
    if (m.n !== n || c.turn() !== eu) erro('Não é sua vez.'); let l; try { l = c.move({ from: String(m.u).slice(0, 2), to: String(m.u).slice(2, 4), promotion: String(m.u)[4] }); } catch { erro('Lance inválido.'); }
    const t = Date.now(); if (n >= 1) { const k = eu === 'w' ? 'tw' : 'tb'; const r = t - g.ult, p = Number.isFinite(m.gasto) ? Math.min(r, Math.max(r - ATRASO, m.gasto)) : r; g[k] = Math.max(1, g[k] - p) + g.inc; (g.fg ??= {})[eu] = Math.round(r - p); } g.ult = t; g.lances += (g.lances ? ' ' : '') + l.lan; if (g.oferta && g.oferta !== uid) g.oferta = null;
    if (c.isGameOver()) return void this.fim(g, c.isCheckmate() ? eu : '=', c.isCheckmate() ? 'xeque-mate' : c.isStalemate() ? 'rei afogado' : c.isThreefoldRepetition() ? 'repetição' : c.isInsufficientMaterial() ? 'falta de peças' : 'regra dos 50 lances');
    this.grava(g); const x = { t: 'lance', g: g.id, n, u: l.lan, tw: g.tw, tb: g.tb, em: g.ult, oferta: g.oferta, fg: g.fg?.[c.turn()] || 0 }; this.manda(g.w, x); this.manda(g.b, x); this.mostra(g.id, { ...x, t: 'vlance', oferta: null }); this.relogio();
  },
  desistir(m, uid) { const v = this.minha(m.g, uid), { g } = v; if (g.st !== 1 || this.esgotou(v)) return; nl(g) < 2 ? this.fim(g, 'x', 'partida cancelada no início') : this.fim(g, g.w === uid ? 'b' : 'w', 'desistência'); },
  empate(m, uid) { const v = this.minha(m.g, uid), { g } = v; if (g.st !== 1 || this.esgotou(v)) return; if (m.nao) { if (g.oferta !== uid) g.oferta = null; } else if (g.oferta && g.oferta !== uid) return void this.fim(g, '=', 'acordo'); else { if (nl(g) < 2) erro('Jogue pelo menos um lance antes.'); if (!this.limite('o' + uid + g.id, 3, 2 * MIN)) erro('Você já propôs empate há pouco.'); g.oferta = uid; } this.grava(g); const x = { t: 'oferta', g: g.id, de: g.oferta }; this.manda(g.w, x); this.manda(g.b, x); },
  chat(m, uid) {
    const { g } = this.minha(m.g, uid), txt = String(m.txt || '').replace(/\s+/g, ' ').trim().slice(0, 200); if (!txt) return; const o = g.w === uid ? g.b : g.w; if (this.bloq(uid, o)) erro('O chat está fechado nesta partida.'); if (!this.limite('m' + uid, 6, 8000)) erro('Devagar com as mensagens.');
    const l = [...JSON.parse(g.chat), [uid, txt]].slice(-80); g.chat = JSON.stringify(l); this.q('UPDATE g SET chat=? WHERE id=?', g.chat, g.id); const x = { t: 'chat', g: g.id, m: [uid, txt] }; this.manda(g.w, x); this.manda(g.b, x);
  },
  revanche(m, uid) {
    const { g } = this.minha(m.g, uid); if (g.st !== 2) return; const o = g.w === uid ? g.b : g.w; if (this.bloq(uid, o)) erro('Essa pessoa não está disponível.'); if (!this.online(o)) erro('Essa pessoa saiu do app.');
    const r = this.um('SELECT * FROM g WHERE st=0 AND dono=? AND alvo=?', o, uid); if (r) return this.comeca(r, uid); if (this.jogo(uid)) erro('Termine sua partida atual primeiro.'); if (!this.limite('d' + uid, 12, MIN)) erro('Muitos desafios seguidos. Espere um pouco.');
    this.q('DELETE FROM g WHERE st=0 AND dono=? AND alvo=?', uid, o); const n = this.novo(uid, { tempo: this.tc(g), cor: g.w === uid ? 'b' : 'w' }, o); // revanche não conta para o torneio
    this.lista(uid); this.lista(o); this.manda(o, { t: 'aviso', tipo: 'revanche', c: this.convite(n), g: g.id });
  },

  // ---------- conversa com um amigo ----------
  conversa(m, uid) {
    const o = +m.uid; amigoDe(this, uid, o); const par = this.par(uid, o), ja = this.um('SELECT id FROM gr WHERE par=?', par); if (ja) return { id: ja.id }; if (!this.limite('cv' + uid, 60, 36e5)) erro('Muitas conversas novas. Espere um pouco.');
    const id = this.um('INSERT INTO gr(nome,dono,cod,criado,par) VALUES(?,0,NULL,?,?) RETURNING id', '', Date.now(), par).id; for (const x of [uid, o]) this.poe(id, x); return { id };
  },
  glimpa(m, uid) { const g = this.membro(m.gr, uid); if (!g.par) erro('Isto só vale para conversas.'); const u = this.um('SELECT MAX(id) m FROM ms WHERE gr=?', g.id).m || 0; this.q('UPDATE gm SET desde=?1,lido=?1 WHERE gr=?2 AND uid=?3', Math.max(u, g.desde), g.id, uid); this.lista(uid); },

  // ---------- grupos ----------
  gcriar(m, uid) {
    const nome = nomeGrupo(m.nome), ids = [...new Set((Array.isArray(m.uids) ? m.uids : []).map(Number))].filter(x => x !== uid); if (ids.length < 2) erro('Escolha pelo menos 2 amigos: um grupo tem no mínimo 3 pessoas.'); if (ids.length >= GMAX) erro(`Um grupo tem no máximo ${GMAX} pessoas.`);
    const am = this.amigos(uid); if (ids.some(x => !am.includes(x))) erro('Só dá para adicionar quem já é seu amigo.'); if (this.um('SELECT COUNT(*) c FROM gm JOIN gr ON gr.id=gm.gr WHERE gr.par IS NULL AND gm.uid=?', uid).c >= 30) erro('Você já está em 30 grupos.'); if (!this.limite('gc' + uid, 10, DIA)) erro('Muitos grupos criados hoje. Tente amanhã.');
    const id = this.um('INSERT INTO gr(nome,dono,cod,criado) VALUES(?,?,?,?) RETURNING id', nome, uid, this.codGrupo(), Date.now()).id; for (const x of [uid, ...ids]) this.poe(id, x); this.posta(id, 0, 'nota', `${this.nome(uid)} criou o grupo`);
    this.mudou(id); for (const x of ids) this.manda(x, { t: 'aviso', tipo: 'grupo', gr: id, nome, de: this.pessoa(uid) }); return { id };
  },
  gabrir(m, uid) {
    const g = this.membro(m.gr, uid), l = this.q('SELECT * FROM ms WHERE gr=? AND id>? AND id<? ORDER BY id DESC LIMIT 41', g.id, g.desde, +m.antes || 1e15), mais = l.length > 40; if (mais) l.pop(); l.reverse();
    if (!m.antes && l.length && l[l.length - 1].id > g.lido) { this.q('UPDATE gm SET lido=? WHERE gr=? AND uid=?', l[l.length - 1].id, g.id, uid); this.lista(uid); }
    return { id: g.id, nome: g.nome, dono: g.dono, cod: g.cod, mudo: g.mudo, com: g.com, tor: this.cartaoTor(g.id), titulos: this.q("SELECT camp FROM tor WHERE gr=? AND st=2", g.id).flatMap(t => JSON.parse(t.camp)), mais, msgs: l.map(x => this.msg(x)), gente: this.gente(g.id).map(x => this.pessoa(x)) };
  },
  glido(m, uid) { const g = this.membro(m.gr, uid), id = Math.min(+m.m || 0, this.um('SELECT MAX(id) m FROM ms WHERE gr=?', g.id).m || 0); if (id > g.lido) { this.q('UPDATE gm SET lido=? WHERE gr=? AND uid=?', id, g.id, uid); this.lista(uid); } },
  gmsg(m, uid) {
    const g = this.membro(m.gr, uid), txt = String(m.txt || '').replace(/[^\S\n]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, 600), resp = m.resp && this.um('SELECT id FROM ms WHERE id=? AND gr=? AND id>? AND uid!=0', +m.resp, g.id, g.desde) ? +m.resp : null; let x = null, tipo = 'txt';
    if (!this.limite('gm' + uid, 10, 12000)) erro('Devagar com as mensagens. Espere alguns segundos.');
    if (m.partida) { tipo = 'partida'; x = this.traz(m.partida, uid, g); } else if (!txt) return;
    return { id: this.posta(g.id, uid, tipo, txt, x, resp) };
  },
  gdesafio(m, uid) {
    const g = this.membro(m.gr, uid); if (this.jogo(uid)) erro('Termine sua partida atual primeiro.'); if (!this.limite('d' + uid, 12, MIN)) erro('Muitos desafios seguidos. Espere um pouco.');
    const velhos = this.abertos(uid); this.q('DELETE FROM g WHERE st=0 AND dono=? AND alvo IS NULL', uid); const n = this.novo(uid, m, null); this.cartoes(velhos); this.lista(uid); return { id: this.posta(g.id, uid, 'desafio', '', null, null, n.cod) };
  },
  gapagar(m, uid) { const g = this.membro(m.gr, uid), x = this.um('SELECT * FROM ms WHERE id=? AND gr=?', +m.m, g.id); if (!x || !x.uid || (x.uid !== uid && g.dono !== uid)) erro('Você não pode apagar esta mensagem.'); this.q("UPDATE ms SET tipo='x',txt='',x=NULL,resp=NULL,cod=NULL WHERE id=?", x.id); this.q('DELETE FROM vo WHERE ms=?', x.id); const v = { t: 'gmuda', gr: g.id, m: this.msg({ ...x, tipo: 'x', txt: '', x: null, resp: null }) }; for (const p of this.gente(g.id)) { this.manda(p, v); this.lista(p); } },
  gadd(m, uid) {
    const g = this.sogrupo(m.gr, uid), ja = this.gente(g.id), am = this.amigos(uid), ids = [...new Set((Array.isArray(m.uids) ? m.uids : []).map(Number))].filter(x => am.includes(x) && !ja.includes(x)); if (!ids.length) erro('Escolha pelo menos um amigo.'); if (ja.length + ids.length > GMAX) erro(`Um grupo tem no máximo ${GMAX} pessoas.`); if (!this.limite('ga' + uid, 20, 36e5)) erro('Muitas pessoas adicionadas. Espere um pouco.');
    for (const x of ids) this.poe(g.id, x); this.posta(g.id, 0, 'nota', `${this.nome(uid)} adicionou ${ids.map(x => this.nome(x)).join(', ')}`); this.mudou(g.id); for (const x of ids) this.manda(x, { t: 'aviso', tipo: 'grupo', gr: g.id, nome: g.nome, de: this.pessoa(uid) });
  },
  gentrar(m, uid) {
    const g = this.um('SELECT * FROM gr WHERE cod=?', String(m.cod || '').toUpperCase()); if (!g || this.bloq(uid, g.dono)) erro('Este convite não vale mais. Peça um link novo.'); const l = this.gente(g.id); if (l.includes(uid)) return { id: g.id }; if (l.length >= GMAX) erro(`O grupo está cheio: são no máximo ${GMAX} pessoas.`); if (!this.limite('gt' + uid, 20, 36e5)) erro('Muitas entradas seguidas. Espere um pouco.');
    this.poe(g.id, uid); this.posta(g.id, 0, 'nota', `${this.nome(uid)} entrou pelo link`); this.mudou(g.id); return { id: g.id };
  },
  gsair(m, uid) { const g = this.sogrupo(m.gr, uid); this.tira(g.id, uid, `${this.nome(uid)} saiu do grupo`); },
  gtirar(m, uid) { const g = this.dona(m.gr, uid), x = +m.uid; if (x === uid || !this.gente(g.id).includes(x)) return; this.q('UPDATE gr SET cod=? WHERE id=?', this.codGrupo(), g.id); /* o link antigo deixa de valer */ this.tira(g.id, x, `${this.nome(uid)} removeu ${this.nome(x)}`); },
  gnome(m, uid) { const g = this.dona(m.gr, uid), nome = nomeGrupo(m.nome); if (nome === g.nome) return; this.q('UPDATE gr SET nome=? WHERE id=?', nome, g.id); this.posta(g.id, 0, 'nota', `${this.nome(uid)} mudou o nome para ${nome}`); this.mudou(g.id); },
  gcod(m, uid) { const g = this.dona(m.gr, uid); this.q('UPDATE gr SET cod=? WHERE id=?', this.codGrupo(), g.id); this.mudou(g.id); },
  gmudo(m, uid) { const g = this.membro(m.gr, uid); this.q('UPDATE gm SET mudo=? WHERE gr=? AND uid=?', m.v ? 1 : 0, g.id, uid); this.lista(uid); },
  gfim(m, uid) { const g = this.dona(m.gr, uid), l = this.gente(g.id); this.apagaTor(g.id); for (const t of ['gm', 'ms']) this.q(`DELETE FROM ${t} WHERE gr=?`, g.id); this.q('DELETE FROM gr WHERE id=?', g.id); for (const p of l) { this.manda(p, { t: 'gfora', gr: g.id, nome: g.nome }); this.lista(p); } },

  // ---------- votação de lance ----------
  gvotacao(m, uid) {
    const g = this.membro(m.gr, uid), txt = String(m.txt || '').replace(/\s+/g, ' ').trim().slice(0, 300); if (!this.limite('gm' + uid, 10, 12000)) erro('Devagar com as mensagens. Espere alguns segundos.');
    const r = this.traz(m.partida || {}, uid, g), l = r.l.split(' '), n = Math.round(+m.n); if (!(n >= 0 && n < 700 && n <= l.length)) erro('Escolha um momento da partida.'); const c = new Chess(); for (const u of l.slice(0, n)) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (c.isGameOver()) erro('A partida terminou aqui. Escolha um momento anterior.');
    return { id: this.posta(g.id, uid, 'voto', txt, { fen: c.fen(), last: n ? l[n - 1] : '', w: r.w, b: r.b, eu: r.eu, n, jog: l[n] || '' }) };
  },
  gvoto(m, uid) {
    const g = this.membro(m.gr, uid), x = this.um("SELECT * FROM ms WHERE id=? AND gr=? AND id>? AND tipo='voto'", +m.m, g.id, g.desde); if (!x) erro('Esta votação não existe mais.'); if (this.um('SELECT 1 FROM vo WHERE ms=? AND uid=?', x.id, uid)) erro('Você já deu seu lance.');
    let l; try { l = new Chess(JSON.parse(x.x).fen).move({ from: String(m.u).slice(0, 2), to: String(m.u).slice(2, 4), promotion: String(m.u)[4] }); } catch { erro('Lance inválido.'); }
    this.q('INSERT INTO vo VALUES(?,?,?,?)', x.id, uid, l.lan, Date.now()); const v = { t: 'gmuda', gr: g.id, m: this.msg(x) }; for (const p of this.gente(g.id)) this.manda(p, v); return ACOES.gvotos.call(this, m, uid);
  },
  gvotos(m, uid) {
    const g = this.membro(m.gr, uid), x = this.um("SELECT * FROM ms WHERE id=? AND gr=? AND id>? AND tipo='voto'", +m.m, g.id, g.desde); if (!x) erro('Esta votação não existe mais.'); if (!this.um('SELECT 1 FROM vo WHERE ms=? AND uid=?', x.id, uid)) erro('Dê o seu lance primeiro para ver os outros.');
    return { jog: JSON.parse(x.x).jog, votos: this.q('SELECT uid,u FROM vo WHERE ms=? ORDER BY t', x.id).map(r => ({ u: r.u, id: r.uid, nome: this.nome(r.uid) })) };
  },

  // ---------- assistir ----------
  vivas(m, uid) { const s = this.turma(uid); return this.q('SELECT * FROM g WHERE st=1 ORDER BY id DESC LIMIT 200').filter(g => g.w !== uid && g.b !== uid && (s.has(g.w) || s.has(g.b))).slice(0, 12).map(g => ({ id: g.id, w: this.pessoa(g.w), b: this.pessoa(g.b), tempo: this.tc(g), n: g.lances ? g.lances.split(' ').length : 0, fen: this.viva(g.id).c.fen(), tor: g.tor ? this.um('SELECT nome FROM tor WHERE id=?', g.tor)?.nome : undefined })); },
  // com o código do link, qualquer pessoa assiste, mesmo sem conta; sem ele, só a turma
  assistir: acao(function (m, uid, ws, at) {
    let id = +m.g; if (m.c) { if (!this.limite('vt' + at.ip, 40, MIN)) erro('Muitos pedidos seguidos. Espere um pouco.'); id = this.um('SELECT id FROM g WHERE vt=?', String(m.c).toUpperCase())?.id; if (!id) erro('Este link não vale mais. Peça outro a quem está jogando.'); } else if (!uid) erro('Entre na sua conta.');
    const v = this.viva(id), { g } = v; if (g.w === uid || g.b === uid) { if (m.c) return { sua: g.id }; erro('Esta partida é sua.'); } const s = m.c ? null : this.turma(uid); if (s && !s.has(g.w) && !s.has(g.b)) erro('Você só pode assistir a partidas de amigos e do seu grupo.'); if (uid && (this.bloq(uid, g.w) || this.bloq(uid, g.b))) erro('Esta partida não está disponível.');
    this.esgotou(v); this.larga(ws); const x = this.viva(id).g; if (x.st === 1) { ws.serializeAttachment({ ...ws.deserializeAttachment(), vendo: x.id }); this.contaPlateia(x.id); } return { ...this.publico(x), n: this.nPlateia(x.id) };
  }, 1),
  foco(m, uid, ws) { const a = ws.deserializeAttachment(); if (m.v) delete a.oc; else a.oc = 1; ws.serializeAttachment(a); if (m.v) return this.estado(uid); }, // app na tela (recebe tudo de novo) ou em segundo plano
  largar: acao(function (m, uid, ws) { this.larga(ws); }, 1),
  vlink(m, uid) { const { g } = this.minha(m.g, uid); if (g.st !== 1) erro('Esta partida já terminou.'); if (!g.vt) { g.vt = '0' + codigo().slice(1); this.q('UPDATE g SET vt=? WHERE id=?', g.vt, g.id); } return { cod: g.vt }; },

  // ---------- problema do dia ----------
  pdia: acao(function (m, uid) {
    const dia = this.hoje(), p = PROBLEMAS[dia % PROBLEMAS.length], r = { dia, p: { fen: p[1], last: p[2], sol: p[3], nivel: p[4] } }; if (!uid) return r; const meu = this.um('SELECT tent,ms FROM pr WHERE dia=? AND uid=?', dia, uid), s = this.turma(uid);
    const l = this.q('SELECT uid,tent,ms FROM pr WHERE dia=?', dia).filter(x => x.uid === uid || s.has(x.uid)); return { ...r, meu: meu || null, seq: this.meuDia(uid).seq, n: l.length, placar: meu ? l.map(x => ({ ...this.pessoa(x.uid), tent: x.tent, ms: x.ms })).sort((a, b) => (a.tent || 99) - (b.tent || 99) || a.ms - b.ms).slice(0, 50) : [] };
  }, 1),
  presolve(m, uid) { const dia = this.hoje(); if (+m.dia !== dia) erro('O problema do dia já mudou. Abra de novo.'); this.q('INSERT OR IGNORE INTO pr VALUES(?,?,?,?,?)', dia, uid, Math.max(0, Math.min(99, Math.round(+m.tent) || 0)), Math.max(0, Math.min(36e5, Math.round(+m.ms) || 0)), Date.now()); this.lista(uid); return ACOES.pdia.call(this, m, uid); },

  // ---------- torneio ----------
  tcriar(m, uid) {
    const g = this.sogrupo(m.gr, uid), nome = String(m.nome || '').replace(/\s+/g, ' ').trim().slice(0, 40) || 'Torneio do grupo', dias = [1, 3, 7, 14].includes(+m.dias) ? +m.dias : 7, tempo = TEMPOS.includes(m.tempo) ? m.tempo : '10+0'; if (this.um('SELECT 1 FROM tor WHERE gr=? AND st<2', g.id)) erro('Este grupo já tem um torneio aberto.'); if (!this.limite('tc' + uid, 6, 36e5)) erro('Muitos torneios criados. Espere um pouco.');
    const id = this.um('INSERT INTO tor(gr,nome,dono,tempo,dias,criado) VALUES(?,?,?,?,?,?) RETURNING id', g.id, nome, uid, tempo, dias, Date.now()).id; this.q('INSERT INTO ti VALUES(?,?,?)', id, uid, Date.now()); this.posta(g.id, uid, 'torneio', `Abri o torneio ${nome}. Quem entra?`, { id }); this.torMudou(id); return { id };
  },
  tver(m, uid) {
    const t = this.torneio(m.to, uid), fim = t.st === 2, tab = fim && t.tab ? JSON.parse(t.tab) : this.tabela(t.id), J = this.jogosTor(t.id), nm = new Map(tab.map(x => [x.u, x.nome || this.nome(x.u)]));
    return { id: t.id, gr: t.gr, grupo: this.um('SELECT nome FROM gr WHERE id=?', t.gr).nome, nome: t.nome, dono: t.dono, tempo: t.tempo, dias: t.dias, st: t.st, fim: t.fim, camp: JSON.parse(t.camp), tab: tab.map(x => ({ ...x, nome: nm.get(x.u), on: this.online(x.u), jogando: this.jogo(x.u)?.id || 0 })), jogos: J.map(g => ({ id: g.id, w: g.w, b: g.b, nw: nm.get(g.w) || this.nome(g.w), nb: nm.get(g.b) || this.nome(g.b), res: g.res, st: g.st })), chamei: this.q('SELECT alvo FROM g WHERE tor=? AND st=0 AND dono=? AND criado>?', t.id, uid, Date.now() - DIA).map(r => r.alvo), cuida: t.dono === uid || this.um('SELECT dono FROM gr WHERE id=?', t.gr).dono === uid };
  },
  tentrar(m, uid) { const t = this.torneio(m.to, uid); if (t.st) erro('As inscrições já terminaram.'); this.q('INSERT OR IGNORE INTO ti VALUES(?,?,?)', t.id, uid, Date.now()); this.torMudou(t.id); },
  tsair(m, uid) { const t = this.torneio(m.to, uid); if (t.st === 2 || !this.inscritos(t.id).includes(uid)) return; if (this.um('SELECT 1 FROM g WHERE tor=? AND st=1 AND (w=?2 OR b=?2)', t.id, uid)) erro('Termine sua partida do torneio primeiro.'); if (t.st) this.posta(t.gr, 0, 'nota', `${this.nome(uid)} saiu do torneio`); this.foraTor(t.id, uid); },
  tcomecar(m, uid) {
    const t = this.torneio(m.to, uid); if (t.dono !== uid && this.um('SELECT dono FROM gr WHERE id=?', t.gr).dono !== uid) erro('Só quem criou o torneio pode começar.'); if (t.st) return; const n = this.inscritos(t.id).length; if (n < 3) erro('O torneio precisa de pelo menos 3 pessoas.');
    this.q('UPDATE tor SET st=1,comeco=?,fim=? WHERE id=?', Date.now(), Date.now() + t.dias * DIA, t.id); this.posta(t.gr, 0, 'torneio', `${t.nome} começou! ${n} pessoas, todas contra todas.`, { id: t.id }); this.relogio(); this.torMudou(t.id);
  },
  tfim(m, uid) { const t = this.torneio(m.to, uid); if (t.dono !== uid && this.um('SELECT dono FROM gr WHERE id=?', t.gr).dono !== uid) erro('Só quem criou o torneio pode encerrar.'); if (t.st === 2) return; if (!t.st) { this.q('DELETE FROM ti WHERE tor=?', t.id); this.q('DELETE FROM tor WHERE id=?', t.id); this.posta(t.gr, 0, 'nota', `${this.nome(uid)} cancelou o torneio`); this.avisaTor(t.gr, t.id); return; } if (this.um('SELECT 1 FROM g WHERE tor=? AND st=1', t.id)) erro('Há uma partida do torneio em andamento.'); this.encerra(t); },
  tjogar(m, uid) {
    const t = this.torneio(m.to, uid), o = +m.uid; if (o === uid || this.duelo(t.id, uid, o)) erro('Esta partida do torneio não está aberta.'); if (this.bloq(uid, o)) erro('Essa pessoa não está disponível.'); if (this.jogo(uid)) erro('Termine sua partida atual primeiro.');
    const r = this.um('SELECT * FROM g WHERE st=0 AND tor=? AND dono=? AND alvo=?', t.id, o, uid); if (r) return this.comeca(r, uid); if (!this.limite('d' + uid, 12, MIN)) erro('Muitos desafios seguidos. Espere um pouco.');
    // cores alternadas pela ordem de inscrição: cada pessoa joga metade de brancas
    const l = this.inscritos(t.id), a = l.indexOf(uid), b = l.indexOf(o), branca = (a + b) % 2 ? a < b : a > b; this.q('DELETE FROM g WHERE st=0 AND dono=? AND alvo=?', uid, o); const g = this.novo(uid, { tempo: t.tempo, cor: branca ? 'w' : 'b' }, o, t.id); this.lista(uid); this.lista(o); this.manda(o, { t: 'aviso', tipo: 'desafio', c: this.convite(g) }); this.torMudou(t.id); return { on: this.online(o) };
  },
  tpartida(m, uid) { const g = this.um('SELECT * FROM g WHERE id=? AND st=2', +m.g); if (!g?.tor) erro('Partida não encontrada.'); this.torneio(g.tor, uid); return this.retrato(g); },
  tlista(m, uid) { const g = this.membro(m.gr, uid); return this.q('SELECT id,nome,st,fim,camp,criado FROM tor WHERE gr=? ORDER BY id DESC LIMIT 30', g.id).map(t => ({ ...t, camp: JSON.parse(t.camp).map(u => this.nome(u)) })); }
};
