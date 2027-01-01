import math,random,json
random.seed(7)
# silhuetas próprias, caixa 100x100
B='M23 80H77L80 92H20Z'
SIL={
'p':['M50 14a14.500 14.500 0 1 1 0 29a14.500 14.500 0 1 1 0-29Z','M36 42H64L59 50C59 62 64 71 71 78H29C36 71 41 62 41 50Z'],
'r':['M25 15H38V24H44V15H56V24H62V15H75V34L66 42L70 78H30L34 42L25 34Z'],
'b':['M50 6a5.500 5.500 0 1 1 0 11a5.500 5.500 0 1 1 0-11Z','M50 15C64 26 71 38 63 50H37C29 38 36 26 50 15Z','M34 50H66V57H59C59 66 64 72 71 78H29C36 72 41 66 41 57H34Z'],
'q':['M15 20L32 44L33 14L45 40L50 9L55 40L67 14L68 44L85 20L75 57H25Z','M27 56H73L68 65L74 78H26L32 65Z']+[f'M{x-4.5} {y}a4.5 4.5 0 1 1 9 0a4.5 4.5 0 1 1 -9 0Z' for x,y in((15,19),(33,13),(50,8),(67,13),(85,19))],
'k':['M46 3H54V10H61V18H54V27H46V18H39V10H46Z','M50 34C58 21 82 22 82 37C82 47 74 53 71 60H29C26 53 18 47 18 37C18 22 42 21 50 34Z','M30 59H70L67 66L73 78H27L33 66Z'],
'n':['M33 78C33 64 46 58 49 47C43 50 37 51 32 57C27 62 17 58 18 50C24 42 28 36 32 28L30 11L43 19C66 17 79 42 75 78Z']}
# goivadas: cunhas (x,y,ang,comp,larg)
def g(x,y,a,c,l=3):
    a=math.radians(a);dx,dy=math.cos(a),math.sin(a);nx,ny=-dy*l/2,dx*l/2;mx,my=x+dx*c*.35,y+dy*c*.35
    return f'M{x:.1f} {y:.1f}L{mx+nx:.1f} {my+ny:.1f}L{x+dx*c:.1f} {y+dy*c:.1f}L{mx-nx:.1f} {my-ny:.1f}Z'
C={
'p':[g(57,20,70,16,3),g(52,18,80,10,2.4),g(54,48,80,26,3.4),g(49,52,92,22,3),g(60,62,55,16,3)],
'r':[g(60,46,86,28,3.6),g(53,46,89,28,3.4),g(46,48,91,24,2.8),'M31 37H69L65 41H35Z',g(68,18,90,14,3)],
'b':['M48 20H52V30H59V34H52V46H48V34H41V30H48Z',g(54,60,78,17,3),g(49,60,92,17,3),g(60,66,50,13,2.6)],
'q':[g(62,26,100,26,3),g(50,18,90,32,3.4),g(38,26,80,26,3),g(76,32,112,20,2.6),g(24,32,68,20,2.6),'M29 59H71L69 62H31Z',g(58,66,80,11,3),g(50,66,90,11,3),g(42,66,100,11,3)],
'k':[g(56,38,-30,20,3),g(58,44,-12,20,3),g(57,50,4,16,3),g(44,38,210,20,3),g(42,44,192,20,3),g(43,50,176,16,3),g(50,38,90,19,3.4),'M33 61H67L65.500 64H34.500Z',g(58,67,80,10,3),g(50,67,90,10,3),g(42,67,100,10,3)],
'n':['M35 31L42 28L40 35Z',g(24,50,20,6,3),g(51,25,38,20,3.4),g(55,35,50,22,3.4),g(57,47,64,20,3.4),g(55,58,80,18,3.2),g(67,48,78,26,3),g(44,64,110,13,3)]}
def base(k): return ' '.join(SIL[k]+[B])
BC=g(28,86,0,20,3)+g(52,87,0,22,3)
R='<filter id="rg" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".11" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>'
VB='2 -3 96 100'
def svg(i,bg=''): return f'<svg viewBox="{VB}"><defs>{R}</defs>{bg}{i}</svg>'
CR,PR='#f3e3d6','#1a080c'
def s1(k): return svg(f'<g filter="url(#rg)"><path d="{base(k)}" fill="{PR}"/><path d="{" ".join(C[k])+BC}" fill="{CR}"/></g>')
def s2(k):
    ra=''.join(g(50+math.cos(t)*r,50+math.sin(t)*r,math.degrees(t),16+random.random()*12,3.2) for j in range(26) for t in [j*math.tau/26+random.random()*.08] for r in [45+random.random()*7])
    return svg(f'<g filter="url(#rg)"><path d="{ra}" fill="{CR}" opacity=".5"/><path d="{base(k)}" fill="{PR}" stroke="{PR}" stroke-width="7" stroke-linejoin="round"/><path d="{base(k)}" fill="{CR}"/><path d="{" ".join(C[k])+BC}" fill="#7a1a30"/></g>')
