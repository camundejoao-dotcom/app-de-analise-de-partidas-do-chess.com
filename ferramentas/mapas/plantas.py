# árvores pintadas folha por folha; cada uma vira uma imagem com transparência (cor em luz linear)
import numpy as np,math
from numba import njit
Z=340
@njit(fastmath=True)
def dab(A,x,y,a,b,g,c0,c1,c2,al):   # pincelada em forma de folha
    H,W,_=A.shape;R=int(max(a,b)+2);ca=math.cos(g);sa=math.sin(g)
    for v in range(max(0,int(y)-R),min(H,int(y)+R+1)):
        for u in range(max(0,int(x)-R),min(W,int(x)+R+1)):
            p=((u-x)*ca+(v-y)*sa)/a;q=(-(u-x)*sa+(v-y)*ca)/b;d=math.sqrt(p*p+q*q);k=min(1.,max(0.,(1-d)*min(a,b)+.5))*al
            if k<=0:continue
            A[v,u,0]=A[v,u,0]*(1-k)+c0*k;A[v,u,1]=A[v,u,1]*(1-k)+c1*k;A[v,u,2]=A[v,u,2]*(1-k)+c2*k;A[v,u,3]=A[v,u,3]*(1-k)+k
@njit(fastmath=True)
def tubo(A,x0,y0,x1,y1,r0,r1,c,sx,nv,sd):   # galho roliço com luz de lado
    n=int(math.hypot(x1-x0,y1-y0)*1.3)+1;dx=x1-x0;dy=y1-y0;l=math.hypot(dx,dy)+1e-6;nx=-dy/l;ny=dx/l;np.random.seed(sd)
    for i in range(n+1):
        t=i/n;r=r0+(r1-r0)*t;x=x0+dx*t;y=y0+dy*t;m=max(2,int(r*2.6))
        for j in range(m):
            q=(j+.5)/m*2-1;li=max(0.,.5+.55*(q*(nx*sx-ny*.35)*1.3))*(.35+.65*math.sqrt(1-q*q));li=.28+li*1.1;k=1+nv*(np.random.random()-.5);li*=k
            dab(A,x+nx*q*r,y+ny*q*r,1.1,1.1,0.,c[0]*li,c[1]*li,c[2]*li,1.)
@njit(fastmath=True)
def tufo(A,cx,cy,R,ry,n,ca,cb,sx,tam,sd,up,gx,gy,gr):   # tufo de folhas; luz pela posição no tufo e na copa
    np.random.seed(sd);P=np.zeros((n,3))
    for i in range(n):
        th=np.random.random()*6.2832;z=np.random.random()*2-1;r=np.random.random()**.35;s=math.sqrt(1-z*z);P[i,0]=s*math.cos(th)*r;P[i,1]=s*math.sin(th)*r;P[i,2]=z*r
    o=np.argsort(P[:,2])
    for i in o:
        x,y,z=P[i];l1=x*sx*.6-y*.75+z*.3;X=cx+x*R;Y=cy+y*R*ry;l2=((X-gx)/gr*sx*.5-(Y-gy)/gr*.75);li=.10+max(0.,.36+.42*l1+.48*l2)*1.25;li*=(.72+.56*np.random.random())*(.55+.45*(z*.5+.5));k=np.random.random()*.7+.3*max(0.,l1)
        dab(A,X,Y,tam*(.7+.7*np.random.random()),tam*.5*(.7+.6*np.random.random()),np.random.random()*3.1416,(ca[0]*(1-k)+cb[0]*k)*li,(ca[1]*(1-k)+cb[1]*k)*li,(ca[2]*(1-k)+cb[2]*k)*li,.95)
def ramo(A,r,x,y,a,c,e,n,cor,sx,pontas,torto,ab):
    if n==0 or e<1:pontas.append((x,y));return
    k=3;
    for i in range(k):
        a=min(2.72,max(.42,a+r.normal(0,torto)));X=x+math.cos(a)*c/k;Y=y-math.sin(a)*c/k;tubo(A,x,y,X,Y,e*(1-.28*i/k),e*(1-.28*(i+1)/k),cor,sx,.5,int(r.integers(1e6)));x,y=X,Y
    f=2 if r.random()<.75 else 3
    for i in range(f):ramo(A,r,x,y,a+(i-(f-1)/2)*ab+r.normal(0,.16),c*r.uniform(.62,.86),e*.66,n-1,cor,sx,pontas,torto,ab)
