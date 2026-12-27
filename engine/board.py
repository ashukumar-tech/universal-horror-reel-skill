# board.py <dir> <title> : joins shot stills into labelled storyboard sheets (8 per sheet)
import sys, glob, os
from PIL import Image, ImageDraw, ImageFont
d, title = sys.argv[1:3]
fs = sorted(glob.glob(d + '/[0-9][0-9].jpg'))
base = os.path.dirname(os.path.abspath(__file__))
deva_font = os.path.join(base, 'fonts', 'Mukta-ExtraBold.ttf')
latin_font = os.path.join(base, 'fonts', 'Anton-Regular.ttf')
F = lambda s: ImageFont.truetype(deva_font if os.path.exists(deva_font) else latin_font, s)
for k in range(0, len(fs), 8):
    g = fs[k:k+8]
    w, h = 450, 800
    S = Image.new('RGB', (4 * w + 100, ((len(g) + 3) // 4) * (h + 20) + 115), '#0b0b10')
    D = ImageDraw.Draw(S)
    D.text((24, 18), f'{title}   ({k//8+1}/{-(-len(fs)//8)})', font=F(44), fill='#ffd34d')
    for i, f in enumerate(g):
        x, y = 20 + (i % 4) * (w + 20), 98 + (i // 4) * (h + 20)
        S.paste(Image.open(f).resize((w, h), 1), (x, y))
        D.rectangle((x, y, x + 58, y + 54), fill='#c4151c')
        D.text((x + 14, y + 1), str(k + i + 1), font=F(34), fill='#fff')
    S.save(f'{d}/board{k//8+1}.jpg', quality=92)
