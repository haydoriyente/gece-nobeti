# Son kelime markası: MAN | kapı | GHT, kapı tam ortada
from harf import yol, n
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import subprocess, sys
AY='#e8ebfa';LA='#ffc56b';K='#0e1126'
H={
 'M':(103,[[(0,0),(32,0),(51.5,37,3),(71,0),(103,0),(103,100),(74,100),(74,52,2),(51.5,90,4),(29,52,2),(29,100),(0,100)]]),
 'A':(100,[[(31.5,0,7),(68.5,0,7),(100,100),(69,100),(64.5,84,2),(35.5,84,2),(31,100),(0,100)],[(50,32,3),(41.5,62,2.5),(58.5,62,2.5)]]),
 'N':(94,[[(0,0),(31,0),(63.5,50,2),(63.5,0),(94,0),(94,100),(63,100),(30.5,50,2),(30.5,100),(0,100)]]),
 'G':(99,[[(99,35),(68,35),(68,28,5),(32,28,14),(32,72,14),(68,72,5),(68,64,2),(53,64,3),(53,44,3),(99,44),(99,100,32),(0,100,40),(0,0,40),(99,0,34)]]),
 'H':(99,[[(0,0),(32,0),(32,36,2),(67,36,2),(67,0),(99,0),(99,100),(67,100),(67,64,2),(32,64,2),(32,100),(0,100)]]),
 'T':(95,[[(0,0),(95,0),(95,29),(63.5,29,2),(63.5,100),(31.5,100),(31.5,29,2),(0,29)]]),
}
g=7; I=52; SOL=103+100+94+3*g+1; W=2*SOL+I  # kapının iki yanı eşit
assert abs(99+99+95+3*g+1-SOL)<20, (99+99+95+3*g+1,SOL)
def harfler():
    o='';x=0
    for c in 'MAN': o+=''.join(yol(p,x) for p in H[c][1]); x+=H[c][0]+g
    fazla=(SOL-(99+99+95+3*g+1))/3; x=SOL+I+g+1
    for c in 'GHT': o+=''.join(yol(p,x) for p in H[c][1]); x+=H[c][0]+g+fazla*1.0
    return o,x-g-fazla
C=SOL+I/2
from cocuk import cocuk as _c, yolu
_C=_c()
def cocuk(cx,taban,b,ton): return f'<path fill="{ton}" d="{yolu(_C,b/88,cx,taban)}"/>'
def kapi(x,y,w,h,ac,yer,r=5): return f'M{n(x+r)} {n(y)}H{n(x+w-r)}Q{n(x+w)} {n(y)} {n(x+w)} {n(y+r)}V{n(y+h)}L{n(x+w+ac)} {n(y+h+yer)}H{n(x-ac)}L{n(x)} {n(y+h)}V{n(y+r)}Q{n(x)} {n(y)} {n(x+r)} {n(y)}Z'
F=TTFont('/home/claude/tmp-marka/font/dela.ttf')
def yazi(metin,x,y,boy,sag=False,ara=0):
    gs=F.getGlyphSet(); cm=F.getBestCmap(); k=boy/F['head'].unitsPerEm; en=sum(gs[cm[ord(c)]].width*k+ara for c in metin)-ara; X=x-en if sag else x; o=''
    for c in metin:
        p=SVGPathPen(gs,ntos=n); gl=gs[cm[ord(c)]]; gl.draw(TransformPen(p,(k,0,0,-k,X,y))); o+=p.getCommands(); X+=gl.width*k+ara
    return o
def logo(ay=AY,la=LA,k=K,alt=True,yer=46,ac=36):
    d,x2=harfler(); s=f'<path fill="{ay}" fill-rule="evenodd" d="{d}"/><path fill="{la}" d="{kapi(SOL,0,I,100,ac,yer)}"/>'+cocuk(C-3,117,67,k)
    if alt: s+=f'<path fill="{ay}" d="{yazi("manic",C-I/2-ac-12,137,29,True,1.2)}{yazi("night",C+I/2+ac+12,137,29,False,1.2)}"/>'
    return s,W,100+yer
def svg(ic,w,h,ek='',bas='MANIGHT, manic night'): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n(w)} {n(h)}"{ek} role="img" aria-label="{bas}">{ic}</svg>'
if __name__=='__main__':
    L,w,h=logo(); open('logo.svg','w').write(svg(L,w,h)); print(w,h,harfler()[1],C)
    s=f'<svg xmlns="http://www.w3.org/2000/svg" width="1688" height="780"><rect width="1688" height="780" fill="{K}"/><g transform="translate(60 60) scale({1000/w})">{L}</g>'
    L2,_,_=logo(alt=False); s+=f'<g transform="translate(60 330) scale({340/w})">{L}</g><g transform="translate(460 330) scale({48/146})">{L2}</g><g transform="translate(760 330) scale({120/w})">{L2}</g>'
    L3,_,_=logo('#111','#111','#f2f2f2'); s+=f'<rect x="60" y="440" width="560" height="200" fill="#f2f2f2"/><g transform="translate(110 480) scale({460/w})">{L3}</g>'
    L4,_,_=logo('#fff','#fff','#b3341f'); s+=f'<rect x="660" y="440" width="560" height="200" fill="#b3341f"/><g transform="translate(710 480) scale({460/w})">{L4}</g>'
    open('son.svg','w').write(s+'</svg>'); subprocess.run(['rsvg-convert','son.svg','-o','son.png'])
