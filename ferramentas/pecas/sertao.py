import math,random
K,W='#1a0c0e','#f5e8d8'
rnd=random.Random(5);A=B=''
def q(s):
    r=[]
    for t in s.split():
        k=t.endswith('!');x,y=t.rstrip('!').split(',');r.append((float(x),float(y),1) if k else (float(x),float(y)))
    return r
def cur(P,c=True,st=2.6,j=.22):
    if isinstance(P,str):P=q(P)
    n=len(P);o=[]
    for i in range(n if c else n-1):
        g=lambda k:P[k%n] if c else P[max(0,min(n-1,k))]
        a,b,d,e=g(i-1),g(i),g(i+1),g(i+2)
        if len(b)>2:a=b
        if len(d)>2:e=d
        m=max(1,round(math.dist(b[:2],d[:2])/st))
        for k in range(m):
            t=k/m;o.append(tuple(.5*((2*b[z])+(-a[z]+d[z])*t+(2*a[z]-5*b[z]+4*d[z]-e[z])*t*t+(-a[z]+3*b[z]-3*d[z]+e[z])*t**3)+rnd.uniform(-j,j) for z in(0,1)))
    if not c:o.append(P[-1][:2])
    return o
D=lambda o:'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in o)+'Z'
def f(s,c=None,**k):return f'<path d="{D(cur(s,**k))}" fill="{c or A}"/>'
def r(P,w,c=None,p=1): # risco de goiva: afina nas pontas
    P=cur(P,False,2.4,.18) if isinstance(P,str) or len(P)<9 else P
    n=len(P)-1;u=[];v=[];m=rnd.uniform(.35,.6)
    if n<1:return ''
    for i,(x,y) in enumerate(P):
        a,b=P[max(0,i-1)],P[min(n,i+1)];L=math.dist(a,b) or 1;t=i/n;e=min(1,(t/m if t<m else (1-t)/(1-m)))**.6 if p else 1;h=w/2*(e*.92+.08)*rnd.uniform(.88,1.12)
        nx,ny=-(b[1]-a[1])/L*h,(b[0]-a[0])/L*h;u.append((x+nx,y+ny));v.append((x-nx,y-ny))
    return f'<path d="{D(u+v[::-1])}" fill="{c or B}"/>'
def campo(g1,g2,n,w=2,cs=(10,22),gap=4,c=None,pula=.0): # riscos que seguem o corpo, entre duas guias
    a,b=cur(g1,False,1.5,0),cur(g2,False,1.5,0);N=70;pa=lambda P,t:P[min(len(P)-1,int(t*(len(P)-1)))];s=''
    for i in range(n):
        m=(i+.5)/n;L=[(pa(a,k/N)[0]*(1-m)+pa(b,k/N)[0]*m,pa(a,k/N)[1]*(1-m)+pa(b,k/N)[1]*m) for k in range(N+1)]
        seg=[];al=rnd.uniform(*cs);ac=-rnd.uniform(0,cs[0])
        for k in range(1,N+1):
            ac+=math.dist(L[k-1],L[k])
            if ac<0:continue
            seg.append(L[k])
            if ac>al:
                if rnd.random()>=pula:s+=r(seg,w,c)
                seg=[];ac=-gap*rnd.uniform(.7,1.4);al=rnd.uniform(*cs)
        if len(seg)>2:s+=r(seg,w,c)
    return s
def o(x,y,rx,c=None,ry=None):
    ry=ry or rx;return f'<path d="{D([(x+math.cos(i*6.283/14)*rx*rnd.uniform(.93,1.07),y+math.sin(i*6.283/14)*ry*rnd.uniform(.93,1.07)) for i in range(14)])}" fill="{c or B}"/>'
def est(x,y,R,c=None,g=0):return f'<path d="{D([(x+math.cos(g-1.571+i*.6283)*(R if i%2==0 else R*.42),y+math.sin(g-1.571+i*.6283)*(R if i%2==0 else R*.42)) for i in range(10)])}" fill="{c or B}"/>'
def olho(x,y,w=8):return f(f'{x-w},{y+.5}! {x-w*.2},{y-w*.55} {x+w},{y}! {x},{y+w*.5}',K,st=1.5,j=.08)+f(f'{x-w*.68},{y+.3}! {x-w*.1},{y-w*.3} {x+w*.66},{y}! {x},{y+w*.26}',W,st=1.5,j=.05)+o(x-w*.08,y,w*.24,K)
def chao():return f('26,187! 60,185 100,187 140,185 174,187! 176,199! 120,200 70,198 25,200!')+''.join(r([(34+i*15,193+rnd.uniform(-1.5,1.5)),(40+i*15,192),(45+i*15,193)],1.8) for i in range(9))
def mao(x,y,g=0,c=1):
    s=f'<g transform="translate({x} {y}) rotate({g}) scale({c})">'+f('-9,-6 0,-9 9,-6 10,4 5,9 -5,9 -10,4',K)+f('-6.500,-4 0,-6.500 6.500,-4 7.500,3 4,6.500 -4,6.500 -7.500,3',W)
    return s+''.join(r(f'{i},1 {i+.3},6.500',1.3,K) for i in(-3,0.2,3.4))+'</g>'
