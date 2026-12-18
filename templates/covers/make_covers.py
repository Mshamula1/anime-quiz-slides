# Rotating TikTok covers (owner request 2026-12-17): 6 covers used one per day in order, then loop.
# cover_1 = the original owner-approved sunset cover (slides/cover.jpg). This script draws covers 2-6.
# usage: python3 templates/covers/make_covers.py templates/covers/covers.html  -> then shoot.py -> slides/covers/cover_N.jpg
import sys, random, math
W, H = 1080, 1920

def defs(p):
    return f'''
<filter id="{p}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" seed="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .10"/></feComponentTransfer></filter>
<filter id="{p}glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26"/></filter>
<filter id="{p}soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="{p}blur3"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="{p}shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#000" flood-opacity=".6"/></filter>
<filter id="{p}paint" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="{p}canvas" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .35" numOctaves="2" seed="5"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .07"/></feComponentTransfer></filter>
<radialGradient id="{p}vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>'''

def svg(p, extra_defs, body, fx=''):
    return (f'<svg class="art" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice"><defs>{defs(p)}{extra_defs}</defs>'
            f'<g filter="url(#{p}paint)">{body}</g>{fx}<rect width="{W}" height="{H}" filter="url(#{p}canvas)"/>'
            f'<rect width="{W}" height="{H}" fill="url(#{p}vig)"/><rect width="{W}" height="{H}" filter="url(#{p}grain)"/></svg>')

def stars(n, y0, y1, seed=1, rmax=2.6):
    r = random.Random(seed)
    return ''.join(f'<circle cx="{r.uniform(0,W):.0f}" cy="{r.uniform(y0,y1):.0f}" r="{r.uniform(.6,rmax):.1f}" fill="#fff" opacity="{r.uniform(.3,1):.2f}"/>' for _ in range(n))

def motes(n, x0, x1, y0, y1, col='#fff', seed=3, rmax=3.4):
    r = random.Random(seed)
    return ''.join(f'<circle cx="{r.uniform(x0,x1):.0f}" cy="{r.uniform(y0,y1):.0f}" r="{r.uniform(1,rmax):.1f}" fill="{col}" opacity="{r.uniform(.3,.9):.2f}"/>' for _ in range(n))

def bokeh(p, n, cols, x0, x1, y0, y1, seed=2, rmin=10, rmax=40):
    r = random.Random(seed)
    return ''.join(f'<circle cx="{r.uniform(x0,x1):.0f}" cy="{r.uniform(y0,y1):.0f}" r="{r.uniform(rmin,rmax):.0f}" fill="{r.choice(cols)}" opacity="{r.uniform(.12,.35):.2f}" filter="url(#{p}soft)"/>' for _ in range(n))

def godrays(p, cx, cy, n, L, col, a0, a1, op=.16, seed=4, w=.06):
    r = random.Random(seed); s = ''
    for k in range(n):
        a = a0 + (a1 - a0) * (k + r.uniform(0, 1)) / n; ww = w * r.uniform(.5, 1.4)
        s += f'<path d="M{cx} {cy} L{cx+math.cos(a-ww)*L:.0f} {cy+math.sin(a-ww)*L:.0f} L{cx+math.cos(a+ww)*L:.0f} {cy+math.sin(a+ww)*L:.0f}Z" fill="{col}" opacity="{op*r.uniform(.5,1.2):.2f}" filter="url(#{p}soft)"/>'
    return s

def waves(y, amp, freq, phase, col, op=1, h=H):
    pts = ' '.join(f'L{x} {y + math.sin(x*freq + phase)*amp + math.sin(x*freq*2.3+phase*1.7)*amp*.35:.1f}' for x in range(0, W + 20, 20))
    return f'<path d="M0 {h} L0 {y} {pts} L{W} {h}Z" fill="{col}" opacity="{op}"/>'