def nova():return np.zeros((Z,Z,4))
def v(h):return np.array([((int(h[i:i+2],16)/255)**2.2) for i in(0,2,4)])
def frondosa(r,sx,a,b,tronco=.16,achat=.72,lar=.44,cor='5a4636',dens=1.):
    A=nova();g=Z*.985;h=Z*tronco;tubo(A,Z/2,g,Z/2+r.normal(0,6),g-h-Z*.22,Z*.03,Z*.017,v(cor),sx,.5,1)
    R=Z*lar;cx,cy=Z/2,g-h-R*achat*.92
    for i in range(7):
        q=r.uniform(-1,1);tubo(A,Z/2,g-h*.8,cx+q*R*.7,cy+R*.1*r.random(),Z*.014,Z*.005,v(cor)*.8,sx,.5,i)
    T=[]
    for i in range(int(36*dens)):
        t=r.uniform(0,6.28);q=r.random()**.5*.78;T.append((math.cos(t)*q,math.sin(t)*q,r.random()))
    T.sort(key=lambda t:-t[1]*.4+t[2])
    for x,y,z in T:
        s=R*r.uniform(.22,.36);tufo(A,cx+x*R,cy+y*R*achat,s,.82,int(s*s*.5),v(a),v(b),sx,3.1,int(r.integers(1e6)),0,cx,cy,R)
    return A
def ipe(r,sx,a,b):
    A=nova();P=[];ramo(A,r,Z/2,Z*.985,1.57,Z*.27,Z*.022,4,v('4c3b30'),sx,P,.13,.85)
    cy=np.mean([p[1] for p in P]);R=max(abs(p[0]-Z/2) for p in P)+20
    for x,y in P:
        for k in range(2):s=r.uniform(13,24);tufo(A,x+r.normal(0,9),y+r.normal(0,7),s,.8,int(s*s*.42),v(a),v(b),sx,3.,int(r.integers(1e6)),0,Z/2,cy,R)
    return A
def torta(r,sx,a,b):
    A=nova();P=[];ramo(A,r,Z/2+r.normal(0,14),Z*.985,1.57+r.normal(0,.16),Z*.23,Z*.03,4,v('6b5240'),sx,P,.30,1.05)
    cy=np.mean([p[1] for p in P]);R=max(abs(p[0]-Z/2) for p in P)+20
    for x,y in P:s=r.uniform(15,27);tufo(A,x,y-4,s,.55,int(s*s*.34),v(a),v(b),sx,3.6,int(r.integers(1e6)),0,Z/2,cy,R)
    return A
def seca(r,sx,a,b):
    A=nova();P=[]
    for i in range(3):ramo(A,r,Z/2+r.normal(0,10),Z*.985,1.57+(i-1)*.45+r.normal(0,.12),Z*.25,Z*.011,5,v('8a7767'),sx,P,.22,.8)
    for x,y in P:
        if r.random()<.45:s=r.uniform(7,13);tufo(A,x,y,s,.8,int(s*s*.22),v(a),v(b),sx,2.3,int(r.integers(1e6)),0,Z/2,Z*.4,Z*.4)
    return A
def folha(A,r,x,y,a,c,cai,ca,cb,sx,lg,li0,n=46):   # folha de palmeira com folíolos
    px,py=x,y;k=0
    for i in range(n):
        t=i/n;a2=a-cai*t*t*(1 if math.cos(a)>=0 else -1);X=px+math.cos(a2)*c/n;Y=py-math.sin(a2)*c/n;l=lg*math.sin(min(1,t*1.15+.12)*math.pi)**.6
        for s in(-1,1):
            b=-a2+s*(1.05-.45*t);lx=X+math.cos(b)*l*.5;ly=Y+math.sin(b)*l*.5+l*.14;e=li0*(.55+.5*max(0,-math.sin(b))+.25*sx*math.cos(b))*r.uniform(.75,1.2);q=r.random();c3=(ca*(1-q)+cb*q)*max(.16,e)
            dab(A,lx,ly,l*.52,1.35,b,*c3,.97)
        dab(A,X,Y,2.2,1.1,-a2,*(cb*li0*.9),1.);px,py=X,Y