def cara(x,y,bi=0,ve=0): # rosto de frente
    s=f(f'{x-18},{y-18}! {x-19},{y} {x-15},{y+15} {x},{y+24} {x+15},{y+15} {x+19},{y} {x+18},{y-18}!',K)+f(f'{x-15},{y-18}! {x-16},{y} {x-12.5},{y+13} {x},{y+20.5} {x+12.5},{y+13} {x+16},{y} {x+15},{y-18}!',W)
    s+=olho(x-7.5,y-2,5.6)+olho(x+7.5,y-2,5.6)+r(f'{x-14},{y-7} {x-8},{y-10} {x-2},{y-7}',2.4,K)+r(f'{x+2},{y-7} {x+8},{y-10} {x+14},{y-7}',2.4,K)+r(f'{x-1},{y-5} {x-3.5},{y+6} {x+1.5},{y+7}',1.7,K)
    if bi:s+=f(f'{x-10},{y+12}! {x-4},{y+8} {x},{y+9.5} {x+4},{y+8} {x+10},{y+12}! {x},{y+12}',K)
    s+=r(f'{x-5},{y+14.5} {x},{y+15.5} {x+5},{y+14}',1.8,K)
    if ve:s+=r(f'{x-12},{y+4} {x-9},{y+9} {x-9},{y+13}',1.2,K)+r(f'{x+12},{y+4} {x+9},{y+9} {x+9},{y+13}',1.2,K)+r(f'{x-13},{y+2} {x-9},{y+4}',1,K)+r(f'{x+13},{y+2} {x+9},{y+4}',1,K)
    return s
# ---------------- figuras: poucos cortes, grossos, e cada peça com uma silhueta diferente
def g(s,x,y,e,cx=0,cy=0):return f'<g transform="translate({x} {y}) scale({e}) translate({-cx} {-cy})">{s}</g>'
def rost(x,y,e=1,fundo=1,serio=0): # rosto de frente, manso: olhos pequenos, sobrancelha leve e sorriso
    s=(f('-25,-22! -28,-2 -23,15 -11,26 0,29 11,26 23,15 28,-2 25,-22!',K) if fundo else '')+f('-20.5,-22! -23,-2 -18.5,12 -9,21.5 0,24 9,21.5 18.5,12 23,-2 20.5,-22!',W)
    for m in(-1,1):s+=o(m*9,-1,2.9,K)+(r([(m*17,-10.5),(m*10,-12.5),(m*4,-10.5)],3.6,K)+r([(m*4.5,-2.8),(m*9,-4),(m*14,-2.3)],2.6,K) if serio else r([(m*14,-8.5),(m*9.5,-11),(m*5,-9)],2.6,K))
    return g(s+r([(0,1),(-2.5,6),(1.5,7)],2.4,K)+(r([(-9.5,13.5),(-4,13.8),(0,13.4),(4,13.8),(9.5,13.5)],3.2,K) if serio else r([(-9,11),(-5,15),(0,16.2),(5,15),(9,11)],3.2,K)),x,y,e)
def perfil(x,y,e):
    s=f('80,30! 77,40 62,55! 71,58! 68,62 71,64.5! 69,68 74,76 86,76! 86,86! 106,86! 104,70 108,50 104,30!',K)+f('83,30! 80,42 67.5,54! 75,56! 72.5,61 75,63! 74,68 79,72.5 89,71! 90,84! 102,84! 99,68 102,54 98,30!',W)+f('76,49! 84,42.5 93,48.5! 84,52.5',K)+o(83,48,1.7,W)+r('75,39.5 84,35.5 95,40',3.2,K)+f('68.5,62.5! 77,60.5 81,64! 75,67.5',K)
    return g(s,x,y,e,82,58)
