import sys,json,math,numpy as np,cv2
# Precisa de dl/: world-atlas (wa) e sane-topojson (st), do npm, e das gravuras e-*.jpg citadas no LEIA-ME
from mundo import fbm
import plantas as PL
from numba import njit,prange
@njit(parallel=True)
def ruido(W,H,x0,y0,e,o,s):
    R=np.zeros((H,W),np.float32)
    for v in prange(H):
        for u in range(W):R[v,u]=fbm(x0+u*e,y0+v*e,o,s)
    return R
def arcos(f,ob,filtro=None):
    d=json.load(open(f));t=d['transform'];A=[]
    for a in d['arcs']:
        x=y=0;r=[]
        for p in a:x+=p[0];y+=p[1];r.append((x*t['scale'][0]+t['translate'][0],y*t['scale'][1]+t['translate'][1]))
        A.append(r)
    def anel(r):
        o=[]
        for i in r:
            a=A[i] if i>=0 else A[~i][::-1];o+=a if not o else a[1:]
        return o
    P=[]
    for g in d['objects'][ob]['geometries']:
        if filtro and not filtro(g):continue
        q=g.get('arcs',[]);P+=[anel(r) for r in q] if g['type'] in('Polygon','MultiLineString') else [anel(r) for p in q for r in p] if g['type']=='MultiPolygon' else [anel(q)] if g['type']=='LineString' else []
    return P
