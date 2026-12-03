"""Вырезка героя с белого фона: заливка от краёв + обрезка по рамке.
python3 cut.py in.png out.png"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage

src, dst = sys.argv[1], sys.argv[2]
src_im = Image.open(src)
if src_im.mode == 'RGBA' and src_im.getextrema()[3][0] < 10:
    out = src_im
    a = np.asarray(out)[:, :, 3]
    ys, xs = np.where(a > 20)
    out.crop((xs.min() - 4, ys.min() - 4, xs.max() + 5, ys.max() + 5)).save(dst)
    print(dst, 'alpha'); sys.exit()
im = src_im.convert('RGB')
a = np.asarray(im).astype(int)
white = (a.min(axis=2) > 232) & ((a.max(axis=2) - a.min(axis=2)) < 22)
lab, n = ndimage.label(white)
edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(edge))
# убрать мелкие белые островки внутри фона нельзя — они часть героя; закрываем дырки фона по краю
alpha = (~bg).astype(np.uint8) * 255
alpha = np.asarray(Image.fromarray(alpha).filter(__import__('PIL.ImageFilter', fromlist=['x']).GaussianBlur(0.8)))
rgba = np.dstack([a.astype(np.uint8), alpha])
out = Image.fromarray(rgba, 'RGBA')
ys, xs = np.where(alpha > 20)
out = out.crop((xs.min() - 4, ys.min() - 4, xs.max() + 5, ys.max() + 5))
out.save(dst)
print(dst, out.size)
