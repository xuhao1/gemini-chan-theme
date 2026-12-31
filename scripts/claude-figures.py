#!/usr/bin/env python3
"""Make claude-desktop/art from the atlas. Offline and macOS only, needed again when a portrait changes.

Claude's backdrop takes no pictures, so the characters are cut out of their portraits (cutout.swift, with
Apple's Vision) and redrawn as paths, finer towards the face. The panel shows the original as a PNG.

  python3 -m venv /tmp/figures && /tmp/figures/bin/pip install vtracer==1.1.0 pillow numpy scipy
  /tmp/figures/bin/python scripts/claude-figures.py [claude-idle ...]
"""
import io,json,re,subprocess,sys,tempfile
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
import numpy as np
import vtracer
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage

ROOT=Path(__file__).resolve().parent.parent
ART=ROOT/'claude-desktop/art'
WORK=Path(tempfile.gettempdir())/'hajimi-figures'
LIMIT=103000 # characters once the app has written every <path/> out as <path></path>
# portrait, head box, face box, and what the cut-out misses (keyboards). Picture coordinates.
FIGURES={
 'claude-idle':('claude-idle-dark',(418,333,905,777),(570,490,762,652),None),
 'claude-typing':('claude-typing-dark',(418,333,922,777),(565,480,745,655),None),
 'deepseek-idle':('deepseek-idle-light',(350,333,845,777),(465,540,722,735),None),
 'deepseek-typing':('deepseek-typing-light',(350,333,845,777),(470,555,700,740),[(140,1312),(205,1262),(440,1248),(850,1308),(862,1392),(770,1470),(150,1398)]),
 'gemini-idle':('gemini-idle-light',(282,444,845,973),(425,725,735,950),None),
 'gemini-typing':('gemini-typing-light',(282,478,845,1015),(410,770,715,975),[(112,1350),(215,1288),(405,1275),(620,1288),(862,1350),(862,1396),(760,1470),(118,1388)]),
 'gpt-idle':('gpt-idle-light',(350,358,836,819),(470,575,730,775),None),
 'gpt-typing':('gpt-typing-light',(350,358,836,819),(480,595,740,800),None),
}
# Lines too faint for the tracer, drawn by hand over the picture: the mouths, and GPT-chan's strings.
MOUTH=lambda d,c:f'<path d="{d}" fill="none" stroke="{c}" stroke-width="3" stroke-linecap="round" opacity=".75"/>'
LINES={
 'deepseek-idle':MOUTH('M576 690Q606 698 624 674','#8c3a55'),
 'gemini-idle':MOUTH('M574 829Q600 834 613 819','#9a4a55'),
 'gpt-idle':MOUTH('M634 688Q655 691 667 677','#7a5568'),
 'gpt-typing':MOUTH('M633 686Q655 689 667 677','#7a5568')+'<g fill="none" stroke="#5fe3c0" stroke-width="3.5" opacity=".8">'+''.join(f'<path d="M{118+i*10} {1206+i*15}C360 {1278+i*17} 660 {1344+i*13} 1024 {1290+i*15}"/>' for i in range(6))+'</g>',
}
def prepare(names):
    """Cut the portraits out of the atlas and the characters out of the portraits."""
    Image.MAX_IMAGE_PIXELS=None
    layout=json.loads((ROOT/'assets/atlas/layout.json').read_text()); cast=json.loads((ROOT/'assets/atlas/cast.json').read_text())
    w,h=layout['portrait']; order=[(id,scene) for id in layout['characters'] for scene in cast[id]['scenes']]
    for d in ('src','cutout'): (WORK/d).mkdir(parents=True,exist_ok=True)
    wanted={FIGURES[n][0] for n in names}; panel={id+'-idle-dark' for id in layout['characters']}
    for mode in ('dark','light'):
        sheet=Image.open(ROOT/f'assets/atlas/{mode}.webp').convert('RGB')
        for n,(id,scene) in enumerate(order):
            key=f'{id}-{scene}-{mode}'
            if key not in wanted|panel: continue
            x,y=n%layout['columns']*w,n//layout['columns']*h; im=sheet.crop((x,y,x+w,y+h)); im.save(WORK/f'src/{key}.png')
            if key in panel: im.resize((560,840),Image.LANCZOS).quantize(200,dither=Image.Dither.FLOYDSTEINBERG).save(ART/f'{id}.png',optimize=True)
    subprocess.run(['swift',str(ROOT/'scripts/cutout.swift'),str(WORK/'cutout'),*[str(WORK/f'src/{k}.png') for k in wanted]],check=True)
def cutout(name):
    src,head,face,extra=FIGURES[name]
    im=Image.open(WORK/f'src/{src}.png').convert('RGBA'); m=Image.open(WORK/f'cutout/{src}.png').convert('L')
    if name=='gpt-idle': ImageDraw.Draw(m).rectangle((0,1290,345,1536),fill=0) # a bit of Dot, cut in half
    if extra: ImageDraw.Draw(m).polygon(extra,fill=255)
    a=np.array(m.filter(ImageFilter.MinFilter(3)))>140
    a=ndimage.binary_opening(a,iterations=2)
    for value in (True,False): # drop crumbs, close pinholes
        lab,n=ndimage.label(a==value)
        size=ndimage.sum(a==value,lab,range(1,n+1))
        for i,s in enumerate(size,1):
            if s<4000: a[lab==i]=not value
    im.putalpha(Image.fromarray((a*255).astype('uint8')))
    return im,head,face
