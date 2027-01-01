// node ferramentas/telas.js <endereço do app montado>  ->  servidor/publico/{tela-*,pecas-*}.webp e previa.jpg (precisa do Playwright e de Python com Pillow)
// Rode depois de mudar o visual: as fotos de /baixar são telas de verdade.
const { chromium } = require('playwright'), fs = require('fs'), os = require('os'), { execFileSync } = require('child_process');
(async () => {
  const U = process.argv[2], P = __dirname + '/../servidor/publico/', D = fs.mkdtempSync(os.tmpdir() + '/telas-'), b = await chromium.launch({ args: ['--no-proxy-server'] }), html = fs.readFileSync(__dirname + '/../dist/index.html', 'utf8');
  const foto = async (nome, dados, hash, espera, prepara) => {
    const c = await b.newContext({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
    await c.addInitScript(d => { for (const k in d) localStorage.setItem('lal-' + k, JSON.stringify(d[k])); }, dados);
    const p = await c.newPage(); p.setDefaultTimeout(9000); await p.goto(U); await p.waitForTimeout(900); await p.click('#vis').catch(() => {}); await p.evaluate(h => location.hash = h, hash); await p.waitForSelector(espera); await p.waitForTimeout(1600);
    if (prepara) await prepara(p); await p.screenshot({ path: `${D}/${nome}.png` }); return p;
  };
  const lances = 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3 d7d6 e1g1 e8g8 f1e1 a7a6 a2a4 c5a7'.split(' ');
  const p = await foto('tela-inicio', { viupecas: 1 }, 'inicio', '.tabua', async p => { await p.addStyleTag({ content: 'footer{visibility:hidden}' }); await p.evaluate(() => { document.querySelector('#oi').innerHTML = '<span class="ec"><span class="rosto r2 gr"><i class="p-bq"></i></span><span><b>Marina</b><small>1240 pontos, 18 vitórias</small></span></span>'; }); });
  await p.dispatchEvent('[data-pecas-abre]', 'click'); await p.waitForTimeout(500);
  for (const k of ['classicas', 'sertao', 'cordel', 'talho', 'tintas', 'traco']) {
    await p.evaluate(k => { document.querySelector('#amostra')?.remove(); const d = document.createElement('div'); d.id = 'amostra'; d.className = 'pcs'; d.style = 'position:fixed;left:0;top:0;width:320px;margin:0;display:block;z-index:99'; d.append(document.querySelector('.folha .am-' + k).cloneNode(true)); d.firstChild.style.borderRadius = 0; document.body.append(d); }, k);
    await p.waitForTimeout(250); await p.locator('#amostra').screenshot({ path: `${D}/pecas-${k}.png` });
  }
  await foto('tela-jogo', { viupecas: 1, pecas: 'sertao', bot: { n: 3, s: 3, eu: 'w', l: lances, id: 'b1', criado: 1, ajuda: 0 } }, 'jogar-bot', '#mbot', p => p.addStyleTag({ content: '.balao{display:none!important}' }));
  const ff = (html.match(/@font-face\{[^}]*\}/g) || []).join(''), im = f => 'data:image/png;base64,' + fs.readFileSync(`${D}/${f}.png`).toString('base64'), logo = 'data:image/png;base64,' + fs.readFileSync(P + 'icone.png').toString('base64');
  const q = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await q.setContent(`<style>${ff}body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;color:#fff;font-family:Montserrat;font-weight:800;background:radial-gradient(circle at 78% 30%,#7a1a30,#391c23 62%)}.c{position:absolute;width:310px;border:12px solid #1b0d11;border-radius:46px;overflow:hidden;box-shadow:0 30px 70px #0009}.c img{width:100%;display:block}</style><div style="position:absolute;left:70px;top:66px;width:560px"><div style="display:flex;gap:18px;align-items:center;font-size:38px"><img src="${logo}" width="76" height="76">Lance a Lance</div><div style="font-size:62px;line-height:1.05;letter-spacing:-.02em;margin:42px 0">O xadrez da sua turma, no celular</div><span style="display:inline-block;background:#a62a45;box-shadow:0 8px 0 #641226;border-radius:18px;padding:22px 34px;font-size:29px">Baixar grátis para Android</span></div><div class="c" style="left:640px;top:90px;rotate:-5deg"><img src="${im('tela-inicio')}"></div><div class="c" style="left:868px;top:58px;rotate:5deg"><img src="${im('tela-jogo')}"></div>`);
  await q.evaluate(() => document.fonts.ready); await q.waitForTimeout(300); await q.screenshot({ path: P + 'previa.jpg', type: 'jpeg', quality: 86 }); await b.close();
  execFileSync('python3', ['-c', `import sys,glob,os
from PIL import Image
for f in glob.glob(sys.argv[1]+'/*.png'):
    i=Image.open(f).convert('RGB');n=os.path.basename(f)[:-4]
    i.resize((585,1200) if n.startswith('tela') else (480,round(480*i.height/i.width)),Image.LANCZOS).save(sys.argv[2]+n+'.webp',quality=82,method=6)`, D, P]);
  console.log(fs.readdirSync(P).map(f => f + ' ' + Math.round(fs.statSync(P + f).size / 1024) + ' KB').join('\n'));
})();
