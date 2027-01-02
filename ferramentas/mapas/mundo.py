# pinta paisagens a partir de um relevo inventado: luz, sombra, copa das árvores, água e neblina
import numpy as np,math,sys
from numba import njit,prange
from PIL import Image
@njit(fastmath=True)
def hs(i,j,s):
    n=(i*374761393+j*668265263+s*974634777)&0xffffffff;n=((n^(n>>13))*1274126177)&0xffffffff;return ((n^(n>>16))&0xffffff)/16777215.
@njit(fastmath=True)
def vn(x,y,s):
    i=math.floor(x);j=math.floor(y);a=x-i;b=y-j;a=a*a*a*(a*(a*6-15)+10);b=b*b*b*(b*(b*6-15)+10);i=int(i);j=int(j)
    return (hs(i,j,s)*(1-a)+hs(i+1,j,s)*a)*(1-b)+(hs(i,j+1,s)*(1-a)+hs(i+1,j+1,s)*a)*b
@njit(fastmath=True)
def fbm(x,y,o,s):
    t=0.;a=.5
    for k in range(o):
        t+=a*(vn(x,y,s+k)-.5);a*=.5;x,y=1.6*x+1.2*y+7.1,1.6*y-1.2*x+3.7
    return t*2
@njit(fastmath=True)
def ss(a,b,x):
    t=min(1.,max(0.,(x-a)/(b-a)));return t*t*(3-2*t)
@njit(fastmath=True)
def rio(x,z,m):   # distância ao eixo do rio
    if m==0:return abs(x-10-64*math.sin(z/105.+.4)-38*math.sin(z/41.+1)-z*.03)-13-z*.012
    return 1e9
# base(x,z) -> altura do chão sem plantas; dens(x,z) -> mata 0..1
@njit(fastmath=True)
def base(x,z,m):
    if m==0:   # amazônia: plano com rio
        d=rio(x,z,0);return -5+8*ss(-3,5,d)+ss(5,90,d)*3*(1+fbm(x/160,z/160,3,1))+ss(900,2400,z)*60*max(0.,fbm(x/700,z/700,3,5)+.25)
    if m==1:   # pantanal: lagoas redondas
        h=2+2*fbm(x/90,z/90,3,2)
        for cx,cz,r in((26.,172.,62.),(-120.,330.,55.),(115.,420.,70.),(-60.,620.,95.),(210.,700.,110.),(-96.,112.,26.)):
            d=math.sqrt((x-cx)**2+((z-cz)*1.05)**2)*(1+.12*fbm(x/50,z/50,2,9))-r;h=min(h,-3+5*ss(-8,8,d)) if d<8 else h
        return h
    if m==2:   # mata atlântica: serras com vale
        v=abs(x-8+26*math.sin(z/120.));return 120*ss(0,230,v)*(1+.5*fbm(x/130,z/130,4,3))+46*fbm(x/90,z/90,5,8)+ss(300,1400,z)*220*max(0.,.35+fbm(x/420,z/420,4,4))
    if m==3:   # lençóis: dunas em crescente
        u=x+34*math.sin(z/83.)+20*fbm(x/90,z/90,2,7);w=(z+.35*x)/78.+.35*math.sin(x/70.);f=w-math.floor(w);p=f/.74 if f<.74 else (1-f)/.26;k=hs(int(math.floor(w)),3,5)
        return (19+10*k)*p*p*(3-2*p)*(.72+.4*math.sin(u/47.+k*6))-5+2*fbm(x/60,z/60,2,3)
    if m==4:   # caatinga / cerrado: plano com mesas ao fundo
        h=3*fbm(x/70,z/70,4,2);t=fbm(x/330+3,z/330,3,11)+.10;return h+ss(.0,.13,t)*95*ss(520,800,z)+ss(0,.3,t)*20*ss(420,700,z)
    if m==5:   # chapada: morros de paredão
        h=10*fbm(x/90,z/90,4,2);t=fbm(x/250+1.3,z/250+.4,4,21)+.12*ss(200,500,z);c=ss(.02,.10,t);return h+c*120*ss(150,420,z)+c*12*fbm(x/25,z/25,3,4)+ss(-.25,.02,t)*40*ss(120,380,z)
    if m==6:   # pampa / coxilhas
        return (-9+9*ss(4,20,abs(z-215+.22*x+22*math.sin(x/90.))))+ss(14,150,abs(z-215+.22*x))*(6+30*fbm(x/240,z/190,2,14)+ss(300,1200,z)*30*fbm(x/500,z/260,2,3))+1.6*fbm(x/50,z/50,3,2)
    if m==7:   # serra alta
        r=1-abs(fbm(x/260,z/260,5,31))*2.2;return 12*fbm(x/80,z/80,4,2)+ss(180,900,z)*260*max(0.,r-.45)+20*fbm(x/150,z/150,3,9)
    if m==8:   # praia: mar à esquerda e ao fundo, coqueiral à direita
        d=x-(6+30*math.sin(z/125.+3.0)-z*.05)+6*fbm(x/40,z/40,2,3);h=.20*d if d<26 else 5.2+ss(26,60,d)*3.6;return min(h,9.)+.5*fbm(x/14,z/14,3,6)*ss(8,30,d)+ss(700,1300,z)*ss(20,200,x)*90*max(0.,.4+fbm(x/260,z/260,4,8))
    if m==9:   # mangue: canais e lama
        d=abs(x+4-44*math.sin(z/74.+1)-20*math.sin(z/33.))-11-z*.01;e=abs(x-60-60*math.sin(z/120.))-6;d=min(d,e) if z>120 else d;return -4+5.2*ss(-3,7,d)+.7*fbm(x/16,z/16,3,3)
    return 0.