def coqueiro(r,sx,a,b):
    A=nova();x=Z/2+r.choice([-1,1])*r.uniform(8,34);y=Z*.985;d=(Z/2-x)*.9;P=[(x+d*t*t,y-Z*.56*t) for t in np.linspace(0,1,16)]
    for i in range(15):tubo(A,*P[i],*P[i+1],6.5-i*.2,6.3-i*.2,v('8a7560')*(1 if i%2 else .82),sx,.35,i)
    X,Y=P[-1]
    for i,t in enumerate(sorted(np.linspace(-.5,3.64,15)+r.normal(0,.09,15),key=lambda t:-abs(math.sin(t)-.2))):folha(A,r,X,Y,t,Z*r.uniform(.34,.42),1.5,v(a),v(b),sx,23,.55+.6*max(0,math.sin(t)))
    for i in range(5):dab(A,X-8+i*4,Y+6+i%2*3,4,4.6,0,*(v('7d7a35')*.6),1)
    return A
def buriti(r,sx,a,b):
    A=nova();h=Z*r.uniform(.55,.66);X,Y=Z/2,Z*.985-h;tubo(A,X,Z*.985,X+r.normal(0,3),Y,5.2,4.6,v('85786a'),sx,.4,3)
    for t in sorted(np.linspace(-.75,3.9,17)+r.normal(0,.08,17),key=lambda t:-abs(math.sin(t)-.15)):
        c=Z*r.uniform(.17,.22);x=X+math.cos(t)*c*.62;y=Y-math.sin(t)*c*.62;tubo(A,X,Y,x,y,1.3,.9,v('7d8a45'),sx,.2,1);li=.45+.65*max(0,math.sin(t))+.18*sx*math.cos(t)
        for i in range(26):
            g=t+(i-12.5)/12.5*1.45;l=c*.62*r.uniform(.8,1.05);q=r.random();dab(A,x+math.cos(g)*l*.5,y-math.sin(g)*l*.5+abs(i-12.5)*.35,l*.52,1.5,-g,*((v(a)*(1-q)+v(b)*q)*max(.15,li*r.uniform(.7,1.2))),.97)
    for i in range(3):
        for k in range(18):dab(A,X-9+i*9+r.normal(0,2),Y+8+k*1.5,1.8,1.8,0,*(v('8a4526')*r.uniform(.4,.9)),1)
    return A
def coluna(A,r,P,w,c,sx):   # braço de cacto com gomos
    L=[0]
    for i in range(1,len(P)):
        (x0,y0),(x1,y1)=P[i-1],P[i];n=int(math.hypot(x1-x0,y1-y0)/1.1)+1;l=math.hypot(x1-x0,y1-y0)+1e-6;nx,ny=-(y1-y0)/l,(x1-x0)/l
        for k in range(n):
            t=k/n;X=x0+(x1-x0)*t;Y=y0+(y1-y0)*t;ww=w*(min(1,((len(P)-1-i+1-t)*l/w)**.5) if i==len(P)-1 else 1)
            for q in np.linspace(-1,1,int(w*1.7)):
                g=.62+.38*abs(math.sin(q*6.6));li=(.3+.62*max(0,.5+.62*q*(nx*sx-ny*.5)))*g*r.uniform(.88,1.12);li*=1.7;dab(A,X+nx*q*ww,Y+ny*q*ww,1.25,1.25,0,*(c*li),1)
            if k%6==0:
                for q in(-.9,-.45,0,.45,.9):dab(A,X+nx*q*ww,Y+ny*q*ww,1,1,0,*(v('efe6c4')*.75),.75)
def mandacaru(r,sx,a,b):
    A=nova();c=(v(a)+v(b))*.5;g=Z*.985;X=Z/2;H=Z*r.uniform(.72,.86)
    n=r.integers(5,8)
    for i in range(n):
        s=-1 if i%2 else 1;y=g-H*(.2+.07*i);d=Z*(.10+.04*((n-i)))*r.uniform(.75,1.05);top=g-H*r.uniform(.72,.97);coluna(A,r,[(X,y),(X+s*d*.6,y-4),(X+s*d*.93,y-16),(X+s*d,y-34),(X+s*d*1.03,min(top,y-60))],r.uniform(7.2,8.6),c*r.uniform(.8,1.1),sx)
    coluna(A,r,[(X,g),(X+2,g-H*.5),(X,g-H)],10,c,sx)
    for i in range(3):dab(A,X+r.normal(0,26),g-H*r.uniform(.7,.95),4,3.4,0,*(v('c2334a')*.7),1)
    return A
def xique(r,sx,a,b):
    A=nova();c=(v(a)+v(b))*.5;g=Z*.985
    for i in sorted(range(15),key=lambda i:-abs(i-7)):
        s=(i-7)/7;x=Z/2+s*26;h=Z*r.uniform(.28,.5)*(1-.35*abs(s));coluna(A,r,[(x,g),(x+s*60,g-h*.35),(x+s*82,g-h*.62),(x+s*84,g-h)],r.uniform(6,7.5),c*r.uniform(.75,1.1),sx)
    return A
