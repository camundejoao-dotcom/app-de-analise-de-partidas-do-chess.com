import cv2,numpy as np,sys
from scipy import ndimage as N
P=dict(onca=.40,coati=.50,anta=.5,queixada=.45,capivara=.50,tatu=.42,tatubola=.42,harpia=.40,tucano2=.40,papagaio=.42,veado=.42,prego=.40,sagui=.42,preguica=.5,tuiuiu=.55,ema=.42,arara=.45,jacare=.45,cavalo=.5,tamandua=.45,peixeboi=.45,iguana=.45,jaguatirica=.4,bugio=.5,tartaruga=.45,garca=.45,colhereiro=.45,ibis=.45,quero=.45,atum=.4,puma=.45)
L=[];r=np.ones((6*300,6*350),np.uint8)*205
for k,(n,t) in enumerate(P.items()):
    g=cv2.imread(f'dl/e-{n}.jpg',0);h,w=g.shape;dk=1-g/255.;s=max(h,w)
    b=cv2.GaussianBlur(dk,(0,0),s/110);m=b>t*.72;m=N.binary_opening(m,iterations=max(2,s//190));l,c=N.label(m)
    sz=N.sum(m,l,range(1,c+1));m=l==1+np.argmax(sz);m=N.binary_closing(np.pad(m,40),iterations=s//45)[40:-40,40:-40];m=N.binary_fill_holes(m);m=N.binary_dilation(m,iterations=2)
    if n=='tucano2':
        z=np.zeros((h,w),np.uint8);cv2.fillPoly(z,[np.array([(8,62),(60,42),(150,62),(235,102),(275,120),(335,190),(330,330),(220,305),(160,250),(148,205),(70,145),(20,95)])],1);m=m|(z>0);l,c=N.label(m);m=l==1+np.argmax(N.sum(m,l,range(1,c+1)))
    a=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.3);ys,xs=np.where(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    o=np.dstack([g]*3+[(a*255).astype(np.uint8)])[y0:y1,x0:x1];cv2.imwrite(f'a-{n}.png',o)
    q=min(290/o.shape[0],340/o.shape[1]);o=cv2.resize(o,None,fx=q,fy=q,interpolation=cv2.INTER_AREA);y,x=k//6*300+5,k%6*350+5;A=o[...,3]/255.;r[y:y+o.shape[0],x:x+o.shape[1]]=(r[y:y+o.shape[0],x:x+o.shape[1]]*(1-A)+o[...,0]*A).astype(np.uint8);cv2.putText(r,n,(x,y+12),0,.45,0)
cv2.imwrite('rec.png',r)