@njit(fastmath=True)
def copa(x,z,g,dn,s):   # copas: maior meia-esfera por perto -> altura, id
    i=int(math.floor(x/g));j=int(math.floor(z/g));bh=0.;bi=0.;bd=1.
    for a in range(i-1,i+2):
        for b in range(j-1,j+2):
            q=hs(a,b,s+2)
            if q>dn:continue
            r=g*(.5+.55*hs(a,b,s+3));dx=x-(a+.15+.7*hs(a,b,s))*g;dz=z-(b+.15+.7*hs(a,b,s+1))*g;d=(dx*dx+dz*dz)/(r*r)
            if d<1:
                h=r*(1.0+.9*hs(a,b,s+5))*math.sqrt(1-d)*.95+r*.5
                if h>bh:bh=h;bi=hs(a,b,s+4)+1e-3;bd=d
    return bh,bi,bd
@njit(fastmath=True)
def alt(x,z,m,g,dens,wl,det):
    b=base(x,z,m);dn=dens
    if b<wl+1.2:return b,0.,1.
    if m==1:dn=dens*ss(1.,4.,b-wl)*(.35+1.3*ss(-.25,.1,fbm(x/70,z/70,2,40)))
    elif m==0:dn=dens
    elif m==4:dn=dens*(.4+1.5*ss(-.2,.3,fbm(x/80,z/80,2,40)))
    elif m==5:dn=dens*ss(.9,.25,0.)*(.3+1.6*ss(-.1,.25,fbm(x/60,z/60,2,40)))
    elif m==6 or m==7:dn=dens*ss(.02,.22,fbm(x/90,z/90,3,40))*1.6
    dn*=ss(330,620,z)
    if dn<=0.02:return b,0.,1.
    h,i,d=copa(x,z,g,dn,100)
    if h>0 and det:
        c1,_,_=copa(x+2*fbm(x/3,z/3,2,61),z,g*.27,.95,300);c2,_,_=copa(x,z+1*fbm(x,z,2,62),g*.085,.9,500)
        h+=c1*.62+c2*.75+g*.12*fbm(x/g*9,z/g*9,2,60)-g*.16
    return b+max(h,0.),i,d
