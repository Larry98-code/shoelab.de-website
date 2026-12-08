import math, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.misc.transform import Transform
FD='fonts/'   # Bebas Neue, Anton, Archivo Black from npm @fontsource (woff); Inter is a system font
class Font:
    def __init__(s, path):
        s.f=TTFont(path); s.gs=s.f.getGlyphSet(); s.cmap=s.f.getBestCmap(); s.upm=s.f['head'].unitsPerEm
        os2=s.f['OS/2']; s.cap=getattr(os2,'sCapHeight',0) or s.upm*0.7
    def adv(s,ch): return s.gs[s.cmap[ord(ch)]].width
    def width(s,text,size,track=0): return sum(s.adv(c) for c in text)*size/s.upm + track*(len(text)-1)
    def glyph(s,ch,t):
        pen=SVGPathPen(s.gs); s.gs[s.cmap[ord(ch)]].draw(TransformPen(pen,t)); return pen.getCommands()
    def text(s,text,size,x,y,anchor='start',track=0):
        w=s.width(text,size,track); x = x-w/2 if anchor=='middle' else x-w if anchor=='end' else x
        out=[]; k=size/s.upm
        for c in text:
            if c!=' ': out.append(s.glyph(c,Transform(k,0,0,-k,x,y)))
            x+=s.adv(c)*k+track
        return ' '.join(out)
    def arc(s,text,size,cx,cy,r,center_deg,track=0,bottom=False):
        k=size/s.upm; W=s.width(text,size,track); pos=0; out=[]
        for c in text:
            a=s.adv(c)*k; mid=pos+a/2
            if not bottom: ang=math.radians(center_deg)+(mid-W/2)/r; rot=ang+math.pi/2
            else: ang=math.radians(center_deg)-(mid-W/2)/r; rot=ang-math.pi/2
            px,py=cx+r*math.cos(ang),cy+r*math.sin(ang)
            t=Transform().translate(px,py).rotate(rot).scale(k,-k).translate(-s.adv(c)/2,0)
            if c!=' ': out.append(s.glyph(c,t))
            pos+=a+track
        return ' '.join(out)
BEBAS=Font(FD+'fontsource-bebas-neue-5.3.1/files/bebas-neue-latin-400-normal.woff')
ANTON=Font(FD+'fontsource-anton-5.3.1/files/anton-latin-400-normal.woff')
ARCH=Font(FD+'fontsource-archivo-black-5.3.1/files/archivo-black-latin-400-normal.woff')
INTER=Font('/usr/share/fonts/opentype/inter/Inter-SemiBold.otf')

BLACK='#0A0A0A'; RED='#CC1111'; WHITE='#F5F5F5'; GOLD='#E8C46A'
# the sneaker, drawn in a 200 × 100 box (side view, toe to the right)
SHOE_UPPER="M11 71 C9 58 10 44 14 35 C16 30 20 27 25 28 L30 30 C34 37 40 42 47 43 C52 43 55 40 57 35 L60 24 C61 19 66 17 70 18 L74 19 C77 20 79 23 80 27 L83 34 C90 42 100 48 114 52 C132 56 154 58 172 61 C185 63 192 67 193 72 Z"
SHOE_SOLE="M8 75 L195 75 C197 80 194 86 188 87.5 C150 92 70 92 20 90 C12 89.5 8 85 8 75 Z"
SHOE_LINES="M68 33 L78 30 M74 41 L85 37 M82 47 L93 44 M91 52 L101 50 M60 37 C72 47 92 58 120 63 M136 59 C148 62 156 66 160 71 M30 31 C27 44 27 58 30 71"
def shoe(x,y,w,fill,cut,groove=True):
    s=w/200
    return (f'<g transform="translate({x:.1f} {y:.1f}) scale({s:.4f})"><path fill="{fill}" d="{SHOE_UPPER}"/><path fill="{fill}" d="{SHOE_SOLE}"/>'
            f'<path fill="none" stroke="{cut}" stroke-width="3" stroke-linecap="round" d="{SHOE_LINES}"/>' +
            (f'<path stroke="{cut}" stroke-width="2.2" stroke-linecap="round" d="M30 82.5 L180 82.5"/>' if groove else '') + '</g>')
def svg(w,h,body,bg=None):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">' +
            (f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else '') + body + '</svg>')