def trace(im,box,h,median,layer,speck,simplify):
    c=im.crop(box); s=h/c.height; c=c.resize((round(c.width*s),h),Image.LANCZOS)
    a=c.getchannel('A').point(lambda v:255 if v>127 else 0)
    if median: c=c.convert('RGB').filter(ImageFilter.MedianFilter(median)).convert('RGBA')
    c.putalpha(a); b=io.BytesIO(); c.save(b,'PNG')
    svg=vtracer.Config(mode='polygon',path_precision=0,optimize=2,color_precision=6,layer_difference=layer,filter_speckle=speck,simplify=simplify).convert_bytes(b.getvalue())
    out=''
    for tag in re.findall(r'<path[^>]*>',svg):
        d=re.search(r' d="([^"]+)"',tag)
        if not d: continue
        assert 'transform' not in tag and 'opacity' not in tag
        f=(re.search(r'fill="([^"]+)"',tag) or ['','#000000'])[1].lower()
        if f[1]==f[2] and f[3]==f[4] and f[5]==f[6]: f='#'+f[1]+f[3]+f[5]
        out+=f'<path fill="{f}" d="'+re.sub(r'\s+',' ',d[1]).replace(',-','-').replace(' -','-').replace(',',' ')+'"/>'
    return out,s
def under(im,box):
    """The same picture with nothing to draw where the finer layer over `box` covers it."""
    x,y,X,Y=box; dx,dy=(X-x)*.05,(Y-y)*.05; inner=[round(v) for v in (x+dx,y+dy,X-dx,Y-dy)]
    flat=im.copy(); shape=Image.new('L',im.size,0); ImageDraw.Draw(shape).ellipse(inner,fill=255)
    colour=im.crop(inner).convert('RGB').resize((1,1),Image.BOX).getpixel((0,0))
    a=flat.getchannel('A'); flat.paste(Image.new('RGBA',im.size,(*colour,255)),(0,0),shape); flat.putalpha(a)
    return flat
cost=lambda t:len(t)+7*t.count('<path')
def fit(im,box,limit,median,tiers):
    for tier in tiers:
        t,s=trace(im,box,tier[0],median,*tier[1:])
        if cost(t)<=limit: break
    return t,s,tier
def ellipse(id,box,bb):
    x,y,X,Y=box
    return f'<clipPath id="{id}"><ellipse cx="{(x+X)//2-bb[0]}" cy="{(y+Y)//2-bb[1]}" rx="{(X-x)//2}" ry="{(Y-y)//2}"/></clipPath>'
def layer(id,t,s,box,bb): return ellipse(id,box,bb)+f'<g clip-path="url(#{id})"><g transform="translate({box[0]-bb[0]} {box[1]-bb[1]}) scale({1/s:.4f})">{t}</g></g>'
def build(name):
    im,head,face=cutout(name); b=im.getbbox(); bb=(b[0],b[1],1024,b[3])
    f,fs,ft=fit(im,face,int(LIMIT*(.36 if name[:3]=='gpt' else .28)),0,[(h,l,2,p) for h,l,p in [(240,12,.8),(220,14,.9),(200,16,.9),(190,18,1),(180,20,1),(170,22,1),(160,24,1),(150,26,1.1)]])
    t,ts,tt=fit(under(im,face),head,int(LIMIT*.30),3,[(h,l,s,p) for h,l,s,p in [(330,22,4,1.4),(300,24,4,1.5),(280,26,5,1.6),(260,28,5,1.7),(240,30,5,1.8),(230,32,6,1.9),(215,34,6,2),(200,36,7,2)]])
    y,ys,yt=fit(under(im,head),bb,LIMIT-cost(f)-cost(t)-900,3,[(h,l,s,p) for h,l,s,p in [(860,18,5,1.3),(780,20,6,1.4),(720,22,6,1.5),(680,24,7,1.6),(640,26,7,1.7),(600,28,8,1.8),(560,30,8,1.9),(530,32,9,2),(500,34,10,2),(470,36,10,2.2),(440,38,11,2.3)]])
    art=f'<g transform="scale({1/ys:.4f})">{y}</g>'+layer('head',t,ts,head,bb)+layer('face',f,fs,face,bb)
    if name in LINES: art+=f'<g transform="translate({-bb[0]} {-bb[1]})">{LINES[name]}</g>'
    w,h=bb[2]-bb[0],bb[3]-bb[1]
    (ART/f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">{art}</svg>')
    return name,(w,h),'cost',cost(art),'body',yt,'head',tt,'face',ft
if __name__=='__main__':
    names=sys.argv[1:] or list(FIGURES)
    ART.mkdir(exist_ok=True); prepare(names)
    with ProcessPoolExecutor(6) as ex:
        for r in ex.map(build,names): print(*r)
