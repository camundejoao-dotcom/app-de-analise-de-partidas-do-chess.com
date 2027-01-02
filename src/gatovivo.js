// ---------- os gatos se mexem: o mesmo desenho, deformado por uma malha (WebGL) ----------
// Um só contexto desenha todos e copia para a tela de cada gato. Sem WebGL, ou com "reduzir movimento", fica a imagem parada.
const GATOS = { // pescoço (x, y) e olhos fechados (x0, y0, x1, y1), em fração da imagem
  oriun: [.46, .37, .2972, .1935, .6586, .2739], pata: [.47, .37, .2976, .1935, .6468, .2761], livro: [.47, .37, .2788, .1978, .6134, .2609], acerto: [.5, .45, .3136, .2326, .7143, .3478], erro: [.47, .36, .2836, .1978, .6269, .25] };
const GV = { l: new Set(), im: {}, M: .1, NX: 30, NY: 44 };
function gvPrepara() {
  if (GV.gl !== undefined) return GV.gl; const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true }); GV.gl = gl || null; GV.cv = cv; if (!gl) return null;
  cv.addEventListener('webglcontextlost', () => { GV.gl = null; for (const g of GV.l) g.fim(); });
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, `attribute vec2 p;uniform float a,ar,to,re,ra,pa,ba,m;uniform vec2 n,mv;varying vec2 u;
vec2 gira(vec2 q,vec2 c,float t){q-=c;float s=sin(t),k=cos(t);return c+vec2(q.x*k-q.y*s,q.x*s+q.y*k);}
void main(){u=p;vec2 q=vec2(p.x*a,p.y),c=vec2(n.x*a,n.y);
float ore=smoothstep(.17,.01,p.y);if(p.x<n.x)q.x-=ar*ore;else q.x+=to*ore;
float pt=smoothstep(.17,.25,p.x)*smoothstep(.45,.37,p.x)*smoothstep(.68,.58,p.y)*smoothstep(.38,.44,p.y);q=mix(q,gira(q,vec2(.36*a,.66),pa),pt);
float lx=smoothstep(n.y+.08,n.y+.33,p.y)*smoothstep(n.y+.42,n.y+.31,p.y)*smoothstep(.36,.5,p.x)*smoothstep(.84,.7,p.x);q.x+=ba*lx;
float ca=smoothstep(n.y+.045,n.y-.055,p.y);q=mix(q,gira(q,c,ra)+mv,ca);
float co=smoothstep(.3,.62,p.y)*smoothstep(1.,.8,p.y);q.x+=(q.x-c.x)*re*co;q.y-=re*.45*(1.-p.y);
float t=clamp((p.x-.58)/.42,0.,1.)*smoothstep(.85,.91,p.y);q.y-=RABO*t*t;q.x-=abs(RABO)*.35*t*t;
vec2 f=(q+vec2(m))/vec2(a+2.*m,1.+m);gl_Position=vec4(f.x*2.-1.,1.-f.y*2.,0.,1.);}`.replaceAll('RABO', 'rb').replace('ba,m;', 'ba,m,rb;')));
  gl.attachShader(P, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 u;uniform sampler2D t,o;uniform vec4 z;uniform float f;void main(){vec4 c=texture2D(t,u);vec2 w=(u-z.xy)/(z.zw-z.xy);if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.)c=mix(c,texture2D(o,w),f);gl_FragColor=c;}'));
  gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return GV.gl = null; gl.useProgram(P); GV.u = k => gl.getUniformLocation(P, k); GV.U = Object.fromEntries('a ar to re ra pa ba m rb n mv t o z f'.split(' ').map(k => [k, GV.u(k)]));
  const { NX, NY } = GV, v = []; for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const A = [x / NX, y / NY], B = [(x + 1) / NX, y / NY], C = [x / NX, (y + 1) / NY], D = [(x + 1) / NX, (y + 1) / NY]; v.push(...A, ...B, ...C, ...B, ...D, ...C); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); const L = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(L); gl.vertexAttribPointer(L, 2, gl.FLOAT, false, 0, 0); gl.uniform1i(GV.U.o, 1); GV.nv = v.length / 2; return gl;
}
const gvUrl = s => s.trim().replace(/^url\(["']?|["']?\)$/g, '');
function gvImagem(k, el) { // imagem e olhos fechados, uma vez por pose
  return GV.im[k] ||= (async () => { const cs = getComputedStyle(el), gl = GV.gl, tx = async u => { const i = new Image(); i.src = gvUrl(u); await i.decode(); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return [t, i.width, i.height]; }; const [a, b] = await Promise.all([tx(cs.backgroundImage), tx(cs.getPropertyValue('--olho'))]); return { t: a[0], o: b[0], w: a[1], h: a[2] }; })().catch(() => { delete GV.im[k]; return null; });
}
const gvOnda = (t, d) => t < 0 || t > d ? 0 : Math.sin(Math.PI * t / d); // sobe e desce uma vez
async function gvLiga(el) {
  const k = (el.className.match(/gt-(\w+)/) || [])[1], D = GATOS[k]; if (!D || !gvPrepara()) return; const I = await gvImagem(k, el); if (!I || !el.isConnected || !GV.gl) return;
  const c = document.createElement('canvas'), x = c.getContext('2d'), a = I.w / I.h, M = GV.M, caixa = el.clientHeight || 120, alvo = el.closest('.abo,.gcx') ? caixa * 2.4 : Math.min(caixa, el.clientWidth / a), H = Math.min(460, Math.round(alvo * Math.min(2, devicePixelRatio || 1))), W = Math.round(H * (a + 2 * M)); c.width = W; c.height = Math.round(H * (1 + M)); c.style.aspectRatio = `${a + 2 * M}/${1 + M}`; c.setAttribute('aria-hidden', 'true'); el.style.setProperty('--gw', (a + 2 * M) / a); el.style.setProperty('--ga', a);
  const t0 = performance.now(), R = (p, q) => p + Math.random() * (q - p), g = { el, k, c, x, I, a, D, t0, fase: R(0, 9), pis: R(900, 2200), ore: R(1800, 4000), lado: 1, inc: R(1500, 3500), inA: 0, rab: R(600, 2500), ace: k === 'pata' ? 350 : 1e9, mimo: -1e9, fim() { el.classList.remove('vivo'); c.remove(); GV.l.delete(g); } };
  el.append(c); gvQuadro(g, t0); el.classList.add('vivo'); el.onclick = () => { g.mimo = performance.now() - g.t0; }; GV.l.add(g); if (!GV.raf) GV.raf = requestAnimationFrame(gvRoda);
}
function gvQuadro(g, agora) {
  const gl = GV.gl, U = GV.U, t = agora - g.t0, s = t / 1000 + g.fase, R = (p, q) => p + Math.random() * (q - p); if (!gl) return;
  if (t > g.pis + 170) g.pis = t + (Math.random() < .2 ? 120 : R(1900, 5200)); if (t > g.ore + 420) { g.ore = t + R(2600, 7000); g.lado = Math.random() < .5 ? 1 : 0; } if (t > g.inc + 2600) { g.inc = t + R(2200, 6000); g.inA = R(.09, .16) * (Math.random() < .5 ? -1 : 1); } if (t > g.rab + 1100) g.rab = t + R(1400, 4200); if (t > g.ace + 1500) g.ace = t + R(5000, 9000);
  const mi = t - g.mimo, mimo = mi >= 0 && mi < 1500 ? Math.min(1, mi / 180, (1500 - mi) / 250) : 0, feliz = g.k === 'acerto' && t < 1150 && t > 120 ? Math.min(1, (t - 120) / 90, (1150 - t) / 120) : 0, abano = gvOnda(t - g.ore, 420) * Math.sin((t - g.ore) / 34), inc = (() => { const q = t - g.inc; return q < 0 ? 0 : Math.min(1, q / 420, (2600 - q) / 520); })(), sv = v => v * v * (3 - 2 * v);
  let ra = .032 * Math.sin(s * .9) + .012 * Math.sin(s * 1.7 + 2) + g.inA * sv(Math.max(0, inc)), mx = .004 * Math.sin(s * .7), my = 0;
  if (g.k === 'acerto' && t < 1300) my = -.03 * Math.abs(Math.sin(t / 150)) * (1 - t / 1300); if (g.k === 'erro' && t < 1500) { const q = Math.sin(t / 125) * sv(1 - t / 1500); mx += .03 * q; ra += .035 * q; } ra += .1 * mimo * Math.sin(mi / 260); my += .012 * mimo;
  const W = g.c.width, H = g.c.height; if (GV.cv.width < W || GV.cv.height < H) { GV.cv.width = Math.max(W, GV.cv.width); GV.cv.height = Math.max(H, GV.cv.height); }
  gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, g.I.t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, g.I.o);
  const f = (k, v) => gl.uniform1f(U[k], v), [nx, ny, a, b, c, d] = g.D; f('a', g.a); f('m', GV.M); f('re', .016 * (1 + Math.sin(s * 1.9))); f('ra', ra); f('ar', g.lado ? .022 * abano : 0); f('to', g.lado ? 0 : .022 * abano); f('ba', .01 * Math.sin(s * 1.3) + ra * .12); f('pa', .2 * gvOnda(t - g.ace, 1500) * Math.sin((t - g.ace) / 120) - .06 * gvOnda(t - g.ace, 1500)); f('rb', .02 + .02 * Math.sin(s * 1.1) + .11 * gvOnda(t - g.rab, 1100)); f('f', Math.max(feliz, mimo, Math.min(1, gvOnda(t - g.pis, 170) * 1.8))); gl.uniform2f(U.n, nx, ny); gl.uniform2f(U.mv, mx, my); gl.uniform4f(U.z, a, b, c, d); gl.drawArrays(gl.TRIANGLES, 0, GV.nv);
  g.x.clearRect(0, 0, W, H); g.x.drawImage(GV.cv, 0, GV.cv.height - H, W, H, 0, 0, W, H);
}
function gvRoda(agora) { // uns 30 quadros por segundo; para sozinho quando não há gato na tela
  GV.raf = 0; for (const g of GV.l) if (!g.el.isConnected) GV.l.delete(g); if (!GV.l.size) return; GV.raf = requestAnimationFrame(gvRoda); if (agora - (GV.ult || 0) < 30) return; GV.ult = agora; for (const g of GV.l) gvQuadro(g, agora);
}
new MutationObserver(ms => { if (calmo()) return; for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) for (const el of n.matches('.gt') ? [n] : n.querySelectorAll('.gt')) if (!el.gv) { el.gv = 1; gvLiga(el); } }).observe(document.body, { childList: true, subtree: true });
