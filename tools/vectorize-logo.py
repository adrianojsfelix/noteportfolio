"""Vetoriza um logo de traço preto (PNG com transparência) em SVG com fill=currentColor.
Uso: python3 tools/vectorize-logo.py entrada.png saida.svg "rótulo acessível"
"""
import sys, numpy as np, potrace
from PIL import Image
src, out, label = sys.argv[1], sys.argv[2], sys.argv[3]
a = np.asarray(Image.open(src).convert("RGBA")).astype(int)
mask = (a[..., 3] > 128) & (a[..., :3].mean(-1) < 128)
ys, xs = np.where(mask)
pad = 4
y0, y1, x0, x1 = max(ys.min() - pad, 0), ys.max() + pad, max(xs.min() - pad, 0), xs.max() + pad
mask = mask[y0:y1, x0:x1]
H, W = mask.shape
d = []
for c in potrace.Bitmap(~mask).trace(turdsize=8, alphamax=1.0, opticurve=True, opttolerance=0.2):
    p = c.start_point; d.append(f"M{p.x:.1f} {p.y:.1f}")
    for s in c.segments:
        if s.is_corner: d.append(f"L{s.c.x:.1f} {s.c.y:.1f}L{s.end_point.x:.1f} {s.end_point.y:.1f}")
        else: d.append(f"C{s.c1.x:.1f} {s.c1.y:.1f} {s.c2.x:.1f} {s.c2.y:.1f} {s.end_point.x:.1f} {s.end_point.y:.1f}")
    d.append("Z")
open(out, "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="{label}"><path fill="currentColor" fill-rule="evenodd" d="{"".join(d)}"/></svg>\n')
print(out, W, H)
