#!/usr/bin/env python3
"""Yayımlanan ön anket sürümünü arşivler.
SPORIUM, QR kodu çözerken önce güncel onanket.html'i, olmazsa anket/ klasöründeki eski sürümleri dener.
Her yayında (anket soruları değişmese de) çalıştırılır: python3 tools/anket_arsiv.py <sürüm>
Arşiv dosyası tek başına çalışır: olcek.js içine gömülür, vendor yolları ../vendor/ olur."""
import json, os, re, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ver = sys.argv[1]
src = open(os.path.join(root, 'onanket.html'), encoding='utf-8').read()
if '<script src="olcek.js"></script>' in src:
    ol = open(os.path.join(root, 'olcek.js'), encoding='utf-8').read()
    src = src.replace('<script src="olcek.js"></script>', '<script>\n' + ol + '\n</script>')
src = src.replace('src="vendor/', 'src="../vendor/')
name = f'onanket-{ver}.html'
open(os.path.join(root, 'anket', name), 'w', encoding='utf-8').write(src)
lp = os.path.join(root, 'anket', 'liste.json')
L = json.load(open(lp, encoding='utf-8')) if os.path.exists(lp) else []
L = [x for x in L if x['f'] != name]
L.insert(0, {'f': name, 'surum': ver})
json.dump(L, open(lp, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sw = open(os.path.join(root, 'sw.js'), encoding='utf-8').read()
for f in ['./anket/liste.json', './anket/' + name]:
    if f"'{f}'" not in sw: sw = sw.replace("'./olcek.js',", f"'./olcek.js', '{f}',", 1)
open(os.path.join(root, 'sw.js'), 'w', encoding='utf-8').write(sw)
print('arşivlendi:', name, '· liste:', [x['f'] for x in L])