def ship(x, y, s, col='#05060c', lights=None):
    out = f'<g transform="translate({x} {y}) scale({s})"><path d="M-120 -20 L130 -28 Q110 16 70 18 L-90 18 Q-112 4 -120 -20Z" fill="{col}"/>'
    for mx, mh in [(-55, 120), (0, 150), (55, 110)]:
        out += f'<rect x="{mx-3}" y="{-24-mh}" width="6" height="{mh}" fill="{col}"/>'
        for k in range(2):
            sy = -30 - mh * (0.3 + k * .38); sw = 40 - k * 8
            out += f'<path d="M{mx-sw} {sy-mh*.25} L{mx+sw} {sy-mh*.25} Q{mx+sw+8} {sy-mh*.12} {mx+sw} {sy} L{mx-sw} {sy} Q{mx-sw+8} {sy-mh*.12} {mx-sw} {sy-mh*.25}Z" fill="{col}"/>'
    if lights:
        out += ''.join(f'<rect x="{-70+i*26}" y="-6" width="8" height="6" fill="{lights}"/>' for i in range(6))
    return out + '</g>'

# ---------------------------------------------------------------- 2: storm at sea (red)
def cover2():
    p = 'c2'; r = random.Random(21)
    ed = f'''<linearGradient id="{p}sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#05040a"/><stop offset=".5" stop-color="#2a0a14"/><stop offset="1" stop-color="#5a1420"/></linearGradient>
<linearGradient id="{p}sea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1b1220"/><stop offset="1" stop-color="#030205"/></linearGradient>'''
    clouds = ''.join(f'<ellipse cx="{r.uniform(-100,1180):.0f}" cy="{r.uniform(80,900):.0f}" rx="{r.uniform(180,380):.0f}" ry="{r.uniform(50,110):.0f}" fill="{r.choice(["#1a0c14","#2b1019","#3a1520","#12080e"])}" opacity="{r.uniform(.55,.95):.2f}"/>' for _ in range(40))
    def bolt(x0, y0, x1, y1, seed, w):
        rr = random.Random(seed); pts = [(x0, y0)]
        for i in range(1, 12):
            u = i / 12; pts.append((x0 + (x1-x0)*u + rr.uniform(-60, 60), y0 + (y1-y0)*u))
        pts.append((x1, y1)); d = 'M' + ' L'.join(f'{a:.0f} {b:.0f}' for a, b in pts)
        return (f'<path d="{d}" stroke="#ff4d5e" stroke-width="{w*5}" fill="none" opacity=".35" filter="url(#{p}glow)"/>'
                f'<path d="{d}" stroke="#ffd6dc" stroke-width="{w*1.6}" fill="none" stroke-linejoin="round"/>'
                f'<path d="{d}" stroke="#fff" stroke-width="{w*.6}" fill="none" stroke-linejoin="round"/>')
    rain = ''.join(f'<path d="M{x:.0f} {y:.0f} l-14 46" stroke="#d9c6cf" stroke-width="2" opacity="{r.uniform(.15,.45):.2f}"/>' for x, y in [(r.uniform(0, W+100), r.uniform(0, H)) for _ in range(260)])
    body = (f'<rect width="{W}" height="{H}" fill="url(#{p}sky)"/>{clouds}'
            f'<circle cx="760" cy="760" r="360" fill="#ff3b4e" opacity=".22" filter="url(#{p}glow)"/>'
            + bolt(760, 380, 690, 1180, 5, 7) + bolt(780, 620, 940, 1050, 9, 4) +
            waves(1260, 40, .008, 1.2, '#2a1420') + ship(520, 1300, 1.7, '#040306', '#ffcf5a') +
            waves(1330, 55, .006, 2.4, 'url(#{p}sea)'.replace('{p}', p)) +
            ''.join(f'<ellipse cx="{r.uniform(0,W):.0f}" cy="{r.uniform(1330,1500):.0f}" rx="{r.uniform(30,90):.0f}" ry="8" fill="#e9d6dc" opacity="{r.uniform(.2,.5):.2f}"/>' for _ in range(30)))
    return svg(p, ed, body, rain), dict(kick='GUESS THAT CHARACTER', big='ONLY REAL', big2='FANS', sub='get this one early', banner='#b3132a', accent='#ff4d5e', grad=('#fff0f2', '#ff7a88', '#d3122d'), dark='#3a0410')