def sparkle(cx,cy,r,fill):
    k=r*0.22
    return f'<path fill="{fill}" d="M{cx} {cy-r} C{cx+k*0.5} {cy-k} {cx+k} {cy-k*0.5} {cx+r} {cy} C{cx+k} {cy+k*0.5} {cx+k*0.5} {cy+k} {cx} {cy+r} C{cx-k*0.5} {cy+k} {cx-k} {cy+k*0.5} {cx-r} {cy} C{cx-k} {cy-k*0.5} {cx-k*0.5} {cy-k} {cx} {cy-r} Z"/>'
def wordmark(x,y,size,anchor='start',shoe_col=WHITE,lab_col=RED,track=None):
    track = size*0.04 if track is None else track
    w1=BEBAS.width('SHOE',size,track)+track; w=w1+BEBAS.width('LAB',size,track)
    x0 = x-w/2 if anchor=='middle' else x
    return (f'<path fill="{shoe_col}" d="{BEBAS.text("SHOE",size,x0,y,track=track)}"/><path fill="{lab_col}" d="{BEBAS.text("LAB",size,x0+w1,y,track=track)}"/>'), w

OUT={}
C=540
# ── 1 · THE SEAL ── a stitched badge with an SL monogram
def seal(bg=BLACK, ring=RED, ink=WHITE, accent=RED):
    b=f'<circle cx="{C}" cy="{C}" r="512" fill="{bg}"/><circle cx="{C}" cy="{C}" r="498" fill="none" stroke="{ring}" stroke-width="16"/>'
    b+=f'<circle cx="{C}" cy="{C}" r="368" fill="none" stroke="{ink}" stroke-width="5" stroke-dasharray="20 13" stroke-linecap="round" opacity=".9"/>'
    b+=f'<path fill="{ink}" d="{INTER.arc("SNEAKER CARE STUDIO",54,C,C,402,-90,track=9)}"/>'
    b+=f'<path fill="{ink}" d="{INTER.arc("BREMEN · GERMANY",54,C,C,440,90,track=9,bottom=True)}"/>'
    b+=f'<circle cx="{C-421}" cy="{C}" r="11" fill="{accent}"/><circle cx="{C+421}" cy="{C}" r="11" fill="{accent}"/>'
    # SL: the S in white, the L in red tucked under it
    sz=470; sw=ANTON.width('S',sz); lw=ANTON.width('L',sz); gap=-28; tot=sw+lw+gap; x0=C-tot/2; base=C+sz*0.36
    b+=f'<path fill="{accent}" d="{ANTON.text("L",sz,x0+sw+gap,base)}"/>'
    b+=f'<path fill="{ink}" stroke="{bg}" stroke-width="16" paint-order="stroke" d="{ANTON.text("S",sz,x0,base)}"/>'
    return b
OUT['1-seal']=svg(1080,1080,seal(),BLACK)
OUT['1-seal-red']=svg(1080,1080,seal(bg=RED,ring=WHITE,ink=WHITE,accent=BLACK),RED)

# ── 2 · THE FLASK ── a lab flask, the sneaker floating in red
FLASK="M440 170 L640 170 L640 196 L612 196 L612 410 L842 790 C870 838 842 900 784 900 L296 900 C238 900 210 838 238 790 L468 410 L468 196 L440 196 Z"
def flask(bg=BLACK, glass=WHITE, liquid=RED):
    b=f'<defs><clipPath id="fl"><path d="{FLASK}"/></clipPath></defs>'
    b+=f'<g clip-path="url(#fl)"><path fill="{liquid}" d="M150 660 C300 625 420 690 540 660 C660 630 780 690 930 655 L930 960 L150 960 Z"/></g>'
    b+=f'<path fill="none" stroke="{glass}" stroke-width="26" stroke-linejoin="round" d="{FLASK}"/>'
    b+=f'<path fill="none" stroke="{glass}" stroke-width="12" stroke-linecap="round" opacity=".55" d="M580 250 L580 420 M640 520 L690 600"/>'
    for (x,y,r) in [(520,560,20),(566,488,13),(505,440,9),(552,345,11)]: b+=f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{glass}" stroke-width="7"/>'
    b+=shoe(300,660,480,glass,liquid)
    return b
OUT['2-flask']=svg(1080,1080,flask(),BLACK)