def araucaria(r,sx,a,b):
    A=nova();X=Z/2;H=Z*r.uniform(.86,.95);g=Z*.985;tubo(A,X,g,X,g-H,7,3.5,v('6a5548'),sx,.5,2);n=r.integers(4,6)
    for k in range(n):
        y=g-H+(n-1-k)*Z*.075+12;L=Z*(.18+.056*(n-1-k))*r.uniform(.92,1.08) if k<n else 0
        for q in sorted(np.linspace(-1,1,9)+r.normal(0,.05,9),key=lambda q:-abs(q)):
            x=X+q*L;e=y-abs(q)*abs(q)*Z*.055+r.normal(0,3)+(1-abs(q))*7;tubo(A,X,y+9,x*.5+X*.5,y+8,2.2,1.7,v('5c4a3e'),sx,.3,1);tubo(A,x*.5+X*.5,y+8,x,e,1.7,1.2,v('5c4a3e'),sx,.3,1)
            for j in range(3):s=r.uniform(9,14);tufo(A,x-np.sign(q)*j*12*abs(q)+r.normal(0,2),e-3+j*2,s,.55,int(s*s*.6),v(a),v(b),sx,2.5,int(r.integers(1e6)),0,X,y,L+30)
    return A
def mangue(r,sx,a,b):
    A=nova();g=Z*.985;X=Z/2;y=Z*.66;c=v('7a6253')
    for i in range(13):
        s=(i-6)/6+r.normal(0,.05);P=[(X+s*6,y-20*(1-abs(s))),(X+s*Z*.13,y+14+10*(1-abs(s))),(X+s*Z*.24,y+48),(X+s*Z*.28,g-r.uniform(0,9))]
        for k in range(3):tubo(A,*P[k],*P[k+1],3.6-k*.5,3.1-k*.5,c*r.uniform(.7,1.1),sx,.4,i)
    B=frondosa(r,sx,a,b,.02,.66,.40);B=np.roll(B,-int(Z*.33),0);B[-int(Z*.33):]=0;k=B[...,3:];return A*(1-k)+B
def capim(r,sx,a,b):
    A=nova();g=Z*.985
    for i in range(210):
        x=Z/2+r.normal(0,46);t=1.57+(x-Z/2)/95+r.normal(0,.16);h=Z*r.uniform(.25,.62);q=r.random();c=(v(a)*(1-q)+v(b)*q)*r.uniform(.3,1.1);X,Y=x,g
        for k in range(8):X2=X+math.cos(t)*h/8;Y2=Y-math.sin(t)*h/8;dab(A,(X+X2)/2,(Y+Y2)/2,h/14,2.1-.14*k,-t,*c,.95);X,Y=X2,Y2;t+=(x-Z/2)*-.0016
        if i%4==0:dab(A,X,Y,8,2.4,-t,*(v('efe2bf')*r.uniform(.6,.95)),.9)
    return A
F=dict(frondosa=frondosa,ipe=ipe,torta=torta,seca=seca,coqueiro=coqueiro,buriti=buriti,mandacaru=mandacaru,xique=xique,araucaria=araucaria,mangue=mangue,capim=capim)
if __name__=='__main__':
    from PIL import Image
    import time
    K=[('frondosa','1c4a18','6b9a35'),('ipe','c98a08','ffd633'),('ipe','9a4f92','e8a8dc'),('torta','3f5220','8f9c45'),('seca','6a6a35','a09a58'),('coqueiro','1f4d22','7fa04a'),('buriti','24502a','7fa552'),('mandacaru','3f6a38','6f9a55'),('xique','48703f','86a562'),('araucaria','173a28','4d7a4a'),('mangue','1f4a24','6a9640'),('capim','7a7030','c9b866')]
    s=np.ones((Z*2,Z*6,3))*np.array([.55,.62,.5]);t=time.time()
    for i,(n,a,b) in enumerate(K):
        A=F[n](np.random.default_rng(i+4),-.7,a,b);y,x=i//6*Z,i%6*Z;s[y:y+Z,x:x+Z]=s[y:y+Z,x:x+Z]*(1-A[...,3:])+A[...,:3]*1.25
    print(time.time()-t);Image.fromarray((np.clip(s,0,1)**(1/2.2)*255).astype('uint8')).save('p.png')