# ---------------------------------------------------------------- 3: wanted posters on a wall (warm wood)
def cover3():
    p = 'c3'; r = random.Random(31)
    ed = f'''<linearGradient id="{p}wood" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#3a2212"/><stop offset=".5" stop-color="#5a3519"/><stop offset="1" stop-color="#2e1a0d"/></linearGradient>
<radialGradient id="{p}paper" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#f3e3b8"/><stop offset=".75" stop-color="#d9bf86"/><stop offset="1" stop-color="#a8864e"/></radialGradient>
<radialGradient id="{p}lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>'''
    planks = ''
    for i in range(9):
        x = i * 124
        planks += f'<rect x="{x}" y="0" width="122" height="{H}" fill="url(#{p}wood)" opacity="{r.uniform(.8,1):.2f}"/><rect x="{x+120}" y="0" width="4" height="{H}" fill="#140a04" opacity=".8"/>'
        for _ in range(5):
            yy = r.uniform(0, H); planks += f'<path d="M{x+10} {yy:.0f} q50 {r.uniform(-14,14):.0f} 100 0" stroke="#24140a" stroke-width="2" fill="none" opacity=".45"/>'
        for yy in (120, 1800): planks += f'<circle cx="{x+60}" cy="{yy}" r="6" fill="#1a0e06"/>'
    def poster(x, y, s, rot, q=True, amt='???,???,???'):
        g = f'<g transform="translate({x} {y}) rotate({rot}) scale({s})" filter="url(#{p}shadow)">'
        g += f'<rect x="-210" y="-290" width="420" height="580" fill="url(#{p}paper)"/><rect x="-190" y="-270" width="380" height="540" fill="none" stroke="#5a4322" stroke-width="5"/>'
        g += f'<text x="0" y="-200" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="78" fill="#3b2a14">WANTED</text>'
        g += f'<rect x="-150" y="-165" width="300" height="250" fill="#cdb27a" stroke="#3b2a14" stroke-width="5"/>'
        g += f'<circle cx="0" cy="-70" r="58" fill="#2a1c0c"/><path d="M-130 85 Q-120 -10 0 -5 Q120 -10 130 85Z" fill="#2a1c0c"/>'
        if q: g += f'<text x="0" y="-42" text-anchor="middle" font-family="Inter" font-weight="900" font-size="90" fill="#d9bf86">?</text>'
        g += f'<text x="0" y="170" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="52" fill="#3b2a14">{amt}</text>'
        g += f'<circle cx="0" cy="-275" r="9" fill="#6b6b6b"/>'
        return g + '</g>'
    body = (f'<rect width="{W}" height="{H}" fill="#24140a"/>{planks}'
            f'<ellipse cx="540" cy="1150" rx="700" ry="700" fill="url(#{p}lamp)"/>'
            + poster(170, 1640, .6, -9, True, '???') + poster(910, 1660, .58, 8, True, '???') +
            poster(110, 1130, .48, 6, True, '???') + poster(970, 1110, .5, -7, True, '???') +
            poster(540, 1180, 1.0, -2) +
            motes(70, 0, W, 700, 1800, '#ffdca0', 33))
    return svg(p, ed, body), dict(kick='GUESS THAT CHARACTER', big='WHO IS', big2='THIS?', sub='6 clues. no googling.', banner='#8a4a12', accent='#ffcf7a', grad=('#fff7e0', '#ffd27a', '#e08a12'), dark='#3a1d04')