@njit(parallel=True,fastmath=True)
def pinta(W,H,m,P,G,T):
    # P: alt camera, inclinação, foco, sol xyz, nível água, tam copa, densidade, neblina dist, neblina baixa, topo neblina, semente, largura desloc
    cy,pit,fo,sx,sy,sz,wl,g,dens,fd,fb,ft=P[:12];out=np.zeros((H,W,3));dep=np.zeros((H,W));cp,sp=math.cos(pit),math.sin(pit)
    y0=max(base(0.,0.,m),wl)+cy;S=np.array([sx,sy,sz]);S/=math.sqrt((S*S).sum())
    for v in prange(H):
        for u in range(W):
            a=(u-W/2)/W*fo;b=(pit*H-v)/W*fo;dx=a;dy=b;dz=1.;n=math.sqrt(dx*dx+dy*dy+dz*dz);dx/=n;dy/=n;dz/=n
            # céu
            q=max(0.,dy);e=q**.55;r=[0.,0.,0.];cl=0.
            for c in range(3):r[c]=G[0,c]*(1-min(1.,e*1.5))+G[1,c]*min(1.,e*1.5)
            if dy>0:
                X=dx/(dy+.09);Z=dz/(dy+.09);f=fbm(X*.42+T[9],Z*.42*1.6,6,77);cl=ss(T[10],T[10]+.5,f)*T[11]*ss(0,.05,dy)
                l=max(0.,fbm(X*.42+T[9]+.12*sx,Z*.67+.1,5,77)-f)
                for c in range(3):r[c]=r[c]*(1-cl)+(G[2,c]*(1-.9*l))*cl
            sd=max(0.,dx*S[0]+dy*S[1]+dz*S[2]);gl=sd**9*.35+sd**90*.5+ss(.9992,.9996,sd)*T[12]
            for c in range(3):r[c]+=G[3,c]*gl*T[13]
            hit=False;t=18.;pt=t;x=y=z=0.;ag=False
            if dy<.28:
                for k in range(900):
                    x=dx*t;y=y0+dy*t;z=dz*t;h,_,_=alt(x,z,m,g,dens,wl,False);h2=max(h,wl)
                    if y<h2:hit=True;break
                    pt=t;t+=max(.35+t*.0016,(y-h2)*.34)
                    if t>5200 or(dy>0 and y>420):break
            if hit:
                for k in range(9):
                    mt=(pt+t)*.5;x=dx*mt;y=y0+dy*mt;z=dz*mt;h,_,_=alt(x,z,m,g,dens,wl,True)
                    if y<max(h,wl):t=mt
                    else:pt=mt
                x=dx*t;y=y0+dy*t;z=dz*t;h,ci,cd=alt(x,z,m,g,dens,wl,True);ag=h<wl;mi=.5+.5*fbm(x/2.3,z/2.3,3,54)
                if ag:
                    esp=ss(-1.1,-.05,h-wl+.5*fbm(x/9,z/5,3,93))*(m==8)+(m==8)*.8*ss(.62,.72,vn(x/38.+.5*fbm(x/30,z/30,2,4),z/90.+(h)*1.1,95))*ss(-5,-.6,h-wl);esp=min(1.,esp)*(.75+.25*fbm(x/2,z/2,2,94))
                    wv=.05*fbm(x/5,z/2.2,3,90)+.03*fbm(x/1.3,z/.6,2,91);rx=dx+wv;ry=-dy;rz=dz;F=.04+.96*(1-abs(dy))**4.2;pr=ss(0,-5,h-wl)
                    # reflexo
                    hr=False;tt=2.
                    for k in range(60):
                        hh,_,_=alt(x+rx*tt,z+rz*tt,m,g,dens,wl,False)
                        if wl+ry*tt<hh:hr=True;break
                        tt*=1.13
                        if tt>900:break
                    e=max(0.,ry)**.55
                    for c in range(3):
                        sk=(G[0,c]*(1-min(1.,e*1.5))+G[1,c]*min(1.,e*1.5)) if not hr else G[5,c]*.45
                        r[c]=(G[9,c]*(1-pr)+G[4,c]*pr)*(1-F)+sk*F+(.35*max(0.,wv*6-.12) if not hr else 0);r[c]=r[c]*(1-esp)+.88*esp
                else:
                    ep=max(.12,t*.0011);hx=alt(x+ep,z,m,g,dens,wl,True)[0]-alt(x-ep,z,m,g,dens,wl,True)[0];hz=alt(x,z+ep,m,g,dens,wl,True)[0]-alt(x,z-ep,m,g,dens,wl,True)[0]
                    nx=-hx;ny=2*ep;nz=-hz;n=math.sqrt(nx*nx+ny*ny+nz*nz);nx/=n;ny/=n;nz/=n
                    sh=1.;tt=.6+t*.002
                    for k in range(46):
                        yy=y+S[1]*tt-alt(x+S[0]*tt,z+S[2]*tt,m,g,dens,wl,False)[0]
                        if yy<0:sh=0.;break
                        sh=min(sh,10*yy/tt+.1);tt*=1.16
                    lam=max(0.,nx*S[0]+ny*S[1]+nz*S[2]);amb=.55+.45*ny
                    sl=1-ny;nn=fbm(x/14,z/14,4,50);n2=fbm(x*.9,z*.9,4,51);n3=fbm(x/60,z/60,3,52)
                    if ci>0:
                        for c in range(3):
                            k=ci;col=G[5,c]*(1-k)+G[6,c]*k
                            if T[7]>0 and hs(int(ci*99991),7,3)<T[7]:col=G[10,c]
                            r[c]=col*(.45+1.0*mi+.55*n2)
                        oc=1-.72*ss(.25,1.,cd);tr=.25
                    else:
                        for c in range(3):
                            col=G[7,c]*(.5-n3)+G[8,c]*(.5+n3);rk=ss(T[0],T[0]+.18,sl+nn*.12)
                            if rk>0:
                                st=.5+.5*math.sin(y*T[1]+nn*7);col=col*(1-rk)+(G[11,c]*(.72+.38*st+.3*n2))*rk
                            be=ss(3.5,.6,y-wl)*T[2];col=col*(1-be)+G[9,c]*be*1.0
                            r[c]=col*(1+T[3]*n2+.25*nn)
                            if T[4]>0:
                                s2=ss(.34,.16,sl+.25*nn)*T[4];r[c]=r[c]*(1-s2)+(.90+.02*c)*s2
                        oc=1.;tr=0.
                        if T[5]>0:r[0]*=1;oc=1-.0*T[5]
                    for c in range(3):r[c]*=(G[3,c]*(lam*sh*(1-tr)+tr*sh*.6)*1.55+(G[1,c]*.6+G[0,c]*.25+.06)*amb*T[6])*oc
                # neblina
                f=1-math.exp(-(t/fd)**1.5);lo=fb*ss(ft,ft*.15,y+ft*.5*fbm(x/90,z/90,4,70))*ss(90,520,t);f=1-(1-f)*(1-min(.97,lo))
                for c in range(3):
                    fc=G[0,c]*(1-.35*sd**6)+G[3,c]*.35*sd**6*T[8];r[c]=r[c]*(1-f)+fc*f
            dep[v,u]=t if hit else 9e9
            for c in range(3):out[v,u,c]=r[c]
    return out,dep