# ── 3 · THE STACK ── SHOE over a red LAB slab, a tread line under it
def stack():
    b=''; sz=300; tr=8; pad=34
    lw=BEBAS.width('SHOE',sz,tr)
    lsz=sz*(lw-2*pad)/BEBAS.width('LAB',sz,tr)          # LAB as wide as SHOE, letters spaced the same
    capS=sz*0.7; capL=lsz*0.7                              # Bebas caps are 70% of the size
    top=C-(capS+22+capL+2*pad*0.8+70)/2
    y1=top+capS; b+=f'<path fill="{WHITE}" d="{BEBAS.text("SHOE",sz,C,y1,"middle",tr)}"/>'
    sy=y1+22; sh=capL+2*pad*0.8
    b+=f'<rect x="{C-lw/2}" y="{sy}" width="{lw}" height="{sh}" rx="10" fill="{RED}"/>'
    b+=f'<path fill="{WHITE}" d="{BEBAS.text("LAB",lsz,C,sy+pad*0.8+capL,"middle",tr*lsz/sz)}"/>'
    n=14; x=C-lw/2; step=lw/n; ty=sy+sh+44; d=f'M{x} {ty}'
    for i in range(n): d+=f' L{x+step*(i+0.5):.1f} {ty-20} L{x+step*(i+1):.1f} {ty}'
    b+=f'<path fill="none" stroke="{WHITE}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" d="{d}"/>'
    b+=f'<path fill="#a8a8a8" d="{INTER.text("SNEAKER CARE · BREMEN",32,C,ty+66,"middle",9)}"/>'
    return b
OUT['3-stack']=svg(1080,1080,stack(),BLACK)

# ── 4 · THE DROP ── a red drop of cleaner with a fresh white sneaker in it
DROP="M540 150 C600 260 800 450 800 640 C800 790 685 900 540 900 C395 900 280 790 280 640 C280 450 480 260 540 150 Z"
def drop(bg=BLACK):
    b=f'<path fill="{RED}" d="{DROP}"/>'
    b+=f'<path fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".35" d="M360 600 C362 520 400 450 450 390"/>'
    b+=f'<g transform="rotate(-9 540 650)">'+shoe(322,548,440,WHITE,RED)+'</g>'
    b+=sparkle(790,330,62,WHITE)+sparkle(860,450,30,WHITE)+sparkle(720,220,22,WHITE)
    return b
OUT['4-drop']=svg(1080,1080,drop(),BLACK)

# ── horizontal lockups for the website (icon left, name right) ──
def lockup(icon_body, name, tagline=True):
    W,H=2200,560; s=H/1080
    b=f'<g transform="scale({s})">{icon_body}</g>'
    wm,w=wordmark(H+40,H*0.62,300,track=8); b+=wm
    if tagline: b+=f'<path fill="#a8a8a8" d="{INTER.text("SNEAKER CARE STUDIO · BREMEN",40,H+46,H*0.62+80,track=10)}"/>'
    tw=max(w, INTER.width("SNEAKER CARE STUDIO · BREMEN",40,10))
    OUT[name]=svg(int(H+40+tw+40),H,b)
LOCK_SEAL=f'<circle cx="{C}" cy="{C}" r="512" fill="{BLACK}"/>'+seal()
lockup(LOCK_SEAL,'1-seal-horizontal')
lockup(f'<circle cx="{C}" cy="{C}" r="512" fill="#141414"/>'+flask(),'2-flask-horizontal')
lockup(f'<circle cx="{C}" cy="{C}" r="512" fill="#141414"/>'+drop(),'4-drop-horizontal')
# the stack is already a wordmark: a one-line version for headers
wm,w=wordmark(40,250,300,track=8)
lw=BEBAS.width('LAB',300,8); sw=BEBAS.width('SHOE',300,8)+8
OUT['3-stack-horizontal']=svg(int(w+80),330,f'<rect x="{40+sw-14}" y="22" width="{lw+28}" height="262" rx="8" fill="{RED}"/>'+f'<path fill="{WHITE}" d="{BEBAS.text("SHOE",300,40,250,track=8)}"/><path fill="{WHITE}" d="{BEBAS.text("LAB",300,40+sw,250,track=8)}"/>')

os.makedirs('out',exist_ok=True)
for k,v in OUT.items(): open(f'out/shoelab-logo-{k}.svg','w').write(v)
print(len(OUT),'files')