def chapeu(x,y,e):
    s=f('-74,26! -78,2 -62,-20 -32,-33 0,-37 32,-33 62,-20 78,2 74,26! 54,6 28,-1 0,-2 -28,-1 -54,6')+est(0,-19,13)+o(-37,-14,6)+o(37,-14,6)+r('-64,8 -36,-3 -22,-4',3.4)+r('64,8 36,-3 22,-4',3.4)
    return g(s,x,y,e)
def cruz(x,y,w=8,h=26,c=None):return r([(x,y),(x,y+h/2),(x,y+h)],w,c or A,0)+r([(x-h*.34,y+h*.32),(x,y+h*.32),(x+h*.34,y+h*.32)],w,c or A,0)
def k1(): # Lampião: só o chapéu de meia-lua com três estrelas, os óculos e o lenço
    s=f('30,193! 34,166 54,149 82,142 118,142 146,149 166,166 170,193!')
    for m in(-1,1):s+=f(' '.join(f'{100+m*x},{y}{z}' for x,y,z in((30,64,'!'),(44,74,''),(48,92,''),(45,110,''),(36,120,''),(26,116,'!'))),K)
    s+=rost(100,100,1.42,1,1)+''.join(r([(100+m*13+11*math.cos(a*math.pi/10),98+11*math.sin(a*math.pi/10)) for a in range(21)],2.7,K,0) for m in(-1,1))+r([(98,97),(102,97)],2.7,K,0)
    s+=f('66,136! 100,150 134,136! 137,149 110,160! 118,193! 82,193! 90,160! 63,149',B)
    s+=f('2,98! 3,66 23,28 59,3 100,-5 141,3 177,28 197,66 198,98! 176,84 150,74! 126,66 100,64 74,66 50,74! 24,84')+r([(51,72),(74,63.500),(100,61.500),(126,63.500),(149,72)],7,B,0)
    def es(x,y,R,g=0):return f(' '.join(f'{x+(R if k%2==0 else R*.52)*math.sin(g+k*math.pi/6):.1f},{y-(R if k%2==0 else R*.52)*math.cos(g+k*math.pi/6):.1f}!' for k in range(12)),B,j=.1)
    return s+es(100,28,22)+es(45,45,17,-.3)+es(155,45,17,.3)
def coroa(x,y,e):return g(f('-30,16! -40,-18! -18,-5! -2,-24! 14,-5! 38,-18! 30,16! 0,10')+r('-22,7 0,3 22,7',5),x,y,e)
def q1(saia=0):
    s=f('90,28 124,26 144,46 146,80 156,112 146,130! 122,116 112,92')
    s+=f('80,94! 118,94! 124,112 172,140 182,192! 18,192! 30,140 76,112') if saia else f('78,94! 120,94! 124,118 162,192! 38,192! 74,118')
    s+=r('128,42 134,76 144,112',5.5)+r('114,44 122,78 132,108',5.5)
    s+=perfil(94,62,1.25)+f'<g transform="rotate(3 114 30)">{coroa(112,19,.94)}</g>'+r('76,116 100,119 124,116',7)
    if saia:
        s+=r('34,150 100,140 166,150',6)
        for i in range(7):x=36+i*21.5;s+=f(f'{x-8},158! {x+8},158! {x},180!',B)
    else:s+=''.join(o(x,y,5.6) for x,y in((100,134),(82,150),(116,151),(66,172),(98,171),(130,172)))
    return s
def r1():
    s=cruz(100,-2,8,36)+f('34,192! 36,98! 22,98! 100,32! 178,98! 164,98! 166,192!',st=4)+f('80,192! 80,148 100,128 120,148 120,192!',B)+r('100,134 100,192',5,A,0)+o(100,84,13)+cruz(100,74,4.5,20)
    return s+''.join(f(f'{x-10},146! {x-10},126 {x},116 {x+10},126 {x+10},146!',B) for x in(58,142))+r('42,106 100,108 158,106',5.5)+''.join(r([(x,y),(x+8,y+1),(x+17,y)],5) for x,y in((46,162),(54,178),(128,162),(136,178)))