BR=arcos('dl/wa/package/countries-10m.json','countries',lambda g:g['properties']['name']=='Brazil');TER=arcos('dl/wa/package/land-10m.json','land');TER=[P for P in TER if all(-95<x<-20 and -60<y<25 for x,y in P[::7]) or len(P)>9000 and min(x for x,y in P)>-170 and max(x for x,y in P)<-30];RIO=arcos('dl/st/package/dist/south-america_50m.json','rivers');PAIS=arcos('dl/wa/package/countries-50m.json','countries',lambda g:g['properties']['name'] in('Peru','Bolivia','Colombia','Venezuela','Paraguay','Argentina','Uruguay','Guyana','Suriname','France','Chile','Ecuador'))
BIO={'cerrado':[(-42.2,-2.3),(-44,-3.4),(-46.5,-4.8),(-47.6,-6.2),(-49.3,-7.5),(-50.5,-9.8),(-51,-12),(-53.5,-12.5),(-56,-13.2),(-60.3,-13.0),(-60.5,-15.4),(-58.6,-16.3),(-58.5,-23),(-40,-23),(-40,-3)],
'mata':[(-33,-4.9),(-35.6,-5.1),(-35.9,-8.3),(-36.9,-9.6),(-37.8,-10.7),(-39.2,-12),(-40,-13.4),(-41.2,-15),(-42.5,-16.6),(-43.5,-18.8),(-44.5,-20.5),(-46.6,-21.2),(-48.2,-21.2),(-49.5,-20),(-51,-19.6),(-51.6,-20.7),(-52.8,-21.5),(-54.5,-21.8),(-55.5,-22.3),(-58,-23),(-58,-36),(-46,-36),(-33,-20)],
'caatinga':[(-41.5,-2.4),(-38.5,-2.9),(-36.5,-4.2),(-35.3,-4.9),(-35.7,-6.5),(-35.9,-8.3),(-36.9,-9.6),(-37.8,-10.7),(-39.2,-12),(-40,-13.4),(-41.2,-15),(-43,-15.9),(-44.3,-15.2),(-43.8,-13.5),(-43.9,-12),(-45,-10.6),(-45,-9.3),(-43.5,-8.6),(-42.8,-7.3),(-41.6,-6),(-41.6,-4.5)],
'pantanal':[(-58.8,-16),(-56.9,-15.9),(-55.5,-16.6),(-54.9,-17.8),(-55.5,-19.2),(-56.6,-20.6),(-57.4,-22.2),(-58.9,-22)],
'pampa':[(-59,-28),(-55.5,-28.3),(-54,-29.4),(-52,-29.8),(-50.8,-30),(-49.5,-30.1),(-49,-36),(-60,-36)]}
COR=dict(amazonia=(126,142,92),cerrado=(226,184,118),mata=(146,158,104),caatinga=(217,158,106),pantanal=(160,172,132),pampa=(194,196,136),areia=(246,232,200))
TINTA=np.array([46,26,20.]);PAPEL=np.array([236,217,181.])
class Mapa:
    def __init__(s,lon,lat,e,W,H,extra=()):   # lon,lat = canto de cima à esquerda; e = pixels por grau
        s.p=(lon,lat,e);s.W,s.H=W,H;d=1/e;big=ruido(W,H,lon*3,-lat*3,d*3,4,5);fi=ruido(W,H,0,0,.035*1.0,5,9);gr=ruido(W,H,0,0,.9,2,21)
        pa=PAPEL*(1+.10*fi+.05*gr)[...,None];pa-=np.clip(fi-.28,0,1)[...,None]*np.array([60,70,70]);s.fi=fi
        ter=s.mask(TER);br=s.mask(BR);o=pa*1.0
        mar=1-ter;ds=cv2.distanceTransform((mar>.5).astype(np.uint8),cv2.DIST_L2,5);k=W/780*1.0
        o*=1-(mar*.10)[...,None]
        ln=np.zeros((H,W));pas=6.5*max(.6,min(1.6,e/40))*k
        q=cv2.GaussianBlur(ds,(0,0),3*k)+2.5*k*cv2.GaussianBlur(big,(0,0),6*k);fr=np.abs((q/pas)%1-.5)*pas;ln=np.clip(1.15-np.abs(fr-pas*.5)*1.1,0,1)*np.exp(-ds/(pas*13))*mar
        o=o*(1-.42*ln[...,None])+TINTA*.42*ln[...,None]
        # biomas, com a beirada irregular
        cor=np.zeros((H,W,3))+COR['amazonia'];bd=np.zeros((H,W))
        gx,gy=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32));jx=(big*e*.9).astype(np.float32);jy=(ruido(W,H,lon*3+40,-lat*3,d*3,4,8)*e*.9).astype(np.float32);s.bm={}
        for n,P in [*BIO.items(),*extra]:
            m=cv2.remap(s.mask([P]).astype(np.float32),gx+jx,gy+jy,cv2.INTER_LINEAR);s.bm[n]=m;cor=cor*(1-m[...,None])+np.array(COR[n])*m[...,None];c=np.clip(1-np.abs(m-.5)*2,0,1);bd=np.maximum(bd*(1-m),c)
        mul=o/PAPEL;t=cor*mul*(1+.10*big+.07*fi)[...,None]
        # sombra leve do relevo
        b2=cv2.GaussianBlur(ruido(W,H,lon*5,-lat*5,d*5,5,31),(0,0),1.5*k);sh=np.clip((np.gradient(b2)[1]+np.gradient(b2)[0])*e*.07,-.05,.05);t*=(1+sh)[...,None]
        o=o*(1-br[...,None]*.93)+t*br[...,None]*.93
        o=o*(1-.35*(bd*br)[...,None])+np.array([250,236,205])*.35*(bd*br)[...,None]
        s.o=o;s.br=br
        s.linha(PAIS,(120,92,72),.9*k,.5);s.linha(RIO,(236,226,196),1.9*k*max(.7,min(2.4,e/40)),.75,br,.25)
        s.linha(BR,TINTA,1.1*k*max(.7,min(2.,e/40)),.85)
    def xy(s,lon,lat):return (lon-s.p[0])*s.p[2],(s.p[1]-lat)*s.p[2]
    def pts(s,P):return (np.array([s.xy(*p) for p in P])*16).round().astype(np.int32)
    def mask(s,Ps):
        m=np.zeros((s.H,s.W),np.uint8)
        cv2.fillPoly(m,[s.pts(P) for P in Ps if len(P)>3],255,cv2.LINE_AA,4);return m/255.
    def linha(s,Ps,c,w,a,dentro=None,tre=0):
        K=3;m=np.zeros((s.H,s.W),np.uint8)
        for P in Ps:
            q=np.array([s.xy(*p) for p in P])
            if q[:,0].max()<-50 or q[:,0].min()>s.W+50 or q[:,1].max()<-50 or q[:,1].min()>s.H+50:continue
            if tre:   # rio sinuoso
                z=[];
                for (x0,y0),(x1,y1) in zip(q[:-1],q[1:]):
                    n=max(1,int(math.hypot(x1-x0,y1-y0)/6))
                    for i in range(n):t=i/n;x=x0+(x1-x0)*t;y=y0+(y1-y0)*t;z.append((x+s.p[2]*tre*fbm(x/s.p[2]*2.4,y/s.p[2]*2.4,4,51),y+s.p[2]*tre*fbm(x/s.p[2]*2.4+9,y/s.p[2]*2.4,4,52)))
                q=np.array(z)
            cv2.polylines(m,[(q*16).round().astype(np.int32)],False,255,max(1,int(round(w))),cv2.LINE_AA,4)
        m=m/255.*a*(dentro if dentro is not None else 1);s.o=s.o*(1-m[...,None])+np.array(c)*m[...,None]
    def cola(s,I,x,y,w=None,h=None,vira=False,a=1.,inv=False):   # x,y centro; gravura em tinta sobre papel claro
        q=w/I.shape[1] if w else h/I.shape[0];I=cv2.resize(I,None,fx=q,fy=q,interpolation=cv2.INTER_AREA if q<1 else cv2.INTER_CUBIC);I=I[:,::-1] if vira else I;H,W=I.shape[:2];x=int(x-W/2);y=int(y-H/2);x0,y0=max(0,x),max(0,y);x1,y1=min(s.W,x+W),min(s.H,y+H)
        if x1<=x0 or y1<=y0:return
        I=I[y0-y:y1-y,x0-x:x1-x].astype(float);g=np.clip((I[...,0]/255-.06)/.80,0,1)[...,None];A=I[...,3:]/255*a;F=s.o[y0:y1,x0:x1];cl=F*.45+np.array([250,238,212])*.55
        s.o[y0:y1,x0:x1]=F*(1-A)+(TINTA*(1-g)+cl*g)*A
