from mapa import *
import time
t=time.time();W=1200;M=Mapa(-74.9,6.3,W/41.4,W,1200)
S=.80
for w,h,sd,lon,lat in((130,62,4,-50.6,-28.6),(150,66,8,-62.5,4.3)):M.cola(serra(w,h,sd),*M.xy(lon,lat),w=w*S)
for n,lon,lat,w,v in(('onca',-61.2,-6.9,215,0),('harpia',-69.3,-7.6,125,0),('arara',-66.6,-1.0,120,0),('tamandua',-54.6,-9.4,175,0),('tuiuiu',-56.9,-17.9,112,1),('tatubola',-42.6,-8.9,140,1),('veado',-51.6,-18.3,155,0),('capivara',-52.6,-22.4,118,0),('sagui',-41.6,-17.3,105,0),('ema',-52.9,-31.0,98,0),('tucano2',-50.4,-13.5,118,0),('peixeboi',-58.0,.0,145,0)):M.cola(bicho(n),*M.xy(lon,lat),w=w*S,vira=bool(v))
for n,sd,lon,lat,h in(('frondosa',3,-63.4,1.2,110),('frondosa',5,-54.6,-3.9,115),('coqueiro',4,-49.6,-4.0,120),('frondosa',8,-70.4,-4.6,80),('buriti',4,-46.7,-10.4,112),('torta',5,-45.9,-14.3,90),('mandacaru',4,-38.9,-5.9,100),('xique',5,-38.3,-9.0,52),('coqueiro',6,-36.9,-10.2,60),('araucaria',4,-51.9,-26.0,116),('ipe',4,-53.9,-15.6,84),('frondosa',2,-60.6,-11.3,86),('coqueiro',9,-65.2,-4.3,80)):M.cola(planta(n,sd),*M.xy(lon,lat),h=h*S)
salva(M,'brasil.png');from PIL import Image;Image.open('brasil.png').convert('RGB').save('pv/n0.webp',quality=55,method=6);print(round(time.time()-t,1))
