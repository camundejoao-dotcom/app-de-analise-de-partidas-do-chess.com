# python3 ferramentas/pecas/gera.py  ->  src/pecas/<estilo>/<cor><peça>.webp (precisa de Pillow e do Playwright do Node)
import io, os, subprocess, sys, tempfile
from PIL import Image
aqui = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, aqui)
import sertao
from silhuetas import *
K, W = '#1b0a0d', '#f1e2cf'
def sil(k,c,t):
    a,b=(W,K) if c=='w' else (K,W);P=base(k);cu=' '.join(C[k])+BC;v=('-3 -6 106 106' if t==2 else '2 -3 96 100') if k!='p' else '-4 -9 108 108';D=f'<svg viewBox="{v}"><defs>{R}</defs>'
    ou=lambda w,co=None:f'<path d="{P}" fill="{co or b}" stroke="{co or b}" stroke-width="{w}" stroke-linejoin="round"/>'
    if t==1:i=ou(5 if c=='w' else 3)+f'<path d="{P}" fill="{a}"/><path d="{cu}" fill="{b}"/>'
    if t==2:i=ou(9 if c=='w' else 6)+f'<path d="{P}" fill="{a}"/><path d="{cu}" fill="{"#8a1f38" if c=="w" else "#e9a0ab"}"/>'
    if t==4:i=f'<g transform="translate(5 2)">{ou(2,"#d98f1c" if c=="w" else "#f3e3d6")}</g>'+ou(3,K if c=='w' else K)+f'<path d="{P}" fill="{a}"/><path d="{cu}" fill="{"#5a1224" if c=="w" else "#d98f1c"}"/>'
    if t==5:
        L=''.join(f'<path d="M-5 {y}Q50 {y+7} 105 {y-4}"/>' for y in range(-4,104,5));i=ou(5)+f'<clipPath id="h{k}"><path d="{P}"/></clipPath><path d="{P}" fill="{a}"/><g clip-path="url(#h{k})" fill="none" stroke="{b}" stroke-width="1.5">{L}</g>';return D+i+'</svg>'
    return D+f'<g filter="url(#rg)">{i}</g></svg>'

L = 216
ESTILOS = {'sertao': lambda k, c: sertao.peca(k, c), 'cordel': lambda k, c: sil(k, c, 1), 'talho': lambda k, c: sil(k, c, 2), 'tintas': lambda k, c: sil(k, c, 4), 'traco': lambda k, c: sil(k, c, 5)}
T = [(e, c, k) for e in ESTILOS for c in 'wb' for k in 'kqrbnp']
with tempfile.TemporaryDirectory() as d:
    for e, c, k in T:
        random.seed(k)
        open(f'{d}/{e}-{c}{k}.html', 'w').write('<meta charset=utf-8><style>body{margin:0}svg{display:block;width:%dpx;height:%dpx}</style>' % (L, L) + ESTILOS[e](k, c))
    js = "const{chromium}=require('playwright'),fs=require('fs');(async()=>{const d=process.argv[1],b=await chromium.launch(),p=await b.newPage({viewport:{width:%d,height:%d}});for(const f of fs.readdirSync(d)){await p.goto('file://'+d+'/'+f);await p.screenshot({path:d+'/'+f.replace('html','png'),omitBackground:true})}await b.close()})()" % (L, L)
    subprocess.run(['node', '-e', js, d], check=True)
    n = 0
    for e, c, k in T:
        o = f'{aqui}/../../src/pecas/{e}'; os.makedirs(o, exist_ok=True)
        Image.open(f'{d}/{e}-{c}{k}.png').save(f'{o}/{c}{k}.webp', quality=72, alpha_quality=80, method=6); n += os.path.getsize(f'{o}/{c}{k}.webp')
    print(len(T), 'peças,', n // 1000, 'KB')
