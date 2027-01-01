// node build.js  ->  dist/index.html (arquivo único: app, motor e peças)
const fs = require('fs'), nm = (process.env.NM || __dirname + '/node_modules') + '/';
const r = f => fs.readFileSync(f, 'utf8'), esc = s => s.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const names = { pawn: 'p', knight: 'n', bishop: 'b', rook: 'r', queen: 'q', king: 'k' };
const pieces = [...r(nm + '@lichess-org/chessground/assets/chessground.cburnett.css').matchAll(/piece\.(\w+)\.(white|black) \{\s*background-image: (url\([^)]*\))/g)].map(m => `.p-${m[2][0]}${names[m[1]]}{background-image:${m[3]}!important}`).join('');
if (pieces.split('!important').length !== 13) throw Error('faltam peças');
const parts = { STYLE: `@font-face{font-family:Montserrat;font-weight:100 900;font-display:block;src:url(data:font/woff2;base64,${fs.readFileSync('src/fontes/montserrat.woff2').toString('base64')}) format('woff2')}` + pieces + r('src/style.css') + r('src/tema.css'), SFJS: esc(r(nm + 'stockfish/bin/stockfish-19-lite-single.js')), SFWASM: fs.readFileSync(nm + 'stockfish/bin/stockfish-19-lite-single.wasm').toString('base64'),
  VERSION: require('./package.json').version.replace(/\.0$/, ''), DEMO: esc(r('src/demo.json')), PROBS: esc(r('src/problemas.txt')), CHESS: '(function(){var exports={},module={exports};' + esc(r(nm + 'chess.js/dist/cjs/chess.js').replace(/\/\/# sourceMappingURL.*/, '')) + '\n;window.Chess=exports.Chess||module.exports.Chess})()', CORE: esc(r('src/core.js')), APP: esc(['app', 'tabuleiro', 'graus', 'treinos', 'online', 'bots', 'grupos', 'casa', 'nivel', 'jornada', 'inicio'].map(f => r(`src/${f}.js`)).join('\n')), SERVIDOR: process.env.SERVIDOR ?? require('./package.json').servidor ?? '' };
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', r('src/index.html').replace(/\/\*(STYLE|SFJS|SFWASM|DEMO|PROBS|CHESS|CORE|APP|VERSION|SERVIDOR)\*\//g, (_, k) => parts[k]));
console.log('dist/index.html', (fs.statSync('dist/index.html').size / 1e6).toFixed(1) + ' MB');