# ---------------------------------------------------------------- 4: treasure map (parchment + gold)
def cover4():
    p = 'c4'; r = random.Random(41)
    ed = f'''<radialGradient id="{p}parch" cx=".5" cy=".55" r=".75"><stop offset="0" stop-color="#f0dcaa"/><stop offset=".7" stop-color="#c9a764"/><stop offset="1" stop-color="#6e4f22"/></radialGradient>
<radialGradient id="{p}sea" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#8fb3a6" stop-opacity=".55"/><stop offset="1" stop-color="#8fb3a6" stop-opacity="0"/></radialGradient>'''
    def isle(cx, cy, s, seed):
        rr = random.Random(seed); pts = []
        for k in range(18):
            a = k / 18 * 6.283; rad = s * rr.uniform(.7, 1.15)
            pts.append(f'{cx+math.cos(a)*rad*1.3:.0f} {cy+math.sin(a)*rad:.0f}')
        d = 'M' + ' L'.join(pts) + 'Z'
        return (f'<path d="{d}" fill="#b78f4c" stroke="#5a3d16" stroke-width="5" stroke-linejoin="round"/>'
                f'<path d="{d}" fill="none" stroke="#5a3d16" stroke-width="2" opacity=".5" transform="translate({cx} {cy}) scale(1.12) translate({-cx} {-cy})"/>'
                + ''.join(f'<path d="M{cx+rr.uniform(-s,s):.0f} {cy+rr.uniform(-s*.5,s*.5):.0f} l18 -30 l18 30" fill="none" stroke="#5a3d16" stroke-width="4"/>' for _ in range(3)))
    route = 'M150 1640 C 300 1500, 220 1350, 420 1300 S 700 1180, 640 1020 S 760 820, 860 760'
    compass = '<g transform="translate(860 1520)">' + ''.join(f'<path d="M0 0 L{math.cos(a)*130:.0f} {math.sin(a)*130:.0f} L{math.cos(a+.25)*30:.0f} {math.sin(a+.25)*30:.0f}Z" fill="{c}"/>' for a, c in [(-1.57, '#7a1d12'), (0, '#3b2a14'), (1.57, '#3b2a14'), (3.14, '#3b2a14')]) + '<circle r="150" fill="none" stroke="#3b2a14" stroke-width="4"/><circle r="12" fill="#7a1d12"/><text y="-160" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="44" fill="#3b2a14">N</text></g>'
    body = (f'<rect width="{W}" height="{H}" fill="url(#{p}parch)"/>'
            + ''.join(f'<path d="M0 {y} H{W}" stroke="#7a5a28" stroke-width="1.5" opacity=".18"/>' for y in range(0, H, 120))
            + ''.join(f'<path d="M{x} 0 V{H}" stroke="#7a5a28" stroke-width="1.5" opacity=".18"/>' for x in range(0, W, 120))
            + f'<ellipse cx="540" cy="1200" rx="600" ry="500" fill="url(#{p}sea)"/>'
            + isle(250, 1120, 110, 1) + isle(820, 1000, 90, 2) + isle(380, 1580, 80, 3) + isle(880, 760, 70, 4)
            + f'<path d="{route}" stroke="#7a1d12" stroke-width="9" fill="none" stroke-dasharray="26 20" stroke-linecap="round"/>'
            + '<g transform="translate(860 760)"><path d="M-46 -46 L46 46 M46 -46 L-46 46" stroke="#b0180c" stroke-width="20" stroke-linecap="round"/></g>'
            + f'<circle cx="860" cy="760" r="120" fill="#ffd45e" opacity=".35" filter="url(#{p}glow)"/>' + compass
            + ''.join(f'<path d="M{x} {y} q30 -14 60 0 t60 0" stroke="#4f6e62" stroke-width="4" fill="none" opacity=".55"/>' for x, y in [(560, 1360), (120, 1380), (640, 1700), (520, 880), (160, 880)])
            + f'<path d="M0 0 H{W} V{H} H0Z" fill="none" stroke="#4a3010" stroke-width="40" opacity=".6"/>')
    return svg(p, ed, body), dict(kick='GUESS THAT CHARACTER', big='NAME THEM', big2='BY CLUE 3', sub='and you’re a legend', banner='#7a1d12', accent='#7a1d12', grad=('#fff3d0', '#ffc94a', '#c96a06'), dark='#3b1a02', shade='rgba(30,16,2,.78)')

