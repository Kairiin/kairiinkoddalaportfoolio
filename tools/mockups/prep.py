"""Cut the baked-in phone frames off Ole Valmis screens and grab video frames, so mockups get clean screens."""
import numpy as np, subprocess
from PIL import Image
src, out = 'public/img/', 'tools/mockups/screens/'
for n in ['welcome', 'start', 'progress', 'trashbag']:
    im = Image.open(f'{src}cs/ov-{n}.jpg').convert('RGB'); a = np.asarray(im).astype(int); lum = a.mean(2)
    ys, xs = np.where(lum < 70); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    my = (y0 + y1) // 2; r = x0
    while lum[my, r] < 150: r += 1          # bezel thickness along mid row
    t = r - x0 + 4
    im.crop((x0 + t, y0 + t, x1 - t, y1 - t)).save(f'{out}ov-{n}.png'); print(n, (x0, y0, x1, y1), t)
for i, ts in enumerate([1, 5, 9]):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(ts), '-i', src + 'filter.mp4', '-frames:v', '1', f'{out}filter-{i}.png'])
