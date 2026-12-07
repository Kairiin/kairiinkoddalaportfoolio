"""Grab frames from filter.mp4 for the Filter mockup. (Other screens are exported from Figma at 2-3x and saved in screens/.)"""
import subprocess
src, out = 'public/img/', 'tools/mockups/screens/'
for i, ts in enumerate([1, 5, 9]):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(ts), '-i', src + 'filter.mp4', '-frames:v', '1', f'{out}filter-{i}.png'])