# ---------------------------------------------------------------- 5: moonlit night sea (purple / teal)
def cover5():
    p = 'c5'; r = random.Random(51)
    ed = f'''<linearGradient id="{p}sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#05031a"/><stop offset=".55" stop-color="#2a1458"/><stop offset="1" stop-color="#6b3a8c"/></linearGradient>
<linearGradient id="{p}sea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1e2a5a"/><stop offset="1" stop-color="#03040e"/></linearGradient>
<radialGradient id="{p}moon" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#fffbea"/><stop offset=".7" stop-color="#f1e3c0"/><stop offset="1" stop-color="#cdb98f"/></radialGradient>'''
    craters = ''.join(f'<circle cx="{540+r.uniform(-120,120):.0f}" cy="{1080+r.uniform(-120,120):.0f}" r="{r.uniform(12,34):.0f}" fill="#c9b588" opacity=".45"/>' for _ in range(12))
    path = ''.join(f'<rect x="{540 - w/2:.0f}" y="{y:.0f}" width="{w:.0f}" height="5" rx="2" fill="#fff2c9" opacity="{op:.2f}"/>' for y, w, op in [(1290 + i*18, r.uniform(120, 420) * (1 - i/30), r.uniform(.25, .8)) for i in range(26)])
    body = (f'<rect width="{W}" height="{H}" fill="url(#{p}sky)"/>{stars(220, 0, 1200, 5)}'
            f'<circle cx="540" cy="1080" r="380" fill="#d7b8ff" opacity=".28" filter="url(#{p}glow)"/>'
            f'<circle cx="540" cy="1080" r="190" fill="url(#{p}moon)"/>{craters}'
            f'<path d="M0 1280 Q 160 1180 300 1240 T 520 1280 L0 1290Z" fill="#07061a"/>'
            f'<path d="M640 1285 Q 820 1150 1080 1220 L1080 1290Z" fill="#07061a"/>'
            + waves(1275, 6, .02, 0, 'url(#{p}sea)'.replace('{p}', p)) + path
            + ship(780, 1360, .9, '#03030c', '#ffcf5a')
            + motes(60, 0, W, 1300, 1900, '#bfd4ff', 55, 2.4))
    return svg(p, ed, body), dict(kick='GUESS THAT CHARACTER', big='99% OF FANS', big2='FAIL THIS', sub='are you the 1%?', banner='#5a2ab0', accent='#b98cff', grad=('#f6f0ff', '#c9a6ff', '#7b3fe0'), dark='#1c0840')

