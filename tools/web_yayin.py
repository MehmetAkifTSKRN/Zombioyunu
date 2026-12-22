"""Tarayıcıda oynanan sürümü (gh-pages dalı) hazırlar.

Kullanım: python tools/web_yayin.py HEDEF_KLASOR
Yalnızca oyunun kullandığı dosyaları kopyalar. assets/unused/ ve telifli
şarkılar web sürümüne konmaz; çalma listesi de buna göre kısaltılır.
"""
import pathlib
import re
import shutil
import sys

sys.stdout.reconfigure(encoding='utf-8')  # Windows konsolu
ROOT = pathlib.Path(__file__).resolve().parent.parent
FREE_MUSIC = {'orman-gecesi.mp3'}

def skip(folder, names):
    rel = pathlib.Path(folder).resolve().relative_to(ROOT).as_posix()
    if rel == 'assets':
        return {'unused'}
    if rel == 'assets/music':
        return set(names) - FREE_MUSIC
    return set()

out = pathlib.Path(sys.argv[1]).resolve()
for d in ('assets', 'js'):
    shutil.copytree(ROOT / d, out / d, ignore=skip, dirs_exist_ok=True)
html = (ROOT / 'index.html').read_text(encoding='utf-8')
html, n = re.subn(r"^  \{ file: 'assets/music/(?!(?:%s)').*\n" % '|'.join(map(re.escape, FREE_MUSIC)), '', html, flags=re.M)
(out / 'index.html').write_text(html, encoding='utf-8', newline='\n')
(out / '.nojekyll').write_text('')
print(f'{out}: hazır, {n} telifli şarkı çıkarıldı')
