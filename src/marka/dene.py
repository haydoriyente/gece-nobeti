from harf import *
import subprocess
AY='#e8ebfa';LA='#ffc56b';K='#0e1126'
g=7
def ana(I=44):
    sol,x1=dizi('MAN',g); xi=x1+g; sag,x2=dizi('GHT',g,xi+I+g); return sol,xi,sag,x2
def kulakli(cx,taban,b,ton):
    s=b/56
    P='M-13 0V-20C-13 -26 -12 -29 -9.5 -31.5C-14 -35 -15 -40 -13.5 -44C-13 -52 -11 -57 -8 -57C-5 -57 -3.5 -52 -3.5 -46.5H3.5C3.5 -52 5 -57 8 -57C11 -57 13 -52 13.5 -44C15 -40 14 -35 9.5 -31.5C12 -29 13 -26 13 -20V0Z'
    return f'<path transform="translate({cx} {taban}) scale({s})" fill="{ton}" d="{P}"/>'
def A(ay=AY,la=LA,k=K,fig=1):
    I=46; sol,xi,sag,x2=ana(I); h=40; ac=30
    s=''.join(f'<path fill="{ay}" fill-rule="evenodd" d="{d}"/>' for _,_,d in sol+sag)
    s+=f'<path fill="{la}" d="M{xi+5} 0H{xi+I-5}C{xi+I-2} 0 {xi+I} 2 {xi+I} 5V100L{xi+I+ac} {100+h}H{xi-ac}L{xi} 100V5C{xi} 2 {xi+2} 0 {xi+5} 0Z"/>'
    if fig: s+=kulakli(xi+I/2,104,60,k)
    return s,(x2,100+h)
def B(ay=AY,la=LA,k=K):
    M=[[(4,-14,7),(36,8,5),(72,8,5),(104,-14,7),(108,30,8),(108,100),(78,100),(78,74,3),(54,96,4),(30,74,3),(30,100),(0,100),(0,30,8)]]
    s=''.join(f'<path fill="{ay}" d="{yol(p)}"/>' for p in M)
    for cx in (33,75): s+=f'<circle cx="{cx}" cy="42" r="13" fill="{la if la!=ay else k}"/><circle cx="{cx+5}" cy="42" r="6" fill="{k if la!=ay else ay}"/>'
    H['I']=(32,[[(0,0),(32,0),(32,100),(0,100)]]); o,x=dizi('ANIGHT',g,108+g); s+=''.join(f'<path fill="{ay}" fill-rule="evenodd" d="{d}"/>' for _,_,d in o); return s,(x,100)
def C(ay=AY,la=LA,k=K):
    H['I']=(34,[[(0,0),(34,0),(34,100),(0,100)]]); o,x=dizi('MANIGHT',g); s=''
    for c,X,d in o:
        if c=='I': s+=f'<path fill="{la}" d="{yol([(X,-34),(X+34,-34),(X+34,100),(X,100)])}"/><circle cx="{X+10}" cy="-14" r="4" fill="{k}"/><circle cx="{X+24}" cy="-14" r="4" fill="{k}"/>'
        else: s+=f'<path fill="{ay}" fill-rule="evenodd" d="{d}"/>'
    n=9; w=(x+20)/n; b='M-10 74'
    for i in range(n): b+=f'q{w/2} {-13 if i%2==0 else 13} {w} 0'
    s+=f'<path fill="{k}" d="{b}V120H-10Z"/><path fill="{ay}" d="{b.replace("74","82")}V110H-10Z"/>'; return s,(x,110)
def D(ay=AY,la=LA,k=K):
    H['I']=(32,[[(0,0),(32,0),(32,100),(0,100)]]); o,x=dizi('MANIGHT',g); s=''
    for c,X,d in o:
        if c=='H':
            y=[(X,-8),(X+20,-8),(X+20,52,2),(X+84,52,12),(X+84,30),(X+104,30),(X+104,100),(X+84,100),(X+84,82,2),(X+20,82,2),(X+20,100),(X,100)]
            s+=f'<path fill="{la}" d="{yol(y)}"/><circle cx="{X+38}" cy="34" r="15" fill="{la}"/>'
        elif c=='G': s+=f'<path fill="{ay}" d="M{X+90} 14A50 50 0 1 0 {X+96} 78L{X+96} 46H{X+58}V66H{X+68}A30 30 0 1 1 {X+66} 22Z"/>'
        else: s+=f'<path fill="{ay}" fill-rule="evenodd" d="{d if c!="T" else harf("T",X+8)}"/>'
    return s,(x+8,100)
def E(ay=AY,la=LA,k=K):
    H['I']=(32,[[(0,0),(32,0),(32,100),(0,100)]]); o,x=dizi('MANIGHT',g); D_=''.join(d for _,_,d in o)
    return f'<defs><clipPath id="f"><circle cx="{x*.66}" cy="50" r="150"/></clipPath></defs><path fill="#4b5486" fill-rule="evenodd" d="{D_}"/><circle cx="{x*.66}" cy="50" r="150" fill="{la}" opacity=".16"/><path clip-path="url(#f)" fill="{la}" fill-rule="evenodd" d="{D_}"/>',(x,100)
def tak(f,w,x,y,**k):
    s,(W,Hh)=f(**k); return f'<g transform="translate({x} {y}) scale({w/W})">{s}</g>'
def pafta():
    s=f'<svg xmlns="http://www.w3.org/2000/svg" width="1688" height="1500"><rect width="1688" height="1500" fill="{K}"/>'
    for i,f in enumerate((A,B,C,D,E)):
        y=60+i*285; s+=tak(f,560,60,y); s+=f'<g transform="translate(720 {y+30}) scale({48/f()[1][1]})">{f()[0]}</g><g transform="translate(1010 {y+40}) scale(.2)">{f()[0]}</g>'
        if f is not E: s+=f'<rect x="1180" y="{y-30}" width="460" height="200" fill="#f2f2f2"/>'+tak(f,360,1230,y+10,ay='#111',la='#111',k='#f2f2f2')
    return s+'</svg>'
if __name__=='__main__':
    open('pafta.svg','w').write(pafta()); subprocess.run(['rsvg-convert','pafta.svg','-o','pafta.png'])