def velho(x,y,e): # senhor de rosto largo: orelhas grandes, têmporas brancas, olhar caído e sereno
    s=''
    for m in(-1,1):
        M=lambda l:' '.join(f'{m*a},{b}{z}' for a,b,z in l)
        s+=f(M(((22,-9,''),(33,-13,''),(37,-4,''),(33,9,''),(23,14,''))),K)+f(M(((23,-5,''),(31,-8.5,''),(33,-3,''),(30,6,''),(23,10,''))),W)+r([(m*28,-4),(m*30,0),(m*27,5)],2.4,K)
    s+=f('-27,-24! -28.5,0 -26,15 -16,27 0,31 16,27 26,15 28.5,0 27,-24!',K)+f('-23.5,-24! -25,0 -22.5,13 -14,23.5 0,27 14,23.5 22.5,13 25,0 23.5,-24!',W)
    for m in(-1,1):
        s+=''.join(r([(m*(24.5-k*3),-22),(m*(23.5-k*3.2),-11+k*2-(k>1)*7)],2.6,K) for k in range(3))
        s+=r([(m*4,-7),(m*10,-10),(m*18,-5)],4.2,K)+r([(m*5,-.5),(m*10.5,-3),(m*17,1)],2.6,K)+o(m*10.5,.6,2.5,K)+r([(m*7,11),(m*11.5,15),(m*12.5,20)],2.2,K)
    return g(s+r([(-3,-3),(-5,7),(-4.5,9.500),(0,11),(4.5,9.5),(5,7)],2.8,K)+r([(-8,17),(-3,18.5),(3,18.5),(8,17)],3.2,K),x,y,e)
def b1(): # corpo inteiro: batina comprida, chapéu baixo de aba reta e cajado
    s=f('78,92! 122,92! 142,100 156,124 158,146! 149,150! 155,193! 45,193! 51,150! 42,146! 44,124 58,100')
    s+=''.join(o(100,106+i*14,3.7,B) for i in range(6))+r([(112,104),(113,140),(117,190)],3.2,B,0)+r([(88,104),(87,140),(83,190)],3.2,B,0)+r('143,122 140,140 143,186',4.5)
    s+=f('82,86! 100,94 118,86! 119,97! 100,102 81,97!',B)+f('94,92! 106,92! 106,101! 94,101!',W)+velho(100,58,1.24)
    s+=f('40,29! 66,27! 69,6 82,-4 100,-6 118,-4 131,6 134,27! 160,29! 161,37! 130,40 100,38 70,40 39,37!')+r([(69,25.5),(100,28),(131,25.5)],6,B,0)
    V=[(52,104),(51,140),(49,193)];s+=r(V,13,B,0)+r(V,7,A,0)+r([(38,104),(52,101),(66,104)],13,B,0)+r([(40,104),(52,102),(64,104)],7,A,0)
    return s+f('41,126 51,121 62,125 63,138 52,143 42,139',K)+f('44.5,128 52,124.500 59,128 59.5,135.5 52,139.5 45.5,136',W)+r([(48,132),(53,131),(58,132)],2.2,K)
def cabecav(s,ol):return s+f(f'{ol-12},{70}! {ol},{60} {ol+13},{70}! {ol},{77}',B)+o(ol-1,68.5,3.4,A)
def n2():
    s=f('92,42! 94,2! 116,24! 146,44 166,84 172,132 170,192! 58,192! 64,164 92,140 104,116! 86,114 70,124 56,138! 34,136 20,118! 34,92 58,68 74,50')
    s=cabecav(s,84)+o(38,110,5.5)+r('34,126 52,121 62,110',6)+r('52,80 64,98 78,118',6.5)+r('96,50 110,80 108,114',6.5)
    return s+''.join(r([(150+i*5-(i>2)*(i-2)*3,58+i*22),(134+i*5,64+i*21),(122+i*5,76+i*20)],8) for i in range(5))+r('68,172 110,168 166,172',7)
def p1(): # lavrador, do peito para cima
    s=f('52,192! 56,166 80,154 120,154 144,166 148,192!')+rost(100,130,1)+f('28,112 56,102 70,100! 74,76 100,66 126,76 130,100! 144,102 172,112 144,122 100,118 56,122')+r('72,98 100,102 128,98',6)
    return s+''.join(r([(x,166+abs(x-100)*.08),(x,178),(x,192)],6) for x in(70,90,110,130))
F = dict(k=k1, q=q1, r=r1, b=b1, n=n2, p=p1)
cnt=0
def peca(k,c):
    global A,B,cnt
    i='kqrbnp'.index(k);cnt+=1;A,B=(W,K) if c=='w' else (K,W);rnd.seed(i*7+3);co,rr=(K,8) if c=='w' else (W,5)
    return f'<svg viewBox="-8 -14 216 216"><filter id="z{cnt}" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="{rr/2}" result="m"/><feFlood flood-color="{co}"/><feComposite in2="m" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><g filter="url(#z{cnt})">{F[k]()}</g></svg>'
