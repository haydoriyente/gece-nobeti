# Kapıdaki çocuk: Pamuk'un tulumu (tombul baş, kısa kol, biri kıvrık kulak) ve sürüklediği yastık. Taban y=0, boy yaklaşık 88.
import sys; sys.path.insert(0,'/home/claude/tmp-marka/simge')
import pathops, math
from pathops import Path, PathOp, LineCap, LineJoin
from fontTools.svgLib.path import parse_path
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.misc.transform import Transform
def P(d,t=None):
    p=Path(); pen=p.getPen(glyphSet=None); parse_path(d,TransformPen(pen,t) if t else pen); return p
def el(x,y,a,b): return f'M{x-a} {y}A{a} {b} 0 1 0 {x+a} {y}A{a} {b} 0 1 0 {x-a} {y}Z'
def ciz(d,w): p=P(d); p.stroke(w,LineCap.ROUND_CAP,LineJoin.ROUND_JOIN,4); p.convertConicsToQuads(.05); return p
def dondur(a,x,y): return Transform().translate(x,y).rotate(math.radians(a))
def cocuk(yastik=True, ic_=True):
    L=[P(el(0,-45,22.500,20.500)),                                   # baş
       P('M-10 -30C-15 -22 -16.500 -14 -15 -8C-14 -4 -11 -2.500 -7 -2.500H7C11 -2.500 14 -4 15 -8C16.500 -14 15 -22 10 -30Z'),  # tombul gövde
       ciz('M-8.300 -4H-6.800',8), ciz('M8.300 -4H6.800',8),            # ayaklar
       ciz('M-11 -23.500L-18.500 -18.500',7.6),                         # boştaki kol
       ciz('M11 -23.500L21.500 -18',7.4),                           # yastığı tutan kol
       P('M4.500 -61C3 -72 6 -88 11 -89.500C16.500 -91 18.500 -73 13.500 -58.500Z'),     # dik kulak
       P('M-2.500 -60C-2 -73 -8 -82 -16.500 -81.500C-25 -81 -29.600 -72 -28.600 -63.500C-28 -58.500 -21.800 -58 -20.600 -63C-19.700 -67 -18.500 -70 -16 -69.600C-13 -69 -12.500 -63 -13 -57Z')] # kıvrık kulak
    A=Path()
    for p in L: A=pathops.op(A,p,PathOp.UNION)
    if yastik: # köşeleri sivri, kenarları içe göçük; bir köşesi elde, gerisi yerde
        Y=P('M-8.500 -16C-4 -13.800 4 -13.800 8.500 -16C10.800 -17 12.600 -15.300 11.700 -13C9.300 -6.500 9.300 6.500 11.700 13C12.600 15.300 10.800 17 8.500 16C4 13.800 -4 13.800 -8.500 16C-10.800 17 -12.600 15.300 -11.700 13C-9.300 6.500 -9.300 -6.500 -11.700 -13C-12.600 -15.300 -10.800 -17 -8.500 -16Z',dondur(-17,33.500,-3))
        A=pathops.op(A,Y,PathOp.UNION)
    A.convertConicsToQuads(.05); return A
def yolu(A,s=1,x=0,y=0):
    f=lambda v:(f'{v:.2f}'.rstrip('0').rstrip('.') or '0').replace('-0.','-.').replace('0.','.',1) if abs(v)<1 else f'{v:.2f}'.rstrip('0').rstrip('.')
    q=SVGPathPen(None,ntos=lambda v: ('0' if abs(v)<.005 else f'{v:.2f}'.rstrip('0').rstrip('.'))); A.draw(TransformPen(q,(s,0,0,s,x,y))); return q.getCommands()