def tom(o,ex=1.,sat=1.08):
    o=np.maximum(o,0)*ex;o=(o*(2.51*o+.03))/(o*(2.43*o+.59)+.14);l=o.mean(2,keepdims=True);o=l+(o-l)*sat;return np.clip(o,0,1)**(1/2.2)
def L(h):return [((int(h[i:i+2],16)/255)**2.2) for i in(0,2,4)]

@njit(parallel=True,fastmath=True)
def pincel(I,R):   # filtro de pincelada (Kuwahara em 8 setores)
    H,W,_=I.shape;O=np.zeros_like(I)
    for v in prange(H):
        m=np.zeros((8,3));q=np.zeros(8);n=np.zeros(8)
        for u in range(W):
            m[:]=0;q[:]=0;n[:]=0
            for a in range(-R,R+1):
                for b in range(-R,R+1):
                    d=a*a+b*b
                    if d>R*R:continue
                    y=min(H-1,max(0,v+a));x=min(W-1,max(0,u+b));l=I[y,x,0]*.3+I[y,x,1]*.59+I[y,x,2]*.11;w=math.exp(-d/(R*R*.5))
                    if d==0:
                        for k in range(8):
                            n[k]+=w*.3;q[k]+=l*l*w*.3
                            for c in range(3):m[k,c]+=I[y,x,c]*w*.3
                        continue
                    k=int((math.atan2(a,b)+math.pi)/(2*math.pi)*7.9999);n[k]+=w;q[k]+=l*l*w
                    for c in range(3):m[k,c]+=I[y,x,c]*w
            t=0.;
            for c in range(3):O[v,u,c]=0
            for k in range(8):
                if n[k]<=0:continue
                l=(m[k,0]*.3+m[k,1]*.59+m[k,2]*.11)/n[k];s2=max(0.,q[k]/n[k]-l*l);w=1/(1+(s2*900)**3);w+=1e-6;t+=w
                for c in range(3):O[v,u,c]+=w*m[k,c]/n[k]
            for c in range(3):O[v,u,c]/=t
    return O

@njit(fastmath=True)
def chao(x,z,m):return base(x,z,m)
@njit(fastmath=True)
def cola(O,Dp,M,x,y,w,h,t,esp,E,Af,Fc,f,tin):   # planta: M nível de detalhe; (x,y) pé no quadro
    H,W,_=O.shape;S=M.shape[0];x0=x-w/2;y0=y-h
    for v in range(max(0,int(y0)),min(H,int(y)+2)):
        for u in range(max(0,int(x0)),min(W,int(x0+w)+2)):
            a=(u+.5-x0)/w*S-.5
            if esp:a=S-1-a
            b=(v+.5-y0)/h*S-.5
            if a<0 or b<0 or a>=S-1 or b>=S-1 or Dp[v,u]<t*.93:continue
            i=int(a);j=int(b);p=a-i;q=b-j;k=0.
            k=(M[j,i,3]*(1-p)+M[j,i+1,3]*p)*(1-q)+(M[j+1,i,3]*(1-p)+M[j+1,i+1,3]*p)*q
            k*=Af
            if k<.004:continue
            for c in range(3):
                g=(M[j,i,c]*(1-p)+M[j,i+1,c]*p)*(1-q)+(M[j+1,i,c]*(1-p)+M[j+1,i+1,c]*p)*q
                O[v,u,c]=O[v,u,c]*(1-k)+(g*Af*E[c]*tin*(1-f)+Fc[c]*f*k)
