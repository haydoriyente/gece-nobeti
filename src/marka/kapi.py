from harf import *
import subprocess
AY='#e8ebfa';LA='#ffc56b';K='#0e1126'
def fig(cx,taban,b,ton,sh=False):
    s=b/62 # büyük baş, bir kulağı kırık tavşan tulumu
    P=('M-10 0C-11.5 -9 -11 -15 -8 -19C-14 -22 -16.5 -27 -16.5 -32.5C-16.5 -39 -13 -43.5 -9.5 -45.5C-12.5 -53 -13 -62 -8.5 -62.5C-4 -63 -2.2 -55 -2 -47.6C-.7 -47.8 .7 -47.8 2 -47.6'
       'C2.300 -52 3.5 -57 7 -60C10.5 -62.8 17 -61.500 19.5 -57C21.300 -53.5 20 -50.5 17 -51C14.5 -51.5 13 -53 11.5 -51.5C10.300 -50 9.900 -47.8 9.7 -45.4C13.2 -43.4 16.5 -39 16.5 -32.5C16.5 -27 14 -22 8 -19C11 -15 11.5 -9 10 0Z')
    return f'<path transform="translate({n(cx)} {n(taban)}) scale({n(s)})" fill="{ton}" d="{P}"/>'
def logo(ay=AY,la=LA,k=K,I=50,h=44,ac=34,g=7,tur='tam',alt=False):
    W=dict(M=0,A=0,N=0)
    sol,x1=dizi('MAN',g); xi=x1+g+1; sag,x2=dizi('GHT',g,xi+I+g+1)
    s=''.join(f'<path fill="{ay}" fill-rule="evenodd" d="{d}"/>' for _,_,d in sol+sag)
    s+=f'<path fill="{la}" d="M{xi+5} 0H{xi+I-5}Q{xi+I} 0 {xi+I} 5V100L{xi+I+ac} {100+h}H{xi-ac}L{xi} 100V5Q{xi} 0 {xi+5} 0Z"/>'
    c=xi+I/2
    if tur=='tam': s+=fig(c,103,72,k)
    if tur=='golge': s+=f'<path fill="{k}" d="M{c-11} 100L{c-17} {100+h}H{c+17}L{c+11} 100Z"/>'+fig(c,102,70,k)
    if tur=='gizli': s+=f'<clipPath id="kp"><path d="M{xi} 0h{I}v100h{-I}z"/></clipPath><g clip-path="url(#kp)"><g transform="rotate(-16 {xi+I} 100)">{fig(xi+I-1,112,78,k)}</g></g>'
    return s,(x2,100+h),c
if __name__=='__main__':
    s=f'<svg xmlns="http://www.w3.org/2000/svg" width="1688" height="1180"><rect width="1688" height="1180" fill="{K}"/>'
    for i,t in enumerate(('tam','golge','gizli','yok')):
        L,(W,Hh),c=logo(tur=t); y=50+i*280; s+=f'<g transform="translate(50 {y}) scale({700/W})">{L}</g><g transform="translate(860 {y}) scale({48/144*1.0})">{L}</g><g transform="translate(860 {y+90}) scale(.2)">{L}</g>'
        L2,_,_=logo('#111','#111','#f2f2f2',tur=t); s+=f'<rect x="1180" y="{y-20}" width="460" height="220" fill="#f2f2f2"/><g transform="translate(1210 {y+20}) scale({400/W})">{L2}</g>'
    open('kapi.svg','w').write(s+'</svg>'); subprocess.run(['rsvg-convert','kapi.svg','-o','kapi.png'])
    print(W,c,W/2)