# ---------------------------------------------------------------- 6: treasure chest in a cave (gold / teal)
def cover6():
    p = 'c6'; r = random.Random(61)
    ed = f'''<radialGradient id="{p}cave" cx=".5" cy=".62" r=".7"><stop offset="0" stop-color="#1d4a4a"/><stop offset=".6" stop-color="#0a1c22"/><stop offset="1" stop-color="#02070a"/></radialGradient>
<linearGradient id="{p}wood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7a4a22"/><stop offset="1" stop-color="#3a200c"/></linearGradient>
<linearGradient id="{p}gold" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffc63a"/><stop offset="1" stop-color="#b8740a"/></linearGradient>'''
    rocks = ''.join(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{r.uniform(90,220):.0f}" ry="{r.uniform(60,160):.0f}" fill="{r.choice(["#061015","#0b1b21","#0e2329"])}"/>' for x, y in [(r.choice([r.uniform(-80, 260), r.uniform(820, 1160)]), r.uniform(0, H)) for _ in range(40)])
    coins = ''.join(f'<ellipse cx="{r.gauss(540,170):.0f}" cy="{r.uniform(1520,1640):.0f}" rx="{r.uniform(18,26):.0f}" ry="{r.uniform(7,10):.0f}" fill="url(#{p}gold)" stroke="#7a4a06" stroke-width="2"/>' for _ in range(90))
    pile = ''.join(f'<circle cx="{540+r.uniform(-190,190):.0f}" cy="{1270+r.uniform(-30,40):.0f}" r="{r.uniform(14,24):.0f}" fill="url(#{p}gold)" stroke="#7a4a06" stroke-width="2"/>' for _ in range(70))
    sparkles = ''.join(f'<path transform="translate({x:.0f} {y:.0f}) scale({s:.2f})" d="M0 -40 C4 -8 8 -4 40 0 C8 4 4 8 0 40 C-4 8 -8 4 -40 0 C-8 -4 -4 -8 0 -40Z" fill="#fff6cf"/>' for x, y, s in [(r.uniform(300, 780), r.uniform(1000, 1400), r.uniform(.25, .7)) for _ in range(14)])
    chest = (f'<g filter="url(#{p}shadow)">'
             f'<path d="M300 1300 L780 1300 L760 1560 L320 1560Z" fill="url(#{p}wood)" stroke="#1e0e04" stroke-width="6"/>'
             + ''.join(f'<rect x="{x}" y="1300" width="26" height="260" fill="url(#{p}gold)" opacity=".9"/>' for x in (330, 527, 724))
             + f'<rect x="508" y="1340" width="64" height="80" rx="10" fill="url(#{p}gold)" stroke="#5a3204" stroke-width="4"/><circle cx="540" cy="1372" r="10" fill="#2a1604"/>'
             f'<path d="M300 1300 L330 1080 Q540 990 750 1080 L780 1300Z" fill="#2a1608" opacity=".55"/>'
             f'<path d="M318 1080 Q540 960 762 1080 L790 1010 Q540 860 290 1010Z" fill="url(#{p}wood)" stroke="#1e0e04" stroke-width="6"/></g>')
    body = (f'<rect width="{W}" height="{H}" fill="url(#{p}cave)"/>{rocks}'
            + godrays(p, 540, 1240, 16, 1300, '#ffd76a', -3.0, -0.14, .2, 61, .07)
            + f'<ellipse cx="540" cy="1260" rx="330" ry="220" fill="#ffc63a" opacity=".45" filter="url(#{p}glow)"/>'
            + f'<ellipse cx="540" cy="1600" rx="520" ry="110" fill="#2a2008"/>{coins}{chest}{pile}{sparkles}'
            + motes(80, 150, 930, 700, 1700, '#ffe6a0', 66))
    return svg(p, ed, body), dict(kick='GUESS THAT CHARACTER', big='BET YOU', big2='CAN’T GET IT', sub='swipe if you’re brave', banner='#0f5a5a', accent='#ffc63a', grad=('#fffbe6', '#ffd45e', '#e08a12'), dark='#3a2002')

CSS = """*{box-sizing:border-box;margin:0;padding:0}body{background:#000;font-family:Inter,sans-serif}
.slide{width:1080px;height:1920px;position:relative;overflow:hidden;color:#fff}
.art{position:absolute;inset:0;width:1080px;height:1920px}
.bgimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.04)}
.shade{position:absolute;inset:0}
/* Title block lives in TikTok's visible zone (below the top bar, above the caption): y ~400-1000 */
.lock{position:absolute;top:400px;left:0;right:0;text-align:center}
.brand{font-weight:900;font-size:168px;letter-spacing:2px;line-height:1;-webkit-background-clip:text;background-clip:text;color:transparent;
  background-image:linear-gradient(180deg,#fff7d6 0%,#ffd45e 45%,#f29a1c 100%);filter:drop-shadow(0 7px 0 #3a1a02) drop-shadow(0 18px 34px rgba(0,0,0,.7))}
.gtc{display:inline-block;margin-top:22px;font-weight:900;font-size:62px;letter-spacing:-1px;line-height:1;padding:18px 32px 20px;border-radius:22px;
  color:#fff;border:5px solid #ffd45e;box-shadow:0 14px 34px rgba(0,0,0,.55);transform:rotate(-2deg)}
.hook{margin-top:40px;font-weight:900;font-size:66px;letter-spacing:-1px;line-height:1.05;text-shadow:0 5px 0 rgba(0,0,0,.6),0 10px 30px rgba(0,0,0,.7)}
.sub{margin-top:14px;font-weight:800;font-size:42px;text-shadow:0 4px 18px rgba(0,0,0,.8)}
.swipe{position:absolute;left:0;right:0;top:1430px;text-align:center}
.swipe span{display:inline-block;font-weight:900;font-size:40px;letter-spacing:6px;padding:20px 46px;border-radius:999px;background:rgba(0,0,0,.45);border:3px solid rgba(255,255,255,.6)}"""

def section(art, o):
    shade = o.get('shade', 'rgba(4,4,10,.62)')
    return f"""<section class="slide">{art}
<div class="shade" style="background:linear-gradient(180deg,rgba(0,0,0,.25) 0%,{shade} 22%,{shade} 50%,rgba(0,0,0,0) 62%)"></div>
<div class="lock"><div class="brand">ONE PIECE</div>
<div class="gtc" style="background:{o['banner']}">GUESS THAT CHARACTER</div>
<div class="hook">{o['big']} <span style="color:{o['grad'][1]}">{o['big2']}</span></div>
<div class="sub">{o['sub']}</div></div>
<div class="swipe"><span>SWIPE →</span></div></section>"""

def cover1():  # the owner's original sunset photo, with the new title block
    return '<img class="bgimg" src="../cover.jpg" style="transform:translateY(100px) scale(1.2)">', dict(big='CAN YOU', big2='GUESS IT?', sub='6 clues. hardest first.', grad=('#fff', '#ffd45e', '#f29a1c'), banner='#b3261e', shade='rgba(10,6,20,.55)')

if __name__ == '__main__':
    out = sys.argv[1]
    html = f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>'
    for f in (cover1, cover2, cover3, cover4, cover5, cover6):
        art, o = f(); html += section(art, o)
    open(out, 'w').write(html + '</body></html>')
    print('wrote', out)
