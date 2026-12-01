import sys, numpy as np, potrace
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
g = np.asarray(Image.open(src).convert("L"), dtype=np.uint8)
ys, xs = np.where(g < 200)
pad = 12
y0, y1, x0, x1 = max(ys.min()-pad,0), ys.max()+pad, max(xs.min()-pad,0), xs.max()+pad
g = g[y0:y1, x0:x1]
H, W = g.shape
def trace(mask):
    paths = []
    for c in potrace.Bitmap(~mask).trace(turdsize=6, alphamax=1.0, opticurve=True, opttolerance=0.3):
        sp = c.start_point
        d = [f"M{sp.x:.1f} {sp.y:.1f}"]
        for s in c.segments:
            if s.is_corner:
                d.append(f"L{s.c.x:.1f} {s.c.y:.1f}L{s.end_point.x:.1f} {s.end_point.y:.1f}")
            else:
                d.append(f"C{s.c1.x:.1f} {s.c1.y:.1f} {s.c2.x:.1f} {s.c2.y:.1f} {s.end_point.x:.1f} {s.end_point.y:.1f}")
        paths.append(("".join(d)+"Z", sp.y, sp.x))
    return paths
lines = trace(g < 120)
shade = trace((g >= 120) & (g < 225))
# ordem de desenho: de cima para baixo, como um traço natural
lines.sort(key=lambda p: (round(p[1]/40), p[2]))
svg = [f'<svg class="sketch" viewBox="0 0 {W} {H}" role="img" aria-label="Autorretrato ilustrado sendo desenhado">',
       '<path class="sketch__shade" fill-rule="evenodd" d="' + "".join(d for d,_,_ in shade) + '"/>',
       '<path class="sketch__ink" fill-rule="evenodd" d="' + "".join(d for d,_,_ in lines) + '"/>',
       '<g class="sketch__lines">'] + [f'<path pathLength="1" d="{d}"/>' for d,_,_ in lines] + ['</g></svg>']
open(out, "w").write("\n".join(svg))
print(W, H, len(lines), len(shade), sum(len(x) for x in svg))
