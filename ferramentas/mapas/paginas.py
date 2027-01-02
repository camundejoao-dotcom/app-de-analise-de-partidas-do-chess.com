from mapa import *
import time
from PIL import Image
def geo(n):H=204+(n-1)*112;return H,[(195 if i==n-1 else 195+88*math.sin(i*math.pi/3+math.pi/6),H-100-i*112) for i in range(n)]
ar=('areia',[(-43.75,-2.0),(-42.3,-2.0),(-42.5,-2.9),(-42.8,-3.25),(-43.2,-3.3),(-43.6,-3.05)])
# nível: lon, lat, px por grau, figuras grandes de baixo para cima, plantas pequenas
N=[('mata',-41.9,-18.3,330,['tucano2','sagui','f:frondosa:3','prego','harpia'],['coqueiro','frondosa','ipe']),
('litoral',-39.15,-15.3,480,['f:coqueiro:4','tartaruga','preguica','atum','f:frondosa:8'],['coqueiro','frondosa']),
('chapada',-41.4,-12.5,430,['serra:3','tatu','f:ipe:4','veado','serra:6'],['xique','torta','ipe']),
('caatinga',-39.9,-8.3,330,['tatubola','f:mandacaru:4','iguana','f:xique:5','f:mandacaru:9'],['xique','seca','torta']),
('lencois',-43.1,-2.75,1040,['f:buriti:4','iguana','f:mandacaru:6','atum','tartaruga'],['capim','coqueiro','buriti']),
('mangue',-47.0,-1.9,560,['f:mangue:4','garca','f:mangue:7','papagaio','peixeboi'],['mangue','coqueiro']),
('amazonia',-60.2,-4.2,330,['peixeboi','onca','f:frondosa:5','arara','tamandua'],['coqueiro','frondosa','buriti']),
('pantanal',-56.5,-18.2,450,['jacare','capivara','tuiuiu','f:ipe:4','anta'],['buriti','capim','ipe']),
('cerrado',-48.6,-14.4,330,['tamandua','f:torta:5','ema','f:buriti:4','onca'],['torta','ipe','buriti','capim']),
('mantiqueira',-45.4,-20.9,720,['serra:8','bugio','f:araucaria:4','jaguatirica','serra:11'],['araucaria','frondosa']),
('serra',-50.9,-26.9,480,['f:araucaria:4','queixada','serra:14','f:araucaria:7','coati'],['araucaria','araucaria','frondosa']),
('pampa',-53.9,-29.5,470,['cavalo','f:ipe:9','ema','quero','f:frondosa:6'],['capim','frondosa','capim'])]
def pagina(u):
    k,lon,lat,e,G,pq=N[u];n=16 if u==0 else 15;hp,Q=geo(n);W=780;H=hp*2;M=Mapa(lon-W/2/e,lat+H/2/e,e,W,H,[ar] if k=='lencois' else []);r=np.random.default_rng(u)
    if k=='lencois':
        L=np.zeros((H,W),np.uint8);a=M.bm['areia']*M.br
        for _ in range(900):
            x,y=int(r.integers(0,W)),int(r.integers(0,H))
            if a[max(0,y-22):y+22,max(0,x-60):x+60].min()<.95 or L[max(0,y-40):y+40,max(0,x-85):x+85].max():continue
            w=r.uniform(26,60);X=np.linspace(-1,1,24);p=np.concatenate([np.stack([x+X*w,y-w*.34*(1-X**2)+6*np.sin(X*3+x)],1),np.stack([x-X*w,y-w*.02*(1-X**2)+6*np.sin(-X*3+x)],1)]);cv2.fillPoly(L,[p.astype(np.int32)],255,cv2.LINE_AA)
        m=(L/255.)[...,None];ed=(cv2.dilate(L,np.ones((3,3)))-L)[...,None]/255.;M.o=M.o*(1-m)+np.array([122,164,160])*m;M.o=M.o*(1-ed*.6)+TINTA*ed*.6
    if k=='amazonia':   # chuva em traço fino
        R=np.zeros((H,W),np.uint8)
        for _ in range(900):x,y=int(r.integers(0,W+60)),int(r.integers(-40,H));l=r.uniform(24,64);cv2.line(R,(x,y),(int(x-l*.28),int(y+l)),255,1,cv2.LINE_AA)
        m=(R/255.)[...,None]*.42;M.o=M.o*(1-m)+np.array([238,236,212])*m
    if k=='serra':f=np.clip(.42+.22*cv2.GaussianBlur(M.fi,(0,0),40),0,.6)[...,None]*M.br[...,None];M.o=M.o*(1-f)+np.array([240,240,234])*f
    for j,i in enumerate((1,4,7,10,13)):
        x,y=Q[i];cx=92 if x>195 else 298;t=G[j].split(':');I=serra(190,130,int(t[1])) if t[0]=='serra' else planta(t[1],int(t[2])) if t[0]=='f' else bicho(t[0]);q=min(318/I.shape[1],330/I.shape[0])
        M.cola(I,cx*2,(y+12)*2,w=int(I.shape[1]*q))
    for j,i in enumerate((2.5,5.5,8.5,11.5)):
        y=hp-100-i*112;I=planta(pq[j%len(pq)],11+j);M.cola(I,(36 if j%2 else 354)*2,(y+10)*2,h=min(124,int(64*I.shape[0]/I.shape[1]*2)))
    if k=='mantiqueira':   # noite
        M.o=M.o*np.array([.50,.56,.76]);
        for _ in range(150):x,y=int(r.integers(0,W)),int(r.integers(0,H));cv2.circle(M.o,(x,y),int(r.choice([1,1,2])),(246,236,200),-1,cv2.LINE_AA)
    im=Image.fromarray(np.clip(M.o,0,255).astype(np.uint8)).resize((585,round(hp*1.5)),Image.LANCZOS);im.save(f'pv/n{u+1}.webp',quality=46,method=6)
if __name__=='__main__':
    for k in sys.argv[1:]:t=time.time();pagina(int(k)-1);print(k,round(time.time()-t,1),flush=True)