def planta(n,sd=3,c=1.0,ct=('303030','e8e8e8')):
    A=PL.F[n](np.random.default_rng(sd),-.8,*ct);l=A[...,:3].mean(2)/np.maximum(A[...,3],.02);v=l[A[...,3]>.5];lo,hi=np.percentile(v,[12,97]);g=np.clip((l-lo)/(hi-lo),0,1)**.85;g=np.clip((g-.42)*1.9+.36,0,1)
    ys,xs=np.where(A[...,3]>.3);o=np.dstack([g*255]*3+[A[...,3]*255]).astype(np.uint8);return o[max(0,ys.min()-2):ys.max()+3,max(0,xs.min()-2):xs.max()+3]
def bicho(n):return cv2.imread(f'a-{n}.png',-1)
def serra(w,h,sd,n=3):   # montanhas em hachura
    r=np.random.default_rng(sd);K=2;I=np.zeros((h*K,w*K,4),np.uint8)
    for j in range(n):
        cx=w*K*(.24+.52*j/max(1,n-1)+r.normal(0,.02));H=h*K*r.uniform(.66,.93);b=h*K*(.96-.05*(j%2));L=w*K*r.uniform(.21,.27);X=np.linspace(-1,1,80);Y=b-H*np.clip(1-np.abs(X)**1.15+.10*np.array([fbm(x*3.1,j*7.,4,sd) for x in X]),0,1);P=np.stack([cx+X*L,Y],1).astype(np.int32)
        cv2.fillPoly(I,[np.vstack([P,[[int(cx+L),int(b)],[int(cx-L),int(b)]]])],(240,240,240,255),cv2.LINE_AA);cv2.polylines(I,[P],False,(0,0,0,255),3,cv2.LINE_AA);t=int(np.argmin(Y))
        for i in range(t,80,1):
            l=(b-Y[i])*r.uniform(.35,.8)
            cv2.line(I,tuple(map(int,P[i])),(int(P[i][0]+l*.20),int(Y[i]+l)),(15,15,15,255),2,cv2.LINE_AA)
        for i in range(8,t,5):
            l=(b-Y[i])*r.uniform(.15,.35);cv2.line(I,tuple(map(int,P[i])),(int(P[i][0]-l*.3),int(Y[i]+l)),(60,60,60,255),2,cv2.LINE_AA)
    return I
def salva(M,f):cv2.imwrite(f,np.clip(M.o,0,255).astype(np.uint8)[...,::-1])