ST=lambda x,y,r:'M'+'L'.join(f'{x+math.cos(-math.pi/2+i*math.pi/5)*(r if i%2==0 else r*.42):.1f} {y+math.sin(-math.pi/2+i*math.pi/5)*(r if i%2==0 else r*.42):.1f}' for i in range(10))+'Z'
def o(x,y,r): return f'M{x-r} {y}a{r} {r} 0 1 1 {2*r} 0a{r} {r} 0 1 1 {-2*r} 0Z'
TO='M29 78C29 62 36 54 50 54C64 54 71 62 71 78Z'
FA=lambda y=40:o(50,y,13)
zig=lambda x0,x1,y,h=4,n=8:'M'+'L'.join(f'{x0+(x1-x0)*i/n:.1f} {y+(h if i%2 else 0)}' for i in range(n+1))+'L'+'L'.join(f'{x0+(x1-x0)*i/n:.1f} {y+(h if i%2 else 0)+2.4}' for i in range(n,-1,-1))+'Z'
OL=lambda y=41:o(45,y,1.9)+o(55,y,1.9)+f'M44 {y+6.5}H56L53 {y+8.5}H47Z'
F={ # sertão: corpo, entalhes
'p':(['M22 33C32 30 34 31 37 29C38 17 62 17 63 29C66 31 68 30 78 33C70 38 30 38 22 33Z',FA(42),TO,B],[OL(43),'M38 28H62V30.500H38Z',g(50,58,90,19,3.4),g(41,60,98,16,3),g(59,60,82,16,3)]),
'r':(['M50 2L54 10L70 26H66V78H34V26H30L46 10Z',B],['M44 78V62C44 54 56 54 56 62V78Z',o(50,24,4.5),'M39 36H46V46H39Z','M54 36H61V46H54Z',zig(36,64,50,3)]),
'b':(['M50 4C64 12 68 22 66 31H34C32 22 36 12 50 4Z',FA(40),TO,B],['M48 11H52V17H57V20.500H52V27H48V20.500H43V17H48Z',OL(41),'M48 57H52V63H57V66H52V76H48V66H43V63H48Z',g(36,66,98,11,2.6),g(64,66,82,11,2.6)]),
'q':(['M24 12L36 23L42 7L50 20L58 7L64 23L76 12L69 33H31Z','M33 32C26 46 28 56 32 62H68C72 56 74 46 67 32Z',TO,B],['M39 35C43 32 57 32 61 35C63 46 58 54 50 54C42 54 37 46 39 35Z',zig(33,67,26,3),ST(50,68,6),o(37,69,1.8),o(63,69,1.8)]),
'k':(['M12 31C14 8 36 1 50 5C64 1 86 8 88 31C72 24 28 24 12 31Z',FA(39),TO,B],[ST(50,15,6.5),ST(32,18,4.5),ST(68,18,4.5),OL(40),zig(35,65,62,4),o(50,73,2)]),
'n':(SIL['n']+[B],['M35 30L42 27L40 34Z',g(23,51,20,5,2.6),'M27 42L44 48L42 50.500L25.500 44.500Z','M43 26L50 44L47.500 45L40.500 27Z',zig(49,72,58,4,6),ST(61,70,5),g(53,23,40,18,3.2),g(60,33,55,18,3.2)])}
def s3(k):
    a,c=F[k];return svg(f'<g filter="url(#rg)"><path d="{" ".join(a)}" fill="{PR}"/><path d="{" ".join(c)+BC}" fill="{CR}"/>'+(f'<path d="{OL(44)}" fill="{PR}"/>' if k=="q" else '')+'</g>')
def s4(k): return svg(f'<g filter="url(#rg)"><path d="{base(k)}" fill="#e2a02e" transform="translate(6 4)"/><path d="{base(k)}" fill="{CR}"/><path d="{" ".join(C[k])+BC}" fill="#5a1224"/></g>')
def s5(k):
    L=''.join(f'<path d="M-5 {y}Q50 {y+9} 105 {y-6}" stroke-width="{w:.1f}"/>' for y,w in [(y,1.1+1.1*((y//4)%2)) for y in range(-4,104,4)])
    return svg(f'<clipPath id="e{k}"><path d="{base(k)}"/></clipPath><clipPath id="d{k}"><path d="M50 -5H110V105H50Z"/></clipPath><path d="{base(k)}" fill="#1a080c" stroke="{CR}" stroke-width="3.4" stroke-linejoin="round"/><g clip-path="url(#e{k})"><g fill="none" stroke="{CR}">{L}</g><g clip-path="url(#d{k})" fill="none" stroke="#1a080c" stroke-width="1.5">'+''.join(f'<path d="M{x} -5L{x+34} 105"/>' for x in range(20,110,5))+'</g></g>')
