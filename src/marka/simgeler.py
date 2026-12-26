from son import *
import subprocess, os
from PIL import Image
P='/home/claude/gece-nobeti/public/img/'
Z='#171b38'
def kare(boy=512,ol=1.0):
    # kapı, kapıdaki çocuk ve kenara kadar uzanan ışık
    kx,kw,ky,kh=148,216,54,296
    s=f'<rect width="512" height="512" fill="{Z}"/><path fill="{LA}" d="M{kx+16} {ky}H{kx+kw-16}Q{kx+kw} {ky} {kx+kw} {ky+16}V{ky+kh}L{kx+kw+112} 512H{kx-112}L{kx} {ky+kh}V{ky+16}Q{kx} {ky} {kx+16} {ky}Z"/>'+cocuk(254,418,205,Z)
    return s
def maske(): # yuvarlak kesimde de yastık ve kulak içeride kalsın
    ic=kare().split('/>',1)[1]; k=.8
    return f'<rect width="512" height="512" fill="{Z}"/><path fill="{LA}" d="M{256-217*k*1.0} 512L{148*k+51} {350*k+40}H{364*k+51}L{256+217*k} 512Z"/>'.replace(f'M{256-217*k*1.0} 512','M14 512').replace(f'L{256+217*k} 512Z','L498 512Z')+f'<g transform="translate(51 40) scale({k})">{ic}</g>'
def yaz():
    L,w,h=logo(); open(P+'logo.svg','w').write(svg(L,w,h))
    open('ikon.svg','w').write(svg(kare(),512,512,bas='MANIGHT'))
    open('maske.svg','w').write(svg(maske(),512,512,bas='MANIGHT'))
    for ad,b in (('icon-512.png',512),('icon-192.png',192),('apple-touch-icon.png',180),('icon-maskable.png',512),('_48.png',48)):
        subprocess.run(['rsvg-convert','-w',str(b),'-h',str(b),'maske.svg' if 'mask' in ad else 'ikon.svg','-o','/tmp/i.png'],check=True)
        hedef=P+ad if ad[0]!='_' else ad; Image.open('/tmp/i.png').convert('RGB').quantize(64).save(hedef,optimize=True) if b>48 else Image.open('/tmp/i.png').save(hedef)
if __name__=='__main__':
    yaz(); os.system(f'ls -la {P}; convert -background "#444" -gravity center {P}icon-512.png {P}icon-192.png _48.png \\( {P}icon-maskable.png \\( -size 512x512 xc:black -fill white -draw "circle 256,256 256,51" \\) -alpha off -compose multiply -composite -resize 300 \\) +append ik.png')
