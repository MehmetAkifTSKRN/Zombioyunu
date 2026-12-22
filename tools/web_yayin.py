"""Tarayıcıda oynanan sürümü (gh-pages dalı) hazırlar.

Kullanım: python tools/web_yayin.py HEDEF_KLASOR
Yalnızca git'e eklenmiş ve oyunun kullandığı dosyaları kopyalar
(assets/unused/ hariç); bilgisayarda duran başka dosyalar yayına karışmaz.
"""
import pathlib
import shutil
import subprocess
import sys

sys.stdout.reconfigure(encoding='utf-8')  # Windows konsolu
ROOT = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1]).resolve()

files = subprocess.run(['git', 'ls-files', '-z', 'index.html', 'js', 'assets'], cwd=ROOT, check=True, capture_output=True).stdout.decode('utf-8').split('\0')
files = [f for f in files if f and not f.startswith('assets/unused/')]
for f in files:
    (out / f).parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(ROOT / f, out / f)
(out / '.nojekyll').write_text('')
print(f'{out}: {len(files)} dosya hazır')
