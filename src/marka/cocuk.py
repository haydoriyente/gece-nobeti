# Kapıdaki çocuk: Pamuk (iki örgü, kloş etek) ve sürüklediği yastık. Taban y=0, boy yaklaşık 88.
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
       P('M-6.500 -29C-9 -20 -13.500 -14 -17 -9.500C-17.800 -7.800 -17 -6.800 -15.500 -6.800H15.500C17 -6.800 17.800 -7.800 17 -9.500C13.500 -14 9 -20 6.500 -29Z'),  # kloş etek
       ciz('M-6.500 -8V-3.300',6.4), ciz('M6.500 -8V-3.300',6.4),            # ayaklar
       ciz('M-11 -23.500L-18.500 -18.500',7.6),                         # boştaki kol
       ciz('M11 -23.500L21.500 -18',7.4),                           # yastığı tutan kol
       P('M-19.500 -54C-25 -60.500 -36 -58 -37.500 -47.500C-38.600 -39.500 -35 -32 -30.500 -27.500C-29 -26 -27.300 -27 -27.500 -29C-27.900 -36 -25 -42 -19 -45Z'),     # örgü
       P('M19.500 -54C25 -60.500 36 -58 37.500 -47.500C38.600 -39.500 35 -32 30.500 -27.500C29 -26 27.300 -27 27.500 -29C27.900 -36 25 -42 19 -45Z')]
    A=Path()
    for p in L: A=pathops.op(A,p,PathOp.UNION)
    if yastik: # köşeleri sivri, kenarları içe göçük; bir köşesi elde, gerisi yerde
        Y=P('M-8.500 -16C-4 -13.800 4 -13.800 8.500 -16C10.800 -17 12.600 -15.300 11.700 -13C9.300 -6.500 9.300 6.500 11.700 13C12.600 15.300 10.800 17 8.500 16C4 13.800 -4 13.800 -8.500 16C-10.800 17 -12.600 15.300 -11.700 13C-9.300 6.500 -9.300 -6.500 -11.700 -13C-12.600 -15.300 -10.800 -17 -8.500 -16Z',dondur(-17,33.500,-3))
        A=pathops.op(A,Y,PathOp.UNION)
    A.convertConicsToQuads(.05); return A
def yolu(A,s=1,x=0,y=0):
    f=lambda v:(f'{v:.2f}'.rstrip('0').rstrip('.') or '0').replace('-0.','-.').replace('0.','.',1) if abs(v)<1 else f'{v:.2f}'.rstrip('0').rstrip('.')
    q=SVGPathPen(None,ntos=lambda v: ('0' if abs(v)<.005 else f'{v:.2f}'.rstrip('0').rstrip('.'))); A.draw(TransformPen(q,(s,0,0,s,x,y))); return q.getCommands()
